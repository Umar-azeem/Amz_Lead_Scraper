import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { B as FileSpreadsheet, H as Download, U as Database, _ as Save, a as Trash2, c as Table2, f as SlidersHorizontal, i as TriangleAlert, o as Target, v as RotateCcw } from "../_libs/lucide-react.mjs";
import { A as useLeads, D as ruleLabel, E as cx, O as scoreLead, _ as SCORING_RULE_ORDER, d as Input, f as Label, g as RULE_HELP, i as CardHeader, m as PageHeader, n as Button, o as ConfirmDialog, r as Card, s as DEFAULT_SETTINGS, t as ALL_TABLE_COLUMNS, y as Select } from "./ui-Bc5kXwng.mjs";
import { n as useToast } from "./toast-BPXqLz46.mjs";
import { t as downloadBlankTemplate } from "./excel-export-BGi9qTir.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-BToz9XgM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Toggle({ checked, onChange, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		"aria-label": label,
		onClick: () => onChange(!checked),
		className: cx("relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors", checked ? "bg-orange-600" : "bg-slate-300"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("inline-block h-4 w-4 rounded-full bg-white shadow transition-transform", checked ? "translate-x-4" : "translate-x-0.5") })
	});
}
function SettingsPage() {
	const { settings, updateSettings, leads, resetDemoData, clearAllData } = useLeads();
	const toast = useToast();
	const [draft, setDraft] = (0, import_react.useState)(settings);
	const [confirm, setConfirm] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => setDraft(settings), [settings]);
	const dirty = JSON.stringify(draft) !== JSON.stringify(settings);
	const invalidThresholds = draft.thresholds.warm >= draft.thresholds.hot;
	const maxPossible = SCORING_RULE_ORDER.reduce((s, k) => s + (draft.scoring[k].enabled ? draft.scoring[k].points : 0), 0);
	const preview = (0, import_react.useMemo)(() => {
		const c = {
			Hot: 0,
			Warm: 0,
			Cold: 0
		};
		leads.forEach((l) => c[scoreLead(l, draft).scoreCategory]++);
		return c;
	}, [leads, draft]);
	const setRule = (k, patch) => setDraft((d) => ({
		...d,
		scoring: {
			...d.scoring,
			[k]: {
				...d.scoring[k],
				...patch
			}
		}
	}));
	const toggleColumn = (k) => setDraft((d) => {
		const has = d.table.visibleColumns.includes(k);
		return {
			...d,
			table: {
				...d.table,
				visibleColumns: has ? d.table.visibleColumns.filter((c) => c !== k) : [...d.table.visibleColumns, k]
			}
		};
	});
	const save = () => {
		if (invalidThresholds) {
			toast.error("Check thresholds", "The warm threshold must be lower than the hot threshold.");
			return;
		}
		updateSettings(draft);
		toast.success("Settings saved", "Lead scores were recalculated.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Settings",
			description: "Configure lead scoring, categories, tables and Excel exports. Saved in this browser.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setDraft(DEFAULT_SETTINGS),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), " Restore defaults"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "primary",
				onClick: save,
				disabled: !dirty,
				"data-testid": "settings-save",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Save settings"]
			})] })
		}),
		dirty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-20 z-10 mb-4 flex items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm text-orange-900 shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "You have unsaved changes." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: () => setDraft(settings),
					children: "Discard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "primary",
					onClick: save,
					children: "Save"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-6 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "xl:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						title: "Lead scoring configuration",
						subtitle: "Points added when a rule matches. Total score is capped at 100.",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "h-4 w-4" }),
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cx("rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums", maxPossible > 100 ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"),
							children: [
								"Max possible: ",
								maxPossible,
								maxPossible > 100 && " (capped at 100)"
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-slate-100",
						children: SCORING_RULE_ORDER.map((k) => {
							const rule = draft.scoring[k];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										checked: rule.enabled,
										onChange: (v) => setRule(k, { enabled: v }),
										label: `Enable ${ruleLabel(k, draft)}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: cx("min-w-0 flex-1", !rule.enabled && "opacity-50"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-medium text-slate-900",
											children: ruleLabel(k, draft)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-slate-500",
											children: RULE_HELP[k]
										})]
									}),
									k === "fewReviews" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs text-slate-500",
										children: ["Fewer than", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: 1,
											className: "h-8 w-20",
											value: draft.reviewThreshold,
											onChange: (e) => setDraft((d) => ({
												...d,
												reviewThreshold: Math.max(1, Number(e.target.value) || 1)
											})),
											"aria-label": "Review threshold"
										})]
									}),
									k === "lowRating" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs text-slate-500",
										children: ["Below", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: 1,
											max: 5,
											step: .1,
											className: "h-8 w-20",
											value: draft.ratingThreshold,
											onChange: (e) => setDraft((d) => ({
												...d,
												ratingThreshold: Math.min(5, Math.max(0, Number(e.target.value) || 0))
											})),
											"aria-label": "Rating threshold"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-slate-500",
												children: "+"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												type: "number",
												min: 0,
												max: 100,
												className: "h-8 w-20",
												value: rule.points,
												disabled: !rule.enabled,
												"data-testid": `points-${k}`,
												onChange: (e) => setRule(k, { points: Math.min(100, Math.max(0, Number(e.target.value) || 0)) }),
												"aria-label": `Points for ${ruleLabel(k, draft)}`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-slate-500",
												children: "pts"
											})
										]
									})
								]
							}, k);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Lead category thresholds",
					subtitle: "Minimum score for each category",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6 p-5",
					children: [
						["hot", "warm"].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm font-medium text-slate-900",
								children: [k === "hot" ? "Hot lead" : "Warm lead", " at score ≥"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								max: 100,
								className: "h-8 w-20",
								value: draft.thresholds[k],
								"data-testid": `threshold-${k}`,
								onChange: (e) => setDraft((d) => ({
									...d,
									thresholds: {
										...d.thresholds,
										[k]: Math.min(100, Math.max(0, Number(e.target.value) || 0))
									}
								}))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "range",
							min: 0,
							max: 100,
							value: draft.thresholds[k],
							onChange: (e) => setDraft((d) => ({
								...d,
								thresholds: {
									...d.thresholds,
									[k]: Number(e.target.value)
								}
							})),
							className: cx("w-full", k === "hot" ? "accent-red-500" : "accent-amber-500"),
							"aria-label": `${k} threshold`
						})] }, k)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Anything below the warm threshold is a Cold lead."
						}),
						invalidThresholds && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-1.5 text-xs font-medium text-red-600",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), " Warm threshold must be lower than hot."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-slate-50 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs font-medium text-slate-500",
								children: "Preview with these settings"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-2 text-center",
								children: [
									"Hot",
									"Warm",
									"Cold"
								].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md bg-white p-2 ring-1 ring-slate-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: cx("text-lg font-bold tabular-nums", c === "Hot" ? "text-red-600" : c === "Warm" ? "text-amber-600" : "text-sky-600"),
										"data-testid": `preview-${c}`,
										children: preview[c]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-slate-500",
										children: c
									})]
								}, c))
							})]
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Table preferences",
					subtitle: "Applies to all lead tables",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table2, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rows per page" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
							value: draft.table.pageSize,
							onChange: (e) => setDraft((d) => ({
								...d,
								table: {
									...d.table,
									pageSize: Number(e.target.value)
								}
							})),
							children: [
								10,
								25,
								50,
								100
							].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: n,
								children: n
							}, n))
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Row density" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: draft.table.density,
							onChange: (e) => setDraft((d) => ({
								...d,
								table: {
									...d.table,
									density: e.target.value
								}
							})),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "comfortable",
								children: "Comfortable"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "compact",
								children: "Compact"
							})]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Visible columns" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: ALL_TABLE_COLUMNS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm text-slate-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "h-4 w-4 accent-orange-600",
								checked: draft.table.visibleColumns.includes(c.key),
								onChange: () => toggleColumn(c.key)
							}), c.label]
						}, c.key))
					})] })]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Export preferences",
					subtitle: "Excel (.xlsx) download options",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "File name prefix" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: draft.export.filePrefix,
								onChange: (e) => setDraft((d) => ({
									...d,
									export: {
										...d.export,
										filePrefix: e.target.value
									}
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-[11px] text-slate-400",
								children: [
									"e.g. ",
									draft.export.filePrefix || "leads",
									"_filtered_2026-12-05_0930.xlsx"
								]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center justify-between gap-3 text-sm text-slate-700",
							children: ["Include notes column content", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: draft.export.includeNotes,
								onChange: (v) => setDraft((d) => ({
									...d,
									export: {
										...d.export,
										includeNotes: v
									}
								})),
								label: "Include notes"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center justify-between gap-3 text-sm text-slate-700",
							children: ["Add \"About This Export\" sheet", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: draft.export.includeAboutSheet,
								onChange: (v) => setDraft((d) => ({
									...d,
									export: {
										...d.export,
										includeAboutSheet: v
									}
								})),
								label: "Include about sheet"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-t border-slate-100 pt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "w-full",
								"data-testid": "download-template",
								onClick: () => {
									const f = downloadBlankTemplate();
									toast.success("Template downloaded", f);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Download blank Excel template"]
							})
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					title: "Prototype data",
					subtitle: "Stored in this browser's localStorage",
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 p-5 text-sm text-slate-600",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-slate-900",
							children: leads.length
						}), " leads stored locally. localStorage is not a database — it lives only in this browser on this device and can be cleared at any time."] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "w-full",
							onClick: () => setConfirm("reset"),
							"data-testid": "reset-demo",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), " Reset demo data"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "w-full",
							variant: "danger",
							onClick: () => setConfirm("clear"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Clear all local data"]
						})
					]
				})] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: confirm === "reset",
			onClose: () => setConfirm(null),
			title: "Reset demo data?",
			confirmLabel: "Reset",
			message: "All leads, notes, calls and activity will be replaced with the original demo data set. Settings are kept.",
			onConfirm: () => {
				resetDemoData();
				toast.success("Demo data restored");
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			open: confirm === "clear",
			onClose: () => setConfirm(null),
			title: "Clear all local data?",
			confirmLabel: "Clear everything",
			message: "This removes all leads, activity and settings from this browser. The workspace will be empty until you reset the demo data.",
			onConfirm: () => {
				clearAllData();
				toast.success("Local data cleared");
			}
		})
	] });
}
var SplitComponent = SettingsPage;
//#endregion
export { SplitComponent as component };
