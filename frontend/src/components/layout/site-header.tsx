import { Container } from "@/components/layout/container"
import { MegaMenu } from "@/components/layout/mega-menu"
import { MobileNav } from "@/components/layout/mobile-nav"
import { StickyHeader } from "@/components/layout/sticky-header"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Brand } from "@/components/shared/brand"
import { SmartLink } from "@/components/shared/smart-link"
import { Button } from "@/components/ui/button"
import type { SiteSettings } from "@/api/settings"
import { eventPromos, links, mainNav, utilityLinks } from "@/config/site"

const mobileNavItems = mainNav.map((item) => ({
  label: item.label,
  href: item.href,
  links: item.menu?.items.map(({ title, href }) => ({ title, href })),
}))

/** The hotline in the utility bar follows Site settings; the other utility links are fixed. */
function utilityGroups(settings: SiteSettings) {
  const right = utilityLinks.right.filter((link) => link.href !== links.hotline)
  return {
    left: utilityLinks.left,
    right: settings.hotline ? [{ label: settings.hotline.label, href: settings.hotline.href }, ...right] : right,
  }
}

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  return (
    <StickyHeader>
      {/* Utility bar */}
      <div className="hidden border-b border-line bg-surface text-sm text-muted-foreground sm:block">
        <Container className="flex h-11 items-center justify-between">
          {Object.entries(utilityGroups(settings)).map(([side, group]) => (
            <ul key={side} className="flex gap-[22px]">
              {group.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className="hover:text-heading hover:underline">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          ))}
        </Container>
      </div>

      {/* Main row */}
      <Container className="flex h-[68px] items-center justify-between gap-2.5 sm:h-20 sm:gap-6">
        <Brand />
        <MegaMenu />
        <div className="flex items-center gap-2.5">
          <ThemeToggle className="hidden 2xl:grid" />
          <Button asChild variant="brand" size="brand" className="hidden md:inline-flex">
            <SmartLink href={links.admission}>Apply now</SmartLink>
          </Button>
          <MobileNav items={mobileNavItems} promos={eventPromos} settings={settings} />
        </div>
      </Container>
    </StickyHeader>
  )
}
