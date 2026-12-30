"use client";

import * as React from "react";
import Link from "next/link";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { sriLankaToday } from "@/lib/dates";
import { vehicles } from "@/data/experiences";
import { Button } from "@/components/ui/button";
import { Input, type InputProps } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState: InquiryState = { status: "idle" };

const budgets = ["Comfort", "Premium", "Luxury", "Not sure yet"];

interface EnquiryProps {
  interest?: string;
  transfer?: boolean;
  summary?: string;
  solo?: boolean;
  onSent?: () => void;
}

export function EnquiryForm({ interest = "", transfer, summary, solo, onSent }: EnquiryProps) {
  const [state, action, pending] = React.useActionState(async (prev: InquiryState, form: FormData) => {
    const result = await submitInquiry(prev, form);
    if (result.status === "success") onSent?.();
    return result;
  }, initialState);
  const [today, setToday] = React.useState("");
  React.useEffect(() => {
    const update = () => setToday(sriLankaToday());
    update();
    window.addEventListener("focus", update);
    return () => window.removeEventListener("focus", update);
  }, []);

  if (state.status === "success") {
    return (
      <p role="status" className="break-words rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
        {state.message}
      </p>
    );
  }

  const value = (name: string, fallback = "") => state.values?.[name] ?? fallback;

  const field = (name: string, label: string, props: InputProps = {}, fallback = "") => (
    <label className="block space-y-1.5 text-sm font-semibold text-stone-700">
      <span>{label}</span>
      <Input name={name} defaultValue={value(name, fallback)} aria-invalid={!!state.errors?.[name]} {...props} />
      {state.errors?.[name] && <span className="block text-xs font-medium text-red-700">{state.errors[name]?.[0]}</span>}
    </label>
  );

  return (
    <form action={action} className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7 shadow-sm">
      {state.message && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {state.message}
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {field("full_name", "Full name *", { required: true, maxLength: 255, autoComplete: "name" })}
        {field("email", "Email *", { type: "email", required: true, maxLength: 255, autoComplete: "email" })}
        {field("phone", "Phone / WhatsApp", { type: "tel", maxLength: 50, autoComplete: "tel" })}
        {field("country", "Country", { maxLength: 100, autoComplete: "country-name" })}
        {field("travel_date", transfer ? "Transfer date *" : "Preferred travel date", { type: "date", required: transfer, min: today })}
        {transfer ? <>
          {field("pickup", "Pick-up location *", { required: true, maxLength: 150 }, "Bandaranaike International Airport")}
          {field("dropoff", "Drop-off location *", { required: true, maxLength: 150 })}
          {field("flight", "Flight number", { maxLength: 25 })}
          {field("time", "Pick-up time in Sri Lanka *", { type: "time", required: true })}
          {field("luggage", "Bags and equipment", { maxLength: 100 })}
          <label className="text-sm font-semibold text-stone-700">Vehicle preference
            <select className="mt-1 h-10 w-full rounded-md border border-stone-200 bg-white px-3" name="vehicle" defaultValue={value("vehicle")}>
              <option value="">Suggest a vehicle</option>
              {vehicles.map(v => <option key={v.name}>{v.name}</option>)}
            </select>
          </label>
        </> : (
        <label className="block space-y-1.5 text-sm font-semibold text-stone-700">
          <span>Accommodation preference</span>
          <select
            key={value("budget_range")}
            name="budget_range"
            defaultValue={value("budget_range")}
            className="h-10 w-full rounded-md border border-stone-200 bg-white px-3 text-sm"
          >
            <option value="">Select…</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>)}
        {field("adults_count", "Adults *", { type: "number", min: 1, max: 100, required: true }, solo ? "1" : "2")}
        {field("children_count", "Children", { type: "number", min: 0, max: 100 }, "0")}
      </div>
      {transfer || summary ? <input type="hidden" name="tour_interest" value={interest} /> :
        field("tour_interest", "Tour or place of interest", { maxLength: 255 }, interest)}
      <input type="hidden" name="summary" value={summary ?? ""} />
      <label className="block space-y-1.5 text-sm font-semibold text-stone-700">
        <span>Tell us about your trip</span>
        <Textarea name="message" rows={5} maxLength={summary || transfer ? 3800 : 5000} defaultValue={value("message")} />
        {state.errors?.message && <span className="text-xs text-red-700">{state.errors.message[0]}</span>}
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Sending…" : "Send enquiry"}
      </Button>
      <p className="text-xs text-stone-500">
        We use these details only to respond to your enquiry. See our <Link href="/privacy" className="underline">privacy policy</Link>.
      </p>
    </form>
  );
}
