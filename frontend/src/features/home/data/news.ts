import type { HomeNews } from "@/features/home/types"

// The "News and events" section shows items from the Updates lists (features/updates/data): one list
// each of stories, events and notices, which the /news, /events and /notices pages read too.
export const homeNews: HomeNews = {
  featured: "innovation-hub-2026",
  latest: [{ story: "prism-ai-2026" }, { event: "iupc-2026" }, { story: "tech-carnival-2-6" }],
  upcoming: 3,
  notices: ["spring-2027-admission", "iupc-2026-registration", "mygov-certificate-verification", "alumni-survey"],
}
