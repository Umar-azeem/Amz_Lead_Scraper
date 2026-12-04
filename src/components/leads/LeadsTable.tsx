import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { LeadCategory, LeadStatus, ScoredLead, TableColumnKey, WebsiteStatus } from "@/types/lead";
import { LEAD_CATEGORIES, LEAD_STATUSES } from "@/types/lead";
import { useLeads } from "@/lib/leads-store";
import { useToast } from "@/components/common/toast";
import {
  Button,
  CategoryBadge,
  ConfirmDialog,
  DemoBadge,
  EmptyState,
  Input,
  ScoreBar,
  Select,
  StatusBadge,
  WebsiteBadge,
  cx,
} from "@/components/common/ui";
import { ExportMenu } from "@/components/leads/ExportMenu";

type SortKey = "businessName" | "city" | "rating" | "reviewCount" | "score" | "status" | "dateCollected";

export function LeadsTable({
  leads,
  emptyTitle = "No leads found",
  emptyDescription = "Try adjusting your search or filters.",
  emptyAction,
  defaultSort = { key: "score", dir: "desc" },
  hideCategoryFilter,
  toolbarExtra,
}: {
  leads: ScoredLead[];
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  defaultSort?: { key: SortKey; dir: "asc" | "desc" };
  hideCategoryFilter?: boolean;
  toolbarExtra?: ReactNode;
}) {
  const { settings, setSaved, deleteLeads, setStatus, openLead } = useLeads();
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"" | LeadCategory>("");
  const [status, setStatusFilter] = useState<"" | LeadStatus>("");
  const [website, setWebsite] = useState<"" | WebsiteStatus>("");
  const [sort, setSort] = useState(defaultSort);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const pageSize = settings.table.pageSize;
  const cols = new Set<TableColumnKey>(settings.table.visibleColumns);
  const compact = settings.table.density === "compact";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((l) => {
      if (category && l.scoreCategory !== category) return false;
      if (status && l.status !== status) return false;
      if (website && l.websiteStatus !== website) return false;
      if (!q) return true;
      return [l.businessName, l.contactName, l.city, l.state, l.stateCode, l.zip, l.email ?? "", l.phone ?? "", ...l.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [leads, query, category, status, website]);

  const sorted = useMemo(() => {
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const av = a[sort.key];
      const bv = b[sort.key];
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [filtered, sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  useEffect(() => setPage(1), [query, category, status, website, pageSize]);
  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);
  const pageRows = sorted.slice((page - 1) * pageSize, page * pageSize);

  // Drop selections for leads that no longer exist in this view
  const leadIds = useMemo(() => new Set(leads.map((l) => l.id)), [leads]);
  const selectedLeads = leads.filter((l) => selected.has(l.id));
  useEffect(() => {
    setSelected((s) => {
      const next = new Set([...s].filter((id) => leadIds.has(id)));
      return next.size === s.size ? s : next;
    });
  }, [leadIds]);

  const allOnPageSelected = pageRows.length > 0 && pageRows.every((r) => selected.has(r.id));
  const togglePage = () =>
    setSelected((s) => {
      const n = new Set(s);
      if (allOnPageSelected) pageRows.forEach((r) => n.delete(r.id));
      else pageRows.forEach((r) => n.add(r.id));
      return n;
    });
  const toggleOne = (id: string) =>
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const headerSort = (key: SortKey) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "businessName" || key === "city" || key === "status" ? "asc" : "desc" }));

  const SortHead = ({ k, children, className }: { k: SortKey; children: ReactNode; className?: string }) => (
    <th className={cx("px-3 py-2.5 text-left font-medium", className)}>
      <button onClick={() => headerSort(k)} className="inline-flex items-center gap-1 hover:text-slate-900">
        {children}
        {sort.key === k ? (sort.dir === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />) : <ArrowUpDown className="h-3 w-3 opacity-40" />}
      </button>
    </th>
  );

  const hasFilters = query || category || status || website;
  const cell = compact ? "px-3 py-1.5" : "px-3 py-3";

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center">
        <div className="relative xl:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, city, ZIP, tag…" className="pl-9" data-testid="table-search" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {!hideCategoryFilter && (
            <Select value={category} onChange={(e) => setCategory(e.target.value as LeadCategory | "")} className="w-auto" aria-label="Lead category">
              <option value="">All categories</option>
              {LEAD_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c} leads
                </option>
              ))}
            </Select>
          )}
          <Select value={status} onChange={(e) => setStatusFilter(e.target.value as LeadStatus | "")} className="w-auto" aria-label="Lead status">
            <option value="">All statuses</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
          <Select value={website} onChange={(e) => setWebsite(e.target.value as WebsiteStatus | "")} className="w-auto" aria-label="Website status">
            <option value="">Any website</option>
            <option value="None">No website</option>
            <option value="Outdated">Outdated website</option>
            <option value="Active">Active website</option>
          </Select>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setCategory("");
                setStatusFilter("");
                setWebsite("");
              }}
            >
              <X className="h-3.5 w-3.5" /> Clear
            </Button>
          )}
          {toolbarExtra}
        </div>
        <div className="flex items-center gap-2 xl:ml-auto">
          <ExportMenu filtered={sorted} selected={selectedLeads} />
        </div>
      </div>

      {/* Bulk action bar */}
      {selected.size > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-b border-orange-100 bg-orange-50/60 px-4 py-2.5 text-sm" data-testid="bulk-bar">
          <span className="font-medium text-orange-900">{selected.size} selected</span>
          <span className="text-orange-300">|</span>
          <Button size="sm" onClick={() => { setSaved([...selected], true); toast.success(`Saved ${selected.size} leads`); }}>
            <Bookmark className="h-3.5 w-3.5" /> Save
          </Button>
          <Select
            className="h-8 w-auto text-xs"
            value=""
            aria-label="Change status of selected"
            onChange={(e) => {
              if (!e.target.value) return;
              setStatus([...selected], e.target.value as LeadStatus);
              toast.success(`Updated ${selected.size} leads`, `Status set to ${e.target.value}`);
            }}
          >
            <option value="">Change status…</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
          <Button size="sm" variant="danger" onClick={() => setConfirmDelete(true)} data-testid="bulk-delete">
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>
            Clear selection
          </Button>
        </div>
      )}

      {/* Table */}
      {sorted.length === 0 ? (
        <EmptyState title={hasFilters ? "No leads match these filters" : emptyTitle} description={hasFilters ? "Clear filters or try a different search." : emptyDescription} action={hasFilters ? undefined : emptyAction} />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm" data-testid="leads-table">
            <thead className="bg-slate-50/80 text-xs text-slate-500">
              <tr>
                <th className="w-10 px-4 py-2.5">
                  <input type="checkbox" checked={allOnPageSelected} onChange={togglePage} aria-label="Select all on page" className="h-4 w-4 rounded border-slate-300 accent-orange-600" />
                </th>
                <SortHead k="businessName">Business</SortHead>
                {cols.has("phone") && <th className="px-3 py-2.5 text-left font-medium">Phone</th>}
                {cols.has("email") && <th className="px-3 py-2.5 text-left font-medium">Email</th>}
                {cols.has("website") && <th className="px-3 py-2.5 text-left font-medium">Website</th>}
                {cols.has("location") && <SortHead k="city">Location</SortHead>}
                {cols.has("rating") && <SortHead k="rating">Rating</SortHead>}
                {cols.has("reviews") && <SortHead k="reviewCount">Reviews</SortHead>}
                {cols.has("score") && <SortHead k="score">Score</SortHead>}
                {cols.has("category") && <th className="px-3 py-2.5 text-left font-medium">Category</th>}
                {cols.has("status") && <SortHead k="status">Status</SortHead>}
                <th className="px-3 py-2.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pageRows.map((l) => (
                <tr
                  key={l.id}
                  data-testid="lead-row"
                  onClick={() => openLead(l.id)}
                  className={cx("cursor-pointer transition-colors hover:bg-slate-50/80", selected.has(l.id) && "bg-orange-50/40")}
                >
                  <td className="px-4" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={selected.has(l.id)} onChange={() => toggleOne(l.id)} aria-label={`Select ${l.businessName}`} className="h-4 w-4 rounded border-slate-300 accent-orange-600" />
                  </td>
                  <td className={cx(cell, "whitespace-nowrap")}>
                    <div className="font-medium text-slate-900">{l.businessName}</div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                      {l.isDemo && <DemoBadge compact />}
                      {cols.has("contact") && (
                        <span>
                          {l.contactName} · {l.businessCategory}
                        </span>
                      )}
                    </div>
                  </td>
                  {cols.has("phone") && <td className={cx(cell, "whitespace-nowrap tabular-nums text-slate-700")}>{l.phone ?? <span className="text-slate-400">—</span>}</td>}
                  {cols.has("email") && <td className={cx(cell, "max-w-[190px] truncate text-slate-600")} title={l.email ?? ""}>{l.email ?? <span className="text-slate-400">—</span>}</td>}
                  {cols.has("website") && (
                    <td className={cell}>
                      <WebsiteBadge status={l.websiteStatus} />
                    </td>
                  )}
                  {cols.has("location") && (
                    <td className={cx(cell, "whitespace-nowrap text-slate-700")}>
                      {l.city}, <span className="text-slate-500">{l.stateCode}</span>
                    </td>
                  )}
                  {cols.has("rating") && (
                    <td className={cx(cell, "whitespace-nowrap")}>
                      {l.reviewCount === 0 ? (
                        <span className="text-xs text-slate-400">No rating</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 tabular-nums text-slate-700">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {l.rating.toFixed(1)}
                        </span>
                      )}
                    </td>
                  )}
                  {cols.has("reviews") && <td className={cx(cell, "tabular-nums text-slate-700")}>{l.reviewCount}</td>}
                  {cols.has("score") && (
                    <td className={cell}>
                      <ScoreBar score={l.score} category={l.scoreCategory} />
                    </td>
                  )}
                  {cols.has("category") && (
                    <td className={cell}>
                      <CategoryBadge category={l.scoreCategory} />
                    </td>
                  )}
                  {cols.has("status") && (
                    <td className={cell}>
                      <StatusBadge status={l.status} />
                    </td>
                  )}
                  <td className={cx(cell, "text-right")} onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        data-testid="save-toggle"
                        aria-label={l.saved ? "Unsave lead" : "Save lead"}
                        title={l.saved ? "Saved — click to remove" : "Save lead"}
                        onClick={() => {
                          setSaved([l.id], !l.saved);
                          toast.success(l.saved ? "Removed from saved" : "Lead saved", l.businessName);
                        }}
                      >
                        {l.saved ? <BookmarkCheck className="h-4 w-4 text-orange-600" /> : <Bookmark className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" aria-label="Open details" title="Open details" onClick={() => openLead(l.id)}>
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {sorted.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-sm text-slate-500 sm:flex-row">
          <span data-testid="table-count">
            Showing <span className="font-medium text-slate-900">{(page - 1) * pageSize + 1}</span>–
            <span className="font-medium text-slate-900">{Math.min(page * pageSize, sorted.length)}</span> of{" "}
            <span className="font-medium text-slate-900">{sorted.length}</span> leads
          </span>
          <div className="flex items-center gap-1">
            <Button size="icon" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} aria-label="Previous page">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {pageNumbers(page, pageCount).map((n, i) =>
              n === -1 ? (
                <span key={`e${i}`} className="px-1">…</span>
              ) : (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={cx("h-8 min-w-8 rounded-lg px-2 text-sm tabular-nums", n === page ? "bg-slate-900 font-semibold text-white" : "hover:bg-slate-100")}
                >
                  {n}
                </button>
              ),
            )}
            <Button size="icon" onClick={() => setPage((p) => Math.min(pageCount, p + 1))} disabled={page === pageCount} aria-label="Next page">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={`Delete ${selected.size} lead${selected.size === 1 ? "" : "s"}?`}
        message="They will be removed from this browser's local data. You can restore the full demo set from Settings → Reset demo data."
        onConfirm={() => {
          const n = selected.size;
          deleteLeads([...selected]);
          setSelected(new Set());
          toast.success(`Deleted ${n} lead${n === 1 ? "" : "s"}`);
        }}
      />
    </div>
  );
}

function pageNumbers(page: number, count: number): number[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const out: number[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(count - 1, page + 1);
  if (start > 2) out.push(-1);
  for (let i = start; i <= end; i++) out.push(i);
  if (end < count - 1) out.push(-1);
  out.push(count);
  return out;
}
