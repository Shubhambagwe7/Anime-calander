// Fetches the next ~8 days of airing episodes from AniList and writes data/schedule.json
import { writeFile, mkdir } from "node:fs/promises";

const Q = `query($f:Int,$t:Int,$p:Int){Page(page:$p,perPage:50){pageInfo{hasNextPage}airingSchedules(airingAt_greater:$f,airingAt_lesser:$t,sort:TIME){airingAt episode media{id siteUrl format isAdult title{romaji english}coverImage{large}}}}}`;
const now = Math.floor(Date.now() / 1000);
const from = now - 86400, to = now + 8 * 86400;
const items = [];

for (let p = 1; p <= 15; p++) {
  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ query: Q, variables: { f: from, t: to, p } }),
  });
  if (res.status === 429) { await new Promise(r => setTimeout(r, 15000)); p--; continue; }
  if (!res.ok) throw new Error(`AniList error ${res.status}`);
  const { data } = await res.json();
  items.push(...data.Page.airingSchedules);
  if (!data.Page.pageInfo.hasNextPage) break;
  await new Promise(r => setTimeout(r, 800));
}

const clean = items.filter(i => i.media && !i.media.isAdult).map(i => ({
  t: i.airingAt, ep: i.episode, id: i.media.id, url: i.media.siteUrl, fmt: i.media.format,
  title: i.media.title.english || i.media.title.romaji, img: i.media.coverImage.large,
}));

await mkdir("data", { recursive: true });
await writeFile("data/schedule.json", JSON.stringify({ updated: now, items: clean }));
console.log(`Saved ${clean.length} episodes`);
