export type HubCard = { href: string; title: string; description: string; tag?: string };

export function category(card: HubCard, kind: "services" | "resources") {
  const text = `${card.href} ${card.title}`.toLowerCase();
  if (/peptide/.test(text)) return "Peptides";
  if (/ai-|artificial-intelligence|llm|rag-|private-ai|data-sovereignty/.test(text)) return "AI & data";
  if (/seo|search-engine|content-marketing|local-search/.test(text)) return "SEO & content";
  if (/google-ads|meta-ads|ppc|paid-media|advertising|campaign/.test(text)) return "Paid media";
  if (/conversion|landing-page|website|web-development|intake|call-tracking|attribution|analytics/.test(text)) return "Conversion & measurement";
  if (/hospital|healthcare|health-system|medical|mental-health|rehab|addiction|dentist|therapist|psychiatrist/.test(text)) return "Healthcare";
  return kind === "services" ? "Research & strategy" : "Business & strategy";
}
