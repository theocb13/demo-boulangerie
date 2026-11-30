import type { MetadataRoute } from "next";
import { bakery } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: bakery.url, changeFrequency: "monthly", priority: 1 },
    { url: `${bakery.url}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
