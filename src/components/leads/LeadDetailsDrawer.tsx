import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bookmark,
  BookmarkCheck,
  Building2,
  CalendarDays,
  Check,
  CircleCheck,
  CircleX,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Pencil,
  Phone,
  PhoneCall,
  Plus,
  Star,
  StickyNote,
  Tag,
  Target,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import type { CallOutcome, Lead, LeadStatus, WebsiteStatus } from "@/types/lead";
import { BUSINESS_CATEGORIES, CALL_OUTCOMES, LEAD_STATUSES, WEBSITE_STATUSES } from "@/types/lead";
import { TEAM_MEMBERS, US_STATES, toISODate } from "@/data/demo-leads";
import { useLeads } from "@/lib/leads-store";
import { useToast } from "@/components/common/toast";
import {
  Button,
  CategoryBadge,
  ConfirmDialog,
  DemoBadge,
  Input,
  Label,
  Select,
  StatusBadge,
  WebsiteBadge,
  cx,
} from "@/components/common/ui";
import { LeadMap } from "@/components/maps/LeadMap";

function Section({ title, icon, action, children }: { title: string; icon: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <span className="text-slate-400">{icon}</span>
          {title}
        </h3>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[130px_1fr] gap-3 py-1.5 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className="min-w-0 break-words text-slate-900">{children}</dd>
    </div>
  );
}

const fmt = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

type Draft = Pick<
  Lead,
  "businessName" | "contactName" | "businessCategory" | "phone" | "email" | "website" | "websiteStatus" | "street" | "city" | "stateCode" | "zip" | "rating" | "reviewCount" | "profileComplete" | "weakBranding"
>;

