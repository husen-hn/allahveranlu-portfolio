import type { APIRoute } from "astro";

/**
 * AI / LLM crawlers we explicitly welcome.
 * `User-agent: *` already allows them, but listing them documents intent and
 * keeps the site readable by answer engines such as ChatGPT, Claude,
 * Perplexity, Gemini, Copilot and common dataset crawlers.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "cohere-ai",
  "meta-externalagent",
  "Amazonbot",
  "DuckAssistBot",
];

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://allahveranlu.ir");
  const sitemap = new URL(`${import.meta.env.BASE_URL}sitemap-index.xml`, origin);
  const llms = new URL(`${import.meta.env.BASE_URL}llms.txt`, origin);

  const aiRules = AI_CRAWLERS.map(
    (bot) => `User-agent: ${bot}\nAllow: /\n`
  ).join("\n");

  const body = [
    "# robots.txt for allahveranlu.ir",
    "",
    "User-agent: *",
    "Allow: /",
    "",
    `# AI crawlers are welcome. Machine-readable summary: ${llms}`,
    aiRules.trim(),
    "",
    `Sitemap: ${sitemap}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
