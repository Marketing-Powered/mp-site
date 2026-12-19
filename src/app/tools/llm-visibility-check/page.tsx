import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import FaqAccordion from "@/components/site/FaqAccordion";
import CtaBand from "@/components/site/CtaBand";
import RelatedCards from "@/components/site/RelatedCards";
import { relatedTools } from "@/lib/tools";
import { Kicker, GoldRule } from "@/components/site/ui";
import { serif } from "@/components/site/theme";
import LlmVisibilityCheck from "./LlmVisibilityCheck";

const URL = "/tools/llm-visibility-check";

export const metadata: Metadata = {
  title: "AI Search Visibility Self-Assessment | Free Tool",
  description:
    "Assess your brand's AI search visibility signals with a free self-assessment based on your answers. Identify areas to investigate further.",
  alternates: { canonical: `${URL}/` },
  openGraph: {
    type: "website",
    title: "AI Search Visibility Self-Assessment | Free Tool",
    description:
      "Assess your brand's AI search visibility signals with a free self-assessment based on your answers. Identify areas to investigate further.",
    url: `${URL}/`,
  },
};

const FAQ = [
  {
    q: "What is LLM visibility?",
    a: "LLM visibility describes whether and how a brand appears in AI-generated answers. Actual visibility can vary by question, platform, location and time, and it is different from a traditional search ranking.",
  },
  {
    q: "How does the LLM Visibility Check tool work?",
    a: "You rate six aspects of your brand's online presence, and the tool uses your answers to calculate an illustrative score. It does not send prompts to AI platforms, check citations, measure your actual visibility or compare you with real competitors.",
  },
  {
    q: "Why should businesses care about AI search visibility?",
    a: "Some buyers use AI assistants to research and compare options. Understanding whether your organization appears in relevant answers can complement your search and marketing research.",
  },
  {
    q: "What factors influence brand citation in AI responses?",
    a: "The sources and methods differ across AI products and questions. Clear, accurate information and references from relevant sources may help people and search systems understand a brand, but no individual factor guarantees an AI mention or citation.",
  },
  {
    q: "How can I integrate LLM visibility insights into my marketing strategy?",
    a: "Use the self-assessment to identify questions about your online presence. To establish an actual visibility baseline, test a consistent set of relevant prompts on the AI products you want to evaluate, record the answers and sources, and repeat the checks over time.",
  },
];

function Prose({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="relative z-10 mx-auto max-w-3xl px-6 py-10 lg:px-12">
      <h2
        className="text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.1]"
        style={{ fontFamily: serif, fontWeight: 400 }}
      >
        {heading}
      </h2>
      <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-white/60">{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // SoftwareApplication schema removed: Google's rich-result rules
          // require an aggregateRating or review we don't have, so the block
          // only produced validation errors. FAQPage carries the rich result.
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]),
        }}
      />

      {/* ---------- HERO ---------- */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-12 lg:px-12 lg:pt-16">
        <Breadcrumbs url={URL} current="LLM Visibility Check" />
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <div className="flex justify-center">
            <Kicker>Free Tool</Kicker>
          </div>
          <h1
            className="text-[clamp(2.3rem,5vw,4rem)] leading-[1.02]"
            style={{ fontFamily: serif, fontWeight: 400, letterSpacing: "-0.02em" }}
          >
            Assess Your AI Search Readiness
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-[clamp(1rem,1.3vw,1.18rem)] leading-relaxed text-white/55">
            Review your brand&apos;s online presence with a quick self-assessment. Your answers
            produce an illustrative score; the tool does not check live AI responses.
          </p>
        </div>
      </section>

      {/* ---------- TOOL ---------- */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-8 lg:px-12">
        <LlmVisibilityCheck />
      </section>

      <div className="mx-auto max-w-3xl px-6 py-8 lg:px-12">
        <GoldRule />
      </div>

      {/* ---------- SUPPORTING COPY ---------- */}
      <Prose heading="What Is LLM Visibility and Why Does It Matter?">
        <p>
          Traditional SEO optimizes for search engine results pages. LLM visibility measures
          something different: how often large language models like ChatGPT, Claude, Gemini, and
          Perplexity mention your brand when users ask questions in your category. This distinction
          matters because AI-assisted search is reshaping how buyers discover and evaluate solutions.
        </p>
        <p>
          Depending on the product and question, an AI assistant may draw on model training,
          retrieved sources, or both. Testing relevant questions helps you see whether your brand
          appears in those particular responses.
        </p>
        <p>
          The mechanics differ from traditional search ranking and vary by product. Clear,
          accurate information can help people understand your organization, but no particular
          signal guarantees that an AI assistant will mention or cite it.
        </p>
      </Prose>

      <Prose heading="Why AI Search Visibility Is a Strategic Priority">
        <p>
          Buyers trust AI assistants for recommendations because the responses feel curated and
          authoritative. When your brand appears in those responses, you benefit from implied
          endorsement. When it does not, competitors capture attention you may never recover.
        </p>
        <p>
          The competitive advantage compounds over time. Brands that invest in AI discoverability
          now build the citation history, content depth, and authority signals that AI models will
          continue to reference. For industries where compliance complexity limits advertising
          options, organic AI visibility becomes especially valuable — a channel without the
          retargeting restrictions and policy limitations of paid media.
        </p>
      </Prose>

      <Prose heading="How to Use the LLM Visibility Check Tool">
        <p>
          Enter your brand name and rate your presence across six areas, including press coverage,
          content and web mentions. The score is an illustrative calculation from your answers,
          not a measurement of actual AI responses or a verified comparison with competitors.
        </p>
      </Prose>

      <FaqAccordion items={FAQ} includeSchema={false} />

      <RelatedCards kicker="More Free Tools" items={relatedTools(URL)} />

      <CtaBand
        headline="See where your brand stands in AI search"
        body="The shift toward AI-assisted discovery is accelerating. Get a detailed assessment with competitive benchmarking and a prioritized action plan built on AI-native infrastructure operating since 2022."
        ctaText="Request a Full LLM Visibility Audit"
        ctaLink="/get-started/request-an-audit"
        secondaryCta={{ text: "Email Us", link: "mailto:info@marketingpowered.ai" }}
      />
    </PageShell>
  );
}
