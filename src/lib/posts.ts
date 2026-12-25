import { getCollection } from "astro:content";

export const getPosts = async () =>
  (await getCollection("blog")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
