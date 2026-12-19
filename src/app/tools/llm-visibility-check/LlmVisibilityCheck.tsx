"use client";

import { useMemo, useState } from "react";
import { serif, mono, accentLight, green } from "@/components/site/theme";
import ToolLeadLink from "@/components/site/ToolLeadLink";

/* A client-side self-assessment, not a measurement of live AI responses. */

type SignalKey = "entity" | "press" | "schema" | "content" | "brandAge" | "mentions";

const SIGNALS: { key: SignalKey; label: string; help: string; options: [string, string, string] }[] =
  [
    {
      key: "entity",
      label: "Knowledge panel / Wikipedia presence",
      help: "Entity signals models trust most",
      options: ["None", "Partial", "Established"],
    },
    {
      key: "press",
      label: "Coverage in industry publications & press",
      help: "Authoritative third-party citations",
      options: ["Rare", "Occasional", "Frequent"],
    },
    {
      key: "schema",
      label: "Structured data / schema markup",
      help: "Helps models parse your entities",
      options: ["None", "Partial", "Comprehensive"],
    },
    {
      key: "content",
      label: "Depth of authoritative content",
      help: "Guides, research, resource libraries",
      options: ["Thin", "Moderate", "Extensive"],
    },
    {
      key: "brandAge",
      label: "Brand establishment & recognition",
      help: "How long and how widely known",
      options: ["Emerging", "Established", "Mature"],
    },
    {
      key: "mentions",
      label: "Consistent brand mentions across the web",
      help: "Citation frequency and backlinks",
      options: ["Low", "Medium", "High"],
    },
  ];

const REC: Record<SignalKey, string> = {
  entity:
    "Make your organization, services and contact information clear and consistent across your public profiles.",
  press:
    "Earn citations in industry publications and authoritative third-party sources that models retrieve from.",
  schema:
    "Implement comprehensive structured data (schema.org) so AI systems can parse your entities and offerings.",
  content:
    "Publish deep, well-structured authoritative content optimized for AI retrieval and extraction.",
  brandAge:
    "Reinforce consistent brand naming and recognition signals across every web property you control.",
  mentions:
    "Increase consistent brand mentions and citations across the web to raise citation frequency.",
};

function tierFor(score: number) {
  if (score <= 25)
    return { label: "Largely Invisible", color: "#F2663C", context: "rarely surfaced" };
  if (score <= 50)
    return { label: "Emerging Presence", color: "#F5B23E", context: "an occasional alternative" };
  if (score <= 75)
    return { label: "Competitive", color: accentLight, context: "a regular option" };
  return { label: "Category Leader", color: green, context: "a default recommendation" };
}

export default function LlmVisibilityCheck() {
  const [brand, setBrand] = useState("");
  // each signal 0 | 1 | 2 -> normalized 0 / 0.5 / 1; default to the middle (1)
  const [signals, setSignals] = useState<Record<SignalKey, number>>({
    entity: 1,
    press: 1,
    schema: 1,
    content: 1,
    brandAge: 1,
    mentions: 1,
  });

  const result = useMemo(() => {
    if (!brand.trim()) return null;
    const values = Object.values(signals);
    const overall = Math.round((values.reduce((sum, value) => sum + value, 0) / (values.length * 2)) * 100);
    const tier = tierFor(overall);
    // two weakest signals -> recommendations
    const weakest = (Object.keys(signals) as SignalKey[])
      .sort((a, b) => signals[a] - signals[b])
      .slice(0, 2);
    return { overall, tier, recs: weakest.map((k) => REC[k]) };
  }, [brand, signals]);

  return (
    <div
      className="mx-auto w-full max-w-3xl overflow-hidden rounded-[24px] border border-white/10"
      style={{ background: "rgba(255,255,255,0.02)" }}
    >
      <div className="space-y-6 p-7 md:p-9">
        <div>
          <label className="block">
            <span
              className="mb-2 block text-[11px] uppercase tracking-[0.2em] text-white/45"
              style={{ fontFamily: mono }}
            >
              Brand name
            </span>
            <input
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Your brand, exactly as marketed"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.98rem] text-white placeholder:text-white/30 outline-none transition-colors focus:border-[#0090F0]/60"
            />
          </label>
        </div>

        <div className="space-y-4">
          <p
            className="text-[11px] uppercase tracking-[0.2em] text-white/45"
            style={{ fontFamily: mono }}
          >
            Rate your brand&apos;s online presence
          </p>
          {SIGNALS.map((sig) => (
            <div
              key={sig.key}
              className="grid items-center gap-3 sm:grid-cols-[1fr_auto] sm:gap-6"
            >
              <div>
                <div className="text-[0.97rem] text-white/80">{sig.label}</div>
                <div className="text-[12px] text-white/35">{sig.help}</div>
              </div>
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                {sig.options.map((opt, i) => {
                  const active = signals[sig.key] === i;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSignals((s) => ({ ...s, [sig.key]: i }))}
                      className="rounded-full px-3.5 py-1.5 text-[12px] uppercase tracking-[0.1em] transition-colors"
                      style={
                        active
                          ? { background: "linear-gradient(90deg,#7FCBFF,#0090F0)", color: "#000" }
                          : { color: "rgba(255,255,255,0.5)" }
                      }
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- result ---------- */}
      <div className="border-t border-white/10 p-7 md:p-9">
        {!result ? (
          <p className="text-center text-[0.95rem] text-white/40">
            Enter your brand name to see your self-assessment score.
          </p>
        ) : (
          <div>
            <div className="flex flex-col items-center gap-3 text-center">
              <div
                className="text-[clamp(3rem,9vw,5rem)] leading-none"
                style={{ fontFamily: serif, color: result.tier.color }}
              >
                {result.overall}
                <span className="text-[1.4rem] text-white/30">/100</span>
              </div>
              <p className="max-w-xl text-[0.98rem] leading-relaxed text-white/60">
                This illustrative score reflects your answers for{" "}
                <span className="text-white/85">{brand.trim()}</span>. It does not measure
                AI responses, citations, or performance against other brands.
              </p>
            </div>

            {/* recommendations */}
            <div className="mt-8">
              <p
                className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#0090F0]"
                style={{ fontFamily: mono }}
              >
                Ideas based on your answers
              </p>
              <ul className="space-y-2.5">
                {result.recs.map((r) => (
                  <li key={r} className="flex gap-3 text-[0.95rem] leading-relaxed text-white/60">
                    <span className="mt-1 text-[#0090F0]">✦</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <p
              className="mt-6 text-[11px] leading-relaxed text-white/30"
              style={{ fontFamily: mono }}
            >
              Self-assessment only. Testing actual AI visibility requires checking responses
              on the relevant platforms using a consistent set of prompts.
            </p>

            <div className="mt-6">
              <ToolLeadLink
                summary={`LLM visibility self-assessment for ${brand.trim()}: ${result.overall}/100. ${result.tier.label}. This score reflects the visitor's answers and is not a live platform measurement.`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7FCBFF] to-[#0090F0] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-black"
              >
                Request a full LLM visibility audit
                <span aria-hidden>→</span>
              </ToolLeadLink>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
