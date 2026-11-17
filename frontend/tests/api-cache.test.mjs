import { expect, test } from "bun:test"

import { apiCacheLife } from "../src/config/api-cache.ts"

test("demo defaults keep one-second refreshes and valid static navigation timings", () => {
  expect(apiCacheLife("")).toEqual({ stale: 30, revalidate: 1, expire: 300 })
})

test("one setting updates the refresh interval and extends expiry automatically", () => {
  expect(apiCacheLife("3600")).toEqual({ stale: 30, revalidate: 3600, expire: 7200 })
  expect(apiCacheLife(" 10 ")).toEqual({ stale: 30, revalidate: 10, expire: 300 })
})

test("invalid intervals fail clearly instead of silently keeping stale content", () => {
  for (const value of ["0", "-1", "1.5", "abc", "Infinity", "9007199254740991"]) {
    expect(() => apiCacheLife(value)).toThrow("API_CACHE_REVALIDATE_SECONDS")
  }
})
