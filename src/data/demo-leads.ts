// ─────────────────────────────────────────────────────────────────────────────
//  DEMO DATA — FICTIONAL. NOT REAL BUSINESSES. NOT VERIFIED.
//
//  Every business, contact person, phone number, email and website below is
//  generated. Phone numbers use the reserved fictional 555-01XX range, and
//  emails/websites use the reserved ".example" domain, so none of them can
//  reach a real person. City coordinates are real city centres, jittered.
//
//  Replace this generator with a real business-search API integration later.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  Activity,
  BusinessCategory,
  CallOutcome,
  Lead,
  LeadStatus,
  WebsiteStatus,
} from "@/types/lead";

export const DEMO_DATA_SOURCE = "Demo data (fictional)";
export const DEMO_VERIFICATION = "Not verified — demo record";

export const TEAM_MEMBERS = ["Ayesha Khan", "Bilal Ahmed", "Sara Malik", "Usman Tariq", "Hira Siddiqui"];

export interface DemoCity {
  city: string;
  state: string;
  stateCode: string;
  lat: number;
  lng: number;
  areaCode: string;
  zipPrefix: string;
}

export const DEMO_CITIES: DemoCity[] = [
  { city: "Dallas", state: "Texas", stateCode: "TX", lat: 32.7767, lng: -96.797, areaCode: "214", zipPrefix: "752" },
  { city: "Houston", state: "Texas", stateCode: "TX", lat: 29.7604, lng: -95.3698, areaCode: "713", zipPrefix: "770" },
  { city: "Austin", state: "Texas", stateCode: "TX", lat: 30.2672, lng: -97.7431, areaCode: "512", zipPrefix: "787" },
  { city: "San Antonio", state: "Texas", stateCode: "TX", lat: 29.4241, lng: -98.4936, areaCode: "210", zipPrefix: "782" },
  { city: "Fort Worth", state: "Texas", stateCode: "TX", lat: 32.7555, lng: -97.3308, areaCode: "817", zipPrefix: "761" },
  { city: "Plano", state: "Texas", stateCode: "TX", lat: 33.0198, lng: -96.6989, areaCode: "972", zipPrefix: "750" },
  { city: "Los Angeles", state: "California", stateCode: "CA", lat: 34.0522, lng: -118.2437, areaCode: "213", zipPrefix: "900" },
  { city: "San Diego", state: "California", stateCode: "CA", lat: 32.7157, lng: -117.1611, areaCode: "619", zipPrefix: "921" },
  { city: "San Jose", state: "California", stateCode: "CA", lat: 37.3382, lng: -121.8863, areaCode: "408", zipPrefix: "951" },
  { city: "Sacramento", state: "California", stateCode: "CA", lat: 38.5816, lng: -121.4944, areaCode: "916", zipPrefix: "958" },
  { city: "Miami", state: "Florida", stateCode: "FL", lat: 25.7617, lng: -80.1918, areaCode: "305", zipPrefix: "331" },
  { city: "Orlando", state: "Florida", stateCode: "FL", lat: 28.5383, lng: -81.3792, areaCode: "407", zipPrefix: "328" },
  { city: "Tampa", state: "Florida", stateCode: "FL", lat: 27.9506, lng: -82.4572, areaCode: "813", zipPrefix: "336" },
  { city: "Jacksonville", state: "Florida", stateCode: "FL", lat: 30.3322, lng: -81.6557, areaCode: "904", zipPrefix: "322" },
  { city: "New York", state: "New York", stateCode: "NY", lat: 40.7128, lng: -74.006, areaCode: "212", zipPrefix: "100" },
  { city: "Buffalo", state: "New York", stateCode: "NY", lat: 42.8864, lng: -78.8784, areaCode: "716", zipPrefix: "142" },
  { city: "Chicago", state: "Illinois", stateCode: "IL", lat: 41.8781, lng: -87.6298, areaCode: "312", zipPrefix: "606" },
  { city: "Atlanta", state: "Georgia", stateCode: "GA", lat: 33.749, lng: -84.388, areaCode: "404", zipPrefix: "303" },
  { city: "Phoenix", state: "Arizona", stateCode: "AZ", lat: 33.4484, lng: -112.074, areaCode: "602", zipPrefix: "850" },
  { city: "Scottsdale", state: "Arizona", stateCode: "AZ", lat: 33.4942, lng: -111.9261, areaCode: "480", zipPrefix: "852" },
  { city: "Denver", state: "Colorado", stateCode: "CO", lat: 39.7392, lng: -104.9903, areaCode: "303", zipPrefix: "802" },
  { city: "Seattle", state: "Washington", stateCode: "WA", lat: 47.6062, lng: -122.3321, areaCode: "206", zipPrefix: "981" },
  { city: "Charlotte", state: "North Carolina", stateCode: "NC", lat: 35.2271, lng: -80.8431, areaCode: "704", zipPrefix: "282" },
  { city: "Raleigh", state: "North Carolina", stateCode: "NC", lat: 35.7796, lng: -78.6382, areaCode: "919", zipPrefix: "276" },
  { city: "Nashville", state: "Tennessee", stateCode: "TN", lat: 36.1627, lng: -86.7816, areaCode: "615", zipPrefix: "372" },
  { city: "Las Vegas", state: "Nevada", stateCode: "NV", lat: 36.1699, lng: -115.1398, areaCode: "702", zipPrefix: "891" },
  { city: "Boston", state: "Massachusetts", stateCode: "MA", lat: 42.3601, lng: -71.0589, areaCode: "617", zipPrefix: "021" },
  { city: "Philadelphia", state: "Pennsylvania", stateCode: "PA", lat: 39.9526, lng: -75.1652, areaCode: "215", zipPrefix: "191" },
  { city: "Columbus", state: "Ohio", stateCode: "OH", lat: 39.9612, lng: -82.9988, areaCode: "614", zipPrefix: "432" },
  { city: "Detroit", state: "Michigan", stateCode: "MI", lat: 42.3314, lng: -83.0458, areaCode: "313", zipPrefix: "482" },
  { city: "Minneapolis", state: "Minnesota", stateCode: "MN", lat: 44.9778, lng: -93.265, areaCode: "612", zipPrefix: "554" },
  { city: "Portland", state: "Oregon", stateCode: "OR", lat: 45.5152, lng: -122.6784, areaCode: "503", zipPrefix: "972" },
];

