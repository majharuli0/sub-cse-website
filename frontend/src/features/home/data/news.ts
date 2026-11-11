import type { HomeNews } from "@/features/home/types"

// The "News and events" section shows items from the Updates lists, which come from Laravel and which
// the /news, /events and /notices pages read too. Only how many of each to show is set here.
export const homeNews: HomeNews = {
  latest: 3,
  upcoming: 3,
  notices: 4,
}
