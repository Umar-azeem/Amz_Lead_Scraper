import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { $ as CalendarClock, C as Pencil, G as CircleX, I as Globe, K as CircleCheck, M as LayoutDashboard, O as MapPin, Q as CalendarDays, R as FlaskConical, T as Menu, V as ExternalLink, X as Check, Z as ChartColumn, a as Trash2, b as Phone, h as Search, k as Mail, l as StickyNote, n as Users, nt as Bookmark, o as Target, p as Settings, r as UserRound, rt as BookmarkCheck, s as Tag, t as X, tt as Building2, u as Star, x as PhoneCall, y as Plus, z as Flame } from "../_libs/lucide-react.mjs";
import { A as useLeads, C as US_STATES, E as cx, S as TEAM_MEMBERS, a as CategoryBadge, d as Input, f as Label, h as PageSkeleton, k as toISODate, l as DemoBadge, n as Button, o as ConfirmDialog, p as LeadsProvider, w as WebsiteBadge, x as StatusBadge, y as Select } from "./ui-Bc5kXwng.mjs";
import { n as useToast, t as ToastProvider } from "./toast-BPXqLz46.mjs";
import { a as WEBSITE_STATUSES, i as LEAD_STATUSES, n as CALL_OUTCOMES, t as BUSINESS_CATEGORIES } from "./lead-7LApma_E.mjs";
import { Ht as redirect, _ as createFileRoute, b as useRouter, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as LeadMap } from "./LeadMap-CuzoajX8.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-sqGAfP8k.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-Cobn_W_n.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
function Section({ title, icon, action, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-slate-200/80 bg-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between border-b border-slate-100 px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
				className: "flex items-center gap-2 text-sm font-semibold text-slate-900",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-slate-400",
					children: icon
				}), title]
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "p-4",
			children
		})]
	});
}
function Row({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[130px_1fr] gap-3 py-1.5 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-slate-500",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "min-w-0 break-words text-slate-900",
			children
		})]
	});
}
var fmt = (iso) => new Date(iso).toLocaleString(void 0, {
	month: "short",
	day: "numeric",
	year: "numeric",
	hour: "numeric",
	minute: "2-digit"
});
function LeadDetailsDrawer() {
	const { openLeadId, openLead, getLead, updateLead, setStatus, setSaved, deleteLeads, addNote, deleteNote, logCall } = useLeads();
	const toast = useToast();
	const lead = openLeadId ? getLead(openLeadId) : void 0;
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [noteText, setNoteText] = (0, import_react.useState)("");
	const [tagText, setTagText] = (0, import_react.useState)("");
	const [callOutcome, setCallOutcome] = (0, import_react.useState)("No Answer");
	const [callNote, setCallNote] = (0, import_react.useState)("");
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setEditing(false);
		setNoteText("");
		setTagText("");
		setCallNote("");
	}, [openLeadId]);
	(0, import_react.useEffect)(() => {
		if (!openLeadId) return;
		const onKey = (e) => e.key === "Escape" && !confirmDelete && openLead(null);
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		openLeadId,
		openLead,
		confirmDelete
	]);
	if (!lead) return null;
	const startEdit = () => {
		setDraft({
			businessName: lead.businessName,
			contactName: lead.contactName,
			businessCategory: lead.businessCategory,
			phone: lead.phone,
			email: lead.email,
			website: lead.website,
			websiteStatus: lead.websiteStatus,
			street: lead.street,
			city: lead.city,
			stateCode: lead.stateCode,
			zip: lead.zip,
			rating: lead.rating,
			reviewCount: lead.reviewCount,
			profileComplete: lead.profileComplete,
			weakBranding: lead.weakBranding
		});
		setEditing(true);
	};
	const saveEdit = () => {
		if (!draft) return;
		if (!draft.businessName.trim()) {
			toast.error("Business name is required");
			return;
		}
		const website = draft.website?.trim() || null;
		const state = US_STATES.find((s) => s.code === draft.stateCode)?.name ?? lead.state;
		updateLead(lead.id, {
			...draft,
			businessName: draft.businessName.trim(),
			phone: draft.phone?.trim() || null,
			email: draft.email?.trim() || null,
			website,
			websiteStatus: website ? draft.websiteStatus === "None" ? "Active" : draft.websiteStatus : "None",
			state,
			rating: Math.max(0, Math.min(5, Number(draft.rating) || 0)),
			reviewCount: Math.max(0, Math.floor(Number(draft.reviewCount) || 0))
		}, {
			type: "edit",
			message: "Lead details edited"
		});
		setEditing(false);
		toast.success("Lead updated", "Score recalculated with the new details.");
	};
	const set = (k, v) => setDraft((d) => d ? {
		...d,
		[k]: v
	} : d);
	const addTag = () => {
		const t = tagText.trim().toLowerCase().replace(/\s+/g, "-");
		if (!t) return;
		if (lead.tags.includes(t)) {
			toast.info("Tag already added");
			return;
		}
		updateLead(lead.id, { tags: [...lead.tags, t] }, {
			type: "tag",
			message: `Tag “${t}” added`
		});
		setTagText("");
	};
	const today = toISODate(/* @__PURE__ */ new Date());
	const overdue = lead.followUpDate && lead.followUpDate < today;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[60]",
		"data-testid": "lead-drawer",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]",
				onClick: () => openLead(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "absolute inset-y-0 right-0 flex w-full max-w-2xl flex-col bg-slate-50 shadow-2xl animate-in slide-in-from-right duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-slate-200 bg-white px-6 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBadge, { category: lead.scoreCategory }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: lead.status }),
										lead.isDemo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBadge, {})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "truncate text-xl font-semibold text-slate-900",
									"data-testid": "drawer-title",
									children: lead.businessName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-sm text-slate-500",
									children: [
										lead.businessCategory,
										" · ",
										lead.city,
										", ",
										lead.stateCode
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: lead.saved ? "outline" : "primary",
									"data-testid": "drawer-save",
									onClick: () => {
										setSaved([lead.id], !lead.saved);
										toast.success(lead.saved ? "Removed from saved" : "Lead saved");
									},
									children: [lead.saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4 text-orange-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-4 w-4" }), lead.saved ? "Saved" : "Save lead"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									onClick: () => setConfirmDelete(true),
									"aria-label": "Delete lead",
									title: "Delete lead",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4 text-red-600" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									onClick: () => openLead(null),
									"aria-label": "Close details",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
								})
							]
						})]
					}), lead.isDemo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 rounded-lg bg-violet-50 px-3 py-2 text-xs text-violet-800 ring-1 ring-inset ring-violet-200",
						children: "Fictional demonstration record — contact details are placeholders (555-01XX numbers, .example domains) and have not been verified."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-4 overflow-y-auto p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-white p-4 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Lead status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									value: lead.status,
									"data-testid": "drawer-status",
									onChange: (e) => {
										setStatus([lead.id], e.target.value);
										toast.success("Status updated", e.target.value);
									},
									children: LEAD_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Assigned employee" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: lead.assignedTo ?? "",
									"data-testid": "drawer-assign",
									onChange: (e) => {
										const v = e.target.value || null;
										updateLead(lead.id, { assignedTo: v }, {
											type: "assign",
											message: v ? `Assigned to ${v}` : "Unassigned"
										});
										toast.success(v ? `Assigned to ${v}` : "Lead unassigned");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Unassigned"
									}), TEAM_MEMBERS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: m }, m))]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Follow-up date" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "date",
											"data-testid": "drawer-followup",
											value: lead.followUpDate ?? "",
											className: cx(overdue && "border-red-300 text-red-700"),
											onChange: (e) => {
												const v = e.target.value || null;
												updateLead(lead.id, { followUpDate: v }, {
													type: "followup",
													message: v ? `Follow-up scheduled for ${v}` : "Follow-up cleared"
												});
												if (v) toast.success("Follow-up scheduled", v);
											}
										}), lead.followUpDate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon",
											variant: "ghost",
											className: "h-9 w-9",
											"aria-label": "Clear follow-up",
											onClick: () => updateLead(lead.id, { followUpDate: null }, {
												type: "followup",
												message: "Follow-up cleared"
											}),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
										})]
									}),
									overdue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[11px] font-medium text-red-600",
										children: "Overdue"
									})
								] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
							title: "Business & contact information",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "h-4 w-4" }),
							action: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => setEditing(false),
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "primary",
									onClick: saveEdit,
									"data-testid": "drawer-save-edit",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), " Save changes"]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								onClick: startEdit,
								"data-testid": "drawer-edit",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" }), " Edit"]
							}),
							children: editing && draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Business name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: draft.businessName,
											onChange: (e) => set("businessName", e.target.value),
											"data-testid": "edit-business-name"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Broker / contact name" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: draft.contactName,
										onChange: (e) => set("contactName", e.target.value)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Business category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
										value: draft.businessCategory,
										onChange: (e) => set("businessCategory", e.target.value),
										children: BUSINESS_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Business phone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: draft.phone ?? "",
										onChange: (e) => set("phone", e.target.value),
										placeholder: "(214) 555-0100"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Public business email" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "email",
										value: draft.email ?? "",
										onChange: (e) => set("email", e.target.value)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Website URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: draft.website ?? "",
										onChange: (e) => set("website", e.target.value),
										placeholder: "Leave empty if none"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Website status" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
										value: draft.websiteStatus,
										onChange: (e) => set("websiteStatus", e.target.value),
										children: WEBSITE_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Street address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: draft.street,
											onChange: (e) => set("street", e.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: draft.city,
										onChange: (e) => set("city", e.target.value)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "State" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
											value: draft.stateCode,
											onChange: (e) => set("stateCode", e.target.value),
											children: US_STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: s.code,
												children: s.code
											}, s.code))
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "ZIP" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: draft.zip,
											onChange: (e) => set("zip", e.target.value)
										})] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rating (0–5)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										step: "0.1",
										min: 0,
										max: 5,
										value: draft.rating,
										onChange: (e) => set("rating", Number(e.target.value))
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Review count" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										value: draft.reviewCount,
										onChange: (e) => set("reviewCount", Number(e.target.value)),
										"data-testid": "edit-reviews"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-sm text-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											className: "h-4 w-4 accent-orange-600",
											checked: draft.profileComplete,
											onChange: (e) => set("profileComplete", e.target.checked)
										}), "Business profile is complete"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2 text-sm text-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											className: "h-4 w-4 accent-orange-600",
											checked: draft.weakBranding,
											onChange: (e) => set("weakBranding", e.target.checked)
										}), "Weak branding"]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "divide-y divide-slate-100",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Contact",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-3.5 w-3.5 text-slate-400" }), lead.contactName]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Phone",
										children: lead.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: `tel:${lead.phone}`,
											className: "inline-flex items-center gap-1.5 text-slate-900 hover:text-orange-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5 text-slate-400" }), lead.phone]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Not available"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Email",
										children: lead.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3.5 w-3.5 text-slate-400" }), lead.email]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-400",
											children: "Not available"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Website",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex flex-wrap items-center gap-2",
											children: [lead.website ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-3.5 w-3.5 text-slate-400" }), lead.website.replace(/^https?:\/\//, "")]
											}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebsiteBadge, { status: lead.websiteStatus })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Address",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-start gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" }),
												lead.street,
												", ",
												lead.city,
												", ",
												lead.stateCode,
												" ",
												lead.zip
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Rating",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }),
												lead.reviewCount === 0 ? "No rating yet" : lead.rating.toFixed(1),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-400",
													children: [
														"· ",
														lead.reviewCount,
														" reviews"
													]
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
										label: "Profile",
										children: [
											lead.profileComplete ? "Complete" : "Incomplete",
											" · ",
											lead.weakBranding ? "Weak branding" : "Branding OK"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Data source",
										children: lead.dataSource
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Verification",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-700",
											children: lead.contactVerification
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Date collected",
										children: lead.dateCollected
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
							title: "Business location",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }),
							action: lead.googleMapsUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: lead.googleMapsUrl,
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center gap-1 text-xs font-medium text-orange-700 hover:underline",
								children: ["Open coordinates in Google Maps ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
							}) : void 0,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-48 overflow-hidden rounded-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadMap, {
									points: [{
										id: lead.id,
										lat: lead.lat,
										lng: lead.lng,
										category: lead.scoreCategory,
										label: lead.businessName
									}],
									selectedId: null,
									onSelect: () => {},
									fitKey: lead.id,
									className: "min-h-0"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
							title: "Lead score breakdown",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-4 w-4" }),
							action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/settings",
								onClick: () => openLead(null),
								className: "text-xs font-medium text-orange-700 hover:underline",
								children: "Adjust scoring"
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex h-16 w-16 items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 36 36",
										className: "absolute inset-0 -rotate-90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "18",
											cy: "18",
											r: "15.9",
											fill: "none",
											stroke: "#f1f5f9",
											strokeWidth: "3.5"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "18",
											cy: "18",
											r: "15.9",
											fill: "none",
											strokeWidth: "3.5",
											strokeLinecap: "round",
											stroke: lead.scoreCategory === "Hot" ? "#ef4444" : lead.scoreCategory === "Warm" ? "#f59e0b" : "#0ea5e9",
											strokeDasharray: `${lead.score} 100`
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-lg font-bold tabular-nums text-slate-900",
										"data-testid": "drawer-score",
										children: lead.score
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-semibold text-slate-900",
									children: [lead.scoreCategory, " lead"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Score out of 100, calculated from the rules below."
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-1.5",
								children: lead.breakdown.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: cx("flex items-center justify-between rounded-lg px-3 py-2 text-sm", b.applied ? "bg-emerald-50/70" : "bg-slate-50"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [b.applied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4 text-slate-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: b.applied ? "text-slate-900" : "text-slate-400",
											children: b.label
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: cx("font-semibold tabular-nums", b.applied ? "text-emerald-700" : "text-slate-300"),
										children: ["+", b.points]
									})]
								}, b.key))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
							title: "Tags",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-4 w-4" }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex flex-wrap gap-1.5",
								children: [lead.tags.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-slate-400",
									children: "No tags yet."
								}), lead.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded-full bg-slate-100 py-1 pl-2.5 pr-1 text-xs font-medium text-slate-700",
									children: [
										"#",
										t,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "rounded-full p-0.5 hover:bg-slate-200",
											"aria-label": `Remove tag ${t}`,
											onClick: () => updateLead(lead.id, { tags: lead.tags.filter((x) => x !== t) }, {
												type: "tag",
												message: `Tag “${t}” removed`
											}),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
										})
									]
								}, t))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "flex gap-2",
								onSubmit: (e) => {
									e.preventDefault();
									addTag();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: tagText,
									onChange: (e) => setTagText(e.target.value),
									placeholder: "Add a tag, e.g. seo",
									"data-testid": "tag-input"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Add"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
							title: "Call history",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-4 w-4" }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mb-4 grid grid-cols-1 gap-2 rounded-lg bg-slate-50 p-3 sm:grid-cols-[180px_1fr_auto]",
								onSubmit: (e) => {
									e.preventDefault();
									logCall(lead.id, callOutcome, callNote.trim());
									setCallNote("");
									toast.success("Call logged", callOutcome);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
										value: callOutcome,
										onChange: (e) => setCallOutcome(e.target.value),
										"data-testid": "call-outcome",
										children: CALL_OUTCOMES.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o }, o))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: callNote,
										onChange: (e) => setCallNote(e.target.value),
										placeholder: "Call note (optional)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										variant: "secondary",
										"data-testid": "log-call",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhoneCall, { className: "h-4 w-4" }), " Log call"]
									})
								]
							}), lead.callHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-400",
								children: "No calls logged yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "relative space-y-3 border-l border-slate-200 pl-4",
								"data-testid": "call-history",
								children: lead.callHistory.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-orange-500" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium text-slate-900",
											children: c.outcome
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-slate-500",
											children: [
												fmt(c.date),
												" · ",
												c.by
											]
										}),
										c.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-slate-600",
											children: c.note
										})
									]
								}, c.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
							title: "Notes",
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyNote, { className: "h-4 w-4" }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "mb-4",
								onSubmit: (e) => {
									e.preventDefault();
									if (!noteText.trim()) return;
									addNote(lead.id, noteText.trim());
									setNoteText("");
									toast.success("Note added");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: noteText,
									onChange: (e) => setNoteText(e.target.value),
									rows: 3,
									"data-testid": "note-input",
									placeholder: "Write a note about this lead…",
									className: "w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm placeholder:text-slate-400 focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "submit",
										variant: "secondary",
										size: "sm",
										disabled: !noteText.trim(),
										"data-testid": "add-note",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add note"]
									})
								})]
							}), lead.notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-slate-400",
								children: "No notes yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								"data-testid": "notes-list",
								children: lead.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "group rounded-lg border border-amber-100 bg-amber-50/50 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "whitespace-pre-wrap text-sm text-slate-800",
											children: n.text
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "text-slate-300 opacity-0 transition group-hover:opacity-100 hover:text-red-600",
											onClick: () => deleteNote(lead.id, n.id),
											"aria-label": "Delete note",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-[11px] text-slate-500",
										children: [
											n.author,
											" · ",
											fmt(n.createdAt)
										]
									})]
								}, n.id))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-1.5 pb-2 text-xs text-slate-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-3.5 w-3.5" }),
								"Last contacted: ",
								lead.lastContacted ? fmt(lead.lastContacted) : "never"
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: confirmDelete,
				onClose: () => setConfirmDelete(false),
				title: "Delete this lead?",
				message: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"“",
					lead.businessName,
					"” will be removed from this browser's local data."
				] }),
				onConfirm: () => {
					deleteLeads([lead.id]);
					toast.success("Lead deleted");
				}
			})
		]
	});
}
var NAV_ITEMS = [
	{
		to: "/dashboard",
		label: "Dashboard",
		icon: LayoutDashboard
	},
	{
		to: "/find-leads",
		label: "Find Leads",
		icon: Search
	},
	{
		to: "/all-leads",
		label: "All Leads",
		icon: Users
	},
	{
		to: "/saved-leads",
		label: "Saved Leads",
		icon: Bookmark
	},
	{
		to: "/hot-leads",
		label: "Hot Leads",
		icon: Flame
	},
	{
		to: "/follow-ups",
		label: "Follow-ups",
		icon: CalendarClock
	},
	{
		to: "/reports",
		label: "Reports",
		icon: ChartColumn
	},
	{
		to: "/settings",
		label: "Settings",
		icon: Settings
	}
];
function Sidebar({ onNavigate }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { leads, ready } = useLeads();
	const today = toISODate(/* @__PURE__ */ new Date());
	const counts = ready ? {
		"/all-leads": leads.length,
		"/saved-leads": leads.filter((l) => l.saved).length,
		"/hot-leads": leads.filter((l) => l.scoreCategory === "Hot").length,
		"/follow-ups": leads.filter((l) => l.followUpDate && l.followUpDate <= today).length
	} : {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-16 items-center border-b border-slate-100 px-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/dashboard",
					onClick: onNavigate,
					className: "block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/sharp.png",
						alt: "Sharp Solutions 360",
						className: "h-9 w-auto object-contain"
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-5 pb-2 pt-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-semibold uppercase tracking-wider text-slate-400",
					children: "Mortgage Lead Prospecting"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "flex-1 space-y-0.5 overflow-y-auto px-3",
				"aria-label": "Main",
				children: NAV_ITEMS.map((item) => {
					const active = pathname === item.to || item.to === "/dashboard" && pathname === "/";
					const Icon = item.icon;
					const count = counts[item.to];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						onClick: onNavigate,
						className: cx("group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors", active ? "bg-orange-50 text-orange-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cx("h-[18px] w-[18px]", active ? "text-orange-600" : "text-slate-400 group-hover:text-slate-600") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1",
								children: item.label
							}),
							count !== void 0 && count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cx("rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums", item.to === "/follow-ups" ? "bg-orange-600 text-white" : active ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-500"),
								children: count
							})
						]
					}, item.to);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "m-3 rounded-xl border border-violet-100 bg-violet-50/60 p-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-semibold text-violet-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-4 w-4" }), " Prototype mode"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-[11px] leading-relaxed text-violet-700/90",
					children: "All businesses are fictional demo records. Data is kept in this browser's localStorage only — not a database."
				})]
			})
		]
	});
}
function AppShell({ children }) {
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const { ready } = useLeads();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const current = NAV_ITEMS.find((n) => n.to === pathname)?.label ?? "Dashboard";
	(0, import_react.useEffect)(() => setMobileOpen(false), [pathname]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50/70 text-slate-900",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200/80 lg:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sidebar, {})
			}),
			mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-slate-900/40",
					onClick: () => setMobileOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "absolute inset-y-0 left-0 w-72 shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setMobileOpen(false),
						className: "absolute right-3 top-4 z-10 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100",
						"aria-label": "Close menu",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sidebar, { onNavigate: () => setMobileOpen(false) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:pl-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setMobileOpen(true),
							className: "rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden",
							"aria-label": "Open menu",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/sharp.png",
							alt: "Sharp Solutions 360",
							className: "h-7 w-auto lg:hidden"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden text-sm text-slate-500 lg:block",
							children: [
								"Workspace ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-1.5 text-slate-300",
									children: "/"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-slate-900",
									children: current
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden items-center gap-1.5 rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700 ring-1 ring-violet-200 sm:inline-flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-3.5 w-3.5" }), " Demo data — not real prospects"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white",
								title: "You",
								children: "SS"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8",
					children: ready ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSkeleton, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadDetailsDrawer, {})
		]
	});
}
/** Global providers + dashboard chrome. Rendered once from the root route. */
function AppRoot({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToastProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children }) }) });
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/dashboard",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$10 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Mortgage Lead Prospecting — Sharp Solutions 360" },
			{
				name: "description",
				content: "USA mortgage broker lead discovery and prospecting dashboard (frontend prototype with demo data)."
			},
			{
				name: "author",
				content: "Sharp Solutions 360"
			},
			{
				property: "og:title",
				content: "Mortgage Lead Prospecting — Sharp Solutions 360"
			},
			{
				property: "og:image",
				content: "/sharp.png"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.ico",
			type: "image/x-icon"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$10.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppRoot, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
	});
}
var Route$9 = createFileRoute("/")({ beforeLoad: () => {
	throw redirect({ to: "/dashboard" });
} });
var $$splitComponentImporter$8 = () => import("./all-leads-DcSzP2fb.mjs");
var Route$8 = createFileRoute("/all-leads")({
	head: () => ({ meta: [{ title: "All Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./dashboard-1dWYF6iY.mjs");
var Route$7 = createFileRoute("/dashboard")({
	head: () => ({ meta: [{ title: "Dashboard · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./find-leads-NRKXTWox.mjs");
var Route$6 = createFileRoute("/find-leads")({
	head: () => ({ meta: [{ title: "Find Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./follow-ups-yWzAhXIN.mjs");
var Route$5 = createFileRoute("/follow-ups")({
	head: () => ({ meta: [{ title: "Follow-ups · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./hot-leads-CivtJgu_.mjs");
var Route$4 = createFileRoute("/hot-leads")({
	head: () => ({ meta: [{ title: "Hot Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./legacy-scanner-BnicwuYx.mjs");
var Route$3 = createFileRoute("/legacy-scanner")({
	head: () => ({
		meta: [
			{ title: "Legacy GBP Scanner — Sharp Solutions 360" },
			{
				name: "description",
				content: "Scan Google Business Profiles by keyword and city. Find businesses with no Google Posts in the last 90 days, then export to CSV, Excel, or JSON."
			},
			{
				property: "og:title",
				content: "B2C Leads By Sharp Solutions 360"
			},
			{
				property: "og:description",
				content: "Find Google Business Profiles that haven't posted in 90+ days. Export leads to CSV, Excel, or JSON."
			},
			{
				property: "og:image",
				content: "/sharp.png"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: "/sharp.png"
			}
		],
		links: [{
			rel: "icon",
			href: "/favicon.ico"
		}, {
			rel: "apple-touch-icon",
			href: "/sharp.png"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./reports-DI5ii57r.mjs");
var Route$2 = createFileRoute("/reports")({
	head: () => ({ meta: [{ title: "Reports · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./saved-leads-mc8-rmDb.mjs");
var Route$1 = createFileRoute("/saved-leads")({
	head: () => ({ meta: [{ title: "Saved Leads · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./settings-BToz9XgM.mjs");
var Route = createFileRoute("/settings")({
	head: () => ({ meta: [{ title: "Settings · Mortgage Lead Prospecting — Sharp Solutions 360" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$9.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$10
	}),
	AllLeadsRoute: Route$8.update({
		id: "/all-leads",
		path: "/all-leads",
		getParentRoute: () => Route$10
	}),
	DashboardRoute: Route$7.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => Route$10
	}),
	FindLeadsRoute: Route$6.update({
		id: "/find-leads",
		path: "/find-leads",
		getParentRoute: () => Route$10
	}),
	FollowUpsRoute: Route$5.update({
		id: "/follow-ups",
		path: "/follow-ups",
		getParentRoute: () => Route$10
	}),
	HotLeadsRoute: Route$4.update({
		id: "/hot-leads",
		path: "/hot-leads",
		getParentRoute: () => Route$10
	}),
	LegacyScannerRoute: Route$3.update({
		id: "/legacy-scanner",
		path: "/legacy-scanner",
		getParentRoute: () => Route$10
	}),
	ReportsRoute: Route$2.update({
		id: "/reports",
		path: "/reports",
		getParentRoute: () => Route$10
	}),
	SavedLeadsRoute: Route$1.update({
		id: "/saved-leads",
		path: "/saved-leads",
		getParentRoute: () => Route$10
	}),
	SettingsRoute: Route.update({
		id: "/settings",
		path: "/settings",
		getParentRoute: () => Route$10
	})
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