// Weighted so Texas (the example search) has plenty of demo records.
const CITY_WEIGHTS = DEMO_CITIES.map((c) => (c.stateCode === "TX" ? 4 : c.stateCode === "CA" || c.stateCode === "FL" ? 2 : 1));

export const US_STATES = Array.from(
  new Map(DEMO_CITIES.map((c) => [c.stateCode, { code: c.stateCode, name: c.state }])).values(),
).sort((a, b) => a.name.localeCompare(b.name));

const NAME_PREFIX = [
  "Bluebonnet", "Lone Ridge", "Silver Oak", "Harborline", "Keystone Path", "Prairie Gate", "Northstar Avenue",
  "Cedar Hollow", "Granite Bay", "Maple Crest", "Redwood Line", "Sunvale", "Copperfield Lane", "Brightwater",
  "Pinecrest Way", "Ironleaf", "Westbrook Arc", "Clearview Hill", "Amber Field", "Stonegate Row", "Willow Bend",
  "Highmark Lane", "Riverside Arch", "Oakhaven", "Summit Trail", "Bayfront", "Goldleaf", "Meadowlark",
];
const NAME_SUFFIX: Record<BusinessCategory, string[]> = {
  "Mortgage Broker": ["Mortgage Brokers", "Mortgage Group", "Home Loan Brokers", "Mortgage Advisors"],
  "Mortgage Lender": ["Lending Co.", "Home Lending", "Mortgage Lending", "Funding Group"],
  "Loan Officer": ["Loan Team", "Home Loans", "Lending Partners"],
  "Refinance Specialist": ["Refi Center", "Refinance Advisors", "Refinance Group"],
};
const FIRST = ["Jordan", "Taylor", "Morgan", "Casey", "Riley", "Avery", "Quinn", "Jamie", "Reese", "Parker", "Drew", "Logan", "Cameron", "Skyler", "Harper", "Rowan", "Emerson", "Blake", "Sydney", "Dakota"];
const LAST = ["Whitfield", "Calder", "Brennan", "Okafor", "Lindqvist", "Marlowe", "Delgado", "Ashby", "Prescott", "Navarro", "Hollis", "Kendrick", "Vance", "Sorensen", "Albright", "Castillo", "Pemberton", "Rourke", "Fairbanks", "Ellison"];
const STREETS = ["Commerce St", "Main St", "Oak Ave", "Elm St", "Park Blvd", "Center Dr", "Market St", "Lakeview Dr", "Broadway", "Highland Ave", "Cedar Ln", "Washington Ave"];
const TAG_POOL = ["no-website", "needs-reviews", "seo", "web-redesign", "google-ads", "priority", "referral", "branding"];
const NOTE_POOL = [
  "Owner mentioned they rely mostly on referrals.",
  "Asked for a proposal for a new website.",
  "Gatekeeper said to call back after 3 PM.",
  "Interested in review-generation package.",
  "Already working with an agency, contract ends in Q2.",
  "Wants pricing for local SEO.",
];

