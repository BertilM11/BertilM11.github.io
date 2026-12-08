import { createRegistry, layeredRegistry, type AssetMeta, type Registry } from './assets';

/** Recursos premium encontrados en assets-premium/ al compilar (Vite). Son los originales aprobados. */
const files = import.meta.glob('../../assets-premium/**/*.{webp,png,avif}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const metas = import.meta.glob('../../assets-premium/**/*.json', { eager: true, import: 'default' }) as Record<string, AssetMeta>;

/** Recursos DERIVADOS (scripts/derive-assets.mjs): recortados, escalados o prerenderizados. */
const dFiles = import.meta.glob('../../assets-derived/**/*.{webp,png,avif}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const dMetas = import.meta.glob(['../../assets-derived/**/*.json', '!../../assets-derived/MANIFEST.json'], { eager: true, import: 'default' }) as Record<string, AssetMeta>;
const pick = <T,>(o: Record<string, T>, dir: string) => Object.fromEntries(Object.entries(o).filter(([p]) => p.includes(`/assets-derived/${dir}/`)));

/** Originales: lo que usa el perfil de escritorio, sin ningún cambio de calidad. */
export const original: Registry = createRegistry(files, metas);
/** Miniaturas de prendas y muñecas de la portada: ligeras en todos los perfiles. */
const extras = createRegistry({ ...pick(dFiles, 'thumbs'), ...pick(dFiles, 'splash') }, {}, 'assets-derived');
const light = createRegistry(pick(dFiles, 'm'), pick(dMetas, 'm'), 'assets-derived/m');
const faceCrop = createRegistry(pick(dFiles, 'face'), pick(dMetas, 'face'), 'assets-derived/face');
const handsCrop = createRegistry(pick(dFiles, 'hands'), pick(dMetas, 'hands'), 'assets-derived/hands');

/**
 * Perfil de calidad. «movil» en pantallas táctiles (iPhone, iPad, Android): WebKit en iOS
 * cierra la pestaña si las imágenes decodificadas superan su límite de memoria, y cada
 * capa original de 1600 × 4000 ocupa 24,4 MiB en RGBA. «escritorio» conserva los originales.
 * Se puede forzar con `?perfil=movil` o `?perfil=escritorio` (pruebas).
 */
export type Profile = 'movil' | 'escritorio';
export function detectProfile(): Profile {
  if (typeof window === 'undefined') return 'escritorio';
  const forced = new URLSearchParams(window.location.search).get('perfil');
  if (forced === 'movil' || forced === 'escritorio') return forced;
  const ua = navigator.userAgent || '';
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const ipadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return coarse || ipadOS || /iPhone|iPad|iPod|Android/i.test(ua) ? 'movil' : 'escritorio';
}
export const PROFILE: Profile = detectProfile();

/** Nivel de detalle que pide cada muñeca. */
export type Detail = 'auto' | 'close' | 'thumb';

const desktop = layeredRegistry(extras, original);
const mobile = layeredRegistry(extras, light, original);
const thumbs = layeredRegistry(extras, light, original);
const mobileFace = layeredRegistry(extras, faceCrop, light, original);
const mobileHands = layeredRegistry(extras, handsCrop, light, original);

/** Registro que corresponde a una vista y a un nivel de detalle en el perfil actual. */
export function registryFor(view: string, detail: Detail = 'auto', profile: Profile = PROFILE): Registry {
  if (detail === 'thumb') return thumbs;
  if (profile === 'escritorio') return desktop;
  if (detail === 'close') return view === 'hands' ? mobileHands : view === 'face' ? mobileFace : mobile;
  return mobile;
}

/** Registro por defecto (perfil actual, detalle automático). Las miniaturas y la portada usan derivados ligeros. */
export const premium: Registry = PROFILE === 'escritorio' ? desktop : mobile;
