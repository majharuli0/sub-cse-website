import api from "@/api/axios"
import { ENDPOINTS } from "@/api/endpoints"
import { admissionCta, contact, links, socials } from "@/config/site"

/** Site-wide contact details, social links and admission banner (Admin → Site settings). Empty fields are null. */
export type SiteSettings = {
  address: string | null
  officeHours: string | null
  hotline: { number: string; label: string; href: string } | null
  email: string | null
  officeEmail: string | null
  officePhone: string | null
  mapsUrl: string | null
  whatsapp: { number: string; href: string } | null
  /** The online application form (Admin → Site settings). Not shown on the site at the moment. */
  applyUrl: string
  socials: { facebook: string | null; linkedin: string | null; youtube: string | null; instagram: string | null }
  banner: { visible: boolean; title: string; subtitle: string }
}

type ApiSettings = {
  address: string | null
  office_hours: string | null
  hotline: string | null
  hotline_url: string | null
  whatsapp: string | null
  whatsapp_url: string | null
  office_phone: string | null
  office_email: string | null
  general_email: string | null
  maps_url: string | null
  apply_url: string | null
  facebook_url: string | null
  linkedin_url: string | null
  youtube_url: string | null
  instagram_url: string | null
  admission_banner_visible: boolean
  admission_title: string | null
  admission_subtitle: string | null
}

const text = (value: string | null | undefined) => (value && value.trim() ? value.trim() : null)

/** What the website showed from its own code; used only when the API cannot be reached. */
export const staticSiteSettings: SiteSettings = {
  address: contact.address,
  officeHours: null,
  hotline: { number: "16665", label: contact.hotline.label, href: links.hotline },
  email: contact.email,
  officeEmail: contact.officeEmail,
  officePhone: contact.officePhone,
  mapsUrl: contact.mapsUrl,
  whatsapp: contact.whatsapp,
  applyUrl: links.apply,
  socials,
  banner: { visible: true, title: admissionCta.title, subtitle: admissionCta.subtitle },
}

export function toSiteSettings(data: ApiSettings): SiteSettings {
  const hotline = text(data.hotline)
  const whatsapp = text(data.whatsapp)
  return {
    address: text(data.address),
    officeHours: text(data.office_hours),
    hotline:
      hotline && data.hotline_url ? { number: hotline, label: `Hotline ${hotline}`, href: data.hotline_url } : null,
    email: text(data.general_email),
    officeEmail: text(data.office_email),
    officePhone: text(data.office_phone),
    mapsUrl: data.maps_url,
    whatsapp: whatsapp && data.whatsapp_url ? { number: whatsapp, href: data.whatsapp_url } : null,
    applyUrl: data.apply_url ?? links.apply,
    socials: {
      facebook: data.facebook_url,
      linkedin: data.linkedin_url,
      youtube: data.youtube_url,
      instagram: data.instagram_url,
    },
    banner: {
      visible: data.admission_banner_visible,
      title: text(data.admission_title) ?? admissionCta.title,
      subtitle: text(data.admission_subtitle) ?? "",
    },
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const response = await api.get<{ data: ApiSettings }>(ENDPOINTS.SETTINGS)
  return toSiteSettings(response.data.data)
}