// Small deterministic PRNG (mulberry32) so the demo set is stable across reloads.
function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function slugify(s: string) {
  return s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

export function generateDemoLeads(count = 160, now = new Date()): Lead[] {
  const rand = mulberry32(20261205);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)];
  const totalWeight = CITY_WEIGHTS.reduce((a, b) => a + b, 0);
  const pickCity = () => {
    let r = rand() * totalWeight;
    for (let i = 0; i < DEMO_CITIES.length; i++) {
      r -= CITY_WEIGHTS[i];
      if (r <= 0) return DEMO_CITIES[i];
    }
    return DEMO_CITIES[0];
  };

  const usedNames = new Set<string>();
  const leads: Lead[] = [];

  for (let i = 0; i < count; i++) {
    const c = pickCity();
    const cat: BusinessCategory = rand() < 0.55 ? "Mortgage Broker" : pick(["Mortgage Lender", "Loan Officer", "Refinance Specialist"] as BusinessCategory[]);
    let businessName = "";
    for (let tries = 0; tries < 10; tries++) {
      businessName = `${pick(NAME_PREFIX)} ${pick(NAME_SUFFIX[cat])}`;
      if (!usedNames.has(businessName)) break;
    }
    if (usedNames.has(businessName)) businessName = `${businessName} of ${c.city}`;
    usedNames.add(businessName);

    const contactName = `${pick(FIRST)} ${pick(LAST)}`;
    const slug = slugify(businessName);

    const wsRoll = rand();
    const websiteStatus: WebsiteStatus = wsRoll < 0.3 ? "None" : wsRoll < 0.6 ? "Outdated" : "Active";
    const website = websiteStatus === "None" ? null : `https://www.${slug}.example`;

    // Skew toward small, under-reviewed businesses — the typical prospect profile.
    const reviewRoll = rand();
    const reviewCount =
      reviewRoll < 0.45 ? Math.floor(rand() * 10) : reviewRoll < 0.8 ? 10 + Math.floor(rand() * 60) : 70 + Math.floor(rand() * 400);
    const rating = reviewCount === 0 ? 0 : Math.round((3 + rand() * 2) * 10) / 10;

    const hasPhone = rand() > 0.12;
    const phone = hasPhone ? `(${c.areaCode}) 555-01${String(Math.floor(rand() * 100)).padStart(2, "0")}` : null;
    const email = rand() > 0.35 ? `info@${slug}.example` : null;

    const lat = c.lat + (rand() - 0.5) * 0.18;
    const lng = c.lng + (rand() - 0.5) * 0.22;

    const daysAgo = Math.floor(rand() * 360);
    const collected = addDays(now, -daysAgo);

    // Status pipeline: older records are further along.
    const sRoll = rand();
    let status: LeadStatus = "New";
    if (daysAgo > 20) {
      status =
        sRoll < 0.3 ? "New" : sRoll < 0.55 ? "Contacted" : sRoll < 0.7 ? "Interested" : sRoll < 0.82 ? "Follow-up" : sRoll < 0.93 ? "Not Interested" : "Converted";
    }

    const callHistory = [] as Lead["callHistory"];
    let lastContacted: string | null = null;
    if (status !== "New") {
      const calls = 1 + Math.floor(rand() * 3);
      for (let k = 0; k < calls; k++) {
        const d = addDays(now, -(1 + Math.floor(rand() * Math.max(1, daysAgo - 1))));
        d.setHours(9 + Math.floor(rand() * 8), Math.floor(rand() * 60));
        if (d > now) d.setTime(now.getTime() - 3600_000);
        const outcome: CallOutcome = pick(["No Answer", "Left Voicemail", "Spoke - Interested", "Call Back Later", "Meeting Booked"] as CallOutcome[]);
        callHistory.push({ id: `call_${i}_${k}`, date: d.toISOString(), outcome, note: "", by: pick(TEAM_MEMBERS) });
      }
      callHistory.sort((a, b) => b.date.localeCompare(a.date));
      lastContacted = callHistory[0].date;
    }

    let followUpDate: string | null = null;
    if (status === "Follow-up" || status === "Interested" || (status === "Contacted" && rand() < 0.5)) {
      followUpDate = toISODate(addDays(now, Math.floor(rand() * 24) - 6));
    }

    const tags = rand() < 0.6 ? Array.from(new Set([pick(TAG_POOL), ...(rand() < 0.4 ? [pick(TAG_POOL)] : [])])) : [];
    const notes =
      status !== "New" && rand() < 0.6
        ? [{ id: `note_${i}`, text: pick(NOTE_POOL), createdAt: lastContacted ?? collected.toISOString(), author: pick(TEAM_MEMBERS) }]
        : [];

    const id = `demo_${String(i + 1).padStart(4, "0")}`;
    leads.push({
      id,
      businessName,
      contactName,
      businessCategory: cat,
      phone,
      email,
      website,
      websiteStatus,
      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(5)},${lng.toFixed(5)}`,
      street: `${100 + Math.floor(rand() * 9800)} ${pick(STREETS)}`,
      city: c.city,
      state: c.state,
      stateCode: c.stateCode,
      zip: `${c.zipPrefix}${String(Math.floor(rand() * 100)).padStart(2, "0")}`,
      lat,
      lng,
      rating,
      reviewCount,
      profileComplete: rand() > 0.45,
      weakBranding: rand() < 0.45,
      status,
      saved: rand() < 0.22,
      tags,
      notes,
      callHistory,
      followUpDate,
      assignedTo: status === "New" && rand() < 0.6 ? null : pick(TEAM_MEMBERS),
      lastContacted,
      dateCollected: toISODate(collected),
      dataSource: DEMO_DATA_SOURCE,
      contactVerification: DEMO_VERIFICATION,
      isDemo: true,
    });
  }
  return leads;
}

export function generateDemoActivity(leads: Lead[]): Activity[] {
  const items: Activity[] = [];
  for (const l of leads) {
    for (const c of l.callHistory) {
      items.push({ id: `act_${c.id}`, at: c.date, type: "call", leadId: l.id, leadName: l.businessName, message: `${c.by} logged a call — ${c.outcome}` });
    }
    for (const n of l.notes) {
      items.push({ id: `act_${n.id}`, at: n.createdAt, type: "note", leadId: l.id, leadName: l.businessName, message: `${n.author} added a note` });
    }
  }
  items.sort((a, b) => b.at.localeCompare(a.at));
  return items.slice(0, 60);
}
