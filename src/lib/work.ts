import { getCollection, type CollectionEntry } from "astro:content";

export type Work = CollectionEntry<"work">;

/** All case studies in their set `order`; any without one follow, newest first. */
export async function getWork(): Promise<Work[]> {
  const rank = (w: Work) => w.data.order ?? Number.POSITIVE_INFINITY;
  return (await getCollection("work")).sort(
    (a, b) => rank(a) - rank(b) || b.data.date.valueOf() - a.data.date.valueOf(),
  );
}

/** "Salla · Developer platform & App Store": who it was for and what it is. */
export const metaLine = (w: Work) => `${w.data.client} · ${w.data.product}`;
