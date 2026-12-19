type ToolCard = { href: string; title: string; description: string; tag: string };

const TOOLS: { match: RegExp; card: ToolCard }[] = [
  { match: /cpa|cost-per-acquisition|customer-acquisition-cost|paid-media|ppc|google-ads/, card: { href: "/tools/cpa-benchmark-calculator/", title: "CPA Benchmark Calculator", description: "Compare your acquisition cost with an illustrative industry benchmark.", tag: "Free tool" } },
  { match: /private-ai|self-host|local-ai|ai-server|open-source|data-sovereignty/, card: { href: "/tools/ai-server-tco-calculator/", title: "AI Server TCO Calculator", description: "Estimate the cost of running AI infrastructure you control.", tag: "Free tool" } },
  { match: /paid-media|ppc|google-ads|campaign-readiness/, card: { href: "/tools/paid-media-readiness-assessment/", title: "Paid Media Readiness Assessment", description: "Check whether your measurement and campaign setup are ready to scale.", tag: "Free tool" } },
  { match: /meta-ads|facebook-ads|instagram-ads|social-ads/, card: { href: "/tools/meta-ads-readiness-score/", title: "Meta Ads Readiness Score", description: "Review the foundations of a Meta campaign before increasing spend.", tag: "Free tool" } },
  { match: /intake|admissions|conversion-rate|landing-page/, card: { href: "/tools/intake-funnel-health-check/", title: "Intake Funnel Health Check", description: "Find gaps between an inquiry and a qualified conversation.", tag: "Free tool" } },
  { match: /attribution|analytics|tracking|call-tracking|measurement/, card: { href: "/tools/attribution-tracking-audit/", title: "Attribution Tracking Audit", description: "Check the data needed to connect campaigns to real outcomes.", tag: "Free tool" } },
  { match: /llm|ai-visibility|generative-engine|ai-discovery/, card: { href: "/tools/llm-visibility-check/", title: "LLM Visibility Check", description: "Assess how clearly AI systems can find and describe your business.", tag: "Free tool" } },
];

export function relatedToolsForRoute(route: string): ToolCard[] {
  if (!/^\/(resources|services)\//.test(route)) return [];
  const slug = route.toLowerCase();
  return TOOLS.filter(({ match }) => match.test(slug)).slice(0, 2).map(({ card }) => card);
}
