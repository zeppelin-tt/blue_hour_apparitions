/** Resolves a public-folder path relative to Vite's configured base URL. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const asset = (path: string): string =>
  `${base}/${path.replace(/^\//, '')}`;
