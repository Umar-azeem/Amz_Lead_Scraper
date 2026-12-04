import type { LeadStatus, ScoredLead } from "@/types/lead";
import { LEAD_STATUSES } from "@/types/lead";
import { toISODate } from "@/data/demo-leads";

export interface MonthBucket {
  key: string; // yyyy-mm
  label: string; // "Jan 26"
  collected: number;
  contacted: number;
  converted: number;
  hot: number;
}

export function monthlyBuckets(leads: ScoredLead[], months = 12, now = new Date()): MonthBucket[] {
  const buckets: MonthBucket[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    buckets.push({
      key,
      label: d.toLocaleString("en-US", { month: "short" }) + " " + String(d.getFullYear()).slice(2),
      collected: 0,
      contacted: 0,
      converted: 0,
      hot: 0,
    });
  }
  const idx = new Map(buckets.map((b, i) => [b.key, i]));
  for (const l of leads) {
    const i = idx.get(l.dateCollected.slice(0, 7));
    if (i !== undefined) {
      buckets[i].collected++;
      if (l.scoreCategory === "Hot") buckets[i].hot++;
      if (l.status === "Converted") buckets[i].converted++;
    }
    for (const c of l.callHistory) {
      const ci = idx.get(toISODate(new Date(c.date)).slice(0, 7));
      if (ci !== undefined) buckets[ci].contacted++;
    }
  }
  return buckets;
}

export interface StateStat {
  code: string;
  state: string;
  count: number;
  hot: number;
  avgScore: number;
  converted: number;
}

export function stateStats(leads: ScoredLead[]): StateStat[] {
  const m = new Map<string, StateStat & { total: number }>();
  for (const l of leads) {
    const s = m.get(l.stateCode) ?? { code: l.stateCode, state: l.state, count: 0, hot: 0, avgScore: 0, converted: 0, total: 0 };
    s.count++;
    s.total += l.score;
    if (l.scoreCategory === "Hot") s.hot++;
    if (l.status === "Converted") s.converted++;
    m.set(l.stateCode, s);
  }
  return [...m.values()]
    .map(({ total, ...s }) => ({ ...s, avgScore: Math.round(total / s.count) }))
    .sort((a, b) => b.count - a.count);
}

export function statusCounts(leads: ScoredLead[]): { status: LeadStatus; count: number }[] {
  return LEAD_STATUSES.map((status) => ({ status, count: leads.filter((l) => l.status === status).length }));
}

export function headlineStats(leads: ScoredLead[], now = new Date()) {
  const weekAgo = toISODate(new Date(now.getTime() - 7 * 864e5));
  const total = leads.length;
  const worked = leads.filter((l) => l.status !== "New").length;
  const converted = leads.filter((l) => l.status === "Converted").length;
  return {
    total,
    newLeads: leads.filter((l) => l.status === "New").length,
    newThisWeek: leads.filter((l) => l.dateCollected >= weekAgo).length,
    hot: leads.filter((l) => l.scoreCategory === "Hot").length,
    contacted: leads.filter((l) => l.status === "Contacted").length,
    reached: worked,
    interested: leads.filter((l) => l.status === "Interested").length,
    converted,
    conversionRate: worked === 0 ? 0 : Math.round((converted / worked) * 1000) / 10,
  };
}

// Categorical palette (fixed order — colour follows the entity, never its rank).
export const SERIES = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"];
export const STATUS_COLORS: Record<LeadStatus, string> = {
  New: SERIES[0],
  Contacted: SERIES[1],
  Interested: SERIES[2],
  "Follow-up": SERIES[3],
  "Not Interested": "#94a3b8",
  Converted: SERIES[5],
};
export const BRAND = "#ea580c";
