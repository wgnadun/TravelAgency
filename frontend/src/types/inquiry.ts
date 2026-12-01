export interface InquiryFormData {
  fullName: string;
  email: string;
  phone?: string;
  country?: string;
  travelDate?: string;
  adultsCount: number;
  childrenCount: number;
  tourInterest?: string;
  budgetRange?: string;
  message?: string;
}

export type InquiryStatus = "pending" | "contacted" | "booked" | "cancelled";
