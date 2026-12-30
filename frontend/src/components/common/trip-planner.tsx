"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { getImage } from "@/data/images";
import { useLayoutEffect, useState, useRef } from "react";
import { destinations } from "@/data/destinations";
import { months, isGoodMonth } from "@/data/seasons";
import { EnquiryForm } from "./enquiry-form";
import { primaryLink } from "./blocks";

const interests = [
  ["Spices & cooking", "spices", ["matale", "kandy", "galle"]],
  ["Culture & temples", "dambulla", ["kandy", "dambulla", "anuradhapura", "jaffna"]],
  ["Wildlife", "elephantFamily", ["yala", "minneriya", "udawalawe"]],
  ["Tea & trains", "train", ["ella", "nuwara-eliya", "kandy"]],
  ["Beaches", "aerialBay", ["mirissa", "trincomalee", "galle"]],
  ["Surfing", "surfAerial", ["arugam-bay", "mirissa"]],
  ["Wellness", "beach", ["negombo", "mirissa"]],
  ["Walking", "deer", ["ella", "sigiriya", "nuwara-eliya"]],
] as const;

function toggle(values: string[], value: string) {
  return values.includes(value) ? values.filter(v => v !== value) : [...values, value];
}
const select = "mt-2 h-12 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm font-normal";
const label = "text-sm font-semibold text-brand-950";

