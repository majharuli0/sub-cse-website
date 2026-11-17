import { createElement, type ReactNode } from "react"

const allowed = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
  "code",
  "pre",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "hr",
])
const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }
function decode(value: string) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, key: string) => {
    if (!key.startsWith("#")) return entities[key.toLowerCase()] ?? match
    const point = key[1].toLowerCase() === "x" ? parseInt(key.slice(2), 16) : parseInt(key.slice(1), 10)
    return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : ""
  })
}

/** Render formatted CMS text as whitelisted React elements; HTML attributes never pass through. */
export function cmsTextNodes(html: string): ReactNode[] {
  const root = { tag: "root", children: [] as ReactNode[], href: undefined as string | undefined }
  const stack = [root]
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object|svg|math)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
  for (const token of clean.match(/<[^>]*>|[^<]+/g) ?? []) {
    if (!token.startsWith("<")) {
      stack.at(-1)!.children.push(decode(token))
      continue
    }
    const tag = token.match(/^<\/?\s*([a-z0-9]+)/i)?.[1].toLowerCase()
    if (!tag || !allowed.has(tag)) continue
    if (token.startsWith("</")) {
      const index = stack.findLastIndex((node) => node.tag === tag)
      if (index < 1) continue
      while (stack.length > index) {
        const node = stack.pop()!
        stack
          .at(-1)!
          .children.push(
            createElement(
              node.tag,
              {
                key: stack.at(-1)!.children.length,
                ...(node.href ? { href: node.href, rel: "noopener noreferrer" } : {}),
              },
              ...node.children
            )
          )
      }
    } else {
      const raw = token.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
      const href = decode(raw?.[1] ?? raw?.[2] ?? "")
      const safe =
        /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(href) && !/[\x00-\x20\x7f\\]/.test(href) ? href : undefined
      if (tag === "br" || tag === "hr")
        stack.at(-1)!.children.push(createElement(tag, { key: stack.at(-1)!.children.length }))
      else stack.push({ tag, children: [], href: tag === "a" ? safe : undefined })
    }
  }
  while (stack.length > 1) {
    const node = stack.pop()!
    stack
      .at(-1)!
      .children.push(
        createElement(
          node.tag,
          { key: stack.at(-1)!.children.length, ...(node.href ? { href: node.href, rel: "noopener noreferrer" } : {}) },
          ...node.children
        )
      )
  }
  return root.children
}

export function CmsRichText({
  html,
  fallback,
  className = "",
}: {
  html?: string | null
  fallback?: string
  className?: string
}) {
  return (
    <div
      className={`[&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:pl-4 [&_h2]:text-xl [&_h3]:text-lg [&_h4]:font-semibold [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 ${className}`}
    >
      {html ? cmsTextNodes(html) : fallback}
    </div>
  )
}
