import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Search, nt as Bookmark, z as Flame } from "../_libs/lucide-react.mjs";
import { A as useLeads, T as buttonStyles, m as PageHeader, r as Card } from "./ui-Bc5kXwng.mjs";
import { n as LeadsTable } from "./LeadsTable-CaISfdne.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LeadListPages-CP393yQI.js
var import_jsx_runtime = require_jsx_runtime();
function AllLeadsPage() {
	const { leads } = useLeads();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "All Leads",
		description: `${leads.length} leads in this workspace. Click a row to open details.`,
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/find-leads",
			className: buttonStyles("outline"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), " Find leads"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsTable, {
		leads,
		emptyTitle: "No leads yet",
		emptyDescription: "Restore the demo data in Settings or find new leads.",
		defaultSort: {
			key: "dateCollected",
			dir: "desc"
		}
	})] });
}
function SavedLeadsPage() {
	const { leads } = useLeads();
	const saved = leads.filter((l) => l.saved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Saved Leads",
		description: "Prospects you bookmarked for outreach."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsTable, {
		leads: saved,
		emptyTitle: "No saved leads yet",
		emptyDescription: "Use the bookmark icon on any lead to save it here.",
		emptyAction: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/find-leads",
			className: buttonStyles("primary"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-4 w-4" }), " Find leads to save"]
		})
	})] });
}
function HotLeadsPage() {
	const { leads, settings } = useLeads();
	const hot = leads.filter((l) => l.scoreCategory === "Hot");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Hot Leads",
			description: `Leads scoring ${settings.thresholds.hot} or more — your highest-opportunity prospects.`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/settings",
				className: buttonStyles("outline"),
				children: "Change threshold"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-4 flex items-center gap-3 border-red-100 bg-gradient-to-r from-red-50 to-orange-50 px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-10 w-10 items-center justify-center rounded-lg bg-white text-red-600 shadow-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-5 w-5" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold text-slate-900",
					children: [hot.length, " hot leads"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-slate-600",
					children: [
						hot.filter((l) => l.status === "New").length,
						" not contacted yet · ",
						hot.filter((l) => !l.website).length,
						" have no website"
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsTable, {
			leads: hot,
			hideCategoryFilter: true,
			emptyTitle: "No hot leads",
			emptyDescription: "Lower the hot threshold in Settings or find more leads."
		})
	] });
}
//#endregion
export { HotLeadsPage as n, SavedLeadsPage as r, AllLeadsPage as t };
