import { Container } from "@/components/layout/container"
import { JsonLd } from "@/components/shared/json-ld"
import type { Crumb } from "@/components/shared/page-breadcrumbs"
import { updateLinks } from "@/config/site"
import { IupcHero } from "@/features/iupc/components/iupc-hero"
import { IupcInfo } from "@/features/iupc/components/iupc-info"
import { getCachedIupcContent } from "@/api/cached"
import { IupcProvider } from "@/features/iupc/content"
import { eventFonts } from "@/lib/event-fonts"
import { breadcrumbJsonLd, pageJsonLd } from "@/lib/seo/json-ld"
import { buildMetadata } from "@/lib/seo/metadata"
import { cn } from "@/lib/utils"

export const ensureStatic = "navigation"

const path = updateLinks.iupc
const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Updates", path: updateLinks.events },
  { name: "IUPC", path },
]

export async function generateMetadata() {
  const { page } = await getCachedIupcContent()
  return buildMetadata({ title: page.meta.title, description: page.meta.description, path })
}

export default async function IupcPage() {
  const content = await getCachedIupcContent()
  const { page, links: iupcLinks } = content
  const pageCrumbs: Crumb[] = [...crumbs.slice(0, 2), { name: page.meta.title, path }]
  return (
    <IupcProvider content={content}>
      <div className={cn("iupc bg-(--ix-bg) text-(--ix-heading)", eventFonts)}>
        <JsonLd
          data={[
            pageJsonLd({ type: "WebPage", path, title: page.meta.title, description: page.meta.description }),
            breadcrumbJsonLd(pageCrumbs),
          ]}
        />
        <IupcHero
          titleId="iupc-title"
          crumbs={pageCrumbs}
          content={content}
        />
        <IupcInfo />

        <section aria-labelledby="iupc-band-title" className="bg-(--ix-panel) py-11 text-white">
          <Container className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 id="iupc-band-title" className="text-[26px] font-extrabold tracking-[-0.02em] sm:text-[32px]">
                {page.band.title}
              </h2>
              <p className="mt-1.5 text-[#c2cadb]">{page.band.text}</p>
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto">
              {page.registration.open && (
                <a
                  href={iupcLinks.register}
                  className="inline-flex h-[52px] flex-1 items-center justify-center rounded-xl bg-(--ix-amber) px-6 font-semibold text-[#0b1220] transition-colors hover:bg-(--ix-amber-hover) sm:flex-none"
                >
                  Register as coach
                </a>
              )}
              <a
                href={iupcLinks.login}
                className="inline-flex h-[52px] flex-1 items-center justify-center rounded-xl border-[1.5px] border-white/50 px-[22px] font-semibold transition-colors hover:bg-white/8 sm:flex-none"
              >
                Coach login
              </a>
            </div>
          </Container>
        </section>
      </div>
    </IupcProvider>
  )
}
