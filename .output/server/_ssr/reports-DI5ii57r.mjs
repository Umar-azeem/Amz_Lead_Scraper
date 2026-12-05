import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { B as FileSpreadsheet, L as Gauge, S as Percent, x as PhoneCall, z as Flame } from "../_libs/lucide-react.mjs";
import { A as useLeads, S as TEAM_MEMBERS, i as CardHeader, m as PageHeader, n as Button, r as Card, u as EmptyState, y as Select } from "./ui-Bc5kXwng.mjs";
import { n as useToast } from "./toast-BPXqLz46.mjs";
import { r as exportReportWorkbook } from "./excel-export-BGi9qTir.mjs";
import { a as SimpleBarChart, c as headlineStats, d as statusCounts, i as SERIES, l as monthlyBuckets, o as StatCard, r as LeadsByStateChart, s as StatusDonut, t as AcquisitionTrendChart, u as stateStats } from "./DashboardPage-BqKkS7PO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reports-DI5ii57r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReportsPage() {
	const { leads: all, logActivity } = useLeads();
	const toast = useToast();
	const [stateFilter, setStateFilter] = (0, import_react.useState)("");
	const leads = stateFilter ? all.filter((l) => l.stateCode === stateFilter) : all;
	const allStates = stateStats(all);
	if (all.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title: "Reports" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "No data to report on",
		description: "Restore the demo data in Settings to see reports."
	}) })] });
	const stats = headlineStats(leads);
	const avgScore = leads.length ? Math.round(leads.reduce((s, l) => s + l.score, 0) / leads.length) : 0;
	const months = monthlyBuckets(leads);
	const states = stateStats(leads);
	const statuses = statusCounts(leads);
	const calls = leads.reduce((s, l) => s + l.callHistory.length, 0);
	const scoreBuckets = Array.from({ length: 10 }, (_, i) => ({
		label: i === 9 ? "90–100" : `${i * 10}–${i * 10 + 9}`,
		value: leads.filter((l) => i === 9 ? l.score >= 90 : l.score >= i * 10 && l.score < i * 10 + 10).length
	}));
	const categories = [
		{
			label: "Hot",
			value: leads.filter((l) => l.scoreCategory === "Hot").length,
			color: "#ef4444"
		},
		{
			label: "Warm",
			value: leads.filter((l) => l.scoreCategory === "Warm").length,
			color: "#f59e0b"
		},
		{
			label: "Cold",
			value: leads.filter((l) => l.scoreCategory === "Cold").length,
			color: "#0ea5e9"
		}
	];
	const websites = [
		{
			label: "No website",
			value: leads.filter((l) => l.websiteStatus === "None").length,
			color: SERIES[7]
		},
		{
			label: "Outdated",
			value: leads.filter((l) => l.websiteStatus === "Outdated").length,
			color: SERIES[3]
		},
		{
			label: "Active",
			value: leads.filter((l) => l.websiteStatus === "Active").length,
			color: SERIES[5]
		}
	];
	const team = [...TEAM_MEMBERS, null].map((m) => {
		const mine = leads.filter((l) => l.assignedTo === m);
		return {
			name: m ?? "Unassigned",
			assigned: mine.length,
			worked: mine.filter((l) => l.status !== "New").length,
			interested: mine.filter((l) => l.status === "Interested").length,
			converted: mine.filter((l) => l.status === "Converted").length,
			calls: leads.reduce((s, l) => s + l.callHistory.filter((c) => c.by === m).length, 0)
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
						["Note", "Computed from demo data in the browser."]
					]
				},
				{
					name: "By State",
					widths: [
						18,
						8,
						10,
						8,
						12,
						12
					],
					rows: [[
						"State",
						"Code",
						"Leads",
						"Hot",
						"Avg score",
						"Converted"
					], ...states.map((s) => [
						s.state,
						s.code,
						s.count,
						s.hot,
						s.avgScore,
						s.converted
					])]
				},
				{
					name: "By Status",
					widths: [18, 10],
					rows: [["Status", "Leads"], ...statuses.map((s) => [s.status, s.count])]
				},
				{
					name: "By Month",
					widths: [
						12,
						16,
						14,
						12
					],
					rows: [[
						"Month",
						"Leads collected",
						"Call attempts",
						"Hot leads"
					], ...months.map((m) => [
						m.label,
						m.collected,
						m.contacted,
						m.hot
					])]
				},
				{
					name: "Team",
					widths: [
						20,
						10,
						10,
						12,
						12,
						10
					],
					rows: [[
						"Team member",
						"Assigned",
						"Worked",
						"Interested",
						"Converted",
						"Calls"
					], ...team.map((t) => [
						t.name,
						t.assigned,
						t.worked,
						t.interested,
						t.converted,
						t.calls
					])]
				},
				{
					name: "Score Distribution",
					widths: [12, 10],
					rows: [["Score range", "Leads"], ...scoreBuckets.map((b) => [b.label, b.value])]
				}
			]);
			logActivity("export", "Exported report workbook");
			toast.success("Report exported", file);
		} catch (e) {
			toast.error("Export failed", e instanceof Error ? e.message : String(e));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Reports",
			description: "Charts and statistics calculated from the current data in this browser.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: stateFilter,
				onChange: (e) => setStateFilter(e.target.value),
				className: "w-44",
				"aria-label": "Filter report by state",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: "All states"
				}), allStates.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: s.code,
					children: s.state
				}, s.code))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "primary",
				onClick: exportReport,
				"data-testid": "export-report",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4" }), " Export report"]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-4 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Average score",
					value: avgScore,
					hint: `Across ${leads.length} leads`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-4 w-4" }),
					tone: "bg-slate-100 text-slate-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Hot share",
					value: `${leads.length ? Math.round(stats.hot / leads.length * 100) : 0}%`,
					hint: `${stats.hot} hot leads`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4" }),
					tone: "bg-red-50 text-red-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Calls logged",
					value: calls,
					hint: "All call attempts",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-4 w-4" }),
					tone: "bg-orange-50 text-orange-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Conversion",
					value: `${stats.conversionRate}%`,
					hint: `${stats.converted} converted`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "h-4 w-4" }),
					tone: "bg-violet-50 text-violet-600"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Lead score distribution",
					subtitle: "Number of leads in each 10-point score band"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleBarChart, { data: scoreBuckets })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Pipeline status",
					subtitle: "Lead count by status"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusDonut, { data: statuses })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Lead category breakdown",
					subtitle: "Based on current Settings thresholds"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleBarChart, { data: categories })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Website status",
					subtitle: "Website opportunities among leads"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleBarChart, { data: websites })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Acquisition trend",
					subtitle: "Leads collected vs. call attempts, last 12 months"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcquisitionTrendChart, {
						data: months,
						height: 240
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Leads by state",
					subtitle: "All states with leads"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsByStateChart, {
						data: states,
						limit: 15,
						height: Math.max(200, Math.min(15, states.length) * 26)
					})
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-6 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
				title: "Team performance",
				subtitle: "Assigned leads and outcomes per team member (demo team)"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "min-w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-slate-50/80 text-xs text-slate-500",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-2.5 text-left font-medium",
								children: "Team member"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-right font-medium",
								children: "Assigned"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-right font-medium",
								children: "Worked"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-right font-medium",
								children: "Interested"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-right font-medium",
								children: "Converted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-5 py-2.5 text-right font-medium",
								children: "Calls logged"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-slate-100",
						children: team.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-2.5 font-medium text-slate-900",
								children: t.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2.5 text-right tabular-nums",
								children: t.assigned
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2.5 text-right tabular-nums",
								children: t.worked
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2.5 text-right tabular-nums",
								children: t.interested
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-2.5 text-right tabular-nums text-emerald-700",
								children: t.converted
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-2.5 text-right tabular-nums",
								children: t.calls
							})
						] }, t.name))
					})]
				})
			})]
		})
	] });
}
var SplitComponent = ReportsPage;
//#endregion
export { SplitComponent as component };
