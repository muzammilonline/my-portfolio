import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getBuildDate } from "@/lib/build-time";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [{ url: site.url, lastModified: await getBuildDate(), changeFrequency: "monthly", priority: 1 }];
}
