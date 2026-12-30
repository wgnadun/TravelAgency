"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Heart, Printer } from "lucide-react";
import { primaryLink } from "./blocks";
import { getPackage, type TourPackage } from "@/data/tours";
import { getDestination } from "@/data/destinations";

const key = "ceylon-asiri.saved";
const signal = "ceylon-saved";
function subscribe(listener: () => void) {
  window.addEventListener(signal, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(signal, listener);
    window.removeEventListener("storage", listener);
  };
}
function snapshot() {
  try { return localStorage.getItem(key) || ""; } catch { return ""; }
}
function useSaved() {
  const saved = useSyncExternalStore(subscribe, snapshot, () => "");
  return saved.split(",").filter(slug => getPackage(slug));
}

export function SaveTour({ slug }: {slug: string}) {
  const ids = useSaved();
  const active = ids.includes(slug);
  const [error, setError] = useState(false);
  function toggle() {
    try {
      const current = snapshot().split(",").filter(Boolean);
      localStorage.setItem(key, (active ? current.filter(id => id !== slug) : [...current, slug]).join(","));
      window.dispatchEvent(new Event(signal));
      setError(false);
    } catch { setError(true); }
  }
  return <div className="print:hidden">
    <button type="button" aria-pressed={active} onClick={toggle} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
      <Heart className="size-4" fill={active ? "currentColor" : "none"} />{active ? "Saved" : "Save tour"}
    </button>
    {error && <p role="alert" className="text-sm">Enable browser storage to save trips.</p>}
  </div>;
}

export function TourTools({ slug }: { slug: string }) {
  return <div className="flex flex-wrap gap-5 text-sm font-semibold text-brand-700 print:hidden">
    <SaveTour slug={slug} />
    <Link href="/saved" className="underline">Compare saved tours</Link>
    <button type="button" className="flex items-center gap-2" onClick={() => window.print()}><Printer className="size-4" />Print / Save PDF</button>
  </div>;
}

export function Comparison({ shared }: {shared: string[]}) {
  const saved = useSaved();
  const [selection, setSelection] = useState<string[] | null>(null);
  const [link, setLink] = useState("");
  const list = shared.length ? shared : saved;
  const ids = (selection ?? list.slice(0,3)).filter(id => list.includes(id));
  const trips = ids.map(getPackage).filter((t): t is TourPackage => !!t);
  const interest = trips.map(t => t.title).join(" / ");
  return <div className="space-y-7">
    <h2 className="font-display text-3xl text-brand-950">{shared.length ? "Shared journeys" : "Your shortlist"}</h2>
    {!list.length && <p>Save itineraries using the heart on a package. Your choices stay in this browser.</p>}
    {list.length > 0 && <fieldset>
      <legend className="mb-4 text-sm text-stone-600">Choose up to three journeys to compare.</legend>
      <div className="flex flex-wrap gap-3">
        {list.map(id => <label key={id} className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="accent-brand-700" checked={ids.includes(id)} disabled={ids.length >= 3 && !ids.includes(id)}
            onChange={e => {setSelection(e.target.checked ? [...ids, id] : ids.filter(v => v !== id)); setLink("");}} />
          {getPackage(id)?.title}
        </label>)}
      </div>
    </fieldset>}
    <div className="grid gap-5 md:grid-cols-3">
      {trips.map(t => <article key={t.slug} className="space-y-4 rounded-xl border border-brand-100 p-5 text-sm leading-relaxed">
        <Link className="font-display text-2xl text-brand-700 underline" href={"/packages/" + t.slug}>{t.title}</Link>
        <p>{t.durationDays} days · {t.category}</p>
        <p><strong>Season</strong><br/>{t.bestTime}</p>
        <p><strong>Key stops</strong><br/>{t.route.map(s => getDestination(s)?.name).join(" → ")}</p>
        <p><strong>Pace</strong><br/>{t.pace}</p>
        <p><strong>Suggested stays</strong><br/>{t.stays}</p>
        <SaveTour slug={t.slug} />
      </article>)}
    </div>
    <div className="flex flex-wrap items-center gap-6">
      <Link href="/packages" className="text-brand-700 underline">Browse packages</Link>
      {shared.length > 0 && <Link className="text-brand-700 underline" href="/saved">My saved tours</Link>}
      {trips.length > 0 && <>
        <Link className={primaryLink} href={"/contact?interest=" + encodeURIComponent(interest) + "#enquiry"}>Request a quote</Link>
        <button className="text-brand-700 underline" onClick={() => setLink(location.origin + "/saved?tours=" + ids.join(","))}>Get share link</button>
      </>}
    </div>
    {link && <input aria-label="Share link" readOnly className="w-full rounded-lg border border-stone-300 p-3" onFocus={e => e.target.select()} value={link} />}
  </div>;
}
