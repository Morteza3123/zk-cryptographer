import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { publishedPosts } from "../lib/blog";
import { blogDescription } from "../content/site-data/blog";

export const GET: APIRoute = async (context) => {
  const sorted = (await publishedPosts()).filter((p) => !p.data.unlisted);

  return rss({
    title: "ZK Cryptographer Blog",
    description: blogDescription,
    site: context.site!,
    items: sorted.map((post) => ({
      title: post.data.title,
      description: post.data.excerpt,
      pubDate: post.data.date,
      categories: post.data.format ? [post.data.category, post.data.format] : [post.data.category],
      link: `/blog/${post.slug}/`,
    })),
    customData: `<language>en-us</language>`,
  });
};
