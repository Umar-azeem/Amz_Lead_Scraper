import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity as ActivityIcon,
  ArrowRight,
  Bell,
  Bookmark,
  CalendarClock,
  Flame,
  Handshake,
  Pencil,
  Percent,
  PhoneCall,
  Search,
  Sparkles,
  StickyNote,
  Tag,
  Trash2,
  UserRound,
  Users,
  FileSpreadsheet,
  Settings2,
} from "lucide-react";
import { useLeads } from "@/lib/leads-store";
import { headlineStats, monthlyBuckets, stateStats, statusCounts } from "@/lib/analytics";
import { toISODate } from "@/data/demo-leads";
import type { ActivityType } from "@/types/lead";
import { AcquisitionTrendChart, LeadsByMonthChart, LeadsByStateChart, StatusDonut } from "@/components/charts/Charts";
import { buttonStyles, Card, CardHeader, CategoryBadge, EmptyState, PageHeader, ScoreBar, StatusBadge, cx } from "@/components/common/ui";

export function StatCard({ label, value, hint, icon, tone }: { label: string; value: ReactNode; hint?: string; icon: ReactNode; tone: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <div className={cx("flex h-9 w-9 items-center justify-center rounded-lg", tone)}>{icon}</div>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight tabular-nums text-slate-900" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}>
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </Card>
  );
}

const ACTIVITY_ICON: Record<ActivityType, ReactNode> = {
  created: <Sparkles className="h-3.5 w-3.5" />,
  status: <ActivityIcon className="h-3.5 w-3.5" />,
  note: <StickyNote className="h-3.5 w-3.5" />,
  call: <PhoneCall className="h-3.5 w-3.5" />,
  save: <Bookmark className="h-3.5 w-3.5" />,
  delete: <Trash2 className="h-3.5 w-3.5" />,
  followup: <CalendarClock className="h-3.5 w-3.5" />,
  edit: <Pencil className="h-3.5 w-3.5" />,
  assign: <UserRound className="h-3.5 w-3.5" />,
  export: <FileSpreadsheet className="h-3.5 w-3.5" />,
  tag: <Tag className="h-3.5 w-3.5" />,
  system: <Settings2 className="h-3.5 w-3.5" />,
};

export function timeAgo(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
}

