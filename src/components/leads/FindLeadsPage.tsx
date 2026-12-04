import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Columns2,
  FlaskConical,
  Globe,
  List,
  LoaderCircle,
  Map as MapIcon,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  SearchX,
  Star,
} from "lucide-react";
import type { BusinessCategory, LeadCategory, ScoredLead } from "@/types/lead";
import { BUSINESS_CATEGORIES, LEAD_CATEGORIES } from "@/types/lead";
import { DEMO_CITIES, US_STATES } from "@/data/demo-leads";
import { useLeads } from "@/lib/leads-store";
import { useToast } from "@/components/common/toast";
import {
  Button,
  Card,
  CategoryBadge,
  DemoBadge,
  EmptyState,
  Input,
  Label,
  PageHeader,
  ScoreBar,
  Select,
  Skeleton,
  WebsiteBadge,
  cx,
} from "@/components/common/ui";
import { LeadMap } from "@/components/maps/LeadMap";
import { LeadsTable } from "@/components/leads/LeadsTable";
import { ExportMenu } from "@/components/leads/ExportMenu";

type Num = number | "";
interface Filters {
  category: "" | BusinessCategory;
  country: "United States";
  state: string; // code
  city: string;
  zip: string;
  radius: number; // miles, 0 = city limits / any
  minRating: Num;
  maxRating: Num;
  minReviews: Num;
  maxReviews: Num;
  website: "any" | "has" | "none" | "outdated";
  minScore: number;
  leadCategory: "" | LeadCategory;
}

const DEFAULT_FILTERS: Filters = {
  category: "Mortgage Broker",
  country: "United States",
  state: "TX",
  city: "",
  zip: "",
  radius: 0,
  minRating: "",
  maxRating: "",
  minReviews: "",
  maxReviews: "",
  website: "any",
  minScore: 0,
  leadCategory: "",
};

const PRESETS: { label: string; filters: Partial<Filters> }[] = [
  { label: "Dallas, TX · ≤ 10 reviews", filters: { category: "Mortgage Broker", state: "TX", city: "Dallas", radius: 25, maxReviews: 10 } },
  { label: "Texas · no website", filters: { category: "", state: "TX", website: "none" } },
  { label: "Hot leads nationwide", filters: { category: "", state: "", leadCategory: "Hot" } },
  { label: "Florida · rating below 4", filters: { category: "", state: "FL", maxRating: 3.9 } },
];

function milesBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 3958.8;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

function applyFilters(leads: ScoredLead[], f: Filters): ScoredLead[] {
  const center = f.city ? DEMO_CITIES.find((c) => c.city === f.city && (!f.state || c.stateCode === f.state)) : undefined;
  return leads.filter((l) => {
    if (f.category && l.businessCategory !== f.category) return false;
    if (f.state && l.stateCode !== f.state) return false;
    if (f.city) {
      if (center && f.radius > 0) {
        if (milesBetween(center, l) > f.radius) return false;
      } else if (l.city !== f.city) return false;
    }
    if (f.zip.trim() && !l.zip.startsWith(f.zip.trim())) return false;
    if (f.minRating !== "" && l.rating < f.minRating) return false;
    if (f.maxRating !== "" && l.rating > f.maxRating) return false;
    if (f.minReviews !== "" && l.reviewCount < f.minReviews) return false;
    if (f.maxReviews !== "" && l.reviewCount > f.maxReviews) return false;
    if (f.website === "has" && !l.website) return false;
    if (f.website === "none" && l.website) return false;
    if (f.website === "outdated" && l.websiteStatus !== "Outdated") return false;
    if (l.score < f.minScore) return false;
    if (f.leadCategory && l.scoreCategory !== f.leadCategory) return false;
    return true;
  });
}

const num = (v: string): Num => (v === "" ? "" : Number(v));

