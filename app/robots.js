export const dynamic = "force-static";

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot",
          "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://powerpageedu.com/sitemap.xml",
    host: "https://powerpageedu.com",
  };
}
