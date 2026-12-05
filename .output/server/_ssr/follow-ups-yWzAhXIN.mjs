import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { $ as CalendarClock, X as Check, b as Phone, et as CalendarCheck } from "../_libs/lucide-react.mjs";
import { A as useLeads, E as cx, S as TEAM_MEMBERS, a as CategoryBadge, k as toISODate, m as PageHeader, n as Button, r as Card, u as EmptyState, x as StatusBadge, y as Select } from "./ui-Bc5kXwng.mjs";
import { n as useToast } from "./toast-BPXqLz46.mjs";
import { o as StatCard } from "./DashboardPage-BqKkS7PO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/follow-ups-yWzAhXIN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function shift(date, days) {
	const d = /* @__PURE__ */ new Date(`${date}T12:00:00`);
	d.setDate(d.getDate() + days);
	return toISODate(d);
}
function FollowUpsPage() {
	const { leads, updateLead, openLead } = useLeads();
	const toast = useToast();
	const [assignee, setAssignee] = (0, import_react.useState)("");
	const today = toISODate(/* @__PURE__ */ new Date());
	const weekEnd = shift(today, 7);
	const items = leads.filter((l) => l.followUpDate).filter((l) => !assignee || (assignee === "__none" ? !l.assignedTo : l.assignedTo === assignee)).sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
	const groups = [
		{
			key: "overdue",
			title: "Overdue",
			tone: "text-red-700",
			rows: items.filter((l) => l.followUpDate < today)
		},
		{
			key: "today",
			title: "Due today",
			tone: "text-orange-700",
			rows: items.filter((l) => l.followUpDate === today)
		},
		{
			key: "week",
			title: "Next 7 days",
			tone: "text-slate-900",
			rows: items.filter((l) => l.followUpDate > today && l.followUpDate <= weekEnd)
		},
		{
			key: "later",
			title: "Later",
			tone: "text-slate-500",
			rows: items.filter((l) => l.followUpDate > weekEnd)
		}
	];
	const reschedule = (l, days) => {
		const next = shift(l.followUpDate < today ? today : l.followUpDate, days);
		updateLead(l.id, { followUpDate: next }, {
			type: "followup",
			message: `Follow-up moved to ${next}`
		});
		toast.success("Follow-up rescheduled", `${l.businessName} → ${next}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Follow-ups",
			description: "Upcoming and overdue follow-up dates across your pipeline.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				value: assignee,
				onChange: (e) => setAssignee(e.target.value),
				className: "w-48",
				"aria-label": "Filter by assignee",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Everyone"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "__none",
						children: "Unassigned"
					}),
					TEAM_MEMBERS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: m }, m))
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4",
			children: groups.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
				label: g.title,
				value: g.rows.length,
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-4 w-4" }),
				tone: g.key === "overdue" ? "bg-red-50 text-red-600" : g.key === "today" ? "bg-orange-50 text-orange-600" : "bg-slate-100 text-slate-600"
			}, g.key))
		}),
		items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "h-6 w-6" }),
			title: "No follow-ups scheduled",
			description: "Open any lead and set a follow-up date to see it here."
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-6",
			children: groups.filter((g) => g.rows.length > 0).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between border-b border-slate-100 px-5 py-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: cx("text-sm font-semibold", g.tone),
						children: [
							g.title,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-1 text-slate-400",
								children: [
									"(",
									g.rows.length,
									")"
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "min-w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "bg-slate-50/80 text-xs text-slate-500",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-2 text-left font-medium",
									children: "Lead"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 text-left font-medium",
									children: "Follow-up"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 text-left font-medium",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 text-left font-medium",
									children: "Category"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 text-left font-medium",
									children: "Assigned to"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 text-left font-medium",
									children: "Last call"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-5 py-2 text-right font-medium",
									children: "Actions"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-100",
							children: g.rows.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "hover:bg-slate-50/60",
								"data-testid": "followup-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => openLead(l.id),
											className: "text-left",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-medium text-slate-900 hover:text-orange-700",
												children: l.businessName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "inline-flex items-center gap-1 text-xs text-slate-500",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3 w-3" }),
													" ",
													l.phone ?? "No phone",
													" · ",
													l.city,
													", ",
													l.stateCode
												]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: cx("whitespace-nowrap px-3 py-3 font-medium tabular-nums", g.key === "overdue" ? "text-red-600" : "text-slate-700"),
										children: l.followUpDate
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: l.status })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBadge, { category: l.scoreCategory })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-3 py-3 text-slate-600",
										children: l.assignedTo ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Unassigned"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap px-3 py-3 text-xs text-slate-500",
										children: l.callHistory[0]?.outcome ?? "—"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-5 py-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-end gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "ghost",
													onClick: () => reschedule(l, 1),
													children: "+1 day"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													size: "sm",
													variant: "ghost",
													onClick: () => reschedule(l, 7),
													children: "+1 week"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													size: "sm",
													"data-testid": "followup-done",
													onClick: () => {
														updateLead(l.id, { followUpDate: null }, {
															type: "followup",
															message: "Follow-up completed"
														});
														toast.success("Follow-up completed", l.businessName);
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " Done"]
												})
											]
										})
									})
								]
							}, l.id))
						})]
					})
				})]
			}, g.key))
		})
	] });
}
var SplitComponent = FollowUpsPage;
//#endregion
export { SplitComponent as component };
