// Base path for raw URLs (images, service worker, manifest). Next's own links and routes handle it themselves.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (p: string) => `${BASE}${p}`;
