"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { serif, mono } from "./theme";
import { category, type HubCard } from "./hubCategory";

type Card = HubCard;

const PAGE_SIZE = 24;

export default function HubExplorer({ cards: initialCards, total, categories, kind }: { cards: Card[]; total: number; categories: string[]; kind: "services" | "resources" }) {
  const [cards, setCards] = useState(initialCards);
  const [loaded, setLoaded] = useState(initialCards.length >= total);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("All");
  const [limit, setLimit] = useState(PAGE_SIZE);
  useEffect(() => {
    if (!query && selected === "All" && limit <= PAGE_SIZE || loaded || error) return;
    const controller = new AbortController();
    fetch(`/api/hub-cards/${kind}/`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Index unavailable");
        return response.json() as Promise<Card[]>;
      })
      .then((allCards) => { setCards(allCards); setLoaded(true); })
      .catch((reason) => { if (reason.name !== "AbortError") setError(true); });
    return () => controller.abort();
  }, [query, selected, limit, loaded, error, kind]);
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
      <p className="mb-6 text-sm text-white/60" role="status">Showing {visible.length} of {loaded ? matches.length : total} {kind === "services" ? "services" : "resources"}{!loaded && (query || selected !== "All" || limit > PAGE_SIZE) ? " · Loading full index…" : ""}</p>
      {error && <p role="alert" className="mb-6 text-sm text-rose-200">The full index could not load. Please try again.</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((card) => <Link key={card.href} href={card.href} prefetch={false}
          className="group flex h-full min-h-48 flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:border-[#0090F0]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7FCBFF]">
          <span className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#7FCBFF]" style={{ fontFamily: mono }}>{card.tag || category(card, kind)}</span>
          <h3 className="text-[1.3rem] leading-snug text-[#7FCBFF]" style={{ fontFamily: serif }}>{card.title}</h3>
          <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-white/60">{card.description}</p>
          <span className="mt-5 text-[12px] uppercase tracking-[0.18em] text-white/60">Explore →</span>
        </Link>)}
      </div>
      {loaded && !matches.length && <p className="py-10 text-center text-white/70">No matches. Try a broader topic.</p>}
      {(limit < matches.length || !loaded && total > PAGE_SIZE) && <div className="mt-10 text-center"><button type="button" onClick={() => setLimit((count) => count + PAGE_SIZE)}
        className="min-h-11 rounded-full border border-[#7FCBFF]/60 px-8 py-3 text-sm font-semibold text-[#7FCBFF] hover:bg-[#0090F0]/15">
        Show more {kind === "services" ? "services" : "resources"}
      </button></div>}
    </div>
  );
}
