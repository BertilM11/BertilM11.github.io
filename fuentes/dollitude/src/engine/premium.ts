import { createRegistry, type AssetMeta, type Registry } from './assets';

/** Recursos premium encontrados en assets-premium/ al compilar (Vite). */
const files = import.meta.glob('../../assets-premium/**/*.{webp,png,avif}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const metas = import.meta.glob('../../assets-premium/**/*.json', { eager: true, import: 'default' }) as Record<string, AssetMeta>;

export const premium: Registry = createRegistry(files, metas);
