import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileSpreadsheet } from "lucide-react";
import type { ScoredLead } from "@/types/lead";
import { exportLeadsToExcel, type ExportScope } from "@/lib/excel-export";
import { useLeads } from "@/lib/leads-store";
import { useToast } from "@/components/common/toast";
import { Button, cx } from "@/components/common/ui";

/** "Export Excel" dropdown: all workspace leads, the current filtered view, or the selection. */
export function ExportMenu({ filtered, selected }: { filtered: ScoredLead[]; selected: ScoredLead[] }) {
  const { leads, settings, logActivity } = useLeads();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const run = (scope: ExportScope, rows: ScoredLead[]) => {
    setOpen(false);
    if (rows.length === 0) {
      toast.error("Nothing to export", "There are no leads in this selection.");
      return;
    }
    try {
      const file = exportLeadsToExcel(rows, scope, settings);
      logActivity("export", `Exported ${rows.length} leads to Excel (${scope})`);
      toast.success(`Exported ${rows.length} leads`, file);
    } catch (e) {
      toast.error("Export failed", e instanceof Error ? e.message : String(e));
    }
  };

  const options: { scope: ExportScope; label: string; hint: string; rows: ScoredLead[] }[] = [
    { scope: "filtered", label: "Export filtered leads", hint: "Current view with search & filters applied", rows: filtered },
    { scope: "selected", label: "Export selected leads", hint: "Only the rows you ticked", rows: selected },
    { scope: "all", label: "Export all leads", hint: "Every lead in this workspace", rows: leads },
  ];

  return (
    <div className="relative" ref={ref}>
      <Button variant="primary" onClick={() => setOpen((o) => !o)} data-testid="export-button">
        <FileSpreadsheet className="h-4 w-4" />
        Export Excel
        <ChevronDown className={cx("h-4 w-4 transition-transform", open && "rotate-180")} />
      </Button>
      {open && (
        <div className="absolute right-0 z-40 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10">
          {options.map((o) => (
            <button
              key={o.scope}
              data-testid={`export-${o.scope}`}
              disabled={o.rows.length === 0}
              onClick={() => run(o.scope, o.rows)}
              className="flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>
                <span className="block text-sm font-medium text-slate-900">{o.label}</span>
                <span className="block text-xs text-slate-500">{o.hint}</span>
              </span>
              <span className="mt-0.5 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600">{o.rows.length}</span>
            </button>
          ))}
          <p className="border-t border-slate-100 px-3 pb-1 pt-2 text-[11px] leading-snug text-slate-400">
            .xlsx with 25 columns. Demo records are marked "Not verified — demo record".
          </p>
        </div>
      )}
    </div>
  );
}
