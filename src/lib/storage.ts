// Prototype persistence using the browser's localStorage.
// NOTE: localStorage is NOT a database. It is per-browser, per-device, limited to a
// few MB, and can be cleared by the user at any time. Replace with a real API later.

import type { Activity, AppSettings, Lead, TableColumnKey } from "@/types/lead";

const KEYS = {
  leads: "mlp.leads.v1",
  settings: "mlp.settings.v1",
  activity: "mlp.activity.v1",
} as const;

export const ALL_TABLE_COLUMNS: { key: TableColumnKey; label: string }[] = [
  { key: "contact", label: "Contact name" },
  { key: "phone", label: "Phone" },
  { key: "email", label: "Email" },
  { key: "website", label: "Website" },
  { key: "location", label: "City / State" },
  { key: "rating", label: "Rating" },
  { key: "reviews", label: "Reviews" },
  { key: "score", label: "Lead score" },
  { key: "category", label: "Lead category" },
  { key: "status", label: "Lead status" },
];

export const DEFAULT_SETTINGS: AppSettings = {
  scoring: {
    fewReviews: { enabled: true, points: 20 },
    lowRating: { enabled: true, points: 15 },
    noWebsite: { enabled: true, points: 20 },
    outdatedWebsite: { enabled: true, points: 15 },
    incompleteProfile: { enabled: true, points: 10 },
    weakBranding: { enabled: true, points: 10 },
    publicPhone: { enabled: true, points: 10 },
  },
  reviewThreshold: 10,
  ratingThreshold: 4,
  thresholds: { hot: 60, warm: 35 },
  table: {
    pageSize: 10,
    density: "comfortable",
    visibleColumns: ALL_TABLE_COLUMNS.map((c) => c.key),
  },
  export: {
    filePrefix: "mortgage-leads",
    includeNotes: true,
    includeAboutSheet: true,
  },
};

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function read<T>(key: string): T | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): boolean {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Quota exceeded or storage disabled (e.g. private mode)
    return false;
  }
}

export function loadLeads(): Lead[] | null {
  const v = read<Lead[]>(KEYS.leads);
  return Array.isArray(v) ? v : null;
}
export const saveLeads = (leads: Lead[]) => write(KEYS.leads, leads);

export function loadActivity(): Activity[] | null {
  const v = read<Activity[]>(KEYS.activity);
  return Array.isArray(v) ? v : null;
}
export const saveActivity = (a: Activity[]) => write(KEYS.activity, a.slice(0, 300));

/** Merge stored settings over defaults so newly added settings keys always exist. */
export function loadSettings(): AppSettings {
  const s = read<Partial<AppSettings>>(KEYS.settings);
  if (!s) return DEFAULT_SETTINGS;
  return {
    ...DEFAULT_SETTINGS,
    ...s,
    scoring: { ...DEFAULT_SETTINGS.scoring, ...(s.scoring ?? {}) },
    thresholds: { ...DEFAULT_SETTINGS.thresholds, ...(s.thresholds ?? {}) },
    table: { ...DEFAULT_SETTINGS.table, ...(s.table ?? {}) },
    export: { ...DEFAULT_SETTINGS.export, ...(s.export ?? {}) },
  };
}
export const saveSettings = (s: AppSettings) => write(KEYS.settings, s);

export function clearAllStorage() {
  if (!isBrowser()) return;
  Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
}

export function uid(prefix = "id"): string {
  const r =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now().toString(36)}${r}`;
}
