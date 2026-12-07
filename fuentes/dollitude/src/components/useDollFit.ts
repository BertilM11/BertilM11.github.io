import { useEffect, useLayoutEffect, useState, type CSSProperties, type RefObject } from 'react';
import { CANVAS, K, type Asset } from '../engine/assets';
import { premium } from '../engine/premium';

/**
 * Encuadre móvil del vestidor según la altura del peinado.
 *
 * En celular, la barra de prendas equipadas flota sobre la parte superior del
 * escenario. Los peinados normales empiezan a la altura de la coronilla y apenas
 * la rozan, pero los altos (coleta, moños) suben más y quedaban ocultos detrás.
 * Para esos peinados se reduce ligeramente la muñeca con el origen en los pies,
 * de modo que el calzado no se mueve y no aparece desplazamiento vertical.
 */

/** Unidades del lienzo (0–1000) donde empieza la coronilla de los peinados normales. */
export const NORMAL_CROWN = 55;
/** Reducción máxima permitida (la muñeca nunca baja del 85 % de su tamaño). */
export const MIN_FIT = 0.85;
/** Separación en píxeles entre la barra y el punto más alto del peinado. */
export const BAR_GAP = 4;
/** Media anchura (unidades del lienzo) de la zona de la cabeza y el peinado. */
export const HEAD_HALF_WIDTH = 170;
const MOBILE_QUERY = '(max-width: 860px)';

const tops = new Map<string, number | null>();

/** Primera fila (en unidades 0–1000) con alfa visible, medida sobre una copia reducida. */
export function alphaTop(img: CanvasImageSource, asset: Asset, w = 80, h = 200): number | null {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 40) return (asset.box.y + (y / h) * asset.box.h) * CANVAS.h;
    }
  }
  return null;
}

function loadTop(asset: Asset): Promise<number | null> {
  if (tops.has(asset.src)) return Promise.resolve(tops.get(asset.src) ?? null);
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      let t: number | null = null;
      try {
        t = alphaTop(img, asset);
      } catch {
        t = null;
      }
      tops.set(asset.src, t);
      resolve(t);
    };
    img.onerror = () => resolve(null);
    img.src = asset.src;
  });
}

/** Punto más alto del peinado premium en unidades del lienzo, o null si no aplica. */
export function useHairTop(style: string, characterId: string): number | null {
  const key = `${style}@${characterId}`;
  const [measured, setMeasured] = useState<{ key: string; top: number | null } | null>(null);
  useEffect(() => {
    const layers = [premium.get(K.hairBack(style), characterId), premium.get(K.hairFront(style), characterId)].filter((a): a is Asset => a !== null);
    if (layers.length === 0) return;
    let alive = true;
    Promise.all(layers.map(loadTop)).then((list) => {
      const valid = list.filter((t): t is number => t !== null);
      if (alive) setMeasured({ key: `${style}@${characterId}`, top: valid.length ? Math.min(...valid) : null });
    });
    return () => {
      alive = false;
    };
  }, [style, characterId]);
  // peinados sin capas premium (o aún sin medir): sin ajuste
  return measured && measured.key === key ? measured.top : null;
}

/** Factor de escala para que un peinado alto quede por debajo de la barra. */
export function fitFactor(o: { hairTop: number | null; barBottom: number; feetY: number; unitPx: number }): number {
  if (o.hairTop === null || o.hairTop >= NORMAL_CROWN || o.unitPx <= 0) return 1;
  const target = o.barBottom + BAR_GAP;
  const r = (o.feetY - target) / ((CANVAS.h - o.hairTop) * o.unitPx);
  return Math.max(MIN_FIT, Math.min(1, r));
}

/**
 * Devuelve las variables CSS del escenario (`--doll-fit`, `--doll-origin`) que
 * escalan la muñeca con origen en los pies. Solo actúa en el diseño móvil, con la
 * barra de prendas visible y con peinados más altos que la coronilla normal.
 */
export function useDollFit(stageRef: RefObject<HTMLElement | null>, hairTop: number | null, barKey: string): CSSProperties | undefined {
  const [style, setStyle] = useState<CSSProperties | undefined>(undefined);
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const calc = () => {
      const svg = stage.querySelector<SVGSVGElement>('svg.stage-doll');
      const bar = stage.querySelector<HTMLElement>('.worn');
      const mobile = typeof window.matchMedia === 'function' && window.matchMedia(MOBILE_QUERY).matches;
      if (!svg || !bar || !mobile || hairTop === null || hairTop >= NORMAL_CROWN) {
        setStyle(undefined);
        return;
      }
      const vb = svg.viewBox?.baseVal;
      if (!vb || !vb.width || !vb.height) return setStyle(undefined);
      const cs = getComputedStyle(svg);
      const padT = parseFloat(cs.paddingTop) || 0;
      const padB = parseFloat(cs.paddingBottom) || 0;
      const cw = svg.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      const ch = svg.clientHeight - padT - padB;
      const unitPx = Math.min(cw / vb.width, ch / vb.height);
      const offY = padT + (ch - vb.height * unitPx) / 2;
      // posición (relativa al SVG) de los pies, unidad 1000 del lienzo
      const feetLocal = offY + (CANVAS.h - vb.y) * unitPx;
      // La escala ya aplicada (con origen en los pies) desplaza el borde superior
      // del rectángulo; se corrige para obtener la posición sin transformar.
      const tf = cs.transform && cs.transform !== 'none' ? new DOMMatrixReadOnly(cs.transform).a : 1;
      const svgTop = svg.getBoundingClientRect().top - stage.getBoundingClientRect().top - feetLocal * (1 - tf);
      // Solo cuentan los botones de la barra que quedan encima de la cabeza: en
      // pantallas estrechas la barra pasa a dos filas y la segunda queda a un lado.
      const sr = stage.getBoundingClientRect();
      const cx = svg.clientWidth / 2;
      const half = HEAD_HALF_WIDTH * unitPx;
      let barBottom = 0;
      bar.querySelectorAll<HTMLElement>('.worn-chip').forEach((chip) => {
        const r = chip.getBoundingClientRect();
        const left = r.left - sr.left;
        const right = r.right - sr.left;
        if (right > cx - half && left < cx + half) barBottom = Math.max(barBottom, r.bottom - sr.top);
      });
      if (barBottom <= 0) return setStyle(undefined);
      const r = fitFactor({ hairTop, barBottom, feetY: svgTop + feetLocal, unitPx });
      setStyle(r < 1 ? ({ '--doll-fit': r.toFixed(4), '--doll-origin': `50% ${feetLocal.toFixed(1)}px` } as CSSProperties) : undefined);
    };
    calc();
    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(calc) : null;
    ro?.observe(stage);
    const mq = typeof window.matchMedia === 'function' ? window.matchMedia(MOBILE_QUERY) : null;
    mq?.addEventListener?.('change', calc);
    return () => {
      ro?.disconnect();
      mq?.removeEventListener?.('change', calc);
    };
  }, [stageRef, hairTop, barKey]);
  return style;
}
