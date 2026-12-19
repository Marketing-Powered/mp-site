"use client";

import { useState } from "react";
import ToolLeadLink from "@/components/site/ToolLeadLink";

type Field = { name: string; label: string; initial: string; min?: number; max?: number; step?: number };

const assumptions: Field[] = [
  { name: "months", label: "Planning period (months)", initial: "36", min: 1, max: 120, step: 1 },
];
const hardware: Field[] = [
  { name: "purchase", label: "Upfront hardware and setup ($)", initial: "12000" },
  { name: "lease", label: "Monthly lease, upkeep and space ($)", initial: "100" },
  { name: "draw", label: "Average power draw (watts)", initial: "500" },
  { name: "hours", label: "Monthly hours at that power draw", initial: "730", max: 744 },
  { name: "electricity", label: "Electricity ($ per kWh)", initial: "0.15" },
  { name: "cooling", label: "Cooling (% of equipment power cost)", initial: "25" },
];
const tokens = [
  { name: "input", label: "Uncached input", volume: "80", rate: "3" },
  { name: "output", label: "Output", volume: "20", rate: "12" },
  { name: "cacheRead", label: "Cache reads", volume: "0", rate: "0" },
  { name: "cacheWrite", label: "Cache writes", volume: "0", rate: "0" },
];
const cloud: Field[] = [
  ...tokens.flatMap(({ name, label, volume, rate }) => [
    { name: name + "Volume", label: `${label} (M tokens per month)`, initial: volume },
    { name: name + "Rate", label: `${label} ($ per M tokens)`, initial: rate },
  ]),
  { name: "fees", label: "Monthly cloud egress and other fees ($)", initial: "0" },
];
const costGroups = [{ label: "Owned hardware", fields: hardware }, { label: "Cloud API", fields: cloud }];
const fields = [...assumptions, ...hardware, ...cloud];
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export default function TcoCalculator() {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(({ name, initial }) => [name, initial])));
  const number = (name: string) => Number(values[name] || 0);
  const valid = fields.every(({ name, min = 0, max = 1e12, step }) => {
    const value = number(name);
    return Number.isFinite(value) && value >= min && value <= max && (step !== 1 || Number.isInteger(value));
  });
  const months = number("months");
  const upfront = number("purchase");
  const power = number("draw") * number("hours") / 1000 * number("electricity");
  const ownedMonthly = number("lease") + power * (1 + number("cooling") / 100);
  const cloudMonthly = tokens.reduce((sum, { name }) => sum + number(name + "Volume") * number(name + "Rate"), number("fees"));
  const monthlySavings = cloudMonthly - ownedMonthly;
  const breakEven = monthlySavings > 0 ? Math.ceil(upfront / monthlySavings) : null;

  const input = ({ name, label, min = 0, max = 1e12, step }: Field) => (
    <label key={name} className="block min-w-0">
      <span className="mb-2 block text-sm text-white/75">{label}</span>
      <input type="number" inputMode={step === 1 ? "numeric" : "decimal"} min={min} max={max} step={step ?? "any"}
        value={values[name]} onChange={(event) => setValues({ ...values, [name]: event.target.value })}
        className="w-full rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-white outline-none focus-visible:border-[#0090F0]" />
    </label>
  );

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 py-12 sm:px-8">
      <div className="space-y-6 rounded-3xl border border-white/15 bg-white/[0.025] p-5 sm:p-8">
        <div className="max-w-2xl space-y-2">
          <h2 id="calculator-title" className="text-2xl font-semibold text-white">Compare your AI infrastructure costs</h2>
          <p className="text-sm text-white/65">Replace the example estimates with your quote and current rate card. Count each token in one category.</p>
        </div>
        <div className="max-w-xs">{assumptions.map(input)}</div>
        <div className="grid gap-6 md:grid-cols-2">
          {costGroups.map(({ label, fields }) => (
            <fieldset key={label} className="min-w-0 rounded-2xl border border-white/15 p-4">
              <legend className="px-2 font-medium text-white">{label}</legend>
              <div className="grid gap-4 lg:grid-cols-2">{fields.map(input)}</div>
            </fieldset>
          ))}
        </div>
        <div aria-live="polite" className="rounded-2xl border border-[#0090F0]/35 bg-[#0090F0]/10 p-4 sm:p-5">
          {valid ? (
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div><dt className="text-sm text-white/70">Owned total · {months} months</dt><dd className="mt-1 text-xl font-semibold text-white">{currency.format(upfront + ownedMonthly * months)}</dd></div>
              <div><dt className="text-sm text-white/70">Cloud total · {months} months</dt><dd className="mt-1 text-xl font-semibold text-white">{currency.format(cloudMonthly * months)}</dd></div>
              <div><dt className="text-sm text-white/70">Owned break-even</dt><dd className="mt-1 text-xl font-semibold text-white">{breakEven === null ? "No crossover" : breakEven > months ? `After ${months} months` : breakEven === 0 ? "Immediate" : `Month ${breakEven}`}</dd></div>
            </dl>
          ) : <p className="text-sm text-white">Use nonnegative amounts and a planning period of 1 to 120 whole months.</p>}
        </div>
        {valid && <ToolLeadLink
          summary={`AI server TCO estimate over ${months} months: owned total ${currency.format(upfront + ownedMonthly * months)}, cloud total ${currency.format(cloudMonthly * months)}, owned break-even ${breakEven === null ? "no crossover" : `month ${breakEven}`}. Assumptions are visitor supplied and need validation.`}
          className="inline-flex min-h-11 items-center self-start rounded-full border border-[#7FCBFF]/60 px-6 text-sm font-semibold text-[#7FCBFF] hover:bg-[#0090F0]/15">
          Discuss these cost assumptions →
        </ToolLeadLink>}
      </div>
    </section>
  );
}
