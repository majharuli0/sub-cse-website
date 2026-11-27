/**
 * Text in [square brackets] marks content the department has not confirmed yet ("[Year]", "[Speaker name]").
 * It must never reach visitors, so page data passes through `withoutPlaceholders` before it is shown:
 *
 * - a string with a placeholder at its end ("Hosted by CSE. [One line on the theme.]") keeps the rest;
 * - a string with a placeholder anywhere else ("Up to [6] pages", "[Name], Vice Chancellor") becomes empty;
 * - an object in a list is left out when any of its texts was a placeholder (a speaker without a name, a
 *   date without a date), and a string in a list is left out when it becomes empty.
 */
const BRACKET = /\[[^\]\n]*[A-Za-z0-9][^\]\n]*\]/
const TRAILING = /\s*(\[[^\]\n]*\][\s.,;:!?]*)+$/

/** The text without placeholders, or null when what is left would read wrong. */
function cleanText(text: string): string | null {
  if (!BRACKET.test(text)) return text
  const rest = text.replace(TRAILING, "").replace(/[\s,;:]+$/, "")
  if (!rest || BRACKET.test(rest)) return null
  return /[.!?]$/.test(text.trim()) && !/[.!?]$/.test(rest) ? `${rest}.` : rest
}

export const hasPlaceholder = (text: string) => BRACKET.test(text)

function clean(value: unknown): { value: unknown; dropped: boolean } {
  if (typeof value === "string") {
    const text = cleanText(value)
    return text === null ? { value: "", dropped: true } : { value: text, dropped: false }
  }
  if (Array.isArray(value)) {
    const items: unknown[] = []
    for (const item of value) {
      const result = clean(item)
      if (result.dropped || (typeof result.value === "string" && result.value === "" && item !== "")) continue
      items.push(result.value)
    }
    return { value: items, dropped: false }
  }
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    let dropped = false
    const entries = Object.entries(value).map(([key, entry]) => {
      const result = clean(entry)
      if (result.dropped && typeof entry === "string") dropped = true
      return [key, result.value]
    })
    // Only a small item (texts and numbers only, such as a speaker or a date) is left out; a larger record
    // (a lab, an edition) keeps its other content and just loses the unconfirmed text.
    const small = Object.values(value).every(
      (entry) => entry === null || ["string", "number", "boolean"].includes(typeof entry)
    )
    return { value: Object.fromEntries(entries), dropped: dropped && small }
  }
  return { value, dropped: false }
}

/** Page data with every unconfirmed [placeholder] removed (see above). */
export function withoutPlaceholders<T>(data: T): T {
  return clean(data).value as T
}
