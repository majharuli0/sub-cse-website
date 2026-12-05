import { Quote } from "lucide-react"

import { Eyebrow } from "@/components/shared/eyebrow"
import { Reveal } from "@/components/shared/reveal"
import { AnchorSection, sectionTitle } from "@/components/shared/section"
import { featureBody, MediaFrame } from "@/features/about/components/feature-split"
import type { AboutPage } from "@/features/about/types"
import type { AdmissionPage } from "@/features/admission/types"
import { cn } from "@/lib/utils"

type ChairmanWelcomeProps = {
  id: string
  welcome: AdmissionPage["welcome"]
  /** The chairman's message from Admin → About. Its text is shown once it has some. */
  chairman?: AboutPage["chairman"]
}

/**
 * The first section of the admission page: a video (or the chairman's photo) beside the chairman's welcome.
 * Until the chairman's message has text, the department's own welcome shows instead, and the chairman's
 * name captions the photo rather than signing words that aren't theirs.
 */
export function ChairmanWelcome({ id, welcome, chairman }: ChairmanWelcomeProps) {
  const quote = chairman?.quote
  const photo = chairman?.photo ?? welcome.photo
  const person = chairman?.name ? { name: chairman.name, role: chairman.role } : undefined

  return (
    <AnchorSection id={id} aria-labelledby={`${id}-heading`}>
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-surface-2 p-5 sm:p-8 lg:p-10">
        <Quote
          aria-hidden
          className="pointer-events-none absolute -top-4 right-6 size-40 rotate-180 text-heading/[0.04] dark:text-white/[0.05]"
          strokeWidth={1.2}
        />

        <div
          className={cn(
            "relative grid items-center gap-7 lg:gap-12",
            welcome.video ? "lg:grid-cols-2" : "lg:grid-cols-[300px_minmax(0,1fr)]"
          )}
        >
          {welcome.video ? (
            <Reveal className="relative aspect-video overflow-hidden rounded-[14px] bg-panel shadow-card">
              <iframe
                src={welcome.video.src}
                title={welcome.video.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            </Reveal>
          ) : (
            <figure className="w-full max-w-[300px]">
              <MediaFrame
                media={photo}
                className="aspect-[4/5] w-full"
                placeholderClassName="min-h-[340px]"
                sizes="300px"
              />
              {!quote && person && (
                <figcaption className="mt-3 flex flex-col">
                  <b className="text-[15px] font-semibold text-heading">{person.name}</b>
                  <span className="text-[13px] text-muted-foreground">{person.role}</span>
                </figcaption>
              )}
            </figure>
          )}

          <Reveal index={1}>
            {quote ? (
              <>
                <Eyebrow className="mb-3.5">{welcome.eyebrow}</Eyebrow>
                <blockquote>
                  <h2 id={`${id}-heading`} className="text-xl leading-[1.55] font-medium text-heading sm:text-2xl">
                    &ldquo;{quote}&rdquo;
                  </h2>
                  {chairman.paragraphs.map((paragraph) => (
                    <p key={paragraph} className={featureBody}>
                      {paragraph}
                    </p>
                  ))}
                </blockquote>
                {person && (
                  <p className="mt-6 flex flex-col border-t border-line pt-4">
                    <b className="text-[17px] font-semibold text-heading">{person.name}</b>
                    <span className="text-sm text-muted-foreground">{person.role}</span>
                  </p>
                )}
              </>
            ) : (
              <>
                <Eyebrow className="mb-3.5">{welcome.fallbackEyebrow}</Eyebrow>
                <h2 id={`${id}-heading`} className={sectionTitle}>
                  {welcome.title}
                </h2>
                {welcome.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={featureBody}>
                    {paragraph}
                  </p>
                ))}
              </>
            )}
          </Reveal>
        </div>
      </div>
    </AnchorSection>
  )
}
