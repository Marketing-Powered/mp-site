"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { serif, mono } from "./theme";

type Card = { href: string; title: string; description: string; tag?: string };

const PAGE_SIZE = 24;

function category(card: Card, kind: "services" | "resources") {
  const text = `${card.href} ${card.title}`.toLowerCase();
  if (/peptide/.test(text)) return "Peptides";
  if (/ai-|artificial-intelligence|llm|rag-|private-ai|data-sovereignty/.test(text)) return "AI & data";
  if (/seo|search-engine|content-marketing|local-search/.test(text)) return "SEO & content";
  if (/google-ads|meta-ads|ppc|paid-media|advertising|campaign/.test(text)) return "Paid media";
  if (/conversion|landing-page|website|web-development|intake|call-tracking|attribution|analytics/.test(text)) return "Conversion & measurement";
  if (/hospital|healthcare|health-system|medical|mental-health|rehab|addiction|dentist|therapist|psychiatrist/.test(text)) return "Healthcare";
  return kind === "services" ? "Research & strategy" : "Business & strategy";
}

export default function HubExplorer({ cards, kind }: { cards: Card[]; kind: "services" | "resources" }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("All");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const categories = useMemo(() => ["All", ...new Set(cards.map((card) => category(card, kind)))], [cards, kind]);
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => (selected === "All" || category(card, kind) === selected) &&
      (!q || `${card.title} ${card.description}`.toLowerCase().includes(q)));
  }, [cards, kind, query, selected]);
  const visible = matches.slice(0, limit);

  return (
    <div>
      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <label htmlFor={`${kind}-search`} className="mb-3 block text-[11px] uppercase tracking-[0.2em] text-white/70" style={{ fontFamily: mono }}>
          Find {kind === "services" ? "a service" : "a resource"}
        </label>
        <input id={`${kind}-search`} type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(PAGE_SIZE); }}
          placeholder="Search by topic or need…" className="w-full rounded-xl border border-white/20 bg-[#071226] px-4 py-3 text-base text-white placeholder:text-white/45 focus:border-[#7FCBFF] focus:outline-none" />
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter topics">
          {categories.map((name) => <button key={name} type="button" aria-pressed={selected === name}
            onClick={() => { setSelected(name); setLimit(PAGE_SIZE); }}
            className={`min-h-11 rounded-full border px-4 py-2 text-[13px] transition-colors ${selected === name ? "border-[#7FCBFF] bg-[#0090F0]/20 text-white" : "border-white/15 text-white/70 hover:border-white/40"}`}>{name}</button>)}
        </div>
      </div>
      <p className="mb-6 text-sm text-white/60" role="status">Showing {visible.length} of {matches.length} {kind === "services" ? "services" : "resources"}</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((card) => <Link key={card.href} href={card.href} prefetch={false}
          className="group flex h-full min-h-48 flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-[#0090F0]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FCBFF]">
          <span className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#7FCBFF]" style={{ fontFamily: mono }}>{card.tag || category(card, kind)}</span>
          <h3 className="text-[1.3rem] leading-snug text-[#7FCBFF]" style={{ fontFamily: serif }}>{card.title}</h3>
          <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-white/60">{card.description}</p>
          <span className="mt-5 text-[12px] uppercase tracking-[0.18em] text-white/60">Explore →</span>
        </Link>)}
      </div>
      {!matches.length && <p className="py-10 text-center text-white/70">No matches. Try a broader topic.</p>}
      {limit < matches.length && <div className="mt-10 text-center"><button type="button" onClick={() => setLimit((count) => count + PAGE_SIZE)}
        className="min-h-11 rounded-full border border-[#7FCBFF]/60 px-8 py-3 text-sm font-semibold text-[#7FCBFF] hover:bg-[#0090F0]/15">
        Show more {kind === "services" ? "services" : "resources"}
      </button></div>}
    </div>
  );
}
