import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import PageShell from "@/components/site/PageShell";
import { authorPersonSchema, AUTHORS } from "@/lib/authors";
import { SITE_URL } from "@/lib/site";
import { serif } from "@/components/site/theme";
import "./article.css";

const route = "/top-10-open-source-ai-models-of-2026/";
const canonical = `${SITE_URL}${route}`;
const image = "/images/articles/top-10-open-source-ai-models-of-2026/top-10-open-source-ai-models-2026-thumbnail.webp";
const imageUrl = `${SITE_URL}${image}`;
const title = "Top 10 Open-Source AI Models of 2026: Comprehensive Review";
const seoTitle = "Top 10 Open-Source AI Models of 2026 | Marketing Powered";
const description = "Compare 10 leading open-source and open-weight AI models of 2026 by benchmarks, licenses, API pricing, and local hardware requirements.";
const imageAlt = "Top 10 open-source AI models of 2026, featuring Kimi, DeepSeek, Amazon Ergo, Qwen, GLM, MiMo, Mistral, Gemma, Muse, and IBM Granite.";

export const metadata: Metadata = {
  title: seoTitle,
  description,
  alternates: { canonical: route },
  authors: [{ name: "Mike Hulick", url: `${SITE_URL}/author/mike-hulick/` }],
  openGraph: {
    type: "article",
    title: seoTitle,
    description,
    url: canonical,
    images: [{ url: imageUrl, width: 880, height: 462, alt: imageAlt }],
    publishedTime: "2026-12-14T00:00:00-05:00",
    modifiedTime: "2026-12-19T00:00:00-05:00",
    authors: ["Mike Hulick"],
  },
  twitter: { card: "summary_large_image", title: seoTitle, description, images: [imageUrl] },
};

export default function Page() {
  const article = fs.readFileSync(path.join(process.cwd(), "content/articles/top-10-open-source-ai-models-of-2026.html"), "utf8");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: imageUrl,
    author: authorPersonSchema(AUTHORS["mike-hulick"]),
    publisher: { "@id": `${SITE_URL}/#organization` },
    datePublished: "2026-12-14",
    dateModified: "2026-12-19",
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="article-2026 relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 lg:px-12">
        <Breadcrumbs url={route} current="2026 Open-Source AI Models" />
        <header className="article-2026-header mx-auto max-w-4xl pt-12">
          <p className="eyebrow">AI Research · December 14, 2026</p>
          <h1 style={{ fontFamily: serif }}>{title}</h1>
          <p className="dek">A practical comparison of the leading open-weight AI models of 2026, including licensing, independent performance, API economics, hardware requirements, and business use cases.</p>
          <p className="byline">By <Link href="/author/mike-hulick/" rel="author">Mike Hulick</Link></p>
          <figure className="featured">
            <Image src={image} alt={imageAlt} width={880} height={462} sizes="(max-width: 1024px) calc(100vw - 40px), 880px" priority />
          </figure>
          <p className="mt-6 text-sm leading-relaxed text-white/70">
            Comparing the cost of running a model yourself?{" "}
            <Link href="/tools/ai-server-tco-calculator/" className="inline-flex min-h-11 items-center font-semibold text-[#7FCBFF] underline underline-offset-4 hover:text-white">
              Estimate server costs with the free calculator →
            </Link>
          </p>
        </header>
        <article className="article-2026-body mx-auto max-w-4xl" dangerouslySetInnerHTML={{ __html: article }} />
        <aside className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white/15 bg-white/[0.03] p-7 sm:p-10" aria-label="Next step">
          <h2 className="text-2xl text-white" style={{ fontFamily: serif }}>Choosing a model for your own organization?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/70">Compare model capabilities against your data boundaries, hardware, costs, and the work your team needs to do.</p>
          <Link href="/services/private-ai-agency/" className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#7FCBFF]/60 px-6 text-sm font-semibold text-[#7FCBFF] hover:bg-[#0090F0]/15">Explore private AI planning →</Link>
        </aside>
      </div>
    </PageShell>
  );
}
