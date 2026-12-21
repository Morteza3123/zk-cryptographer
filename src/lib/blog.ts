import { getCollection } from "astro:content";

export const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export async function publishedPosts() {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  // Editors can order a same-day collection without inventing publication times.
  return posts.sort((a, b) =>
    b.data.date.valueOf() - a.data.date.valueOf() ||
    a.data.order - b.data.order ||
    a.slug.localeCompare(b.slug)
  );
}
