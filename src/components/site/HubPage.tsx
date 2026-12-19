import Reveal from "@/components/Reveal";
import { getPage, HUB_CHILDREN, cardBlurb, shortTitle } from "@/lib/pages";
import PageShell from "./PageShell";
import Breadcrumbs from "./Breadcrumbs";
import Section from "./Section";
import ServiceCard from "./ServiceCard";
import HubExplorer from "./HubExplorer";
import { category } from "./hubCategory";
import ImageSlot from "./ImageSlot";
import { pageImages } from "./pageImages";
import FaqAccordion from "./FaqAccordion";
import CtaBand from "./CtaBand";
import { serif } from "./theme";
import { Kicker, PrimaryCta, GoldRule } from "./ui";

export default function HubPage({
  file,
  kicker = "Overview",
  cardKicker = "Explore",
  cards,
  maxSections = 4,
  formFirst,
  children,
}: {
  file: string;
  kicker?: string;
  cardKicker?: string;
  /** override card list; defaults to the registered children of this hub */
  cards?: { href: string; title: string; description: string; tag?: string }[];
  /** How many of the page's copy sections to render under the cards. Hubs
      show the first four by default; pass Infinity for a hub whose copy is
      meant to be read through to its close. */
  maxSections?: number;
  formFirst?: { id: string; ctaText: string };
  children?: React.ReactNode;
}) {
  const page = getPage(file);
  const url = page.frontmatter.url || "/";
  const hubKind = url.replace(/\/+$/, "");
  const heroCta = page.heroCta || {
    text: "Request a Free Audit",
    link: "/get-started/request-an-audit",
  };
  const overviewImg = pageImages(url)[1];

  const hubCards =
    cards ||
    (HUB_CHILDREN[file] || []).map((c) => ({
      href: c.href,
      title: shortTitle(c.file),
      description: cardBlurb(c.file),
      tag: c.tag,
    }));

  // A copy sub-heading that names one of the cards links to the same page.
  const headingLinks = Object.fromEntries(hubCards.map((c) => [c.title, c.href]));

  return (
    <PageShell>
      {/* ---------- HERO ---------- */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-14 pt-12 lg:px-12 lg:pt-16">
        <Breadcrumbs url={url} current={shortTitle(file)} />
        <div className="mt-8 max-w-3xl">
          <Kicker>{kicker}</Kicker>
          <h1
            className="text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.0]"
            style={{ fontFamily: serif, fontWeight: 400, letterSpacing: "-0.02em" }}
          >
            {page.h1}
          </h1>
          {page.lead && (
            <p className="mt-7 max-w-2xl text-[clamp(1rem,1.3vw,1.18rem)] leading-relaxed text-white/55">
              {page.lead}
            </p>
          )}
          <div className="mt-9">
            <PrimaryCta href={formFirst ? `#${formFirst.id}` : heroCta.link}>
              {formFirst?.ctaText ?? heroCta.text}
            </PrimaryCta>
          </div>
        </div>
      </section>

      {children}

      {/* ---------- CARD GRID ---------- */}
      {hubCards.length > 0 && (
        <section className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-12">
          {/* h2, not a span: the cards below are h3s, and a bare h1 → h3
              jump is flagged as a broken heading outline */}
          <Reveal className="mb-8 flex items-center gap-4">
            <h2
              className="text-[11px] uppercase tracking-[0.3em] text-[#0090F0]"
              style={{ fontFamily: "var(--font-space-mono), ui-monospace, monospace" }}
            >
              {cardKicker}
            </h2>
            <GoldRule className="flex-1" />
          </Reveal>
          {hubCards.length > 40 && (hubKind === "/services" || hubKind === "/resources") ? (
            <HubExplorer cards={hubCards.slice(0, 24)} total={hubCards.length} categories={["All", ...new Set(hubCards.map((card) => category(card, hubKind === "/services" ? "services" : "resources")))]} kind={hubKind === "/services" ? "services" : "resources"} />
          ) : <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hubCards.map((c, i) => (
              <ServiceCard
                key={c.href}
                index={i}
                title={c.title}
                description={c.description}
                href={c.href}
                tag={c.tag}
              />
            ))}
          </div>}
        </section>
      )}

      {/* ---------- supporting copy ---------- */}
      {page.sections.slice(0, maxSections).map((sec, i) => (
        <div key={i}>
          <Section heading={sec.heading} nodes={sec.nodes} headingLinks={headingLinks} />
          {i === 1 && (
            <div className="mx-auto max-w-5xl px-6 py-8 lg:px-12">
              <ImageSlot
                label="Capabilities Overview"
                ratio={overviewImg?.ratio ?? "16 / 9"}
                src={overviewImg?.src}
                alt={overviewImg?.alt}
                fit={overviewImg?.fit}
                sizes="(max-width: 1024px) calc(100vw - 48px), 928px"
              />
            </div>
          )}
        </div>
      ))}

      <FaqAccordion items={page.faq} />
      <CtaBand ctaLink={formFirst ? `#${formFirst.id}` : undefined} />
    </PageShell>
  );
}
