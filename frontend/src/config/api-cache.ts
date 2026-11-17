/** One server-side environment setting controls every API-backed page and fallback. */
export function apiCacheLife(value = process.env.API_CACHE_REVALIDATE_SECONDS) {
  const input = value?.trim() || "1"
  const revalidate = Number(input)
  if (!/^\d+$/.test(input) || revalidate < 1 || !Number.isSafeInteger(revalidate * 2)) {
    throw new Error("API_CACHE_REVALIDATE_SECONDS must be a positive whole number of seconds.")
  }

  return {
    // Keep static navigation compatible with Next.js's minimum timings.
    stale: 30,
    revalidate,
    expire: Math.max(300, revalidate * 2),
  }
}
