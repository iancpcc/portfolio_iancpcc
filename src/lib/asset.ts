/** Prefija rutas de /public con el basePath (necesario en GitHub Pages). */
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path.startsWith("/") ? path : `/${path}`}`;
