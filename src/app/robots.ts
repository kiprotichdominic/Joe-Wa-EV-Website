import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Crawlers that collect content to train AI models. AI search bots (OAI-SearchBot, ChatGPT-User,
// PerplexityBot) are deliberately not listed, so the site can still be found through AI search.
const aiTrainingBots = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "Meta-ExternalAgent",
  "Amazonbot",
  "cohere-ai",
  "Diffbot",
  "omgili",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: aiTrainingBots, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/api/", "/launch-questions"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
