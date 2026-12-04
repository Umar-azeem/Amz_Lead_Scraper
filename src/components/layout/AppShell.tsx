import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bookmark,
  CalendarClock,
  ChartColumn,
  FlaskConical,
  Flame,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useLeads } from "@/lib/leads-store";
import { toISODate } from "@/data/demo-leads";
import { cx, PageSkeleton } from "@/components/common/ui";
import { LeadDetailsDrawer } from "@/components/leads/LeadDetailsDrawer";

export const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/find-leads", label: "Find Leads", icon: Search },
  { to: "/all-leads", label: "All Leads", icon: Users },
  { to: "/saved-leads", label: "Saved Leads", icon: Bookmark },
  { to: "/hot-leads", label: "Hot Leads", icon: Flame },
  { to: "/follow-ups", label: "Follow-ups", icon: CalendarClock },
  { to: "/reports", label: "Reports", icon: ChartColumn },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { leads, ready } = useLeads();
  const today = toISODate(new Date());
  const counts: Record<string, number> = ready
    ? {
        "/all-leads": leads.length,
        "/saved-leads": leads.filter((l) => l.saved).length,
        "/hot-leads": leads.filter((l) => l.scoreCategory === "Hot").length,
        "/follow-ups": leads.filter((l) => l.followUpDate && l.followUpDate <= today).length,
      }
    : {};

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center border-b border-slate-100 px-5">
        <Link to="/dashboard" onClick={onNavigate} className="block">
          <img src="/sharp.png" alt="Sharp Solutions 360" className="h-9 w-auto object-contain" />
        </Link>
      </div>
      <div className="px-5 pb-2 pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Mortgage Lead Prospecting</p>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3" aria-label="Main">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.to || (item.to === "/dashboard" && pathname === "/");
          const Icon = item.icon;
          const count = counts[item.to];
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cx(
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-orange-50 text-orange-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
              )}
            >
              <Icon className={cx("h-[18px] w-[18px]", active ? "text-orange-600" : "text-slate-400 group-hover:text-slate-600")} />
              <span className="flex-1">{item.label}</span>
              {count !== undefined && count > 0 && (
                <span
                  className={cx(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                    item.to === "/follow-ups" ? "bg-orange-600 text-white" : active ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500",
                  )}
                >
                  {count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="m-3 rounded-xl border border-violet-100 bg-violet-50/60 p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-violet-800">
          <FlaskConical className="h-4 w-4" /> Prototype mode
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-violet-700/90">
          All businesses are fictional demo records. Data is kept in this browser's localStorage only — not a database.
        </p>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { ready } = useLeads();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = NAV_ITEMS.find((n) => n.to === pathname)?.label ?? "Dashboard";

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200/80 lg:block">
        <Sidebar />
      </aside>

      {/* Mobile sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 z-10 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <img src="/sharp.png" alt="Sharp Solutions 360" className="h-7 w-auto lg:hidden" />
          <div className="hidden text-sm text-slate-500 lg:block">
            Workspace <span className="mx-1.5 text-slate-300">/</span>
            <span className="font-medium text-slate-900">{current}</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700 ring-1 ring-violet-200 sm:inline-flex">
              <FlaskConical className="h-3.5 w-3.5" /> Demo data — not real prospects
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white" title="You">
              SS
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{ready ? children : <PageSkeleton />}</main>
      </div>

      <LeadDetailsDrawer />
    </div>
  );
}
