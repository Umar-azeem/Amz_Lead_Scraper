import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { $ as CalendarClock, B as FileSpreadsheet, C as Pencil, F as Handshake, S as Percent, a as Trash2, d as Sparkles, h as Search, it as Bell, l as StickyNote, lt as Activity, m as Settings2, n as Users, nt as Bookmark, r as UserRound, s as Tag, st as ArrowRight, x as PhoneCall, z as Flame } from "../_libs/lucide-react.mjs";
import { A as useLeads, E as cx, T as buttonStyles, a as CategoryBadge, i as CardHeader, k as toISODate, m as PageHeader, r as Card, u as EmptyState, v as ScoreBar, x as StatusBadge } from "./ui-Bc5kXwng.mjs";
import { i as LEAD_STATUSES } from "./lead-7LApma_E.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Area, r as BarChart, s as CartesianGrid, t as AreaChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/DashboardPage-BqKkS7PO.js
var import_jsx_runtime = require_jsx_runtime();
function monthlyBuckets(leads, months = 12, now = /* @__PURE__ */ new Date()) {
	const buckets = [];
	for (let i = months - 1; i >= 0; i--) {
		const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
		const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
		buckets.push({
			key,
			label: d.toLocaleString("en-US", { month: "short" }) + " " + String(d.getFullYear()).slice(2),
			collected: 0,
			contacted: 0,
			converted: 0,
			hot: 0
		});
	}
	const idx = new Map(buckets.map((b, i) => [b.key, i]));
	for (const l of leads) {
		const i = idx.get(l.dateCollected.slice(0, 7));
		if (i !== void 0) {
			buckets[i].collected++;
			if (l.scoreCategory === "Hot") buckets[i].hot++;
			if (l.status === "Converted") buckets[i].converted++;
		}
		for (const c of l.callHistory) {
			const ci = idx.get(toISODate(new Date(c.date)).slice(0, 7));
			if (ci !== void 0) buckets[ci].contacted++;
		}
	}
	return buckets;
}
function stateStats(leads) {
	const m = /* @__PURE__ */ new Map();
	for (const l of leads) {
		const s = m.get(l.stateCode) ?? {
			code: l.stateCode,
			state: l.state,
			count: 0,
			hot: 0,
			avgScore: 0,
			converted: 0,
			total: 0
		};
		s.count++;
		s.total += l.score;
		if (l.scoreCategory === "Hot") s.hot++;
		if (l.status === "Converted") s.converted++;
		m.set(l.stateCode, s);
	}
	return [...m.values()].map(({ total, ...s }) => ({
		...s,
		avgScore: Math.round(total / s.count)
	})).sort((a, b) => b.count - a.count);
}
function statusCounts(leads) {
	return LEAD_STATUSES.map((status) => ({
		status,
		count: leads.filter((l) => l.status === status).length
	}));
}
function headlineStats(leads, now = /* @__PURE__ */ new Date()) {
	const weekAgo = toISODate(/* @__PURE__ */ new Date(now.getTime() - 7 * 864e5));
	const total = leads.length;
	const worked = leads.filter((l) => l.status !== "New").length;
	const converted = leads.filter((l) => l.status === "Converted").length;
	return {
		total,
		newLeads: leads.filter((l) => l.status === "New").length,
		newThisWeek: leads.filter((l) => l.dateCollected >= weekAgo).length,
		hot: leads.filter((l) => l.scoreCategory === "Hot").length,
		contacted: leads.filter((l) => l.status === "Contacted").length,
		reached: worked,
		interested: leads.filter((l) => l.status === "Interested").length,
		converted,
		conversionRate: worked === 0 ? 0 : Math.round(converted / worked * 1e3) / 10
	};
}
var SERIES = [
	"#257de0",
	"#f47230",
	"#00b894",
	"#f2a600",
	"#ee7fac",
	"#008a17",
	"#6a4ce2",
	"#ec4647"
];
var STATUS_COLORS = {
	New: SERIES[0],
	Contacted: SERIES[1],
	Interested: SERIES[2],
	"Follow-up": SERIES[3],
	"Not Interested": "#94a3b8",
	Converted: SERIES[5]
};
var BRAND = "#ea580c";
var AXIS = {
	fontSize: 11,
	fill: "#64748b"
};
var GRID = "#eef2f6";
function TooltipBox({ active, payload, label }) {
	if (!active || !payload?.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg",
		children: [label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-1 font-semibold text-slate-900",
			children: label
		}), payload.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 text-slate-600",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-2 w-2 rounded-sm",
					style: { background: p.color ?? p.payload?.fill }
				}),
				p.name,
				": ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold tabular-nums text-slate-900",
					children: p.value
				})
			]
		}, i))]
	});
}
function Legend({ items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600",
		children: items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-2.5 w-2.5 rounded-sm",
					style: { background: i.color }
				}),
				i.label,
				i.value !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold tabular-nums text-slate-900",
					children: i.value
				})
			]
		}, i.label))
	});
}
/** Leads collected per month (single series). */
function LeadsByMonthChart({ data, height = 260 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data,
			margin: {
				top: 8,
				right: 8,
				left: -18,
				bottom: 0
			},
			barCategoryGap: "28%",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					vertical: false,
					stroke: GRID
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "label",
					tick: AXIS,
					tickLine: false,
					axisLine: false,
					interval: "preserveStartEnd"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					tick: AXIS,
					tickLine: false,
					axisLine: false,
					allowDecimals: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipBox, {}),
					cursor: { fill: "#f8fafc" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "collected",
					name: "Leads collected",
					fill: BRAND,
					radius: [
						4,
						4,
						0,
						0
					],
					maxBarSize: 28
				})
			]
		})
	});
}
/** Leads by state, horizontal bars sorted by count. */
function LeadsByStateChart({ data, height = 260, limit = 8 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data: data.slice(0, limit).map((s) => ({
				name: s.code,
				full: s.state,
				Leads: s.count
			})),
			layout: "vertical",
			margin: {
				top: 0,
				right: 16,
				left: -18,
				bottom: 0
			},
			barCategoryGap: "22%",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					horizontal: false,
					stroke: GRID
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					type: "number",
					tick: AXIS,
					tickLine: false,
					axisLine: false,
					allowDecimals: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					type: "category",
					dataKey: "name",
					tick: {
						...AXIS,
						fontWeight: 600
					},
					tickLine: false,
					axisLine: false,
					width: 52
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipBox, {}),
					cursor: { fill: "#f8fafc" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "Leads",
					fill: SERIES[0],
					radius: [
						0,
						4,
						4,
						0
					],
					maxBarSize: 18
				})
			]
		})
	});
}
/** Lead status distribution as a donut with a legend that carries the counts. */
function StatusDonut({ data, height = 200 }) {
	const total = data.reduce((s, d) => s + d.count, 0);
	const rows = data.filter((d) => d.count > 0).map((d) => ({
		name: d.status,
		value: d.count,
		fill: STATUS_COLORS[d.status]
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-[200px]",
			style: { height },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
				width: "100%",
				height: "100%",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
					data: rows,
					dataKey: "value",
					nameKey: "name",
					innerRadius: "62%",
					outerRadius: "92%",
					paddingAngle: 1.5,
					stroke: "#fff",
					strokeWidth: 2,
					isAnimationActive: false,
					children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: r.fill }, r.name))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipBox, {}) })] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-2xl font-bold tabular-nums text-slate-900",
					children: total
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] text-slate-500",
					children: "leads"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "w-full flex-1 space-y-1.5",
			children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2 whitespace-nowrap text-slate-600",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-2.5 w-2.5 shrink-0 rounded-sm",
						style: { background: STATUS_COLORS[d.status] }
					}), d.status]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-slate-900",
						children: d.count
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-1.5 text-xs text-slate-400",
						children: [total ? Math.round(d.count / total * 100) : 0, "%"]
					})]
				})]
			}, d.status))
		})]
	});
}
/** Acquisition trend: leads collected vs. call attempts per month (same unit, one axis). */
function AcquisitionTrendChart({ data, height = 260 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, { items: [{
		label: "Leads collected",
		color: SERIES[0]
	}, {
		label: "Call attempts",
		color: SERIES[1]
	}] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
			data,
			margin: {
				top: 12,
				right: 8,
				left: -18,
				bottom: 0
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "gCollected",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: SERIES[0],
						stopOpacity: .18
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: SERIES[0],
						stopOpacity: 0
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "gContacted",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: SERIES[1],
						stopOpacity: .16
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: SERIES[1],
						stopOpacity: 0
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					vertical: false,
					stroke: GRID
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "label",
					tick: AXIS,
					tickLine: false,
					axisLine: false,
					interval: "preserveStartEnd"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					tick: AXIS,
					tickLine: false,
					axisLine: false,
					allowDecimals: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipBox, {}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
					type: "monotone",
					dataKey: "collected",
					name: "Leads collected",
					stroke: SERIES[0],
					strokeWidth: 2,
					fill: "url(#gCollected)",
					dot: false,
					activeDot: { r: 4 }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
					type: "monotone",
					dataKey: "contacted",
					name: "Call attempts",
					stroke: SERIES[1],
					strokeWidth: 2,
					fill: "url(#gContacted)",
					dot: false,
					activeDot: { r: 4 }
				})
			]
		})
	})] });
}
/** Generic single-series vertical bar chart for small categorical breakdowns. */
function SimpleBarChart({ data, color = BRAND, height = 220, name = "Leads" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data,
			margin: {
				top: 8,
				right: 8,
				left: -18,
				bottom: 0
			},
			barCategoryGap: "24%",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					vertical: false,
					stroke: GRID
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "label",
					tick: AXIS,
					tickLine: false,
					axisLine: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					tick: AXIS,
					tickLine: false,
					axisLine: false,
					allowDecimals: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
					content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipBox, {}),
					cursor: { fill: "#f8fafc" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "value",
					name,
					fill: color,
					radius: [
						4,
						4,
						0,
						0
					],
					maxBarSize: 40,
					children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: d.color ?? color }, d.label))
				})
			]
		})
	});
}
function StatCard({ label, value, hint, icon, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-slate-500",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cx("flex h-9 w-9 items-center justify-center rounded-lg", tone),
					children: icon
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-3xl font-semibold tracking-tight tabular-nums text-slate-900",
				"data-testid": `stat-${label.toLowerCase().replace(/\s+/g, "-")}`,
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-slate-500",
				children: hint
			})
		]
	});
}
var ACTIVITY_ICON = {
	created: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }),
	status: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-3.5 w-3.5" }),
	note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyNote, { className: "h-3.5 w-3.5" }),
	call: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-3.5 w-3.5" }),
	save: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3.5 w-3.5" }),
	delete: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }),
	followup: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-3.5 w-3.5" }),
	edit: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" }),
	assign: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-3.5 w-3.5" }),
	export: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-3.5 w-3.5" }),
	tag: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3.5 w-3.5" }),
	system: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "h-3.5 w-3.5" })
};
function timeAgo(iso) {
	const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1e3);
	if (s < 60) return "just now";
	if (s < 3600) return `${Math.floor(s / 60)}m ago`;
	if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
	if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
	return new Date(iso).toLocaleDateString();
}
function DashboardPage() {
	const { leads, activity, openLead } = useLeads();
	if (leads.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, { title: "Dashboard" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "No leads in this workspace",
		description: "Your local data is empty. Restore the demo data set from Settings to explore the prototype.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/settings",
			className: buttonStyles("primary"),
			children: "Go to Settings"
		})
	}) })] });
	const stats = headlineStats(leads);
	const months = monthlyBuckets(leads);
	const states = stateStats(leads);
	const statuses = statusCounts(leads);
	const recent = [...leads].sort((a, b) => b.dateCollected.localeCompare(a.dateCollected)).slice(0, 6);
	const today = toISODate(/* @__PURE__ */ new Date());
	const reminders = leads.filter((l) => l.followUpDate).sort((a, b) => a.followUpDate < b.followUpDate ? -1 : 1).filter((l) => l.followUpDate <= toISODate(new Date(Date.now() + 7 * 864e5))).slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Dashboard",
			description: "Overview of your mortgage broker prospecting pipeline.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/find-leads",
				className: buttonStyles("primary"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), " Find new leads"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Total Leads",
					value: stats.total,
					hint: `${stats.newThisWeek} collected in the last 7 days`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }),
					tone: "bg-slate-100 text-slate-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "New Leads",
					value: stats.newLeads,
					hint: "Not contacted yet",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }),
					tone: "bg-blue-50 text-blue-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Hot Leads",
					value: stats.hot,
					hint: "Score above hot threshold",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "h-4 w-4" }),
					tone: "bg-red-50 text-red-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Contacted Leads",
					value: stats.contacted,
					hint: "Status: Contacted",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-4 w-4" }),
					tone: "bg-orange-50 text-orange-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Interested Leads",
					value: stats.interested,
					hint: "Status: Interested",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, { className: "h-4 w-4" }),
					tone: "bg-emerald-50 text-emerald-600"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Conversion Rate",
					value: `${stats.conversionRate}%`,
					hint: `${stats.converted} converted of ${stats.reached} worked`,
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "h-4 w-4" }),
					tone: "bg-violet-50 text-violet-600"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						title: "Leads by month",
						subtitle: "Leads collected per month, last 12 months"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsByMonthChart, { data: months })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Lead status distribution",
					subtitle: "Where every lead sits in the pipeline"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusDonut, { data: statuses })
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						title: "Lead acquisition trends",
						subtitle: "Leads collected vs. call attempts per month"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcquisitionTrendChart, { data: months })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Leads by US state",
					subtitle: "Top 8 states by lead count"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "p-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsByStateChart, {
						data: states,
						height: 280
					})
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						title: "Recent leads",
						subtitle: "Most recently collected",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/all-leads",
							className: "inline-flex items-center gap-1 text-xs font-medium text-orange-700 hover:underline",
							children: ["View all ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-slate-100",
						children: recent.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => openLead(l.id),
							className: "flex w-full items-center gap-4 px-5 py-3 text-left hover:bg-slate-50",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600",
									children: l.businessName.split(" ").slice(0, 2).map((w) => w[0]).join("")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-medium text-slate-900",
										children: l.businessName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-xs text-slate-500",
										children: [
											l.city,
											", ",
											l.stateCode,
											" · collected ",
											l.dateCollected
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden sm:block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
										score: l.score,
										category: l.scoreCategory
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBadge, { category: l.scoreCategory }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden md:block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: l.status })
								})
							]
						}) }, l.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Follow-up reminders",
					subtitle: "Overdue and due within 7 days",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" }),
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/follow-ups",
						className: "inline-flex items-center gap-1 text-xs font-medium text-orange-700 hover:underline",
						children: ["All ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3" })]
					})
				}), reminders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "You're all caught up",
					description: "No follow-ups due this week.",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-6 w-6" })
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-slate-100",
					children: reminders.map((l) => {
						const overdue = l.followUpDate < today;
						const isToday = l.followUpDate === today;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => openLead(l.id),
							className: "flex w-full items-center justify-between gap-3 px-5 py-3 text-left hover:bg-slate-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium text-slate-900",
									children: l.businessName
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-slate-500",
									children: l.assignedTo ?? "Unassigned"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold", overdue ? "bg-red-50 text-red-700" : isToday ? "bg-orange-50 text-orange-700" : "bg-slate-100 text-slate-600"),
								children: overdue ? "Overdue" : isToday ? "Today" : l.followUpDate
							})]
						}) }, l.id);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Top-performing states",
					subtitle: "By lead count, with hot leads and average score"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs text-slate-500",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-b border-slate-100",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-2 text-left font-medium",
									children: "State"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 text-right font-medium",
									children: "Leads"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-2 text-right font-medium",
									children: "Hot"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-2 text-right font-medium",
									children: "Avg score"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-slate-100",
						children: states.slice(0, 6).map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "px-5 py-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mr-2 text-xs text-slate-400",
									children: i + 1
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-slate-900",
									children: s.state
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-2.5 text-right tabular-nums",
								children: s.count
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-2 py-2.5 text-right tabular-nums text-red-600",
								children: s.hot
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-2.5 text-right tabular-nums",
								children: s.avgScore
							})
						] }, s.code))
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						title: "Recent activities",
						subtitle: "Latest actions in this workspace",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4 w-4" })
					}), activity.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { title: "No activity yet" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-[340px] divide-y divide-slate-100 overflow-y-auto",
						"data-testid": "activity-list",
						children: activity.slice(0, 15).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3 px-5 py-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500",
									children: ACTIVITY_ICON[a.type]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-w-0 flex-1 text-sm",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-700",
										children: [a.message, a.leadName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											" ",
											"·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												className: "font-medium text-slate-900 hover:text-orange-700",
												onClick: () => a.leadId && openLead(a.leadId),
												children: a.leadName
											})
										] })]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 text-xs text-slate-400",
									children: timeAgo(a.at)
								})
							]
						}, a.id))
					})]
				})
			]
		})
	] });
}
//#endregion
export { SimpleBarChart as a, headlineStats as c, statusCounts as d, SERIES as i, monthlyBuckets as l, DashboardPage as n, StatCard as o, LeadsByStateChart as r, StatusDonut as s, AcquisitionTrendChart as t, stateStats as u };
