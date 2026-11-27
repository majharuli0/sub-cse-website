import { revalidateTag } from "next/cache"

import { CACHE_TAGS } from "@/api/cached"

/**
 * Laravel calls this once after an admin save, so the pages that show the changed content update right away:
 *   POST /api/revalidate   header x-revalidate-secret: <secret>   body {"tags":["news","people"]}  (or {"tag":"news"})
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ message: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json().catch(() => ({}))
  const requested: unknown[] = Array.isArray(body.tags) ? body.tags : [body.tag]
  const known: string[] = Object.values(CACHE_TAGS)
  const tags = [...new Set(requested)].filter((tag): tag is string => typeof tag === "string" && known.includes(tag))
  if (tags.length === 0 || tags.length !== new Set(requested).size) {
    return Response.json({ message: "Unknown tag" }, { status: 400 })
  }

  for (const tag of tags) revalidateTag(tag, { expire: 0 })
  return Response.json({ revalidated: tags })
}
