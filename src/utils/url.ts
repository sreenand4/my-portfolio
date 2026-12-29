const base = import.meta.env.BASE_URL.replace(/\/+$/, "");

/** Prefix a root-relative site path with the configured base path. */
export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (base && (path === base || path.startsWith(`${base}/`))) return path;
  return `${base}${path}`;
}
