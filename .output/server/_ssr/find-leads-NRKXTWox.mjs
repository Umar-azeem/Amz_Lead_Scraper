import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as LoaderCircle, D as Map, I as Globe, O as MapPin, R as FlaskConical, W as Columns2, b as Phone, g as SearchX, h as Search, j as List, nt as Bookmark, rt as BookmarkCheck, u as Star, v as RotateCcw } from "../_libs/lucide-react.mjs";
import { A as useLeads, C as US_STATES, E as cx, a as CategoryBadge, b as Skeleton, c as DEMO_CITIES, d as Input, f as Label, l as DemoBadge, m as PageHeader, n as Button, r as Card, u as EmptyState, v as ScoreBar, w as WebsiteBadge, y as Select } from "./ui-Bc5kXwng.mjs";
import { n as useToast } from "./toast-BPXqLz46.mjs";
import { r as LEAD_CATEGORIES, t as BUSINESS_CATEGORIES } from "./lead-7LApma_E.mjs";
import { n as LeadsTable, t as ExportMenu } from "./LeadsTable-CaISfdne.mjs";
import { t as LeadMap } from "./LeadMap-CuzoajX8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/find-leads-NRKXTWox.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEFAULT_FILTERS = {
	category: "Mortgage Broker",
	country: "United States",
	state: "TX",
	city: "",
	zip: "",
	radius: 0,
	minRating: "",
	maxRating: "",
	minReviews: "",
	maxReviews: "",
	website: "any",
	minScore: 0,
	leadCategory: ""
};
var PRESETS = [
	{
		label: "Dallas, TX · ≤ 10 reviews",
		filters: {
			category: "Mortgage Broker",
			state: "TX",
			city: "Dallas",
			radius: 25,
			maxReviews: 10
		}
	},
	{
		label: "Texas · no website",
		filters: {
			category: "",
			state: "TX",
			website: "none"
		}
	},
	{
		label: "Hot leads nationwide",
		filters: {
			category: "",
			state: "",
			leadCategory: "Hot"
		}
	},
	{
		label: "Florida · rating below 4",
		filters: {
			category: "",
			state: "FL",
			maxRating: 3.9
		}
	}
];
function milesBetween(a, b) {
	const R = 3958.8;
	const dLat = (b.lat - a.lat) * Math.PI / 180;
	const dLng = (b.lng - a.lng) * Math.PI / 180;
	const s = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
	return 2 * R * Math.asin(Math.sqrt(s));
}
function applyFilters(leads, f) {
	const center = f.city ? DEMO_CITIES.find((c) => c.city === f.city && (!f.state || c.stateCode === f.state)) : void 0;
	return leads.filter((l) => {
		if (f.category && l.businessCategory !== f.category) return false;
		if (f.state && l.stateCode !== f.state) return false;
		if (f.city) {
			if (center && f.radius > 0) {
				if (milesBetween(center, l) > f.radius) return false;
			} else if (l.city !== f.city) return false;
		}
		if (f.zip.trim() && !l.zip.startsWith(f.zip.trim())) return false;
		if (f.minRating !== "" && l.rating < f.minRating) return false;
		if (f.maxRating !== "" && l.rating > f.maxRating) return false;
		if (f.minReviews !== "" && l.reviewCount < f.minReviews) return false;
		if (f.maxReviews !== "" && l.reviewCount > f.maxReviews) return false;
		if (f.website === "has" && !l.website) return false;
		if (f.website === "none" && l.website) return false;
		if (f.website === "outdated" && l.websiteStatus !== "Outdated") return false;
		if (l.score < f.minScore) return false;
		if (f.leadCategory && l.scoreCategory !== f.leadCategory) return false;
		return true;
	});
}
var num = (v) => v === "" ? "" : Number(v);
function FindLeadsPage() {
	const { leads, openLead, setSaved } = useLeads();
	const toast = useToast();
	const [draft, setDraft] = (0, import_react.useState)(DEFAULT_FILTERS);
	const [applied, setApplied] = (0, import_react.useState)(DEFAULT_FILTERS);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [searchCount, setSearchCount] = (0, import_react.useState)(0);
	const [view, setView] = (0, import_react.useState)("split");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const listRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const t = setTimeout(() => setLoading(false), 500);
		return () => clearTimeout(t);
	}, []);
	const results = (0, import_react.useMemo)(() => applyFilters(leads, applied).sort((a, b) => b.score - a.score), [leads, applied]);
	const points = (0, import_react.useMemo)(() => results.map((r) => ({
		id: r.id,
		lat: r.lat,
		lng: r.lng,
		category: r.scoreCategory,
		label: r.businessName
	})), [results]);
	const runSearch = (f = draft) => {
		setDraft(f);
		setLoading(true);
		setSelectedId(null);
		setTimeout(() => {
			setApplied(f);
			setLoading(false);
			setSearchCount((c) => c + 1);
			const n = applyFilters(leads, f).length;
			if (n === 0) toast.info("No demo businesses matched", "Try widening the filters.");
			else toast.success(`${n} demo businesses found`, "Sample data for prototype preview only.");
		}, 650);
	};
	(0, import_react.useEffect)(() => {
		if (!selectedId || !listRef.current) return;
		listRef.current.querySelector(`[data-card-id="${selectedId}"]`)?.scrollIntoView({
			block: "nearest",
			behavior: "smooth"
		});
	}, [selectedId]);
	const cityOptions = DEMO_CITIES.filter((c) => !draft.state || c.stateCode === draft.state);
	const set = (k, v) => setDraft((d) => ({
		...d,
		[k]: v
	}));
	const popup = (id) => {
		const l = results.find((r) => r.id === id);
		if (!l) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold leading-snug text-slate-900",
						children: l.businessName
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBadge, { category: l.scoreCategory })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-xs text-slate-500",
					children: [
						l.street,
						", ",
						l.city,
						", ",
						l.stateCode,
						" ",
						l.zip
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex items-center gap-3 text-xs text-slate-600",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }),
								l.reviewCount ? l.rating.toFixed(1) : "—",
								" (",
								l.reviewCount,
								")"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Score ", l.score] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebsiteBadge, { status: l.websiteStatus })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-[11px] text-violet-700",
					children: "Demo record · not verified"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "primary",
						className: "flex-1",
						onClick: () => openLead(l.id),
						"data-testid": "popup-details",
						children: "View details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						onClick: () => {
							setSaved([l.id], !l.saved);
							toast.success(l.saved ? "Removed from saved" : "Lead saved", l.businessName);
						},
						children: [l.saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-3.5 w-3.5 text-orange-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-3.5 w-3.5" }), l.saved ? "Saved" : "Save"]
					})]
				})
			]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Find Leads",
			description: "Discover mortgage brokers by location, reviews, website status and lead score.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExportMenu, {
				filtered: results,
				selected: []
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-4 flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm text-violet-900",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold",
				children: "Prototype search."
			}), " Results come from a built-in set of fictional demo businesses — no live scraping or business-search API is connected yet. Do not treat these as real or verified prospects."] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "p-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault();
					runSearch();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Business category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.category,
								onChange: (e) => set("category", e.target.value),
								"data-testid": "f-category",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All categories"
								}), BUSINESS_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Country" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
								value: draft.country,
								onChange: () => {},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "United States" })
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "State" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.state,
								"data-testid": "f-state",
								onChange: (e) => setDraft((d) => ({
									...d,
									state: e.target.value,
									city: ""
								})),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All states"
								}), US_STATES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.code,
									children: s.name
								}, s.code))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.city,
								onChange: (e) => set("city", e.target.value),
								"data-testid": "f-city",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All cities"
								}), cityOptions.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.city,
									children: [c.city, draft.state ? "" : `, ${c.stateCode}`]
								}, `${c.city}-${c.stateCode}`))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "ZIP code" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: draft.zip,
								onChange: (e) => set("zip", e.target.value.replace(/\D/g, "").slice(0, 5)),
								placeholder: "e.g. 752",
								inputMode: "numeric"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Search radius" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.radius,
								onChange: (e) => set("radius", Number(e.target.value)),
								disabled: !draft.city,
								title: draft.city ? "" : "Pick a city to use a radius",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: 0,
									children: "City limits"
								}), [
									5,
									10,
									25,
									50,
									100
								].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: r,
									children: [r, " miles"]
								}, r))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Minimum rating" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								step: "0.1",
								min: 0,
								max: 5,
								value: draft.minRating,
								onChange: (e) => set("minRating", num(e.target.value)),
								placeholder: "0.0"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Maximum rating" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								step: "0.1",
								min: 0,
								max: 5,
								value: draft.maxRating,
								onChange: (e) => set("maxRating", num(e.target.value)),
								placeholder: "5.0"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Minimum reviews" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								value: draft.minReviews,
								onChange: (e) => set("minReviews", num(e.target.value)),
								placeholder: "Any"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Maximum reviews" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								value: draft.maxReviews,
								onChange: (e) => set("maxReviews", num(e.target.value)),
								placeholder: "Any",
								"data-testid": "f-max-reviews"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Website availability" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.website,
								onChange: (e) => set("website", e.target.value),
								"data-testid": "f-website",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "any",
										children: "Any"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "has",
										children: "Has a website"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "none",
										children: "No website"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "outdated",
										children: "Outdated website"
									})
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Lead category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.leadCategory,
								onChange: (e) => set("leadCategory", e.target.value),
								"data-testid": "f-lead-category",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All"
								}), LEAD_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c,
									children: [c, " leads"]
								}, c))]
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-col gap-4 border-t border-slate-100 pt-4 lg:flex-row lg:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 lg:max-w-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-1.5 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-medium text-slate-600",
									children: "Minimum lead score"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-slate-700",
									children: [draft.minScore, "+"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 0,
								max: 100,
								step: 5,
								value: draft.minScore,
								onChange: (e) => set("minScore", Number(e.target.value)),
								className: "w-full accent-orange-600",
								"aria-label": "Minimum lead score"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 lg:ml-auto",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								onClick: () => {
									setDraft(DEFAULT_FILTERS);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), " Reset"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								variant: "primary",
								disabled: loading,
								"data-testid": "search-button",
								className: "min-w-32",
								children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), loading ? "Searching…" : "Search"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-slate-400",
							children: "Quick searches:"
						}), PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => runSearch({
								...DEFAULT_FILTERS,
								...p.filters
							}),
							className: "rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-orange-300 hover:text-orange-700",
							children: p.label
						}, p.label))]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 mt-6 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-center gap-2 text-sm text-slate-600",
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-orange-600" }), " Searching demo directory…"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					"data-testid": "results-count",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-slate-900",
						children: results.length
					}), " demo businesses found"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBadge, { compact: true })] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm",
				role: "tablist",
				"aria-label": "Result view",
				children: [
					[
						"split",
						"Map + list",
						Columns2
					],
					[
						"list",
						"Table",
						List
					],
					[
						"map",
						"Map",
						Map
					]
				].map(([v, label, Icon]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					role: "tab",
					"aria-selected": view === v,
					"data-testid": `view-${v}`,
					onClick: () => setView(v),
					className: cx("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition", view === v ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), label]
				}, v))
			})]
		}),
		loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,420px)_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-32 rounded-xl" }, i))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-[560px] rounded-xl" })]
		}) : results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchX, { className: "h-6 w-6" }),
			title: "No businesses match these filters",
			description: "Widen the radius, remove the review limits or choose another state.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => runSearch(DEFAULT_FILTERS),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), " Reset filters"]
			})
		}) }) : view === "list" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsTable, { leads: results }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cx("grid grid-cols-1 gap-4", view === "split" && "lg:grid-cols-[minmax(0,420px)_1fr]"),
			children: [view === "split" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: listRef,
				className: "max-h-[620px] space-y-3 overflow-y-auto pr-1",
				"data-testid": "results-list",
				children: results.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultCard, {
					lead: l,
					selected: selectedId === l.id,
					onSelect: () => setSelectedId(l.id),
					onOpen: () => openLead(l.id),
					onToggleSave: () => {
						setSaved([l.id], !l.saved);
						toast.success(l.saved ? "Removed from saved" : "Lead saved", l.businessName);
					}
				}, l.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: view === "split" ? "h-[620px]" : "h-[680px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadMap, {
						points,
						selectedId,
						onSelect: setSelectedId,
						renderPopup: popup,
						fitKey: `${searchCount}-${view}`
					})
				})
			})]
		})
	] });
}
function ResultCard({ lead: l, selected, onSelect, onOpen, onToggleSave }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-card-id": l.id,
		"data-testid": "result-card",
		onClick: onSelect,
		className: cx("cursor-pointer rounded-xl border bg-white p-4 transition", selected ? "border-orange-400 ring-4 ring-orange-500/10" : "border-slate-200/80 hover:border-slate-300 hover:shadow-sm"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-semibold text-slate-900",
							children: l.businessName
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-xs text-slate-500",
						children: [
							l.contactName,
							" · ",
							l.businessCategory
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryBadge, { category: l.scoreCategory })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-slate-600",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 truncate",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5 shrink-0 text-slate-400" }),
							l.city,
							", ",
							l.stateCode,
							" ",
							l.zip
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }),
							l.reviewCount ? l.rating.toFixed(1) : "No rating",
							" · ",
							l.reviewCount,
							" reviews"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 truncate",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5 shrink-0 text-slate-400" }), l.phone ?? "No phone"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-3.5 w-3.5 shrink-0 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WebsiteBadge, { status: l.websiteStatus })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center justify-between border-t border-slate-100 pt-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreBar, {
						score: l.score,
						category: l.scoreCategory
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoBadge, { compact: true })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						onClick: onToggleSave,
						"aria-label": l.saved ? "Unsave" : "Save lead",
						children: [l.saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4 text-orange-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "h-4 w-4" }), l.saved ? "Saved" : "Save"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						onClick: onOpen,
						children: "Details"
					})]
				})]
			})
		]
	});
}
var SplitComponent = FindLeadsPage;
//#endregion
export { SplitComponent as component };
