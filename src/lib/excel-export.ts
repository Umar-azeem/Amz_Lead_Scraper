import * as XLSX from "xlsx";
import type { AppSettings, ScoredLead } from "@/types/lead";

export type ExportScope = "all" | "selected" | "filtered" | "custom";

export const EXCEL_COLUMNS: { header: string; width: number }[] = [
  { header: "Business Name", width: 34 },
  { header: "Broker / Contact Name", width: 24 },
  { header: "Business Phone", width: 17 },
  { header: "Public Business Email", width: 32 },
  { header: "Website URL", width: 36 },
  { header: "Google Maps URL", width: 44 },
  { header: "Street Address", width: 26 },
  { header: "City", width: 16 },
  { header: "State", width: 14 },
  { header: "ZIP Code", width: 10 },
  { header: "Rating", width: 8 },
  { header: "Review Count", width: 13 },
  { header: "Website Status", width: 15 },
  { header: "Lead Score", width: 11 },
  { header: "Lead Category", width: 14 },
  { header: "Lead Status", width: 15 },
  { header: "Contact Verification", width: 28 },
  { header: "Data Source", width: 24 },
  { header: "Date Collected", width: 15 },
  { header: "Assigned To", width: 18 },
  { header: "Last Contacted", width: 18 },
  { header: "Follow-up Date", width: 15 },
  { header: "Call Outcome", width: 22 },
  { header: "Tags", width: 26 },
  { header: "Notes", width: 60 },
];

const SCOPE_SHEET: Record<ExportScope, string> = {
  all: "All Leads",
  selected: "Selected Leads",
  filtered: "Filtered Leads",
  custom: "Leads",
};

function fmtDateTime(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** One row per lead, in the exact column order of EXCEL_COLUMNS. */
export function leadToRow(l: ScoredLead, settings: AppSettings): (string | number)[] {
  const lastCall = l.callHistory[0];
  const verification = l.isDemo ? "Not verified — demo record" : l.contactVerification || "Not verified";
  return [
    l.businessName,
    l.contactName,
    l.phone ?? "",
    l.email ?? "",
    l.website ?? "",
    l.googleMapsUrl ?? "",
    l.street,
    l.city,
    l.state,
    l.zip,
    l.rating,
    l.reviewCount,
    l.websiteStatus,
    l.score,
    `${l.scoreCategory} Lead`,
    l.status,
    verification,
    l.dataSource,
    l.dateCollected,
    l.assignedTo ?? "Unassigned",
    fmtDateTime(l.lastContacted),
    l.followUpDate ?? "",
    lastCall?.outcome ?? "",
    l.tags.join(", "),
    settings.export.includeNotes ? l.notes.map((n) => `[${n.createdAt.slice(0, 10)} ${n.author}] ${n.text}`).join(" | ") : "",
  ];
}

function buildLeadsSheet(rows: (string | number)[][]) {
  const ws = XLSX.utils.aoa_to_sheet([EXCEL_COLUMNS.map((c) => c.header), ...rows]);
  ws["!cols"] = EXCEL_COLUMNS.map((c) => ({ wch: c.width }));
  const lastCol = XLSX.utils.encode_col(EXCEL_COLUMNS.length - 1);
  ws["!autofilter"] = { ref: `A1:${lastCol}${Math.max(1, rows.length + 1)}` };
  return ws;
}

function aboutSheet(scope: ExportScope, count: number, containsDemo: boolean) {
  const lines: string[][] = [
    ["Export information"],
    [""],
    ["Generated", fmtDateTime(new Date().toISOString())],
    ["Export scope", SCOPE_SHEET[scope]],
    ["Number of leads", String(count)],
    ["Lead score", "Calculated in the browser from the scoring rules in Settings (max 100)."],
    [""],
    ["IMPORTANT"],
    [
      containsDemo
        ? "This file contains DEMONSTRATION DATA. Business names, contacts, phone numbers (555-01XX), emails and websites (.example) are fictional and NOT verified. Do not use them for outreach."
        : "Contact details have not been verified. Confirm before outreach and follow applicable telemarketing / email regulations.",
    ],
    ["Source", "USA Mortgage Lead Prospecting prototype — frontend only, data stored in browser localStorage."],
  ];
  const ws = XLSX.utils.aoa_to_sheet(lines);
  ws["!cols"] = [{ wch: 18 }, { wch: 110 }];
  return ws;
}

function stamp() {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}

function safePrefix(prefix: string) {
  return (prefix || "leads").trim().replace(/[^a-zA-Z0-9 _.-]+/g, "").replace(/\s+/g, "-") || "leads";
}

/**
 * Builds and downloads a real .xlsx file in the browser via SheetJS.
 * Returns the file name that was written.
 */
export function exportLeadsToExcel(leads: ScoredLead[], scope: ExportScope, settings: AppSettings): string {
  const wb = XLSX.utils.book_new();
  const rows = leads.map((l) => leadToRow(l, settings));
  XLSX.utils.book_append_sheet(wb, buildLeadsSheet(rows), SCOPE_SHEET[scope]);
  if (settings.export.includeAboutSheet) {
    XLSX.utils.book_append_sheet(wb, aboutSheet(scope, leads.length, leads.some((l) => l.isDemo)), "About This Export");
  }
  wb.Props = { Title: "Mortgage Broker Leads", Subject: SCOPE_SHEET[scope], Author: "Sharp Solutions 360" };
  const fileName = `${safePrefix(settings.export.filePrefix)}_${scope}_${stamp()}.xlsx`;
  XLSX.writeFile(wb, fileName, { compression: true });
  return fileName;
}

/** Blank import/tracking template with the same 25 columns plus an instructions sheet. */
export function downloadBlankTemplate(): string {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, buildLeadsSheet([]), "Lead Template");
  const guide = XLSX.utils.aoa_to_sheet([
    ["Column", "Expected value"],
    ["Website Status", "Active | Outdated | None"],
    ["Lead Category", "Hot Lead | Warm Lead | Cold Lead"],
    ["Lead Status", "New | Contacted | Interested | Follow-up | Not Interested | Converted"],
    ["Contact Verification", "Verified | Not verified"],
    ["Date Collected / Follow-up Date", "YYYY-MM-DD"],
    ["Last Contacted", "YYYY-MM-DD HH:MM"],
    ["Lead Score", "0 – 100"],
    ["Tags", "Comma separated, e.g. seo, no-website"],
  ]);
  guide["!cols"] = [{ wch: 32 }, { wch: 72 }];
  XLSX.utils.book_append_sheet(wb, guide, "Instructions");
  const fileName = "mortgage-leads-blank-template.xlsx";
  XLSX.writeFile(wb, fileName, { compression: true });
  return fileName;
}

/** Multi-sheet summary workbook for the Reports page. */
export function exportReportWorkbook(sheets: { name: string; rows: (string | number)[][]; widths?: number[] }[]): string {
  const wb = XLSX.utils.book_new();
  for (const s of sheets) {
    const ws = XLSX.utils.aoa_to_sheet(s.rows);
    if (s.widths) ws["!cols"] = s.widths.map((w) => ({ wch: w }));
    XLSX.utils.book_append_sheet(wb, ws, s.name.slice(0, 31));
  }
  const fileName = `lead-report_${stamp()}.xlsx`;
  XLSX.writeFile(wb, fileName, { compression: true });
  return fileName;
}
