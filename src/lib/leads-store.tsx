import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Activity, ActivityType, AppSettings, CallOutcome, Lead, LeadStatus, ScoredLead } from "@/types/lead";
import { generateDemoActivity, generateDemoLeads } from "@/data/demo-leads";
import { scoreLeads } from "@/lib/lead-scoring";
import {
  DEFAULT_SETTINGS,
  clearAllStorage,
  loadActivity,
  loadLeads,
  loadSettings,
  saveActivity,
  saveLeads,
  saveSettings,
  uid,
} from "@/lib/storage";

export const CURRENT_USER = "You";

interface LeadsContextValue {
  ready: boolean;
  leads: ScoredLead[];
  settings: AppSettings;
  activity: Activity[];
  getLead: (id: string) => ScoredLead | undefined;
  updateLead: (id: string, patch: Partial<Lead>, log?: { type: ActivityType; message: string }) => void;
  setStatus: (ids: string[], status: LeadStatus) => void;
  setSaved: (ids: string[], saved: boolean) => void;
  deleteLeads: (ids: string[]) => void;
  addNote: (id: string, text: string) => void;
  deleteNote: (id: string, noteId: string) => void;
  logCall: (id: string, outcome: CallOutcome, note: string) => void;
  logActivity: (type: ActivityType, message: string, lead?: Lead) => void;
  updateSettings: (s: AppSettings) => void;
  resetDemoData: () => void;
  clearAllData: () => void;
  // Details drawer
  openLeadId: string | null;
  openLead: (id: string | null) => void;
}

const LeadsContext = createContext<LeadsContextValue | null>(null);

export function LeadsProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [rawLeads, setRawLeads] = useState<Lead[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [openLeadId, setOpenLeadId] = useState<string | null>(null);

  // Load from localStorage on the client only (avoids SSR hydration mismatches).
  useEffect(() => {
    const stored = loadLeads();
    const leads = stored ?? generateDemoLeads();
    setRawLeads(leads);
    setActivity(loadActivity() ?? generateDemoActivity(leads));
    setSettings(loadSettings());
    setReady(true);
  }, []);

  // Persist after every change once loaded.
  useEffect(() => {
    if (ready) saveLeads(rawLeads);
  }, [rawLeads, ready]);
  useEffect(() => {
    if (ready) saveActivity(activity);
  }, [activity, ready]);
  useEffect(() => {
    if (ready) saveSettings(settings);
  }, [settings, ready]);

  const leads = useMemo(() => scoreLeads(rawLeads, settings), [rawLeads, settings]);
  const byId = useMemo(() => new Map(leads.map((l) => [l.id, l])), [leads]);

  const logActivity = useCallback((type: ActivityType, message: string, lead?: Lead) => {
    setActivity((a) => [
      { id: uid("act"), at: new Date().toISOString(), type, message, leadId: lead?.id, leadName: lead?.businessName },
      ...a,
    ].slice(0, 300));
  }, []);

  const patchMany = useCallback((ids: string[], fn: (l: Lead) => Lead) => {
    const set = new Set(ids);
    setRawLeads((prev) => prev.map((l) => (set.has(l.id) ? fn(l) : l)));
  }, []);

  const updateLead: LeadsContextValue["updateLead"] = useCallback(
    (id, patch, log) => {
      const lead = byId.get(id);
      patchMany([id], (l) => ({ ...l, ...patch }));
      if (log && lead) logActivity(log.type, log.message, lead);
    },
    [byId, patchMany, logActivity],
  );

  const setStatus = useCallback(
    (ids: string[], status: LeadStatus) => {
      patchMany(ids, (l) => ({ ...l, status }));
      if (ids.length === 1) {
        const l = byId.get(ids[0]);
        if (l) logActivity("status", `Status changed to ${status}`, l);
      } else logActivity("status", `${ids.length} leads moved to ${status}`);
    },
    [patchMany, byId, logActivity],
  );

  const setSaved = useCallback(
    (ids: string[], saved: boolean) => {
      patchMany(ids, (l) => ({ ...l, saved }));
      if (ids.length === 1) {
        const l = byId.get(ids[0]);
        if (l) logActivity("save", saved ? "Saved to prospects" : "Removed from saved prospects", l);
      } else logActivity("save", `${ids.length} leads ${saved ? "saved" : "unsaved"}`);
    },
    [patchMany, byId, logActivity],
  );

  const deleteLeads = useCallback(
    (ids: string[]) => {
      const set = new Set(ids);
      const names = ids.map((i) => byId.get(i)?.businessName).filter(Boolean);
      setRawLeads((prev) => prev.filter((l) => !set.has(l.id)));
      setOpenLeadId((cur) => (cur && set.has(cur) ? null : cur));
      logActivity("delete", ids.length === 1 ? `Deleted lead ${names[0] ?? ""}` : `Deleted ${ids.length} leads`);
    },
    [byId, logActivity],
  );

  const addNote = useCallback(
    (id: string, text: string) => {
      const note = { id: uid("note"), text, createdAt: new Date().toISOString(), author: CURRENT_USER };
      patchMany([id], (l) => ({ ...l, notes: [note, ...l.notes] }));
      const l = byId.get(id);
      if (l) logActivity("note", "Note added", l);
    },
    [patchMany, byId, logActivity],
  );

  const deleteNote = useCallback(
    (id: string, noteId: string) => patchMany([id], (l) => ({ ...l, notes: l.notes.filter((n) => n.id !== noteId) })),
    [patchMany],
  );

  const logCall = useCallback(
    (id: string, outcome: CallOutcome, note: string) => {
      const now = new Date().toISOString();
      const call = { id: uid("call"), date: now, outcome, note, by: CURRENT_USER };
      patchMany([id], (l) => {
        let status = l.status;
        if (status === "New") status = "Contacted";
        if (outcome === "Spoke - Interested" || outcome === "Meeting Booked") status = "Interested";
        if (outcome === "Spoke - Not Interested") status = "Not Interested";
        return { ...l, status, lastContacted: now, callHistory: [call, ...l.callHistory] };
      });
      const l = byId.get(id);
      if (l) logActivity("call", `Call logged — ${outcome}`, l);
    },
    [patchMany, byId, logActivity],
  );

  const updateSettings = useCallback((s: AppSettings) => setSettings(s), []);

  const resetDemoData = useCallback(() => {
    const leads = generateDemoLeads();
    setRawLeads(leads);
    setActivity([
      { id: uid("act"), at: new Date().toISOString(), type: "system", message: "Demo data reset" },
      ...generateDemoActivity(leads),
    ]);
    setOpenLeadId(null);
  }, []);

  const clearAllData = useCallback(() => {
    clearAllStorage();
    setRawLeads([]);
    setActivity([{ id: uid("act"), at: new Date().toISOString(), type: "system", message: "All local data cleared" }]);
    setSettings(DEFAULT_SETTINGS);
    setOpenLeadId(null);
  }, []);

  const value: LeadsContextValue = {
    ready,
    leads,
    settings,
    activity,
    getLead: (id) => byId.get(id),
    updateLead,
    setStatus,
    setSaved,
    deleteLeads,
    addNote,
    deleteNote,
    logCall,
    logActivity,
    updateSettings,
    resetDemoData,
    clearAllData,
    openLeadId,
    openLead: setOpenLeadId,
  };

  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>;
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) throw new Error("useLeads must be used inside <LeadsProvider>");
  return ctx;
}
