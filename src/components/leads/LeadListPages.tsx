import { Link } from "@tanstack/react-router";
import { Bookmark, Flame, Search } from "lucide-react";
import { useLeads } from "@/lib/leads-store";
import { buttonStyles, Card, PageHeader } from "@/components/common/ui";
import { LeadsTable } from "@/components/leads/LeadsTable";

export function AllLeadsPage() {
  const { leads } = useLeads();
  return (
    <>
      <PageHeader
        title="All Leads"
        description={`${leads.length} leads in this workspace. Click a row to open details.`}
        actions={
          <Link to="/find-leads" className={buttonStyles("outline")}>
            <Search className="h-4 w-4" /> Find leads
          </Link>
        }
      />
      <LeadsTable
        leads={leads}
        emptyTitle="No leads yet"
        emptyDescription="Restore the demo data in Settings or find new leads."
        defaultSort={{ key: "dateCollected", dir: "desc" }}
      />
    </>
  );
}

export function SavedLeadsPage() {
  const { leads } = useLeads();
  const saved = leads.filter((l) => l.saved);
  return (
    <>
      <PageHeader title="Saved Leads" description="Prospects you bookmarked for outreach." />
      <LeadsTable
        leads={saved}
        emptyTitle="No saved leads yet"
        emptyDescription="Use the bookmark icon on any lead to save it here."
        emptyAction={
          <Link to="/find-leads" className={buttonStyles("primary")}>
            <Bookmark className="h-4 w-4" /> Find leads to save
          </Link>
        }
      />
    </>
  );
}

export function HotLeadsPage() {
  const { leads, settings } = useLeads();
  const hot = leads.filter((l) => l.scoreCategory === "Hot");
  return (
    <>
      <PageHeader
        title="Hot Leads"
        description={`Leads scoring ${settings.thresholds.hot} or more — your highest-opportunity prospects.`}
        actions={
          <Link to="/settings" className={buttonStyles("outline")}>
            Change threshold
          </Link>
        }
      />
      <Card className="mb-4 flex items-center gap-3 border-red-100 bg-gradient-to-r from-red-50 to-orange-50 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-red-600 shadow-sm">
          <Flame className="h-5 w-5" />
        </div>
        <div className="text-sm">
          <p className="font-semibold text-slate-900">{hot.length} hot leads</p>
          <p className="text-slate-600">
            {hot.filter((l) => l.status === "New").length} not contacted yet · {hot.filter((l) => !l.website).length} have no website
          </p>
        </div>
      </Card>
      <LeadsTable leads={hot} hideCategoryFilter emptyTitle="No hot leads" emptyDescription="Lower the hot threshold in Settings or find more leads." />
    </>
  );
}
