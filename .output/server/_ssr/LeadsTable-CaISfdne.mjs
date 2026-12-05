import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { B as FileSpreadsheet, J as ChevronLeft, V as ExternalLink, Y as ChevronDown, a as Trash2, at as ArrowUp, ct as ArrowDown, h as Search, nt as Bookmark, ot as ArrowUpDown, q as ChevronRight, rt as BookmarkCheck, t as X, u as Star } from "../_libs/lucide-react.mjs";
import { A as useLeads, E as cx, a as CategoryBadge, d as Input, l as DemoBadge, n as Button, o as ConfirmDialog, u as EmptyState, v as ScoreBar, w as WebsiteBadge, x as StatusBadge, y as Select } from "./ui-Bc5kXwng.mjs";
import { n as useToast } from "./toast-BPXqLz46.mjs";
import { i as LEAD_STATUSES, r as LEAD_CATEGORIES } from "./lead-7LApma_E.mjs";
import { n as exportLeadsToExcel } from "./excel-export-BGi9qTir.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LeadsTable-CaISfdne.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** "Export Excel" dropdown: all workspace leads, the current filtered view, or the selection. */
function ExportMenu({ filtered, selected }) {
	const { leads, settings, logActivity } = useLeads();
	const toast = useToast();
	const [open, setOpen] = (0, import_react.useState)(false);
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
		document.addEventListener("mousedown", close);
		return () => document.removeEventListener("mousedown", close);
	}, [open]);
	const run = (scope, rows) => {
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
	const options = [
		{
			scope: "filtered",
			label: "Export filtered leads",
			hint: "Current view with search & filters applied",
			rows: filtered
		},
		{
			scope: "selected",
			label: "Export selected leads",
			hint: "Only the rows you ticked",
			rows: selected
		},
		{
			scope: "all",
			label: "Export all leads",
			hint: "Every lead in this workspace",
			rows: leads
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "primary",
			onClick: () => setOpen((o) => !o),
			"data-testid": "export-button",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4" }),
				"Export Excel",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cx("h-4 w-4 transition-transform", open && "rotate-180") })
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute right-0 z-40 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10",
			children: [options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				"data-testid": `export-${o.scope}`,
				disabled: o.rows.length === 0,
				onClick: () => run(o.scope, o.rows),
				className: "flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-medium text-slate-900",
					children: o.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs text-slate-500",
					children: o.hint
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-600",
					children: o.rows.length
				})]
			}, o.scope)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border-t border-slate-100 px-3 pb-1 pt-2 text-[11px] leading-snug text-slate-400",
				children: ".xlsx with 25 columns. Demo records are marked \"Not verified — demo record\"."
			})]
		})]
	});
}
function LeadsTable({ leads, emptyTitle = "No leads found", emptyDescription = "Try adjusting your search or filters.", emptyAction, defaultSort = {
	key: "score",
	dir: "desc"
}, hideCategoryFilter, toolbarExtra }) {
	const { settings, setSaved, deleteLeads, setStatus, openLead } = useLeads();
	const toast = useToast();
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("");
	const [status, setStatusFilter] = (0, import_react.useState)("");
	const [website, setWebsite] = (0, import_react.useState)("");
	const [sort, setSort] = (0, import_react.useState)(defaultSort);
	const [page, setPage] = (0, import_react.useState)(1);
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const pageSize = settings.table.pageSize;
	const cols = new Set(settings.table.visibleColumns);
	const compact = settings.table.density === "compact";
	const filtered = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return leads.filter((l) => {
			if (category && l.scoreCategory !== category) return false;
			if (status && l.status !== status) return false;
			if (website && l.websiteStatus !== website) return false;
			if (!q) return true;
			return [
				l.businessName,
				l.contactName,
				l.city,
				l.state,
				l.stateCode,
				l.zip,
				l.email ?? "",
				l.phone ?? "",
				...l.tags
			].join(" ").toLowerCase().includes(q);
		});
	}, [
		leads,
		query,
		category,
		status,
		website
	]);
	const sorted = (0, import_react.useMemo)(() => {
		const dir = sort.dir === "asc" ? 1 : -1;
		return [...filtered].sort((a, b) => {
			const av = a[sort.key];
			const bv = b[sort.key];
			if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
			return String(av).localeCompare(String(bv)) * dir;
		});
	}, [filtered, sort]);
	const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
	(0, import_react.useEffect)(() => setPage(1), [
		query,
		category,
		status,
		website,
		pageSize
	]);
	(0, import_react.useEffect)(() => {
		if (page > pageCount) setPage(pageCount);
	}, [page, pageCount]);
	const pageRows = sorted.slice((page - 1) * pageSize, page * pageSize);
	const leadIds = (0, import_react.useMemo)(() => new Set(leads.map((l) => l.id)), [leads]);
	const selectedLeads = leads.filter((l) => selected.has(l.id));
	(0, import_react.useEffect)(() => {
		setSelected((s) => {
			const next = new Set([...s].filter((id) => leadIds.has(id)));
			return next.size === s.size ? s : next;
		});
	}, [leadIds]);
	const allOnPageSelected = pageRows.length > 0 && pageRows.every((r) => selected.has(r.id));
	const togglePage = () => setSelected((s) => {
		const n = new Set(s);
		if (allOnPageSelected) pageRows.forEach((r) => n.delete(r.id));
		else pageRows.forEach((r) => n.add(r.id));
		return n;
	});
	const toggleOne = (id) => setSelected((s) => {
		const n = new Set(s);
		if (n.has(id)) n.delete(id);
		else n.add(id);
		return n;
	});
	const headerSort = (key) => setSort((s) => s.key === key ? {
		key,
		dir: s.dir === "asc" ? "desc" : "asc"
	} : {
		key,
		dir: key === "businessName" || key === "city" || key === "status" ? "asc" : "desc"
	});
	const SortHead = ({ k, children, className }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
		className: cx("px-3 py-2.5 text-left font-medium", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			onClick: () => headerSort(k),
			className: "inline-flex items-center gap-1 hover:text-slate-900",
			children: [children, sort.key === k ? sort.dir === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpDown, { className: "h-3 w-3 opacity-40" })]
		})
	});
	const hasFilters = query || category || status || website;
	const cell = compact ? "px-3 py-1.5" : "px-3 py-3";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative xl:w-72",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: "Search name, city, ZIP, tag…",
							className: "pl-9",
							"data-testid": "table-search"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							!hideCategoryFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: category,
								onChange: (e) => setCategory(e.target.value),
								className: "w-auto",
								"aria-label": "Lead category",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All categories"
								}), LEAD_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c,
									children: [c, " leads"]
								}, c))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: status,
								onChange: (e) => setStatusFilter(e.target.value),
								className: "w-auto",
								"aria-label": "Lead status",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All statuses"
								}), LEAD_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: website,
								onChange: (e) => setWebsite(e.target.value),
								className: "w-auto",
								"aria-label": "Website status",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Any website"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "None",
										children: "No website"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Outdated",
										children: "Outdated website"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Active",
										children: "Active website"
									})
								]
							}),
							hasFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => {
									setQuery("");
									setCategory("");
									setStatusFilter("");
									setWebsite("");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), " Clear"]
							}),
							toolbarExtra
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2 xl:ml-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportMenu, {
							filtered: sorted,
							selected: selectedLeads
						})
					})
				]
			}),
			selected.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 border-b border-orange-100 bg-orange-50/60 px-4 py-2.5 text-sm",
				"data-testid": "bulk-bar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-medium text-orange-900",
						children: [selected.size, " selected"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-orange-300",
						children: "|"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: () => {
							setSaved([...selected], true);
							toast.success(`Saved ${selected.size} leads`);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3.5 w-3.5" }), " Save"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						className: "h-8 w-auto text-xs",
						value: "",
						"aria-label": "Change status of selected",
						onChange: (e) => {
							if (!e.target.value) return;
							setStatus([...selected], e.target.value);
							toast.success(`Updated ${selected.size} leads`, `Status set to ${e.target.value}`);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Change status…"
						}), LEAD_STATUSES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: s }, s))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "danger",
						onClick: () => setConfirmDelete(true),
						"data-testid": "bulk-delete",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), " Delete"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: () => setSelected(/* @__PURE__ */ new Set()),
						children: "Clear selection"
					})
				]
			}),
			sorted.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: hasFilters ? "No leads match these filters" : emptyTitle,
				description: hasFilters ? "Clear filters or try a different search." : emptyDescription,
				action: hasFilters ? void 0 : emptyAction
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "min-w-full text-sm",
					"data-testid": "leads-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-slate-50/80 text-xs text-slate-500",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-10 px-4 py-2.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: allOnPageSelected,
									onChange: togglePage,
									"aria-label": "Select all on page",
									className: "h-4 w-4 rounded border-slate-300 accent-orange-600"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
								k: "businessName",
								children: "Business"
							}),
							cols.has("phone") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-left font-medium",
								children: "Phone"
							}),
							cols.has("email") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-left font-medium",
								children: "Email"
							}),
							cols.has("website") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-left font-medium",
								children: "Website"
							}),
							cols.has("location") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
								k: "city",
								children: "Location"
							}),
							cols.has("rating") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
								k: "rating",
								children: "Rating"
							}),
							cols.has("reviews") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
								k: "reviewCount",
								children: "Reviews"
							}),
							cols.has("score") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
								k: "score",
								children: "Score"
							}),
							cols.has("category") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-left font-medium",
								children: "Category"
							}),
							cols.has("status") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
								k: "status",
								children: "Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-2.5 text-right font-medium",
								children: "Actions"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-slate-100",
						children: pageRows.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							"data-testid": "lead-row",
							onClick: () => openLead(l.id),
							className: cx("cursor-pointer transition-colors hover:bg-slate-50/80", selected.has(l.id) && "bg-orange-50/40"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4",
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: selected.has(l.id),
										onChange: () => toggleOne(l.id),
										"aria-label": `Select ${l.businessName}`,
										className: "h-4 w-4 rounded border-slate-300 accent-orange-600"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: cx(cell, "whitespace-nowrap"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium text-slate-900",
										children: l.businessName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-0.5 flex items-center gap-1.5 text-xs text-slate-500",
										children: [l.isDemo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBadge, { compact: true }), cols.has("contact") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											l.contactName,
											" · ",
											l.businessCategory
										] })]
									})]
								}),
								cols.has("phone") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cx(cell, "whitespace-nowrap tabular-nums text-slate-700"),
									children: l.phone ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "—"
									})
								}),
								cols.has("email") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cx(cell, "max-w-[190px] truncate text-slate-600"),
									title: l.email ?? "",
									children: l.email ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-slate-400",
										children: "—"
									})
								}),
								cols.has("website") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cell,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebsiteBadge, { status: l.websiteStatus })
								}),
								cols.has("location") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: cx(cell, "whitespace-nowrap text-slate-700"),
									children: [
										l.city,
										", ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-500",
											children: l.stateCode
										})
									]
								}),
								cols.has("rating") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cx(cell, "whitespace-nowrap"),
									children: l.reviewCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-400",
										children: "No rating"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 tabular-nums text-slate-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }), l.rating.toFixed(1)]
									})
								}),
								cols.has("reviews") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cx(cell, "tabular-nums text-slate-700"),
									children: l.reviewCount
								}),
								cols.has("score") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cell,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
										score: l.score,
										category: l.scoreCategory
									})
								}),
								cols.has("category") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cell,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBadge, { category: l.scoreCategory })
								}),
								cols.has("status") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cell,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: l.status })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: cx(cell, "text-right"),
									onClick: (e) => e.stopPropagation(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"data-testid": "save-toggle",
											"aria-label": l.saved ? "Unsave lead" : "Save lead",
											title: l.saved ? "Saved — click to remove" : "Save lead",
											onClick: () => {
												setSaved([l.id], !l.saved);
												toast.success(l.saved ? "Removed from saved" : "Lead saved", l.businessName);
											},
											children: l.saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4 text-orange-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"aria-label": "Open details",
											title: "Open details",
											onClick: () => openLead(l.id),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" })
										})]
									})
								})
							]
						}, l.id))
					})]
				})
			}),
			sorted.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-sm text-slate-500 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					"data-testid": "table-count",
					children: [
						"Showing ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-slate-900",
							children: (page - 1) * pageSize + 1
						}),
						"–",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-slate-900",
							children: Math.min(page * pageSize, sorted.length)
						}),
						" of",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-slate-900",
							children: sorted.length
						}),
						" leads"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							onClick: () => setPage((p) => Math.max(1, p - 1)),
							disabled: page === 1,
							"aria-label": "Previous page",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
						}),
						pageNumbers(page, pageCount).map((n, i) => n === -1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-1",
							children: "…"
						}, `e${i}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPage(n),
							className: cx("h-8 min-w-8 rounded-lg px-2 text-sm tabular-nums", n === page ? "bg-slate-900 font-semibold text-white" : "hover:bg-slate-100"),
							children: n
						}, n)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							onClick: () => setPage((p) => Math.min(pageCount, p + 1)),
							disabled: page === pageCount,
							"aria-label": "Next page",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
				open: confirmDelete,
				onClose: () => setConfirmDelete(false),
				title: `Delete ${selected.size} lead${selected.size === 1 ? "" : "s"}?`,
				message: "They will be removed from this browser's local data. You can restore the full demo set from Settings → Reset demo data.",
				onConfirm: () => {
					const n = selected.size;
					deleteLeads([...selected]);
					setSelected(/* @__PURE__ */ new Set());
					toast.success(`Deleted ${n} lead${n === 1 ? "" : "s"}`);
				}
			})
		]
	});
}
function pageNumbers(page, count) {
	if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
	const out = [1];
	const start = Math.max(2, page - 1);
	const end = Math.min(count - 1, page + 1);
	if (start > 2) out.push(-1);
	for (let i = start; i <= end; i++) out.push(i);
	if (end < count - 1) out.push(-1);
	out.push(count);
	return out;
}
//#endregion
export { LeadsTable as n, ExportMenu as t };
