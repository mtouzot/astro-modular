
/**
 * Add the Astro base path to internal URLs.
 * Works locally and on GitHub Pages.
 */
export function siteUrl(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

  // Keep external URLs, anchors and special protocols unchanged.
  if (
    /^(https?:)?\/\//i.test(path) ||
    /^(mailto:|tel:|data:|javascript:)/i.test(path) ||
    path.startsWith("#")
  ) {
    return path;
  }

  const cleanPath = path.replace(/^\/+/, "");
  const cleanBase = base.replace(/^\/+/, "");

  // Avoid adding the base twice.
  if (
    cleanBase &&
    (cleanPath === cleanBase || cleanPath.startsWith(`${cleanBase}/`))
  ) {
    return `/${cleanPath}`;
  }

  return `${base}/${cleanPath}`;
}
