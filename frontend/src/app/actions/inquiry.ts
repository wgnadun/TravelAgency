"use server";

import { z } from "zod";
import { env } from "@/config/env";

export interface InquiryState {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
}

const optional = (max: number) =>
  z.string().trim().max(max).transform((v) => v || null);

const schema = z.object({
  full_name: z.string().trim().min(1, "Please enter your name").max(255),
  email: z.string().trim().max(255).pipe(z.email("Please enter a valid email address")),
  phone: optional(50),
  country: optional(100),
  travel_date: optional(50),
  adults_count: z.coerce.number().int().min(1, "At least one adult").max(100),
  children_count: z.coerce.number().int().min(0).max(100),
  tour_interest: optional(255),
  budget_range: optional(100),
  message: optional(5000),
});

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const values: Record<string, string> = {};
  for (const key of Object.keys(schema.shape)) values[key] = String(formData.get(key) ?? "");

  // Honeypot: real visitors never see or fill this field.
  if (formData.get("website")) return { status: "success", message: "Thank you. Your enquiry has been received." };

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const failure: InquiryState = {
    status: "error",
    message: "We could not send your enquiry just now. Please try again, or contact us by WhatsApp or email.",
    values,
  };

  try {
    const response = await fetch(`${env.NEXT_PUBLIC_API_URL}/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return failure;
  } catch {
    return failure;
  }

  return { status: "success", message: "Thank you. Your enquiry has been received and we will be in touch shortly." };
}
