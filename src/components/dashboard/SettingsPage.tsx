import { useEffect, useMemo, useState } from "react";
import { Database, Download, FileSpreadsheet, RotateCcw, Save, SlidersHorizontal, Table2, Target, Trash2, TriangleAlert } from "lucide-react";
import type { AppSettings, ScoringRuleKey, TableColumnKey } from "@/types/lead";
import { useLeads } from "@/lib/leads-store";
import { RULE_HELP, SCORING_RULE_ORDER, ruleLabel, scoreLead } from "@/lib/lead-scoring";
import { ALL_TABLE_COLUMNS, DEFAULT_SETTINGS } from "@/lib/storage";
import { downloadBlankTemplate } from "@/lib/excel-export";
import { useToast } from "@/components/common/toast";
import { Button, Card, CardHeader, ConfirmDialog, Input, Label, PageHeader, Select, cx } from "@/components/common/ui";

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors", checked ? "bg-orange-600" : "bg-slate-300")}
    >
      <span className={cx("inline-block h-4 w-4 rounded-full bg-white shadow transition-transform", checked ? "translate-x-4" : "translate-x-0.5")} />
    </button>
  );
}

export function SettingsPage() {
  const { settings, updateSettings, leads, resetDemoData, clearAllData } = useLeads();
  const toast = useToast();
  const [draft, setDraft] = useState<AppSettings>(settings);
  const [confirm, setConfirm] = useState<null | "reset" | "clear">(null);

  useEffect(() => setDraft(settings), [settings]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
  const invalidThresholds = draft.thresholds.warm >= draft.thresholds.hot;
  const maxPossible = SCORING_RULE_ORDER.reduce((s, k) => s + (draft.scoring[k].enabled ? draft.scoring[k].points : 0), 0);

  const preview = useMemo(() => {
    const c = { Hot: 0, Warm: 0, Cold: 0 };
    leads.forEach((l) => c[scoreLead(l, draft).scoreCategory]++);
    return c;
  }, [leads, draft]);

  const setRule = (k: ScoringRuleKey, patch: Partial<AppSettings["scoring"][ScoringRuleKey]>) =>
    setDraft((d) => ({ ...d, scoring: { ...d.scoring, [k]: { ...d.scoring[k], ...patch } } }));

  const toggleColumn = (k: TableColumnKey) =>
    setDraft((d) => {
      const has = d.table.visibleColumns.includes(k);
      return { ...d, table: { ...d.table, visibleColumns: has ? d.table.visibleColumns.filter((c) => c !== k) : [...d.table.visibleColumns, k] } };
    });

  const save = () => {
    if (invalidThresholds) {
      toast.error("Check thresholds", "The warm threshold must be lower than the hot threshold.");
      return;
    }
    updateSettings(draft);
    toast.success("Settings saved", "Lead scores were recalculated.");
  };

  return (
    <>
      <PageHeader
        title="Settings"
        description="Configure lead scoring, categories, tables and Excel exports. Saved in this browser."
        actions={
          <>
            <Button onClick={() => setDraft(DEFAULT_SETTINGS)}>
              <RotateCcw className="h-4 w-4" /> Restore defaults
            </Button>
            <Button variant="primary" onClick={save} disabled={!dirty} data-testid="settings-save">
              <Save className="h-4 w-4" /> Save settings
            </Button>
          </>
        }
      />

      {dirty && (
        <div className="sticky top-20 z-10 mb-4 flex items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm text-orange-900 shadow-sm">
          <span>You have unsaved changes.</span>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={() => setDraft(settings)}>
              Discard
            </Button>
            <Button size="sm" variant="primary" onClick={save}>
              Save
            </Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Scoring */}
        <Card className="xl:col-span-2">
          <CardHeader
            title="Lead scoring configuration"
            subtitle="Points added when a rule matches. Total score is capped at 100."
            icon={<SlidersHorizontal className="h-4 w-4" />}
            action={
              <span className={cx("rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums", maxPossible > 100 ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600")}>
                Max possible: {maxPossible}
                {maxPossible > 100 && " (capped at 100)"}
              </span>
            }
          />
          <ul className="divide-y divide-slate-100">
            {SCORING_RULE_ORDER.map((k) => {
              const rule = draft.scoring[k];
              return (
                <li key={k} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                  <Toggle checked={rule.enabled} onChange={(v) => setRule(k, { enabled: v })} label={`Enable ${ruleLabel(k, draft)}`} />
                  <div className={cx("min-w-0 flex-1", !rule.enabled && "opacity-50")}>
                    <p className="text-sm font-medium text-slate-900">{ruleLabel(k, draft)}</p>
                    <p className="text-xs text-slate-500">{RULE_HELP[k]}</p>
                  </div>
                  {k === "fewReviews" && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      Fewer than
                      <Input type="number" min={1} className="h-8 w-20" value={draft.reviewThreshold} onChange={(e) => setDraft((d) => ({ ...d, reviewThreshold: Math.max(1, Number(e.target.value) || 1) }))} aria-label="Review threshold" />
                    </div>
                  )}
                  {k === "lowRating" && (
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      Below
                      <Input type="number" min={1} max={5} step={0.1} className="h-8 w-20" value={draft.ratingThreshold} onChange={(e) => setDraft((d) => ({ ...d, ratingThreshold: Math.min(5, Math.max(0, Number(e.target.value) || 0)) }))} aria-label="Rating threshold" />
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">+</span>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      className="h-8 w-20"
                      value={rule.points}
                      disabled={!rule.enabled}
                      data-testid={`points-${k}`}
                      onChange={(e) => setRule(k, { points: Math.min(100, Math.max(0, Number(e.target.value) || 0)) })}
                      aria-label={`Points for ${ruleLabel(k, draft)}`}
                    />
                    <span className="text-xs text-slate-500">pts</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Thresholds */}
        <Card>
          <CardHeader title="Lead category thresholds" subtitle="Minimum score for each category" icon={<Target className="h-4 w-4" />} />
          <div className="space-y-6 p-5">
            {(["hot", "warm"] as const).map((k) => (
              <div key={k}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-900">{k === "hot" ? "Hot lead" : "Warm lead"} at score ≥</span>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    className="h-8 w-20"
                    value={draft.thresholds[k]}
                    data-testid={`threshold-${k}`}
                    onChange={(e) => setDraft((d) => ({ ...d, thresholds: { ...d.thresholds, [k]: Math.min(100, Math.max(0, Number(e.target.value) || 0)) } }))}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={draft.thresholds[k]}
                  onChange={(e) => setDraft((d) => ({ ...d, thresholds: { ...d.thresholds, [k]: Number(e.target.value) } }))}
                  className={cx("w-full", k === "hot" ? "accent-red-500" : "accent-amber-500")}
                  aria-label={`${k} threshold`}
                />
              </div>
            ))}
            <p className="text-xs text-slate-500">Anything below the warm threshold is a Cold lead.</p>
            {invalidThresholds && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
                <TriangleAlert className="h-3.5 w-3.5" /> Warm threshold must be lower than hot.
              </p>
            )}
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="mb-2 text-xs font-medium text-slate-500">Preview with these settings</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {(["Hot", "Warm", "Cold"] as const).map((c) => (
                  <div key={c} className="rounded-md bg-white p-2 ring-1 ring-slate-200">
                    <p className={cx("text-lg font-bold tabular-nums", c === "Hot" ? "text-red-600" : c === "Warm" ? "text-amber-600" : "text-sky-600")} data-testid={`preview-${c}`}>
                      {preview[c]}
                    </p>
                    <p className="text-[11px] text-slate-500">{c}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Table prefs */}
        <Card>
          <CardHeader title="Table preferences" subtitle="Applies to all lead tables" icon={<Table2 className="h-4 w-4" />} />
          <div className="space-y-4 p-5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Rows per page</Label>
                <Select value={draft.table.pageSize} onChange={(e) => setDraft((d) => ({ ...d, table: { ...d.table, pageSize: Number(e.target.value) } }))}>
                  {[10, 25, 50, 100].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Row density</Label>
                <Select value={draft.table.density} onChange={(e) => setDraft((d) => ({ ...d, table: { ...d.table, density: e.target.value as AppSettings["table"]["density"] } }))}>
                  <option value="comfortable">Comfortable</option>
                  <option value="compact">Compact</option>
                </Select>
              </div>
            </div>
            <div>
              <Label>Visible columns</Label>
              <div className="grid grid-cols-2 gap-2">
                {ALL_TABLE_COLUMNS.map((c) => (
                  <label key={c.key} className="flex items-center gap-2 text-sm text-slate-700">
                    <input type="checkbox" className="h-4 w-4 accent-orange-600" checked={draft.table.visibleColumns.includes(c.key)} onChange={() => toggleColumn(c.key)} />
                    {c.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Export prefs */}
        <Card>
          <CardHeader title="Export preferences" subtitle="Excel (.xlsx) download options" icon={<FileSpreadsheet className="h-4 w-4" />} />
          <div className="space-y-4 p-5">
            <div>
              <Label>File name prefix</Label>
              <Input value={draft.export.filePrefix} onChange={(e) => setDraft((d) => ({ ...d, export: { ...d.export, filePrefix: e.target.value } }))} />
              <p className="mt-1 text-[11px] text-slate-400">e.g. {draft.export.filePrefix || "leads"}_filtered_2026-12-05_0930.xlsx</p>
            </div>
            <label className="flex items-center justify-between gap-3 text-sm text-slate-700">
              Include notes column content
              <Toggle checked={draft.export.includeNotes} onChange={(v) => setDraft((d) => ({ ...d, export: { ...d.export, includeNotes: v } }))} label="Include notes" />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm text-slate-700">
              Add "About This Export" sheet
              <Toggle checked={draft.export.includeAboutSheet} onChange={(v) => setDraft((d) => ({ ...d, export: { ...d.export, includeAboutSheet: v } }))} label="Include about sheet" />
            </label>
            <div className="border-t border-slate-100 pt-4">
              <Button
                className="w-full"
                data-testid="download-template"
                onClick={() => {
                  const f = downloadBlankTemplate();
                  toast.success("Template downloaded", f);
                }}
              >
                <Download className="h-4 w-4" /> Download blank Excel template
              </Button>
            </div>
          </div>
        </Card>

        {/* Data */}
        <Card>
          <CardHeader title="Prototype data" subtitle="Stored in this browser's localStorage" icon={<Database className="h-4 w-4" />} />
          <div className="space-y-3 p-5 text-sm text-slate-600">
            <p>
              <span className="font-semibold text-slate-900">{leads.length}</span> leads stored locally. localStorage is not a database — it lives only in this browser on this device and can be cleared at any time.
            </p>
            <Button className="w-full" onClick={() => setConfirm("reset")} data-testid="reset-demo">
              <RotateCcw className="h-4 w-4" /> Reset demo data
            </Button>
            <Button className="w-full" variant="danger" onClick={() => setConfirm("clear")}>
              <Trash2 className="h-4 w-4" /> Clear all local data
            </Button>
          </div>
        </Card>
      </div>

      <ConfirmDialog
        open={confirm === "reset"}
        onClose={() => setConfirm(null)}
        title="Reset demo data?"
        confirmLabel="Reset"
        message="All leads, notes, calls and activity will be replaced with the original demo data set. Settings are kept."
        onConfirm={() => {
          resetDemoData();
          toast.success("Demo data restored");
        }}
      />
      <ConfirmDialog
        open={confirm === "clear"}
        onClose={() => setConfirm(null)}
        title="Clear all local data?"
        confirmLabel="Clear everything"
        message="This removes all leads, activity and settings from this browser. The workspace will be empty until you reset the demo data."
        onConfirm={() => {
          clearAllData();
          toast.success("Local data cleared");
        }}
      />
    </>
  );
}