export function TripPlanner({ initialMonth }: { initialMonth: string }) {
  const [step, setStep] = useState(0);
  const [month, setMonth] = useState(initialMonth);
  const [duration, setDuration] = useState("Flexible");
  const [party, setParty] = useState("To decide");
  const [themes, setThemes] = useState<string[]>([]);
  const [places, setPlaces] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [sent, setSent] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const move = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  // The centred panel moves when its height changes. Scroll after layout.
  useLayoutEffect(() => {
    if (!moved.current) return;
    container.current?.focus({ preventScroll: true });
    container.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [step, sent]);

  const matches = new Set<string>(interests.filter(([name]) => themes.includes(name)).flatMap(i => i[2]));
  const suggested = destinations.filter(d => matches.size ? matches.has(d.slug) : month && isGoodMonth(d.bestTime, months.indexOf(month)));
  const placeButton = (d: typeof destinations[number]) => {
    const chosen = places.includes(d.name);
    return <button key={d.slug} type="button" aria-pressed={chosen}
      className={"inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full border px-4 py-2 text-sm " +
        (chosen ? "border-brand-700 bg-brand-700 text-white" : "border-stone-200 bg-white hover:border-brand-500")}
      onClick={() => setPlaces(prev => toggle(prev, d.name))}>
      {chosen && <Check aria-hidden className="size-4" />}{d.name}
    </button>;
  };
  const summary = [
    "Travel month · " + (month || "Flexible"), "Length · " + duration, "Party · " + party,
    "Interests · " + (themes.join(", ") || "Open to ideas"), "Places · " + (places.join(", ") || "Suggest a route"),
    "Budget · " + (budget.trim() || "To discuss"),
  ].join("\n");

  return <div id="planner" tabIndex={-1} ref={container} className="scroll-mt-24 space-y-6 outline-none">
    {!sent && <>
      <p aria-live="polite" className="text-xs font-bold uppercase tracking-widest text-brand-700">
        Step {step + 1} of 3 · {["Travel plans", "Choose experiences", "Review & enquire"][step]}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-brand-100">
        <div className="h-full bg-brand-700 transition-all" style={{ width: (step + 1) * 100 / 3 + "%" }} />
      </div>
    </>}
    {step === 0 && <form id="travel-plans" onSubmit={e => { e.preventDefault(); move(1); }} className="grid gap-5 sm:grid-cols-2">
      <label className={label}>Month of travel
        <select className={select} value={month} onChange={e => setMonth(e.target.value)}>
          <option value="">Flexible</option>{months.map(m => <option key={m}>{m}</option>)}
        </select>
      </label>
      <label className={label}>How long?
        <select className={select} value={duration} onChange={e => setDuration(e.target.value)}>
          {["Flexible","1–4 days","5–7 days","8–10 days","11–14 days","15+ days"].map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className={label}>Who’s travelling?
        <select className={select} value={party} onChange={e => setParty(e.target.value)}>
          {["To decide","Solo","Couple","Honeymoon","Family","Friends","Study group"].map(t => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className={label}>Approximate budget per person
        <input className={select} placeholder="Amount and currency, if known" value={budget} maxLength={60} onChange={e => setBudget(e.target.value)} />
      </label>
    </form>}
    {step === 1 && <>
      <fieldset className="min-w-0">
        <legend className="font-display text-2xl text-brand-950">What brings you to Sri Lanka?</legend>
        <p className="mb-4 mt-1 text-sm text-stone-600">Choose as many as you like, or leave it open for suggestions.</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {interests.map(([name, image]) => {
            const chosen = themes.includes(name);
            return <button key={name} type="button" aria-pressed={chosen}
              onClick={() => setThemes(prev => toggle(prev, name))}
              className={"group relative h-24 cursor-pointer overflow-hidden rounded-xl bg-brand-950 text-white sm:h-28 " +
                (chosen ? "ring-2 ring-gold-400 ring-offset-2" : "")}>
              <Image fill sizes="(max-width: 640px) 46vw, 190px" src={getImage(image).src} alt=""
                className="object-cover transition-transform group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
              <span className="absolute inset-x-2 bottom-2 text-sm font-semibold">{name}</span>
              <span aria-hidden className={"absolute right-2 top-2 grid size-6 place-items-center rounded-full border " +
                (chosen ? "border-gold-400 bg-gold-400 text-brand-950" : "border-white bg-black/25")}>
                {chosen && <Check className="size-4" />}
              </span>
            </button>;
          })}
        </div>
      </fieldset>
      <fieldset className="min-w-0 space-y-3">
        <legend className="font-display text-xl text-brand-950">Any places in mind?</legend>
        {suggested.length > 0 && <div className="rounded-xl bg-sand p-4">
          <p className="mb-3 text-sm font-semibold text-brand-700">{themes.length ? "Suggested for your interests" : "Ideas for " + month}</p>
          <div className="flex flex-wrap gap-2">{suggested.map(placeButton)}</div>
        </div>}
        <div className="flex flex-wrap gap-2">{destinations.filter(d => !suggested.includes(d)).map(placeButton)}</div>
      </fieldset>
    </>}
    {step === 2 && !sent && <p className="whitespace-pre-line break-words rounded-xl bg-sand p-5 text-sm leading-7">{summary}</p>}
    {!sent && <div className={step === 1 ? "sticky bottom-0 z-10 border-t border-stone-200 bg-white py-3" : ""}>
      {step === 1 && <p aria-live="polite" className="mb-2 text-center text-xs text-brand-700">
        {themes.length} {themes.length === 1 ? "experience" : "experiences"} · {places.length} {places.length === 1 ? "place" : "places"} selected
      </p>}
      <div className={"flex items-center gap-6 " + (step === 1 ? "justify-center" : "")}>
        {step > 0 && <button type="button" className="cursor-pointer py-2 text-sm font-semibold text-brand-700 underline" onClick={() => move(step - 1)}>Back</button>}
        {step === 0 && <button type="submit" form="travel-plans" className={primaryLink + " cursor-pointer"}>Choose experiences</button>}
        {step === 1 && <button type="button" className={primaryLink + " cursor-pointer"} onClick={() => move(2)}>Review my trip</button>}
      </div>
    </div>}
    <div hidden={step !== 2}>
      <EnquiryForm interest="Tailor-made itinerary" summary={summary} solo={party === "Solo"} onSent={() => setSent(true)} />
    </div>
  </div>;
}