export function LeadDetailsDrawer() {
  const { openLeadId, openLead, getLead, updateLead, setStatus, setSaved, deleteLeads, addNote, deleteNote, logCall } = useLeads();
  const toast = useToast();
  const lead = openLeadId ? getLead(openLeadId) : undefined;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [noteText, setNoteText] = useState("");
  const [tagText, setTagText] = useState("");
  const [callOutcome, setCallOutcome] = useState<CallOutcome>("No Answer");
  const [callNote, setCallNote] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setEditing(false);
    setNoteText("");
    setTagText("");
    setCallNote("");
  }, [openLeadId]);

  useEffect(() => {
    if (!openLeadId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !confirmDelete && openLead(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openLeadId, openLead, confirmDelete]);

  if (!lead) return null;

  const startEdit = () => {
    setDraft({
      businessName: lead.businessName,
      contactName: lead.contactName,
      businessCategory: lead.businessCategory,
      phone: lead.phone,
      email: lead.email,
      website: lead.website,
      websiteStatus: lead.websiteStatus,
      street: lead.street,
      city: lead.city,
      stateCode: lead.stateCode,
      zip: lead.zip,
      rating: lead.rating,
      reviewCount: lead.reviewCount,
      profileComplete: lead.profileComplete,
      weakBranding: lead.weakBranding,
    });
    setEditing(true);
  };

  const saveEdit = () => {
    if (!draft) return;
    if (!draft.businessName.trim()) {
      toast.error("Business name is required");
      return;
    }
    const website = draft.website?.trim() || null;
    const state = US_STATES.find((s) => s.code === draft.stateCode)?.name ?? lead.state;
    updateLead(
      lead.id,
      {
        ...draft,
        businessName: draft.businessName.trim(),
        phone: draft.phone?.trim() || null,
        email: draft.email?.trim() || null,
        website,
        websiteStatus: website ? (draft.websiteStatus === "None" ? "Active" : draft.websiteStatus) : "None",
        state,
        rating: Math.max(0, Math.min(5, Number(draft.rating) || 0)),
        reviewCount: Math.max(0, Math.floor(Number(draft.reviewCount) || 0)),
      },
      { type: "edit", message: "Lead details edited" },
    );
    setEditing(false);
    toast.success("Lead updated", "Score recalculated with the new details.");
  };

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setDraft((d) => (d ? { ...d, [k]: v } : d));

  const addTag = () => {
    const t = tagText.trim().toLowerCase().replace(/\s+/g, "-");
    if (!t) return;
    if (lead.tags.includes(t)) {
      toast.info("Tag already added");
      return;
    }
    updateLead(lead.id, { tags: [...lead.tags, t] }, { type: "tag", message: `Tag “${t}” added` });
    setTagText("");
  };

  const today = toISODate(new Date());
  const overdue = lead.followUpDate && lead.followUpDate < today;

  return (
    <div className="fixed inset-0 z-[60]" data-testid="lead-drawer">
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]" onClick={() => openLead(null)} />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col bg-slate-50 shadow-2xl animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="border-b border-slate-200 bg-white px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <CategoryBadge category={lead.scoreCategory} />
                <StatusBadge status={lead.status} />
                {lead.isDemo && <DemoBadge />}
              </div>
              <h2 className="truncate text-xl font-semibold text-slate-900" data-testid="drawer-title">
                {lead.businessName}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                {lead.businessCategory} · {lead.city}, {lead.stateCode}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button
                size="sm"
                variant={lead.saved ? "outline" : "primary"}
                data-testid="drawer-save"
                onClick={() => {
                  setSaved([lead.id], !lead.saved);
                  toast.success(lead.saved ? "Removed from saved" : "Lead saved");
                }}
              >
                {lead.saved ? <BookmarkCheck className="h-4 w-4 text-orange-600" /> : <Bookmark className="h-4 w-4" />}
                {lead.saved ? "Saved" : "Save lead"}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setConfirmDelete(true)} aria-label="Delete lead" title="Delete lead">
                <Trash2 className="h-4 w-4 text-red-600" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => openLead(null)} aria-label="Close details">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
          {lead.isDemo && (
            <p className="mt-3 rounded-lg bg-violet-50 px-3 py-2 text-xs text-violet-800 ring-1 ring-inset ring-violet-200">
              Fictional demonstration record — contact details are placeholders (555-01XX numbers, .example domains) and have not been verified.
            </p>
          )}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {/* Management */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-white p-4 sm:grid-cols-3">
            <div>
              <Label>Lead status</Label>
              <Select
                value={lead.status}
                data-testid="drawer-status"
                onChange={(e) => {
                  setStatus([lead.id], e.target.value as LeadStatus);
                  toast.success("Status updated", e.target.value);
                }}
              >
                {LEAD_STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Assigned employee</Label>
              <Select
                value={lead.assignedTo ?? ""}
                data-testid="drawer-assign"
                onChange={(e) => {
                  const v = e.target.value || null;
                  updateLead(lead.id, { assignedTo: v }, { type: "assign", message: v ? `Assigned to ${v}` : "Unassigned" });
                  toast.success(v ? `Assigned to ${v}` : "Lead unassigned");
                }}
              >
                <option value="">Unassigned</option>
                {TEAM_MEMBERS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Follow-up date</Label>
              <div className="flex gap-1">
                <Input
                  type="date"
                  data-testid="drawer-followup"
                  value={lead.followUpDate ?? ""}
                  className={cx(overdue && "border-red-300 text-red-700")}
                  onChange={(e) => {
                    const v = e.target.value || null;
                    updateLead(lead.id, { followUpDate: v }, { type: "followup", message: v ? `Follow-up scheduled for ${v}` : "Follow-up cleared" });
                    if (v) toast.success("Follow-up scheduled", v);
                  }}
                />
                {lead.followUpDate && (
                  <Button size="icon" variant="ghost" className="h-9 w-9" aria-label="Clear follow-up" onClick={() => updateLead(lead.id, { followUpDate: null }, { type: "followup", message: "Follow-up cleared" })}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
              {overdue && <p className="mt-1 text-[11px] font-medium text-red-600">Overdue</p>}
            </div>
          </div>

          {/* Business info */}
          <Section
            title="Business & contact information"
            icon={<Building2 className="h-4 w-4" />}
            action={
              editing ? (
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
                    Cancel
                  </Button>
                  <Button size="sm" variant="primary" onClick={saveEdit} data-testid="drawer-save-edit">
                    <Check className="h-3.5 w-3.5" /> Save changes
                  </Button>
                </div>
              ) : (
                <Button size="sm" onClick={startEdit} data-testid="drawer-edit">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Button>
              )
            }
          >
            {editing && draft ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label>Business name</Label>
                  <Input value={draft.businessName} onChange={(e) => set("businessName", e.target.value)} data-testid="edit-business-name" />
                </div>
                <div>
                  <Label>Broker / contact name</Label>
                  <Input value={draft.contactName} onChange={(e) => set("contactName", e.target.value)} />
                </div>
                <div>
                  <Label>Business category</Label>
                  <Select value={draft.businessCategory} onChange={(e) => set("businessCategory", e.target.value as Draft["businessCategory"])}>
                    {BUSINESS_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label>Business phone</Label>
                  <Input value={draft.phone ?? ""} onChange={(e) => set("phone", e.target.value)} placeholder="(214) 555-0100" />
                </div>
                <div>
                  <Label>Public business email</Label>
                  <Input type="email" value={draft.email ?? ""} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div>
                  <Label>Website URL</Label>
                  <Input value={draft.website ?? ""} onChange={(e) => set("website", e.target.value)} placeholder="Leave empty if none" />
                </div>
                <div>
                  <Label>Website status</Label>
                  <Select value={draft.websiteStatus} onChange={(e) => set("websiteStatus", e.target.value as WebsiteStatus)}>
                    {WEBSITE_STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </Select>
                </div>
                <div className="sm:col-span-2">
                  <Label>Street address</Label>
                  <Input value={draft.street} onChange={(e) => set("street", e.target.value)} />
                </div>
                <div>
                  <Label>City</Label>
                  <Input value={draft.city} onChange={(e) => set("city", e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>State</Label>
                    <Select value={draft.stateCode} onChange={(e) => set("stateCode", e.target.value)}>
                      {US_STATES.map((s) => (
                        <option key={s.code} value={s.code}>
                          {s.code}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div>
                    <Label>ZIP</Label>
                    <Input value={draft.zip} onChange={(e) => set("zip", e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label>Rating (0–5)</Label>
                  <Input type="number" step="0.1" min={0} max={5} value={draft.rating} onChange={(e) => set("rating", Number(e.target.value))} />
                </div>
                <div>
                  <Label>Review count</Label>
                  <Input type="number" min={0} value={draft.reviewCount} onChange={(e) => set("reviewCount", Number(e.target.value))} data-testid="edit-reviews" />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" className="h-4 w-4 accent-orange-600" checked={draft.profileComplete} onChange={(e) => set("profileComplete", e.target.checked)} />
                  Business profile is complete
                </label>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" className="h-4 w-4 accent-orange-600" checked={draft.weakBranding} onChange={(e) => set("weakBranding", e.target.checked)} />
                  Weak branding
                </label>
              </div>
            ) : (
              <dl className="divide-y divide-slate-100">
                <Row label="Contact">
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3.5 w-3.5 text-slate-400" />
                    {lead.contactName}
                  </span>
                </Row>
                <Row label="Phone">
                  {lead.phone ? (
                    <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1.5 text-slate-900 hover:text-orange-700">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      {lead.phone}
                    </a>
                  ) : (
                    <span className="text-slate-400">Not available</span>
                  )}
                </Row>
                <Row label="Email">
                  {lead.email ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      {lead.email}
                    </span>
                  ) : (
                    <span className="text-slate-400">Not available</span>
                  )}
                </Row>
                <Row label="Website">
                  <span className="inline-flex flex-wrap items-center gap-2">
                    {lead.website ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Globe className="h-3.5 w-3.5 text-slate-400" />
                        {lead.website.replace(/^https?:\/\//, "")}
                      </span>
                    ) : null}
                    <WebsiteBadge status={lead.websiteStatus} />
                  </span>
                </Row>
                <Row label="Address">
                  <span className="inline-flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    {lead.street}, {lead.city}, {lead.stateCode} {lead.zip}
                  </span>
                </Row>
                <Row label="Rating">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {lead.reviewCount === 0 ? "No rating yet" : lead.rating.toFixed(1)}
                    <span className="text-slate-400">· {lead.reviewCount} reviews</span>
                  </span>
                </Row>
                <Row label="Profile">
                  {lead.profileComplete ? "Complete" : "Incomplete"} · {lead.weakBranding ? "Weak branding" : "Branding OK"}
                </Row>
                <Row label="Data source">{lead.dataSource}</Row>
                <Row label="Verification">
                  <span className="text-amber-700">{lead.contactVerification}</span>
                </Row>
                <Row label="Date collected">{lead.dateCollected}</Row>
              </dl>
            )}
          </Section>

          {/* Location */}
          <Section
            title="Business location"
            icon={<MapPin className="h-4 w-4" />}
            action={
              lead.googleMapsUrl ? (
                <a href={lead.googleMapsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-orange-700 hover:underline">
                  Open coordinates in Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              ) : undefined
            }
          >
            <div className="h-48 overflow-hidden rounded-lg">
              <LeadMap points={[{ id: lead.id, lat: lead.lat, lng: lead.lng, category: lead.scoreCategory, label: lead.businessName }]} selectedId={null} onSelect={() => {}} fitKey={lead.id} className="min-h-0" />
            </div>
          </Section>

          {/* Score */}
          <Section
            title="Lead score breakdown"
            icon={<Target className="h-4 w-4" />}
            action={
              <Link to="/settings" onClick={() => openLead(null)} className="text-xs font-medium text-orange-700 hover:underline">
                Adjust scoring
              </Link>
            }
          >
            <div className="mb-4 flex items-center gap-4">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" strokeWidth="3.5" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke={lead.scoreCategory === "Hot" ? "#ef4444" : lead.scoreCategory === "Warm" ? "#f59e0b" : "#0ea5e9"}
                    strokeDasharray={`${lead.score} 100`}
                  />
                </svg>
                <span className="text-lg font-bold tabular-nums text-slate-900" data-testid="drawer-score">
                  {lead.score}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{lead.scoreCategory} lead</p>
                <p className="text-xs text-slate-500">Score out of 100, calculated from the rules below.</p>
              </div>
            </div>
            <ul className="space-y-1.5">
              {lead.breakdown.map((b) => (
                <li key={b.key} className={cx("flex items-center justify-between rounded-lg px-3 py-2 text-sm", b.applied ? "bg-emerald-50/70" : "bg-slate-50")}>
                  <span className="flex items-center gap-2">
                    {b.applied ? <CircleCheck className="h-4 w-4 text-emerald-600" /> : <CircleX className="h-4 w-4 text-slate-300" />}
                    <span className={b.applied ? "text-slate-900" : "text-slate-400"}>{b.label}</span>
                  </span>
                  <span className={cx("font-semibold tabular-nums", b.applied ? "text-emerald-700" : "text-slate-300")}>+{b.points}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Tags */}
          <Section title="Tags" icon={<Tag className="h-4 w-4" />}>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {lead.tags.length === 0 && <span className="text-sm text-slate-400">No tags yet.</span>}
              {lead.tags.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-1 pl-2.5 pr-1 text-xs font-medium text-slate-700">
                  #{t}
                  <button
                    className="rounded-full p-0.5 hover:bg-slate-200"
                    aria-label={`Remove tag ${t}`}
                    onClick={() => updateLead(lead.id, { tags: lead.tags.filter((x) => x !== t) }, { type: "tag", message: `Tag “${t}” removed` })}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                addTag();
              }}
            >
              <Input value={tagText} onChange={(e) => setTagText(e.target.value)} placeholder="Add a tag, e.g. seo" data-testid="tag-input" />
              <Button type="submit">
                <Plus className="h-4 w-4" /> Add
              </Button>
            </form>
          </Section>

          {/* Calls */}
          <Section title="Call history" icon={<PhoneCall className="h-4 w-4" />}>
            <form
              className="mb-4 grid grid-cols-1 gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-[180px_1fr_auto]"
              onSubmit={(e) => {
                e.preventDefault();
                logCall(lead.id, callOutcome, callNote.trim());
                setCallNote("");
                toast.success("Call logged", callOutcome);
              }}
            >
              <Select value={callOutcome} onChange={(e) => setCallOutcome(e.target.value as CallOutcome)} data-testid="call-outcome">
                {CALL_OUTCOMES.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
              <Input value={callNote} onChange={(e) => setCallNote(e.target.value)} placeholder="Call note (optional)" />
              <Button type="submit" variant="secondary" data-testid="log-call">
                <PhoneCall className="h-4 w-4" /> Log call
              </Button>
            </form>
            {lead.callHistory.length === 0 ? (
              <p className="text-sm text-slate-400">No calls logged yet.</p>
            ) : (
              <ol className="relative space-y-3 border-l border-slate-200 pl-4" data-testid="call-history">
                {lead.callHistory.map((c) => (
                  <li key={c.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-orange-500" />
                    <p className="text-sm font-medium text-slate-900">{c.outcome}</p>
                    <p className="text-xs text-slate-500">
                      {fmt(c.date)} · {c.by}
                    </p>
                    {c.note && <p className="mt-1 text-sm text-slate-600">{c.note}</p>}
                  </li>
                ))}
              </ol>
            )}
          </Section>

          {/* Notes */}
          <Section title="Notes" icon={<StickyNote className="h-4 w-4" />}>
            <form
              className="mb-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteText.trim()) return;
                addNote(lead.id, noteText.trim());
                setNoteText("");
                toast.success("Note added");
              }}
            >
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                rows={3}
                data-testid="note-input"
                placeholder="Write a note about this lead…"
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10"
              />
              <div className="mt-2 flex justify-end">
                <Button type="submit" variant="secondary" size="sm" disabled={!noteText.trim()} data-testid="add-note">
                  <Plus className="h-3.5 w-3.5" /> Add note
                </Button>
              </div>
            </form>
            {lead.notes.length === 0 ? (
              <p className="text-sm text-slate-400">No notes yet.</p>
            ) : (
              <ul className="space-y-2" data-testid="notes-list">
                {lead.notes.map((n) => (
                  <li key={n.id} className="group rounded-lg border border-amber-100 bg-amber-50/50 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="whitespace-pre-wrap text-sm text-slate-800">{n.text}</p>
                      <button className="text-slate-300 opacity-0 transition group-hover:opacity-100 hover:text-red-600" onClick={() => deleteNote(lead.id, n.id)} aria-label="Delete note">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {n.author} · {fmt(n.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          <p className="flex items-center gap-1.5 pb-2 text-xs text-slate-400">
            <CalendarDays className="h-3.5 w-3.5" />
            Last contacted: {lead.lastContacted ? fmt(lead.lastContacted) : "never"}
          </p>
        </div>
      </aside>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Delete this lead?"
        message={<>“{lead.businessName}” will be removed from this browser's local data.</>}
        onConfirm={() => {
          deleteLeads([lead.id]);
          toast.success("Lead deleted");
        }}
      />
    </div>
  );
}
