import { afterEach, expect, test } from "bun:test"

import { getAlumni, getHomeAlumni } from "../src/api/alumni.ts"
import api from "../src/api/axios.ts"
import { ENDPOINTS } from "../src/api/endpoints.ts"

const originalAdapter = api.defaults.adapter
afterEach(() => {
  api.defaults.adapter = originalAdapter
})

function respond(config, data, lastPage = 1) {
  return {
    config,
    status: 200,
    statusText: "OK",
    headers: {},
    data: { data, meta: { pagination: { last_page: lastPage } } },
  }
}

function alumnus(slug, country = "USA") {
  return {
    content: {
      slug,
      name: "Dr. Jane Doe, Ph.D.",
      position: "Engineer",
      employer: "Example",
      country,
      batch: "2nd batch",
    },
    extra: { media: { employer_logo: { url: "https://example.test/logo.png" } } },
  }
}

test("directory follows every page and maps card fields and unique nonempty countries", async () => {
  const pages = []
  api.defaults.adapter = async (config) => {
    expect(config.url).toBe(ENDPOINTS.ALUMNI)
    expect(config.params.per_page).toBe(100)
    pages.push(config.params.page)
    return respond(
      config,
      config.params.page === 1 ? [alumnus("one"), alumnus("two")] : [alumnus("three", " Japan ")],
      2
    )
  }

  const { alumni, countries } = await getAlumni()
  expect(pages).toEqual([1, 2])
  expect(alumni.map((person) => person.id)).toEqual(["one", "two", "three"])
  expect(alumni[0]).toEqual({
    id: "one",
    name: "Dr. Jane Doe, Ph.D.",
    initials: "JD",
    role: "Engineer",
    company: "Example",
    location: "USA",
    batch: "2nd",
    logo: "https://example.test/logo.png",
  })
  expect(countries).toEqual([
    { value: "USA", label: "USA" },
    { value: "Japan", label: "Japan" },
  ])
})

test("missing optional fields stay empty without invented logos or countries", async () => {
  api.defaults.adapter = async (config) =>
    respond(config, [
      { content: { slug: "one", name: "Jane", position: null, employer: null, country: null, batch: null }, extra: {} },
    ])
  const { alumni, countries } = await getAlumni()
  expect(alumni[0]).toEqual({
    id: "one",
    name: "Jane",
    initials: "J",
    role: "",
    company: "",
    location: "",
    batch: "",
    logo: undefined,
  })
  expect(countries).toEqual([])
})

test("a successful empty directory stays empty", async () => {
  api.defaults.adapter = async (config) => respond(config, [])
  expect(await getAlumni()).toEqual({ alumni: [], countries: [] })
})

test("homepage follows selection pagination and order, skipping unavailable and duplicate alumni", async () => {
  const people = [{ id: "one" }, { id: "two" }]
  api.defaults.adapter = async (config) => {
    expect(config.url).toBe(ENDPOINTS.HOME_ALUMNI)
    const slugs = config.params.page === 1 ? ["two", "missing"] : ["one", "two"]
    return respond(
      config,
      [...slugs.map((slug) => ({ content: { type: "alumni", slug } })), { content: { type: "person", slug: "one" } }],
      2
    )
  }
  expect(await getHomeAlumni(people)).toEqual([people[1], people[0]])
})

test("empty or unpublished homepage selections do not populate a carousel", async () => {
  api.defaults.adapter = async (config) => respond(config, [])
  expect(await getHomeAlumni([{ id: "one" }])).toEqual([])
  api.defaults.adapter = async () => {
    throw { response: { status: 404 } }
  }
  expect(await getHomeAlumni([{ id: "one" }])).toEqual([])
})

test("API failures propagate to the cache layer for fallback handling", async () => {
  api.defaults.adapter = async () => {
    throw { response: { status: 503 } }
  }
  await expect(getAlumni()).rejects.toMatchObject({ status: 503 })
  await expect(getHomeAlumni([])).rejects.toMatchObject({ status: 503 })
})
