import type { SiteSettings } from "@/api/settings"
import type { AboutPage, TextLine } from "@/features/about/types"

type Contact = NonNullable<AboutPage["contact"]>

/** The About page's "Contact and visit" rows, filled from Site settings; rows with nothing to show are left out. */
export function contactFromSettings(contact: Contact, settings: SiteSettings): Contact {
  const lines = (...items: (TextLine | null)[]) => items.filter((item): item is TextLine => item !== null)
  const rows: Contact["rows"] = [
    {
      icon: "mail",
      label: "CSE office",
      lines: lines(
        settings.officeEmail ? { text: settings.officeEmail, href: `mailto:${settings.officeEmail}` } : null,
        settings.officePhone ? { text: settings.officePhone } : null
      ),
    },
    {
      icon: "phone",
      label: "Admission hotline",
      lines: lines(
        settings.hotline ? { text: settings.hotline.number, href: settings.hotline.href } : null,
        settings.whatsapp ? { text: `WhatsApp: ${settings.whatsapp.number}`, href: settings.whatsapp.href } : null
      ),
    },
    { icon: "pin", label: "Address", lines: lines(settings.address ? { text: settings.address } : null) },
    { icon: "clock", label: "Office hours", lines: lines(settings.officeHours ? { text: settings.officeHours } : null) },
  ]
  return {
    ...contact,
    rows: rows.filter((row) => row.lines.length > 0),
    directions: { label: contact.directions.label, href: settings.mapsUrl ?? contact.directions.href },
  }
}
