import { useState } from "react";
import { FileSpreadsheet, Gauge, Flame, Percent, PhoneCall } from "lucide-react";
import { useLeads } from "@/lib/leads-store";
import { headlineStats, monthlyBuckets, SERIES, stateStats, statusCounts } from "@/lib/analytics";
import { exportReportWorkbook } from "@/lib/excel-export";
import { TEAM_MEMBERS } from "@/data/demo-leads";
import type { ScoredLead } from "@/types/lead";
import { useToast } from "@/components/common/toast";
import { Button, Card, CardHeader, EmptyState, PageHeader, Select } from "@/components/common/ui";
import { AcquisitionTrendChart, LeadsByStateChart, SimpleBarChart, StatusDonut } from "@/components/charts/Charts";
import { StatCard } from "@/components/dashboard/DashboardPage";

export function ReportsPage() {
  const { leads: all, logActivity } = useLeads();
  const toast = useToast();
  const [stateFilter, setStateFilter] = useState("");
  const leads = stateFilter ? all.filter((l) => l.stateCode === stateFilter) : all;
  const allStates = stateStats(all);

  if (all.length === 0) {
    return (
      <>
        <PageHeader title="Reports" />
        <Card>
          <EmptyState title="No data to report on" description="Restore the demo data in Settings to see reports." />
        </Card>
      </>
    );
  }

  const stats = headlineStats(leads);
  const avgScore = leads.length ? Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length) : 0;
  const months = monthlyBuckets(leads);
  const states = stateStats(leads);
  const statuses = statusCounts(leads);
  const calls = leads.reduce((s, l) => s + l.callHistory.length, 0);

  const scoreBuckets = Array.from({ length: 10 }, (_, i) => ({
    label: i === 9 ? "90–100" : `${i * 10}–${i * 10 + 9}`,
    value: leads.filter((l) => (i === 9 ? l.score >= 90 : l.score >= i * 10 && l.score < i * 10 + 10)).length,
  }));
  const categories = [
    { label: "Hot", value: leads.filter((l) => l.scoreCategory === "Hot").length, color: "#ef4444" },
    { label: "Warm", value: leads.filter((l) => l.scoreCategory === "Warm").length, color: "#f59e0b" },
    { label: "Cold", value: leads.filter((l) => l.scoreCategory === "Cold").length, color: "#0ea5e9" },
  ];
  const websites = [
    { label: "No website", value: leads.filter((l) => l.websiteStatus === "None").length, color: SERIES[7] },
    { label: "Outdated", value: leads.filter((l) => l.websiteStatus === "Outdated").length, color: SERIES[3] },
    { label: "Active", value: leads.filter((l) => l.websiteStatus === "Active").length, color: SERIES[5] },
  ];
  const team = [...TEAM_MEMBERS, null].map((m) => {
    const mine = leads.filter((l) => l.assignedTo === m);
    return {
      name: m ?? "Unassigned",
      assigned: mine.length,
      worked: mine.filter((l) => l.status !== "New").length,
      interested: mine.filter((l) => l.status === "Interested").length,
      converted: mine.filter((l) => l.status === "Converted").length,
      calls: leads.reduce((s, l: ScoredLead) => s + l.callHistory.filter((c) => c.by === m).length, 0),
    };
  });

  const exportReport = () => {
    try {
      const file = exportReportWorkbook([
        {
          name: "Summary",
          widths: [28, 16],
          rows: [
            ["Metric", "Value"],
            ["Scope", stateFilter ? stateFilter : "All states"],
            ["Total leads", stats.total],
            ["New leads", stats.newLeads],
            ["Hot leads", stats.hot],
            ["Contacted", stats.contacted],
            ["Interested", stats.interested],
            ["Converted", stats.converted],
            ["Conversion rate (%)", stats.conversionRate],
            ["Average lead score", avgScore],
            ["Calls logged", calls],
            ["Note", "Computed from demo data in the browser."],
          ],
        },
        { name: "By State", widths: [18, 8, 10, 8, 12, 12], rows: [["State", "Code", "Leads", "Hot", "Avg score", "Converted"], ...states.map((s) => [s.state, s.code, s.count, s.hot, s.avgScore, s.converted])] },
        { name: "By Status", widths: [18, 10], rows: [["Status", "Leads"], ...statuses.map((s) => [s.status, s.count])] },
        { name: "By Month", widths: [12, 16, 14, 12], rows: [["Month", "Leads collected", "Call attempts", "Hot leads"], ...months.map((m) => [m.label, m.collected, m.contacted, m.hot])] },
        { name: "Team", widths: [20, 10, 10, 12, 12, 10], rows: [["Team member", "Assigned", "Worked", "Interested", "Converted", "Calls"], ...team.map((t) => [t.name, t.assigned, t.worked, t.interested, t.converted, t.calls])] },
        { name: "Score Distribution", widths: [12, 10], rows: [["Score range", "Leads"], ...scoreBuckets.map((b) => [b.label, b.value])] },
      ]);
      logActivity("export", "Exported report workbook");
      toast.success("Report exported", file);
    } catch (e) {
      toast.error("Export failed", e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <>
      <PageHeader
        title="Reports"
        description="Charts and statistics calculated from the current data in this browser."
        actions={
          <>
            <Select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)} className="w-44" aria-label="Filter report by state">
              <option value="">All states</option>
              {allStates.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.state}
                </option>
              ))}
            </Select>
            <Button variant="primary" onClick={exportReport} data-testid="export-report">
              <FileSpreadsheet className="h-4 w-4" /> Export report
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Average score" value={avgScore} hint={`Across ${leads.length} leads`} icon={<Gauge className="h-4 w-4" />} tone="bg-slate-100 text-slate-600" />
        <StatCard label="Hot share" value={`${leads.length ? Math.round((stats.hot / leads.length) * 100) : 0}%`} hint={`${stats.hot} hot leads`} icon={<Flame className="h-4 w-4" />} tone="bg-red-50 text-red-600" />
        <StatCard label="Calls logged" value={calls} hint="All call attempts" icon={<PhoneCall className="h-4 w-4" />} tone="bg-orange-50 text-orange-600" />
        <StatCard label="Conversion" value={`${stats.conversionRate}%`} hint={`${stats.converted} converted`} icon={<Percent className="h-4 w-4" />} tone="bg-violet-50 text-violet-600" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader title="Lead score distribution" subtitle="Number of leads in each 10-point score band" />
          <div className="p-5">
            <SimpleBarChart data={scoreBuckets} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Pipeline status" subtitle="Lead count by status" />
          <div className="p-5">
            <StatusDonut data={statuses} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Lead category breakdown" subtitle="Based on current Settings thresholds" />
          <div className="p-5">
            <SimpleBarChart data={categories} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Website status" subtitle="Website opportunities among leads" />
          <div className="p-5">
            <SimpleBarChart data={websites} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Acquisition trend" subtitle="Leads collected vs. call attempts, last 12 months" />
          <div className="p-5">
            <AcquisitionTrendChart data={months} height={240} />
          </div>
        </Card>
        <Card>
          <CardHeader title="Leads by state" subtitle="All states with leads" />
          <div className="p-5">
            <LeadsByStateChart data={states} limit={15} height={Math.max(200, Math.min(15, states.length) * 26)} />
          </div>
        </Card>
      </div>

      <Card className="mt-6 overflow-hidden">
        <CardHeader title="Team performance" subtitle="Assigned leads and outcomes per team member (demo team)" />
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50/80 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-2.5 text-left font-medium">Team member</th>
                <th className="px-3 py-2.5 text-right font-medium">Assigned</th>
                <th className="px-3 py-2.5 text-right font-medium">Worked</th>
                <th className="px-3 py-2.5 text-right font-medium">Interested</th>
                <th className="px-3 py-2.5 text-right font-medium">Converted</th>
                <th className="px-5 py-2.5 text-right font-medium">Calls logged</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {team.map((t) => (
                <tr key={t.name}>
                  <td className="px-5 py-2.5 font-medium text-slate-900">{t.name}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{t.assigned}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{t.worked}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums">{t.interested}</td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-emerald-700">{t.converted}</td>
                  <td className="px-5 py-2.5 text-right tabular-nums">{t.calls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
