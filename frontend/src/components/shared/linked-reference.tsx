const linkClass = "break-all text-primary underline-offset-2 hover:underline"

/** Links and DOIs inside a reference. */
const LINKS = /(https?:\/\/[^\s]+|\b10\.\d{4,9}\/[^\s]+)/g

/**
 * A publication reference as entered, with its links and DOI made clickable (the punctuation that
 * ends them stays text). `fallbackHref` adds a "Link" when the reference itself has none.
 */
export function LinkedReference({ text, fallbackHref }: { text: string; fallbackHref?: string }) {
  const parts = text.split(LINKS)
  const extra = parts.length === 1 && fallbackHref

  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return part
        const [, target, trailing] = /^(.*?)([.,;:)\]]*)$/.exec(part) ?? [part, part, ""]
        const href = target.startsWith("http") ? target : `https://doi.org/${target}`
        return (
          <span key={i}>
            <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {target}
            </a>
            {trailing}
          </span>
        )
      })}
      {extra && (
        <>
          {" "}
          <a href={extra} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Link
          </a>
        </>
      )}
    </>
  )
}