export function DashboardPage() {
  const { leads, activity, openLead } = useLeads();

  if (leads.length === 0) {
    return (
      <>
        <PageHeader title="Dashboard" />
        <Card>
          <EmptyState
            title="No leads in this workspace"
            description="Your local data is empty. Restore the demo data set from Settings to explore the prototype."
            action={
              <Link to="/settings" className={buttonStyles("primary")}>
                Go to Settings
              </Link>
            }
          />
        </Card>
      </>
    );
  }

  const stats = headlineStats(leads);
  const months = monthlyBuckets(leads);
  const states = stateStats(leads);
  const statuses = statusCounts(leads);
  const recent = [...leads].sort((a, b) => b.dateCollected.localeCompare(a.dateCollected)).slice(0, 6);
  const today = toISODate(new Date());
  const reminders = leads
    .filter((l) => l.followUpDate)
    .sort((a, b) => (a.followUpDate! < b.followUpDate! ? -1 : 1))
    .filter((l) => l.followUpDate! <= toISODate(new Date(Date.now() + 7 * 864e5)))
    .slice(0, 6);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview of your mortgage broker prospecting pipeline."
        actions={
          <Link to="/find-leads" className={buttonStyles("primary")}>
            <Search className="h-4 w-4" /> Find new leads
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        <StatCard label="Total Leads" value={stats.total} hint={`${stats.newThisWeek} collected in the last 7 days`} icon={<Users className="h-4 w-4" />} tone="bg-slate-100 text-slate-600" />
        <StatCard label="New Leads" value={stats.newLeads} hint="Not contacted yet" icon={<Sparkles className="h-4 w-4" />} tone="bg-blue-50 text-blue-600" />
        <StatCard label="Hot Leads" value={stats.hot} hint="Score above hot threshold" icon={<Flame className="h-4 w-4" />} tone="bg-red-50 text-red-600" />
        <StatCard label="Contacted Leads" value={stats.contacted} hint="Status: Contacted" icon={<PhoneCall className="h-4 w-4" />} tone="bg-orange-50 text-orange-600" />
        <StatCard label="Interested Leads" value={stats.interested} hint="Status: Interested" icon={<Handshake className="h-4 w-4" />} tone="bg-emerald-50 text-emerald-600" />
        <StatCard label="Conversion Rate" value={`${stats.conversionRate}%`} hint={`${stats.converted} converted of ${stats.reached} worked`} icon={<Percent className="h-4 w-4" />} tone="bg-violet-50 text-violet-600" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Leads by month" subtitle="Leads collected per month, last 12 months" />
          <div className="p-5">
            <LeadsByMonthChart data={months} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Lead status distribution" subtitle="Where every lead sits in the pipeline" />
          <div className="p-5">
            <StatusDonut data={statuses} />
          </div>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader title="Lead acquisition trends" subtitle="Leads collected vs. call attempts per month" />
          <div className="p-5">
            <AcquisitionTrendChart data={months} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Leads by US state" subtitle="Top 8 states by lead count" />
          <div className="p-5">
            <LeadsByStateChart data={states} height={280} />
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader
            title="Recent leads"
            subtitle="Most recently collected"
            action={
              <Link to="/all-leads" className="inline-flex items-center gap-1 text-xs font-medium text-orange-700 hover:underline">
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            }
          />
          <ul className="divide-y divide-slate-100">
            {recent.map((l) => (
              <li key={l.id}>
                <button onClick={() => openLead(l.id)} className="flex w-full items-center gap-4 px-5 py-3 text-left hover:bg-slate-50">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                    {l.businessName.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">{l.businessName}</p>
                    <p className="truncate text-xs text-slate-500">
                      {l.city}, {l.stateCode} · collected {l.dateCollected}
                    </p>
                  </div>
                  <div className="hidden sm:block">
                    <ScoreBar score={l.score} category={l.scoreCategory} />
                  </div>
                  <CategoryBadge category={l.scoreCategory} />
                  <div className="hidden md:block">
                    <StatusBadge status={l.status} />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <CardHeader
            title="Follow-up reminders"
            subtitle="Overdue and due within 7 days"
            icon={<Bell className="h-4 w-4" />}
            action={
              <Link to="/follow-ups" className="inline-flex items-center gap-1 text-xs font-medium text-orange-700 hover:underline">
                All <ArrowRight className="h-3 w-3" />
              </Link>
            }
          />
          {reminders.length === 0 ? (
            <EmptyState title="You're all caught up" description="No follow-ups due this week." icon={<CalendarClock className="h-6 w-6" />} />
          ) : (
            <ul className="divide-y divide-slate-100">
              {reminders.map((l) => {
                const overdue = l.followUpDate! < today;
                const isToday = l.followUpDate === today;
                return (
                  <li key={l.id}>
                    <button onClick={() => openLead(l.id)} className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left hover:bg-slate-50">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900">{l.businessName}</p>
                        <p className="truncate text-xs text-slate-500">{l.assignedTo ?? "Unassigned"}</p>
                      </div>
                      <span
                        className={cx(
                          "shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold",
                          overdue ? "bg-red-50 text-red-700" : isToday ? "bg-orange-50 text-orange-700" : "bg-slate-100 text-slate-600",
                        )}
                      >
                        {overdue ? "Overdue" : isToday ? "Today" : l.followUpDate}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <Card>
          <CardHeader title="Top-performing states" subtitle="By lead count, with hot leads and average score" />
          <table className="w-full text-sm">
            <thead className="text-xs text-slate-500">
              <tr className="border-b border-slate-100">
                <th className="px-5 py-2 text-left font-medium">State</th>
                <th className="px-2 py-2 text-right font-medium">Leads</th>
                <th className="px-2 py-2 text-right font-medium">Hot</th>
                <th className="px-5 py-2 text-right font-medium">Avg score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {states.slice(0, 6).map((s, i) => (
                <tr key={s.code}>
                  <td className="px-5 py-2.5">
                    <span className="mr-2 text-xs text-slate-400">{i + 1}</span>
                    <span className="font-medium text-slate-900">{s.state}</span>
                  </td>
                  <td className="px-2 py-2.5 text-right tabular-nums">{s.count}</td>
                  <td className="px-2 py-2.5 text-right tabular-nums text-red-600">{s.hot}</td>
                  <td className="px-5 py-2.5 text-right tabular-nums">{s.avgScore}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader title="Recent activities" subtitle="Latest actions in this workspace" icon={<ActivityIcon className="h-4 w-4" />} />
          {activity.length === 0 ? (
            <EmptyState title="No activity yet" />
          ) : (
            <ul className="max-h-[340px] divide-y divide-slate-100 overflow-y-auto" data-testid="activity-list">
              {activity.slice(0, 15).map((a) => (
                <li key={a.id} className="flex items-start gap-3 px-5 py-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">{ACTIVITY_ICON[a.type]}</span>
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="text-slate-700">
                      {a.message}
                      {a.leadName && (
                        <>
                          {" "}
                          ·{" "}
                          <button className="font-medium text-slate-900 hover:text-orange-700" onClick={() => a.leadId && openLead(a.leadId)}>
                            {a.leadName}
                          </button>
                        </>
                      )}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-slate-400">{timeAgo(a.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