export function FindLeadsPage() {
  const { leads, openLead, setSaved } = useLeads();
  const toast = useToast();
  const [draft, setDraft] = useState<Filters>(DEFAULT_FILTERS);
  const [applied, setApplied] = useState<Filters>(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [searchCount, setSearchCount] = useState(0);
  const [view, setView] = useState<"split" | "list" | "map">("split");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Initial "search" on first load
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const results = useMemo(() => applyFilters(leads, applied).sort((a, b) => b.score - a.score), [leads, applied]);
  const points = useMemo(
    () => results.map((r) => ({ id: r.id, lat: r.lat, lng: r.lng, category: r.scoreCategory, label: r.businessName })),
    [results],
  );

  const runSearch = (f: Filters = draft) => {
    setDraft(f);
    setLoading(true);
    setSelectedId(null);
    setTimeout(() => {
      setApplied(f);
      setLoading(false);
      setSearchCount((c) => c + 1);
      const n = applyFilters(leads, f).length;
      if (n === 0) toast.info("No demo businesses matched", "Try widening the filters.");
      else toast.success(`${n} demo businesses found`, "Sample data for prototype preview only.");
    }, 650);
  };

  // Scroll the selected card into view when picked from the map
  useEffect(() => {
    if (!selectedId || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-card-id="${selectedId}"]`);
    el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selectedId]);

  const cityOptions = DEMO_CITIES.filter((c) => !draft.state || c.stateCode === draft.state);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setDraft((d) => ({ ...d, [k]: v }));

  const popup = (id: string) => {
    const l = results.find((r) => r.id === id);
    if (!l) return null;
    return (
      <div className="text-sm">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold leading-snug text-slate-900">{l.businessName}</p>
          <CategoryBadge category={l.scoreCategory} />
        </div>
        <p className="mt-0.5 text-xs text-slate-500">
          {l.street}, {l.city}, {l.stateCode} {l.zip}
        </p>
        <div className="mt-2 flex items-center gap-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {l.reviewCount ? l.rating.toFixed(1) : "—"} ({l.reviewCount})
          </span>
          <span>Score {l.score}</span>
          <WebsiteBadge status={l.websiteStatus} />
        </div>
        <p className="mt-2 text-[11px] text-violet-700">Demo record · not verified</p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" variant="primary" className="flex-1" onClick={() => openLead(l.id)} data-testid="popup-details">
            View details
          </Button>
          <Button size="sm" onClick={() => { setSaved([l.id], !l.saved); toast.success(l.saved ? "Removed from saved" : "Lead saved", l.businessName); }}>
            {l.saved ? <BookmarkCheck className="h-3.5 w-3.5 text-orange-600" /> : <Bookmark className="h-3.5 w-3.5" />}
            {l.saved ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <>
      <PageHeader
        title="Find Leads"
        description="Discover mortgage brokers by location, reviews, website status and lead score."
        actions={<ExportMenu filtered={results} selected={[]} />}
      />

      <div className="mb-4 flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm text-violet-900">
        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <span className="font-semibold">Prototype search.</span> Results come from a built-in set of fictional demo businesses — no live scraping or business-search API is connected yet. Do not treat these as real or verified prospects.
        </p>
      </div>

      {/* Filters */}
      <Card className="p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runSearch();
          }}
        >
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            <div>
              <Label>Business category</Label>
              <Select value={draft.category} onChange={(e) => set("category", e.target.value as Filters["category"])} data-testid="f-category">
                <option value="">All categories</option>
                {BUSINESS_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Country</Label>
              <Select value={draft.country} onChange={() => {}}>
                <option>United States</option>
              </Select>
            </div>
            <div>
              <Label>State</Label>
              <Select
                value={draft.state}
                data-testid="f-state"
                onChange={(e) => setDraft((d) => ({ ...d, state: e.target.value, city: "" }))}
              >
                <option value="">All states</option>
                {US_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>City</Label>
              <Select value={draft.city} onChange={(e) => set("city", e.target.value)} data-testid="f-city">
                <option value="">All cities</option>
                {cityOptions.map((c) => (
                  <option key={`${c.city}-${c.stateCode}`} value={c.city}>
                    {c.city}
                    {draft.state ? "" : `, ${c.stateCode}`}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>ZIP code</Label>
              <Input value={draft.zip} onChange={(e) => set("zip", e.target.value.replace(/\D/g, "").slice(0, 5))} placeholder="e.g. 752" inputMode="numeric" />
            </div>
            <div>
              <Label>Search radius</Label>
              <Select value={draft.radius} onChange={(e) => set("radius", Number(e.target.value))} disabled={!draft.city} title={draft.city ? "" : "Pick a city to use a radius"}>
                <option value={0}>City limits</option>
                {[5, 10, 25, 50, 100].map((r) => (
                  <option key={r} value={r}>
                    {r} miles
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Minimum rating</Label>
              <Input type="number" step="0.1" min={0} max={5} value={draft.minRating} onChange={(e) => set("minRating", num(e.target.value))} placeholder="0.0" />
            </div>
            <div>
              <Label>Maximum rating</Label>
              <Input type="number" step="0.1" min={0} max={5} value={draft.maxRating} onChange={(e) => set("maxRating", num(e.target.value))} placeholder="5.0" />
            </div>
            <div>
              <Label>Minimum reviews</Label>
              <Input type="number" min={0} value={draft.minReviews} onChange={(e) => set("minReviews", num(e.target.value))} placeholder="Any" />
            </div>
            <div>
              <Label>Maximum reviews</Label>
              <Input type="number" min={0} value={draft.maxReviews} onChange={(e) => set("maxReviews", num(e.target.value))} placeholder="Any" data-testid="f-max-reviews" />
            </div>
            <div>
              <Label>Website availability</Label>
              <Select value={draft.website} onChange={(e) => set("website", e.target.value as Filters["website"])} data-testid="f-website">
                <option value="any">Any</option>
                <option value="has">Has a website</option>
                <option value="none">No website</option>
                <option value="outdated">Outdated website</option>
              </Select>
            </div>
            <div>
              <Label>Lead category</Label>
              <Select value={draft.leadCategory} onChange={(e) => set("leadCategory", e.target.value as Filters["leadCategory"])} data-testid="f-lead-category">
                <option value="">All</option>
                {LEAD_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c} leads
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 lg:flex-row lg:items-center">
            <div className="flex-1 lg:max-w-md">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">Minimum lead score</span>
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-slate-700">{draft.minScore}+</span>
              </div>
              <input type="range" min={0} max={100} step={5} value={draft.minScore} onChange={(e) => set("minScore", Number(e.target.value))} className="w-full accent-orange-600" aria-label="Minimum lead score" />
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
              <Button
                variant="ghost"
                onClick={() => {
                  setDraft(DEFAULT_FILTERS);
                }}
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </Button>
              <Button type="submit" variant="primary" disabled={loading} data-testid="search-button" className="min-w-32">
                {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                {loading ? "Searching…" : "Search"}
              </Button>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Quick searches:</span>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => runSearch({ ...DEFAULT_FILTERS, ...p.filters })}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-orange-300 hover:text-orange-700"
              >
                {p.label}
              </button>
            ))}
          </div>
        </form>
      </Card>

      {/* Results header */}
      <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin text-orange-600" /> Searching demo directory…
            </span>
          ) : (
            <>
              <span data-testid="results-count">
                <span className="font-semibold text-slate-900">{results.length}</span> demo businesses found
              </span>
              <DemoBadge compact />
            </>
          )}
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm" role="tablist" aria-label="Result view">
          {(
            [
              ["split", "Map + list", Columns2],
              ["list", "Table", List],
              ["map", "Map", MapIcon],
            ] as const
          ).map(([v, label, Icon]) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              data-testid={`view-${v}`}
              onClick={() => setView(v)}
              className={cx("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition", view === v ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900")}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,420px)_1fr]">
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-[560px] rounded-xl" />
        </div>
      ) : results.length === 0 ? (
        <Card>
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title="No businesses match these filters"
            description="Widen the radius, remove the review limits or choose another state."
            action={
              <Button onClick={() => runSearch(DEFAULT_FILTERS)}>
                <RotateCcw className="h-4 w-4" /> Reset filters
              </Button>
            }
          />
        </Card>
      ) : view === "list" ? (
        <LeadsTable leads={results} />
      ) : (
        <div className={cx("grid grid-cols-1 gap-4", view === "split" && "lg:grid-cols-[minmax(0,420px)_1fr]")}>
          {view === "split" && (
            <div ref={listRef} className="max-h-[620px] space-y-3 overflow-y-auto pr-1" data-testid="results-list">
              {results.map((l) => (
                <ResultCard
                  key={l.id}
                  lead={l}
                  selected={selectedId === l.id}
                  onSelect={() => setSelectedId(l.id)}
                  onOpen={() => openLead(l.id)}
                  onToggleSave={() => {
                    setSaved([l.id], !l.saved);
                    toast.success(l.saved ? "Removed from saved" : "Lead saved", l.businessName);
                  }}
                />
              ))}
            </div>
          )}
          <Card className="overflow-hidden">
            <div className={view === "split" ? "h-[620px]" : "h-[680px]"}>
              <LeadMap points={points} selectedId={selectedId} onSelect={setSelectedId} renderPopup={popup} fitKey={`${searchCount}-${view}`} />
            </div>
          </Card>
        </div>
      )}
    </>
  );
}

function ResultCard({
  lead: l,
  selected,
  onSelect,
  onOpen,
  onToggleSave,
}: {
  lead: ScoredLead;
  selected: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onToggleSave: () => void;
}) {
  return (
    <div
      data-card-id={l.id}
      data-testid="result-card"
      onClick={onSelect}
      className={cx(
        "cursor-pointer rounded-xl border bg-white p-4 transition",
        selected ? "border-orange-400 ring-4 ring-orange-500/10" : "border-slate-200/80 hover:border-slate-300 hover:shadow-sm",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="truncate font-semibold text-slate-900">{l.businessName}</p>
          </div>
          <p className="truncate text-xs text-slate-500">
            {l.contactName} · {l.businessCategory}
          </p>
        </div>
        <CategoryBadge category={l.scoreCategory} />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5 truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          {l.city}, {l.stateCode} {l.zip}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {l.reviewCount ? l.rating.toFixed(1) : "No rating"} · {l.reviewCount} reviews
        </span>
        <span className="inline-flex items-center gap-1.5 truncate">
          <Phone className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          {l.phone ?? "No phone"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <WebsiteBadge status={l.websiteStatus} />
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2">
          <ScoreBar score={l.score} category={l.scoreCategory} />
          <DemoBadge compact />
        </div>
        <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
          <Button size="sm" variant="ghost" onClick={onToggleSave} aria-label={l.saved ? "Unsave" : "Save lead"}>
            {l.saved ? <BookmarkCheck className="h-4 w-4 text-orange-600" /> : <Bookmark className="h-4 w-4" />}
            {l.saved ? "Saved" : "Save"}
          </Button>
          <Button size="sm" onClick={onOpen}>
            Details
          </Button>
        </div>
      </div>
    </div>
  );
}
