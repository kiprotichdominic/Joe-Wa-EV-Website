import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

const routes = ["", "/lease-a-vehicle", "/lease-to-own", "/invest", "/how-it-works", "/about", "/contact", "/faq", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/lease-a-vehicle" || path === "/invest" ? 0.9 : 0.6,
  }));
}
