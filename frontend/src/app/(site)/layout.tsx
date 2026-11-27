import { BackToTop } from "@/components/layout/back-to-top"
import { ScrollToTop } from "@/components/layout/scroll-to-top"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { getCachedSiteSettings } from "@/api/cached"
import { MotionProvider } from "@/components/providers/motion-provider"
import { QueryProvider } from "@/components/providers/query-provider"
import { SmoothScroll } from "@/components/providers/smooth-scroll"
import { JsonLd } from "@/components/shared/json-ld"
import { organizationJsonLd } from "@/lib/seo/json-ld"

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getCachedSiteSettings()
  return (
    <QueryProvider>
      <MotionProvider>
        <SmoothScroll />
        <ScrollToTop />
        <JsonLd data={organizationJsonLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader settings={settings} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <BackToTop />
      </MotionProvider>
    </QueryProvider>
  )
}
