import { useCallback, useRef, type PointerEvent as RPE } from 'react';

/**
 * Selección por toque/clic o arrastre hasta la zona `[data-dropzone]`.
 * En táctil, el arrastre solo empieza con movimiento horizontal o tras una
 * pausa breve, para que el desplazamiento vertical de la lista siga funcionando.
 */
export function useDragDrop(onDrop: (id: string) => void, onTap: (id: string) => void) {
  const st = useRef<{ id: string; x: number; y: number; t: number; dragging: boolean; ghost?: HTMLElement; src: HTMLElement; type: string } | null>(null);

  const cleanup = () => {
    st.current?.ghost?.remove();
    document.querySelectorAll('.drop-hot').forEach((el) => el.classList.remove('drop-hot'));
    st.current = null;
  };

  const zoneAt = (x: number, y: number) => document.elementFromPoint(x, y)?.closest('[data-dropzone]');

  const bind = useCallback(
    (id: string) => ({
      onPointerDown: (e: RPE<HTMLElement>) => {
        if (e.button && e.button !== 0) return;
        st.current = { id, x: e.clientX, y: e.clientY, t: performance.now(), dragging: false, src: e.currentTarget, type: e.pointerType };
      },
      onPointerMove: (e: RPE<HTMLElement>) => {
        const s = st.current;
        if (!s || s.id !== id) return;
        const dx = e.clientX - s.x;
        const dy = e.clientY - s.y;
        if (!s.dragging) {
          const dist = Math.hypot(dx, dy);
          const horizontal = Math.abs(dx) > Math.abs(dy) * 1.2;
          const held = performance.now() - s.t > 260;
          if (dist > 10 && (s.type === 'mouse' || horizontal || held)) {
            s.dragging = true;
            s.src.setPointerCapture(e.pointerId);
            const ghost = s.src.cloneNode(true) as HTMLElement;
            ghost.className = 'drag-ghost';
            document.body.appendChild(ghost);
            s.ghost = ghost;
          } else if (dist > 10) {
            st.current = null; // es un desplazamiento de la lista
            return;
          }
        }
        if (s.dragging && s.ghost) {
          s.ghost.style.transform = `translate(${e.clientX - 45}px, ${e.clientY - 45}px)`;
          const z = zoneAt(e.clientX, e.clientY);
          document.querySelectorAll('[data-dropzone]').forEach((el) => el.classList.toggle('drop-hot', el === z));
        }
      },
      onPointerUp: (e: RPE<HTMLElement>) => {
        const s = st.current;
        if (!s || s.id !== id) return cleanup();
        if (s.dragging) {
          s.ghost?.remove();
          if (zoneAt(e.clientX, e.clientY)) onDrop(id);
        } else onTap(id);
        cleanup();
      },
      onPointerCancel: cleanup,
      style: { touchAction: 'pan-y' as const },
    }),
    [onDrop, onTap],
  );
  return bind;
}
