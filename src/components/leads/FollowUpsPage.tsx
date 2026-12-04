import { useState } from "react";
import { CalendarCheck, CalendarClock, Check, Phone } from "lucide-react";
import { useLeads } from "@/lib/leads-store";
import { TEAM_MEMBERS, toISODate } from "@/data/demo-leads";
import type { ScoredLead } from "@/types/lead";
import { useToast } from "@/components/common/toast";
import { Button, Card, CategoryBadge, EmptyState, PageHeader, Select, StatusBadge, cx } from "@/components/common/ui";
import { StatCard } from "@/components/dashboard/DashboardPage";

function shift(date: string, days: number) {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

export function FollowUpsPage() {
  const { leads, updateLead, openLead } = useLeads();
  const toast = useToast();
  const [assignee, setAssignee] = useState("");

  const today = toISODate(new Date());
  const weekEnd = shift(today, 7);
  const items = leads
    .filter((l) => l.followUpDate)
    .filter((l) => !assignee || (assignee === "__none" ? !l.assignedTo : l.assignedTo === assignee))
    .sort((a, b) => a.followUpDate!.localeCompare(b.followUpDate!));

  const groups: { key: string; title: string; tone: string; rows: ScoredLead[] }[] = [
    { key: "overdue", title: "Overdue", tone: "text-red-700", rows: items.filter((l) => l.followUpDate! < today) },
    { key: "today", title: "Due today", tone: "text-orange-700", rows: items.filter((l) => l.followUpDate === today) },
    { key: "week", title: "Next 7 days", tone: "text-slate-900", rows: items.filter((l) => l.followUpDate! > today && l.followUpDate! <= weekEnd) },
    { key: "later", title: "Later", tone: "text-slate-500", rows: items.filter((l) => l.followUpDate! > weekEnd) },
  ];

  const reschedule = (l: ScoredLead, days: number) => {
    const base = l.followUpDate! < today ? today : l.followUpDate!;
    const next = shift(base, days);
    updateLead(l.id, { followUpDate: next }, { type: "followup", message: `Follow-up moved to ${next}` });
    toast.success("Follow-up rescheduled", `${l.businessName} → ${next}`);
  };

  return (
    <>
      <PageHeader
        title="Follow-ups"
        description="Upcoming and overdue follow-up dates across your pipeline."
        actions={
          <Select value={assignee} onChange={(e) => setAssignee(e.target.value)} className="w-48" aria-label="Filter by assignee">
            <option value="">Everyone</option>
            <option value="__none">Unassigned</option>
            {TEAM_MEMBERS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </Select>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {groups.map((g) => (
          <StatCard
            key={g.key}
            label={g.title}
            value={g.rows.length}
            icon={<CalendarClock className="h-4 w-4" />}
            tone={g.key === "overdue" ? "bg-red-50 text-red-600" : g.key === "today" ? "bg-orange-50 text-orange-600" : "bg-slate-100 text-slate-600"}
          />
        ))}
      </div>

      {items.length === 0 ? (
        <Card>
          <EmptyState icon={<CalendarCheck className="h-6 w-6" />} title="No follow-ups scheduled" description="Open any lead and set a follow-up date to see it here." />
        </Card>
      ) : (
        <div className="space-y-6">
          {groups
            .filter((g) => g.rows.length > 0)
            .map((g) => (
              <Card key={g.key} className="overflow-hidden">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                  <h2 className={cx("text-sm font-semibold", g.tone)}>
                    {g.title} <span className="ml-1 text-slate-400">({g.rows.length})</span>
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm">
                    <thead className="bg-slate-50/80 text-xs text-slate-500">
                      <tr>
                        <th className="px-5 py-2 text-left font-medium">Lead</th>
                        <th className="px-3 py-2 text-left font-medium">Follow-up</th>
                        <th className="px-3 py-2 text-left font-medium">Status</th>
                        <th className="px-3 py-2 text-left font-medium">Category</th>
                        <th className="px-3 py-2 text-left font-medium">Assigned to</th>
                        <th className="px-3 py-2 text-left font-medium">Last call</th>
                        <th className="px-5 py-2 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {g.rows.map((l) => (
                        <tr key={l.id} className="hover:bg-slate-50/60" data-testid="followup-row">
                          <td className="px-5 py-3">
                            <button onClick={() => openLead(l.id)} className="text-left">
                              <p className="font-medium text-slate-900 hover:text-orange-700">{l.businessName}</p>
                              <p className="inline-flex items-center gap-1 text-xs text-slate-500">
                                <Phone className="h-3 w-3" /> {l.phone ?? "No phone"} · {l.city}, {l.stateCode}
                              </p>
                            </button>
                          </td>
                          <td className={cx("whitespace-nowrap px-3 py-3 font-medium tabular-nums", g.key === "overdue" ? "text-red-600" : "text-slate-700")}>{l.followUpDate}</td>
                          <td className="px-3 py-3">
                            <StatusBadge status={l.status} />
                          </td>
                          <td className="px-3 py-3">
                            <CategoryBadge category={l.scoreCategory} />
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-slate-600">{l.assignedTo ?? <span className="text-slate-400">Unassigned</span>}</td>
                          <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-500">{l.callHistory[0]?.outcome ?? "—"}</td>
                          <td className="px-5 py-3">
                            <div className="flex justify-end gap-1">
                              <Button size="sm" variant="ghost" onClick={() => reschedule(l, 1)}>
                                +1 day
                              </Button>
                              <Button size="sm" variant="ghost" onClick={() => reschedule(l, 7)}>
                                +1 week
                              </Button>
                              <Button
                                size="sm"
                                data-testid="followup-done"
                                onClick={() => {
                                  updateLead(l.id, { followUpDate: null }, { type: "followup", message: "Follow-up completed" });
                                  toast.success("Follow-up completed", l.businessName);
                                }}
                              >
                                <Check className="h-3.5 w-3.5" /> Done
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            ))}
        </div>
      )}
    </>
  );
}
