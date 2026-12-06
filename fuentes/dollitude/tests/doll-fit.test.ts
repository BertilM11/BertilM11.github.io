import { describe, expect, it } from 'vitest';
import { BAR_GAP, MIN_FIT, NORMAL_CROWN, fitFactor } from '../src/components/useDollFit';

// Geometría medida en un celular de 390 × 844: barra hasta 44 px, pies en 349 px,
// 0,3387 px por unidad del lienzo.
const phone = { barBottom: 44, feetY: 349, unitPx: 0.3387 };

describe('encuadre móvil según la altura del peinado', () => {
  it('no cambia el tamaño con peinados normales ni sin medir', () => {
    expect(fitFactor({ ...phone, hairTop: null })).toBe(1);
    expect(fitFactor({ ...phone, hairTop: 60.2 })).toBe(1); // rizos
    expect(fitFactor({ ...phone, hairTop: 66.2 })).toBe(1); // ondas
    expect(fitFactor({ ...phone, hairTop: NORMAL_CROWN })).toBe(1);
  });

  it('reduce los peinados altos para que queden por debajo de la barra', () => {
    for (const hairTop of [33.5, 3.5]) {
      const r = fitFactor({ ...phone, hairTop });
      expect(r).toBeLessThan(1);
      expect(r).toBeGreaterThanOrEqual(MIN_FIT);
      // con origen en los pies, el punto más alto queda bajo la barra
      const topPx = phone.feetY - r * (1000 - hairTop) * phone.unitPx;
      expect(topPx).toBeGreaterThanOrEqual(phone.barBottom + BAR_GAP - 0.01);
    }
  });

  it('nunca reduce por debajo del mínimo', () => {
    expect(fitFactor({ barBottom: 300, feetY: 349, unitPx: 0.3387, hairTop: 0 })).toBe(MIN_FIT);
  });

  it('no amplía la muñeca si ya hay espacio de sobra', () => {
    expect(fitFactor({ barBottom: 0, feetY: 900, unitPx: 0.3, hairTop: 10 })).toBe(1);
  });
});
