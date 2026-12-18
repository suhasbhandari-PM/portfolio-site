// Helpers shared by pages.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path inside the site, respecting the GitHub Pages base path. */
export const url = (p = '') => `${base}/${p.replace(/^\//, '')}`;


export const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;
