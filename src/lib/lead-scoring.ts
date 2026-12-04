import type {
  AppSettings,
  Lead,
  LeadCategory,
  ScoredLead,
  ScoreItem,
  ScoringRuleKey,
} from "@/types/lead";

export const MAX_SCORE = 100;

export const SCORING_RULE_ORDER: ScoringRuleKey[] = [
  "fewReviews",
  "lowRating",
  "noWebsite",
  "outdatedWebsite",
  "incompleteProfile",
  "weakBranding",
  "publicPhone",
];

export function ruleLabel(key: ScoringRuleKey, s: AppSettings): string {
  switch (key) {
    case "fewReviews":
      return `Fewer than ${s.reviewThreshold} reviews`;
    case "lowRating":
      return `Rating below ${s.ratingThreshold}`;
    case "noWebsite":
      return "No website";
    case "outdatedWebsite":
      return "Outdated website";
    case "incompleteProfile":
      return "Incomplete business profile";
    case "weakBranding":
      return "Weak branding";
    case "publicPhone":
      return "Public business phone available";
  }
}

export const RULE_HELP: Record<ScoringRuleKey, string> = {
  fewReviews: "Low social proof — a strong reason to offer reputation / review services.",
  lowRating: "Below-average rating suggests a reputation management opportunity.",
  noWebsite: "No website at all — highest-value web design prospect.",
  outdatedWebsite: "Website exists but looks dated or is not mobile friendly.",
  incompleteProfile: "Missing hours, photos or description on the business profile.",
  weakBranding: "Inconsistent logo, colours or messaging across channels.",
  publicPhone: "A public phone number means the lead is reachable right away.",
};

function ruleApplies(key: ScoringRuleKey, lead: Lead, s: AppSettings): boolean {
  switch (key) {
    case "fewReviews":
      return lead.reviewCount < s.reviewThreshold;
    case "lowRating":
      return lead.rating < s.ratingThreshold;
    case "noWebsite":
      return lead.websiteStatus === "None" || !lead.website;
    case "outdatedWebsite":
      return lead.websiteStatus === "Outdated" && !!lead.website;
    case "incompleteProfile":
      return !lead.profileComplete;
    case "weakBranding":
      return lead.weakBranding;
    case "publicPhone":
      return !!lead.phone;
  }
}

export function categorize(score: number, s: AppSettings): LeadCategory {
  if (score >= s.thresholds.hot) return "Hot";
  if (score >= s.thresholds.warm) return "Warm";
  return "Cold";
}

export function scoreLead(lead: Lead, s: AppSettings): ScoredLead {
  const breakdown: ScoreItem[] = SCORING_RULE_ORDER.map((key) => {
    const rule = s.scoring[key];
    const applied = rule.enabled && ruleApplies(key, lead, s);
    return {
      key,
      label: ruleLabel(key, s),
      points: rule.enabled ? rule.points : 0,
      applied,
    };
  });
  const raw = breakdown.reduce((sum, b) => sum + (b.applied ? b.points : 0), 0);
  const score = Math.max(0, Math.min(MAX_SCORE, raw));
  return { ...lead, score, scoreCategory: categorize(score, s), breakdown };
}

export function scoreLeads(leads: Lead[], s: AppSettings): ScoredLead[] {
  return leads.map((l) => scoreLead(l, s));
}
