// Core domain types for the Mortgage Broker Lead prototype.
// Frontend-only: everything here lives in browser memory + localStorage.

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Interested"
  | "Follow-up"
  | "Not Interested"
  | "Converted";

export const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Interested",
  "Follow-up",
  "Not Interested",
  "Converted",
];

export type WebsiteStatus = "Active" | "Outdated" | "None";
export const WEBSITE_STATUSES: WebsiteStatus[] = ["Active", "Outdated", "None"];

export type LeadCategory = "Hot" | "Warm" | "Cold";
export const LEAD_CATEGORIES: LeadCategory[] = ["Hot", "Warm", "Cold"];

export type BusinessCategory =
  | "Mortgage Broker"
  | "Mortgage Lender"
  | "Loan Officer"
  | "Refinance Specialist";

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  "Mortgage Broker",
  "Mortgage Lender",
  "Loan Officer",
  "Refinance Specialist",
];

export type CallOutcome =
  | "No Answer"
  | "Left Voicemail"
  | "Spoke - Interested"
  | "Spoke - Not Interested"
  | "Call Back Later"
  | "Wrong Number"
  | "Meeting Booked";

export const CALL_OUTCOMES: CallOutcome[] = [
  "No Answer",
  "Left Voicemail",
  "Spoke - Interested",
  "Spoke - Not Interested",
  "Call Back Later",
  "Wrong Number",
  "Meeting Booked",
];

export interface LeadNote {
  id: string;
  text: string;
  createdAt: string; // ISO
  author: string;
}

export interface CallLog {
  id: string;
  date: string; // ISO
  outcome: CallOutcome;
  note: string;
  by: string;
}

export interface Lead {
  id: string;
  businessName: string;
  contactName: string;
  businessCategory: BusinessCategory;
  phone: string | null;
  email: string | null;
  website: string | null;
  websiteStatus: WebsiteStatus;
  googleMapsUrl: string | null;
  street: string;
  city: string;
  state: string; // full state name
  stateCode: string; // two-letter code
  zip: string;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  profileComplete: boolean;
  weakBranding: boolean;
  status: LeadStatus;
  saved: boolean;
  tags: string[];
  notes: LeadNote[];
  callHistory: CallLog[];
  followUpDate: string | null; // yyyy-mm-dd
  assignedTo: string | null;
  lastContacted: string | null; // ISO
  dateCollected: string; // yyyy-mm-dd
  dataSource: string;
  contactVerification: string;
  /** Always true in this prototype. Demo records are fictional and unverified. */
  isDemo: boolean;
}

export interface ScoreItem {
  key: ScoringRuleKey;
  label: string;
  points: number;
  applied: boolean;
}

export interface ScoredLead extends Lead {
  score: number;
  scoreCategory: LeadCategory;
  breakdown: ScoreItem[];
}

export type ScoringRuleKey =
  | "fewReviews"
  | "lowRating"
  | "noWebsite"
  | "outdatedWebsite"
  | "incompleteProfile"
  | "weakBranding"
  | "publicPhone";

export interface ScoringRule {
  enabled: boolean;
  points: number;
}

export type TableColumnKey =
  | "contact"
  | "phone"
  | "email"
  | "website"
  | "location"
  | "rating"
  | "reviews"
  | "score"
  | "category"
  | "status";

export interface AppSettings {
  scoring: Record<ScoringRuleKey, ScoringRule>;
  /** Review-count threshold for the "few reviews" rule (strictly less than). */
  reviewThreshold: number;
  /** Rating threshold for the "low rating" rule (strictly less than). */
  ratingThreshold: number;
  thresholds: { hot: number; warm: number };
  table: {
    pageSize: number;
    density: "comfortable" | "compact";
    visibleColumns: TableColumnKey[];
  };
  export: {
    filePrefix: string;
    includeNotes: boolean;
    includeAboutSheet: boolean;
  };
}

export type ActivityType =
  | "created"
  | "status"
  | "note"
  | "call"
  | "save"
  | "delete"
  | "followup"
  | "edit"
  | "assign"
  | "export"
  | "tag"
  | "system";

export interface Activity {
  id: string;
  at: string; // ISO
  type: ActivityType;
  leadId?: string;
  leadName?: string;
  message: string;
}
