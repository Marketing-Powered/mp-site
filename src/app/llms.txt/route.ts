import { indexableRoutes } from "@/lib/links";
import { SITE_URL } from "@/lib/site";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

export const dynamic = "force-static";

/* llms.txt (https://llmstxt.org): a markdown map of the site for AI systems.
   Generated from the same canonical route registry as the sitemap so the two
   never drift. */

const SECTION_LABELS: [string, string][] = [
  ["services", "Services"],
  ["cards", "Powered Cards"],
  ["ai-edge", "AI Edge"],
  ["who-we-help", "Who We Help"],
  ["resources", "Resources & Guides"],
  ["research", "Research"],
  ["tools", "Free Tools"],
  ["problems", "Problems We Solve"],
  ["results", "Results"],
  ["media", "Media"],
  ["company", "Company"],
  ["get-started", "Get Started"],
  ["legal", "Legal"],
];

function titleize(route: string): string {
  const seg = route.split("/").filter(Boolean).pop() || "Home";
  return seg
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bAi\b/g, "AI")
    .replace(/\bSeo\b/g, "SEO")
    .replace(/\bLlm\b/g, "LLM")
    .replace(/\bPpc\b/g, "PPC")
    .replace(/\bCro\b/g, "CRO")
    .replace(/\bB2b\b/g, "B2B")
    .replace(/\bHipaa\b/g, "HIPAA")
    .replace(/\bIop Php\b/g, "IOP/PHP")
    .replace(/\bCpa\b/g, "CPA")
    .replace(/\bRoi\b/g, "ROI");
}

export function GET() {
  const featured = new Set([
    "/", "/services", "/services/paid-media", "/services/analytics-and-attribution",
    "/services/landing-page-optimization", "/services/local-seo", "/services/llm-advertising",
    "/who-we-help", "/who-we-help/hospitals-and-health-systems",
    "/who-we-help/behavioral-health", "/who-we-help/mental-health",
    "/ai-edge", "/ai-edge/owned-ai-systems", "/ai-edge/data-sovereignty",
    "/resources", "/resources/guides", "/resources/healthcare-marketing-analytics",
    "/resources/hipaa-compliant-ai", "/resources/conversion-rate-optimization",
    "/research", "/tools", "/tools/cpa-benchmark-calculator",
    "/tools/ai-server-tco-calculator", "/tools/llm-visibility-check",
    "/results/case-studies", "/company/about", "/get-started",
    "/get-started/request-an-audit", "/get-started/book-a-call",
  ]);
  const routes = indexableRoutes().filter((route) => featured.has(route));
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `- [Home](${SITE_URL}/)`,
  ];
  for (const [seg, label] of SECTION_LABELS) {
    const group = routes
      .filter((r) => r === `/${seg}` || r.startsWith(`/${seg}/`))
      .sort();
    if (!group.length) continue;
    lines.push("", `## ${label}`, "");
    for (const r of group) lines.push(`- [${titleize(r)}](${SITE_URL}${r}/)`);
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
