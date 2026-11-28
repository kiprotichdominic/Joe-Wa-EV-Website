import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

const routes = ["", "/drive", "/rent-to-own", "/invest", "/how-it-works", "/about", "/contact", "/faq", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/drive" || path === "/invest" ? 0.9 : 0.6,
  }));
}
