"use client";

import * as React from "react";
import Link from "next/link";
import { submitInquiry, type InquiryState } from "@/app/actions/inquiry";
import { Button } from "@/components/ui/button";
import { Input, type InputProps } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState: InquiryState = { status: "idle" };

const budgets = ["Comfort", "Premium", "Luxury", "Not sure yet"];

export function EnquiryForm({ interest = "" }: { interest?: string }) {
  const [state, action, pending] = React.useActionState(submitInquiry, initialState);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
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
        {field("travel_date", "Preferred travel date", { type: "date" })}
        <label className="block space-y-1.5 text-sm font-semibold text-stone-700">
          <span>Travel style</span>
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
        </label>
        {field("adults_count", "Adults *", { type: "number", min: 1, max: 100, required: true }, "2")}
        {field("children_count", "Children", { type: "number", min: 0, max: 100 }, "0")}
      </div>
      {field("tour_interest", "Tour or place of interest", { maxLength: 255 }, interest)}
      <label className="block space-y-1.5 text-sm font-semibold text-stone-700">
        <span>Tell us about your trip</span>
        <Textarea name="message" rows={5} maxLength={5000} defaultValue={value("message")} />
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
