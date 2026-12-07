/**
 * Visibilidad del esmalte según la intensidad (0–1). Se aplica por igual al color base
 * y al diseño: 0 % = uña natural, 50 % = diseño parcialmente visible, 100 % = diseño completo.
 */
export function nailStrength(intensity: number): number {
  return Math.max(0, Math.min(1, intensity));
}
