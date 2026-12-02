/**
 * The photo services (Unsplash, Pexels) limit how many searches an app may do per hour. When a
 * limit is reached, website builds wait for it to reset instead of building without photographs.
 * Remembered per worker process; the services reset within the hour.
 */
export const PHOTO_LIMIT = "PHOTO_LIMIT";
const until = new Map<string, number>();

export function markPhotoLimit(provider: "unsplash" | "pexels", minutes = 60) {
  until.set(provider, Date.now() + minutes * 60_000);
}

/** Minutes until the provider can be used again (0: available). */
export function photoLimitMinutes(provider: string) {
  const t = until.get(provider) ?? 0;
  return t > Date.now() ? Math.ceil((t - Date.now()) / 60_000) : 0;
}

export const isPhotoLimitError = (err: unknown) => /hourly limit reached|rate limit reached/i.test((err as Error)?.message ?? "");
