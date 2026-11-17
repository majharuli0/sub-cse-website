import Image from "next/image"
import { Download, Mail, MapPin, Navigation, Phone } from "lucide-react"

import { Reveal } from "@/components/shared/reveal"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { conferencePage, trackTones, type Tone } from "@/features/conference/data/conference"
import { cn } from "@/lib/utils"

import { ConfEyebrow, ConfHeader, ConfSection, ConfTitle, DateTag, solidButton } from "./conference-ui"

type Page = typeof conferencePage

const tone = (t: Tone | null) => (t ? `tone-${t}` : "")

// ── Sections ────────────────────────────────────────────────────────────────

export function ConferenceAbout({ about }: { about: Page["about"] }) {
  return (
    <ConfSection id="about" className="pt-[60px] lg:pt-24">
      <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <ConfEyebrow>{about.eyebrow}</ConfEyebrow>
          <ConfTitle>{about.title}</ConfTitle>
          {about.paragraphs.map((text) => (
            <p key={text} className="mt-[18px] text-lg leading-[1.7] text-(--cf-text)">
              {text}
            </p>
          ))}
        </Reveal>
        <aside aria-label="At a glance">
          <dl className="grid grid-cols-2 gap-3">
            {about.glance.map((item, i) => (
              <Reveal
                key={item.label}
                index={i}
                className={cn(
                  "flex min-h-24 flex-col justify-end gap-1 rounded-[14px] px-5 py-[18px]",
                  item.tone
                    ? cn(tone(item.tone), "bg-(--tone-bg) text-(--tone-ink)")
                    : "bg-(--cf-navy) text-white dark:bg-(--cf-chip)"
                )}
              >
                <dt className="text-[13px] font-semibold tracking-[0.06em] uppercase">{item.label}</dt>
                <dd className="font-(family-name:--font-grotesk) text-lg leading-[1.2] font-bold sm:text-[22px]">
                  {item.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </aside>
      </div>
    </ConfSection>
  )
}

export function ConferenceTracks({ cfp }: { cfp: Page["cfp"] }) {
  return (
    <ConfSection id="cfp" band="alt">
      <ConfHeader
        eyebrow={cfp.eyebrow}
        title={cfp.title}
        subtitle={cfp.subtitle}
        actions={
          cfp.pdf && (
            <a href={cfp.pdf.href} target="_blank" rel="noopener noreferrer" className={solidButton}>
              <Download aria-hidden className="size-4" />
              {cfp.pdf.label}
            </a>
          )
        }
      />
      <ul className="grid gap-4 sm:grid-cols-2 3xl:grid-cols-4">
        {cfp.tracks.map((track, i) => (
          <Reveal
            as="li"
            key={track.title}
            index={i}
            className={cn(
              tone(trackTones[i % trackTones.length]),
              "relative overflow-hidden rounded-2xl border border-(--cf-line) bg-(--cf-card) px-[22px] pt-[22px] pb-6 transition-[translate,box-shadow] duration-300 before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-(--tone) hover:-translate-y-1 hover:shadow-[0_18px_34px_rgb(14_24_56/0.1)]"
            )}
          >
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-(--tone-bg) font-(family-name:--font-code) text-[15px] font-bold text-(--tone-ink)">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 mb-3.5 font-(family-name:--font-grotesk) text-xl leading-[1.25] font-bold tracking-[-0.01em] text-(--cf-heading)">
              {track.title}
            </h3>
            <ul className="flex flex-wrap gap-1.5">
              {track.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full bg-(--cf-chip) px-2.5 py-[5px] text-[13px] leading-[1.3] text-(--cf-text)"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </ConfSection>
  )
}

const dateTones: Tone[] = ["coral", "sun", "mint", "violet"]
const dateDots = ["bg-[#f2643a]", "bg-[#c98a00]", "bg-[#1a8f7a]", "bg-[#7357e8]"]

export function ConferenceDates({ dates }: { dates: Page["dates"] }) {
  const last = dates.items.length + 1
  return (
    <ConfSection id="dates">
      <ConfHeader eyebrow={dates.eyebrow} title={dates.title} subtitle={dates.subtitle} />
      <ol className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.3fr)]">
        {dates.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.label}
            index={i}
            className={cn(
              tone(dateTones[i]),
              "relative flex flex-col gap-1.5 rounded-2xl border border-(--cf-line) bg-(--cf-alt) px-5 py-[22px]",
              // Connector to the next step, in the one-row layout
              "xl:after:absolute xl:after:top-11 xl:after:-right-[15px] xl:after:h-0.5 xl:after:w-4 xl:after:bg-(--cf-dash)"
            )}
          >
            <span
              className={cn(
                "mb-2 flex size-11 items-center justify-center rounded-full font-(family-name:--font-code) font-bold text-white",
                dateDots[i % dateDots.length]
              )}
            >
              {i + 1}
            </span>
            <span className="text-[15px] font-semibold text-(--cf-text)">{item.label}</span>
            <span className="font-(family-name:--font-grotesk) text-[22px] font-bold tracking-[-0.01em] text-(--cf-heading)">
              {item.date}
            </span>
          </Reveal>
        ))}
        <Reveal
          as="li"
          index={dates.items.length}
          className="flex flex-col gap-1.5 rounded-2xl border border-[#0e1838] bg-[#0e1838] px-5 py-[22px] sm:col-span-2 xl:col-span-1 dark:border-(--cf-line) dark:bg-(--cf-navy-2)"
        >
          <span className="mb-2 flex size-11 items-center justify-center rounded-full bg-(--cf-sun) font-(family-name:--font-code) font-bold text-[#0e1838]">
            {last}
          </span>
          <span className="text-[15px] font-semibold text-(--cf-sun)">{dates.conference.label}</span>
          <span className="font-(family-name:--font-grotesk) text-2xl font-bold tracking-[-0.01em] text-white">
            {dates.conference.date}
          </span>
          <span className="text-sm text-(--cf-on-navy)">{dates.conference.place}</span>
        </Reveal>
      </ol>
    </ConfSection>
  )
}

const speakerShapes = [
  "bg-[#f2643a] rounded-[50%_50%_50%_8px]",
  "bg-[#ffc94d] rounded-[8px_50%_50%_50%]",
  "bg-[#1a8f7a] rounded-[50%_8px_50%_50%]",
  "bg-[#7357e8] rounded-[50%_50%_8px_50%]",
]

export function ConferenceSpeakers({ speakers }: { speakers: Page["speakers"] }) {
  return (
    <ConfSection id="speakers" band="navy">
      <ConfHeader light eyebrow={speakers.eyebrow} title={speakers.title} subtitle={speakers.subtitle} />
      <ul className="grid gap-[18px] sm:grid-cols-2 3xl:grid-cols-4">
        {speakers.items.map((speaker, i) => (
          <Reveal
            as="li"
            key={i}
            index={i}
            className="flex flex-col items-start rounded-[18px] border border-white/8 bg-(--cf-navy-2) p-6"
          >
            <span aria-hidden className={cn("mb-[22px] block size-24", speakerShapes[i % speakerShapes.length])} />
            <span className="font-(family-name:--font-code) text-xs tracking-widest text-(--cf-sun) uppercase">
              {speaker.role}
            </span>
            <h3 className="mt-1.5 mb-1 font-(family-name:--font-grotesk) text-[22px] font-bold">{speaker.name}</h3>
            <p className="text-[15px] text-(--cf-on-navy)">{speaker.affiliation}</p>
          </Reveal>
        ))}
      </ul>
    </ConfSection>
  )
}

const dayColors = ["bg-[#c2410c]", "bg-[#1a7f6c]", "bg-[#5b3fd0]"]

export function ConferenceProgram({ program }: { program: Page["program"] }) {
  return (
    <ConfSection id="program" band="alt">
      <ConfHeader eyebrow={program.eyebrow} title={program.title} subtitle={program.subtitle} />
      <div className="grid gap-[18px] lg:grid-cols-3">
        {program.days.map((day, i) => (
          <Reveal
            as="article"
            key={day.label}
            index={i}
            className="overflow-hidden rounded-[18px] border border-(--cf-line) bg-(--cf-card)"
          >
            <h3
              className={cn(
                "flex items-baseline justify-between px-[22px] py-5 text-white",
                dayColors[i % dayColors.length]
              )}
            >
              <span className="font-(family-name:--font-code) text-[13px] tracking-[0.08em] uppercase">
                {day.label}
              </span>
              <b className="font-(family-name:--font-grotesk) text-[22px]">{day.date}</b>
            </h3>
            <ul className="px-[22px] pt-2 pb-[18px]">
              {day.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-dashed border-(--cf-line) py-3 text-base text-(--cf-text) last:border-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </ConfSection>
  )
}

export function ConferenceRegistration({ registration }: { registration: Page["registration"] }) {
  return (
    <ConfSection id="register">
      <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
        <Reveal>
          <ConfEyebrow>{registration.eyebrow}</ConfEyebrow>
          <ConfTitle>{registration.title}</ConfTitle>
          <p className="mt-3 text-[17px] text-(--cf-muted)">{registration.text}</p>
          <div className="mt-7 flex flex-col items-start gap-3.5">
            <DateTag className="bg-[#fff0c7]">{registration.opens}</DateTag>
            {registration.form && (
              <a href={registration.form.href} target="_blank" rel="noopener noreferrer" className={solidButton}>
                {registration.form.label}
              </a>
            )}
          </div>
        </Reveal>
        <Reveal index={1} className="overflow-x-auto rounded-[18px] border border-(--cf-line)">
          <table className="w-full min-w-[420px] border-collapse text-base">
            <thead>
              <tr>
                {registration.columns.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className="bg-[#0e1838] px-5 py-4 text-left text-sm font-semibold text-white dark:bg-(--cf-navy-2)"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-(--cf-card)">
              {registration.fees.map((fee) => (
                <tr
                  key={fee.category}
                  className="border-b border-(--cf-line-soft) transition-colors last:border-0 hover:bg-(--cf-alt)"
                >
                  <th scope="row" className="px-5 py-4 text-left font-semibold text-(--cf-heading)">
                    {fee.category}
                  </th>
                  <td className="px-5 py-4 font-(family-name:--font-code) text-(--cf-text)">{fee.local}</td>
                  <td className="px-5 py-4 font-(family-name:--font-code) text-(--cf-text)">{fee.foreign}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </ConfSection>
  )
}

export function ConferenceVenue({ venue }: { venue: Page["venue"] }) {
  return (
    <ConfSection id="venue" band="alt">
      <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal
          variant="image"
          className="relative aspect-[4/3] overflow-hidden rounded-[24px_24px_24px_80px] lg:rounded-[24px_24px_24px_120px]"
        >
          <Image
            src={venue.image.src}
            alt={venue.image.alt}
            fill
            sizes="(min-width: 861px) 640px, 100vw"
            className="object-cover object-[center_45%]"
          />
        </Reveal>
        <Reveal index={1}>
          <ConfEyebrow>{venue.eyebrow}</ConfEyebrow>
          <ConfTitle>{venue.title}</ConfTitle>
          <p className="mt-4 text-[17px] text-(--cf-text)">{venue.address}</p>
          <p className="mt-4 text-[17px] text-(--cf-text)">{venue.travel}</p>
          <a href={venue.directions} target="_blank" rel="noopener noreferrer" className={cn(solidButton, "mt-6")}>
            <Navigation aria-hidden className="size-4" />
            Get directions
          </a>
        </Reveal>
      </div>
    </ConfSection>
  )
}

export function ConferenceCommittees({ committees }: { committees: Page["committees"] }) {
  return (
    <ConfSection id="committee">
      <ConfHeader eyebrow={committees.eyebrow} title={committees.title} subtitle={committees.subtitle} />
      <div className="grid gap-[18px] lg:grid-cols-3">
        {committees.groups.map((group, i) => (
          <Reveal
            as="article"
            key={group.title}
            index={i}
            className={cn(
              tone(group.tone),
              "rounded-[18px] border border-t-[6px] border-(--cf-line) border-t-(--tone) bg-(--cf-card) p-[26px]"
            )}
          >
            <h3 className="mb-3.5 font-(family-name:--font-grotesk) text-[22px] font-bold text-(--cf-heading)">
              {group.title}
            </h3>
            <dl className="grid gap-3">
              {group.members.map((member, j) => (
                <div key={j}>
                  <dt className="text-[13px] text-(--cf-subtle)">{member.role}</dt>
                  <dd className="mt-0.5 font-semibold text-(--cf-heading)">{member.name}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </ConfSection>
  )
}

const tierBadge = {
  platinum: "bg-[#0e1838] text-white dark:bg-white dark:text-[#0e1838]",
  gold: "bg-[#ffc94d] text-[#4a3300]",
  silver: "bg-[#e3e6ee] text-[#2b3554]",
}

export function ConferenceSponsors({ sponsors }: { sponsors: Page["sponsors"] }) {
  return (
    <ConfSection id="sponsors" band="alt">
      <ConfHeader
        eyebrow={sponsors.eyebrow}
        title={sponsors.title}
        subtitle={sponsors.subtitle}
        actions={
          <a href={sponsors.cta.href} className={solidButton}>
            <Mail aria-hidden className="size-4" />
            {sponsors.cta.label}
          </a>
        }
      />
      {sponsors.tiers.map((tier) => (
        <Reveal
          key={tier.name}
          className="grid items-center gap-3 border-t border-(--cf-line) py-5 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-5"
        >
          <h3>
            <span className={cn("inline-block rounded-full px-3.5 py-1.5 text-sm font-bold", tierBadge[tier.level])}>
              {tier.name}
            </span>
          </h3>
          <ul className={cn("grid grid-cols-2 gap-3.5", tier.logos.length > 3 ? "sm:grid-cols-4" : "sm:grid-cols-3")}>
            {tier.logos.map((logo, i) => (
              <li
                key={i}
                className={cn(
                  "flex items-center justify-center rounded-[14px] border-[1.5px] border-dashed border-(--cf-dash) bg-(--cf-card) text-sm text-(--cf-subtle)",
                  tier.logos.length > 3 ? "h-16" : "h-[88px]"
                )}
              >
                {logo}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ConfSection>
  )
}

export function ConferenceContact({ contact }: { contact: Page["contact"] }) {
  const rows = [
    { icon: Mail, label: "Email", value: contact.email.label, href: contact.email.href, tone: "coral" as const },
    { icon: Phone, label: "Phone", value: contact.phone.label, href: contact.phone.href, tone: "mint" as const },
    { icon: MapPin, label: "Address", value: contact.address, tone: "violet" as const },
  ]

  return (
    <ConfSection id="contact">
      <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <ConfEyebrow>{contact.eyebrow}</ConfEyebrow>
          <ConfTitle>{contact.title}</ConfTitle>
          <ul className="mt-7 grid gap-3">
            {rows.map(({ icon: Icon, ...row }) => {
              const body = (
                <>
                  <span
                    className={cn(
                      tone(row.tone),
                      "grid size-10 shrink-0 place-items-center rounded-xl bg-(--tone-bg) text-(--tone-ink)"
                    )}
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span>
                    <small className="block text-[13px] font-normal text-(--cf-subtle)">{row.label}</small>
                    {row.value}
                  </span>
                </>
              )
              const box = "flex items-start gap-3.5 rounded-[14px] bg-(--cf-alt) p-4 font-medium text-(--cf-heading)"
              return (
                <li key={row.label}>
                  {row.href ? (
                    <a href={row.href} className={cn(box, "transition-colors hover:bg-(--cf-chip-hover)")}>
                      {body}
                    </a>
                  ) : (
                    <div className={box}>{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-5 flex flex-col gap-1 rounded-[14px] border-[1.5px] border-dashed border-(--cf-dash) px-[18px] py-4 text-[15px] text-(--cf-muted)">
            <b className="text-(--cf-heading)">{contact.previous.title}</b>
            <span>{contact.previous.text}</span>
          </div>
        </Reveal>

        <Reveal index={1}>
          <h3 className="mb-3.5 font-(family-name:--font-grotesk) text-2xl font-bold text-(--cf-heading)">
            Frequently asked questions
          </h3>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {contact.faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`} className="border-b border-(--cf-line) not-last:border-b">
                <AccordionTrigger className="min-h-[60px] items-center py-3.5 text-[17px] font-semibold text-(--cf-heading) hover:no-underline **:data-[slot=accordion-trigger-icon]:text-(--cf-eyebrow)">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="max-w-[620px] pb-[18px] text-base text-(--cf-muted)">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </ConfSection>
  )
}
