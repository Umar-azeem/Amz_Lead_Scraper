import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as writeSync, t as utils } from "../_libs/xlsx.mjs";
import { Bt as isRedirect, b as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DFjjBP_d.mjs";
import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-BPR289oA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/legacy-scanner-BnicwuYx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var searchBusinesses = createServerFn({ method: "POST" }).inputValidator((data) => {
	if (!data.keyword?.trim()) throw new Error("Keyword is required");
	if (!data.location?.trim()) throw new Error("Location is required");
	return {
		keyword: data.keyword.trim(),
		location: data.location.trim(),
		start: Math.max(0, Math.floor(data.start || 0)),
		radiusMiles: [
			5,
			10,
			25,
			50
		].includes(data.radiusMiles) ? data.radiusMiles : 25
	};
}).handler(createSsrRpc("93817e66f5cb466dafedb402c6397a6c778c9a08bfd6e617bae2d4a573aee3de"));
var HISTORY_KEY = "gbp_search_history_v1";
function loadHistory() {
	if (typeof window === "undefined") return [];
	try {
		return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
	} catch {
		return [];
	}
}
function saveHistory(h) {
	localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(0, 25)));
}
function Index() {
	const search = useServerFn(searchBusinesses);
	const [keyword, setKeyword] = (0, import_react.useState)("Auto Detailing");
	const [location, setLocation] = (0, import_react.useState)("Austin, Texas");
	const [radius, setRadius] = (0, import_react.useState)(25);
	const [target, setTarget] = (0, import_react.useState)(100);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [logs, setLogs] = (0, import_react.useState)([]);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [progress, setProgress] = (0, import_react.useState)({
		current: 0,
		target: 0
	});
	const [failed, setFailed] = (0, import_react.useState)([]);
	const [history, setHistory] = (0, import_react.useState)([]);
	const pausedRef = (0, import_react.useRef)(false);
	const cancelRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => setHistory(loadHistory()), []);
	const [filters, setFilters] = (0, import_react.useState)({
		postWindow: "any",
		minRating: null,
		maxReviews: null,
		hasWebsite: "any",
		hasFacebook: "any",
		noInstagram: false
	});
	const log = (m) => setLogs((l) => [`[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${m}`, ...l].slice(0, 200));
	async function runSearch() {
		if (status === "running") return;
		setRows([]);
		setLogs([]);
		setFailed([]);
		setStatus("running");
		pausedRef.current = false;
		cancelRef.current = false;
		const pages = Math.ceil(target / 20);
		setProgress({
			current: 0,
			target: pages
		});
		log(`Starting search: "${keyword}" in ${location} · radius ${radius}mi · up to ${target}`);
		const collected = [];
		const failedPages = [];
		for (let p = 0; p < pages; p++) {
			if (cancelRef.current) break;
			while (pausedRef.current) {
				await new Promise((r) => setTimeout(r, 250));
				if (cancelRef.current) break;
			}
			try {
				const res = await search({ data: {
					keyword,
					location,
					start: p * 20,
					radiusMiles: radius
				} });
				if (res.error) {
					log(`Page ${p + 1} error: ${res.error}`);
					failedPages.push(p);
				} else {
					collected.push(...res.results);
					setRows([...collected]);
					log(`Page ${p + 1}: +${res.results.length} results (total ${collected.length})`);
					if (!res.has_more && res.results.length === 0) {
						log("No more results returned. Stopping.");
						setProgress({
							current: p + 1,
							target: pages
						});
						break;
					}
				}
			} catch (e) {
				log(`Page ${p + 1} failed: ${e instanceof Error ? e.message : String(e)}`);
				failedPages.push(p);
			}
			setProgress({
				current: p + 1,
				target: pages
			});
		}
		setFailed(failedPages);
		setStatus(cancelRef.current ? "idle" : "done");
		log(`Finished. ${collected.length} businesses collected. ${failedPages.length} failed pages.`);
		const next = [{
			id: crypto.randomUUID(),
			keyword,
			location,
			radius,
			target,
			timestamp: Date.now(),
			count: collected.length
		}, ...history];
		setHistory(next);
		saveHistory(next);
	}
	async function retryFailed() {
		if (!failed.length) return;
		setStatus("running");
		log(`Retrying ${failed.length} failed page(s)`);
		const still = [];
		const collected = [...rows];
		for (const p of failed) try {
			const res = await search({ data: {
				keyword,
				location,
				start: p * 20,
				radiusMiles: radius
			} });
			if (res.error) {
				still.push(p);
				log(`Retry page ${p + 1} error: ${res.error}`);
			} else {
				collected.push(...res.results);
				setRows([...collected]);
				log(`Retry page ${p + 1}: +${res.results.length} results`);
			}
		} catch (e) {
			still.push(p);
			log(`Retry page ${p + 1} failed: ${e instanceof Error ? e.message : String(e)}`);
		}
		setFailed(still);
		setStatus("done");
	}
	const filtered = (0, import_react.useMemo)(() => {
		return rows.filter((r) => {
			if (filters.minRating != null && (r.rating ?? 0) < filters.minRating) return false;
			if (filters.maxReviews != null && (r.reviews ?? 0) >= filters.maxReviews) return false;
			if (filters.hasWebsite === "yes" && !r.website) return false;
			if (filters.hasWebsite === "no" && r.website) return false;
			if (filters.hasFacebook === "yes" && !r.facebook) return false;
			if (filters.hasFacebook === "no" && r.facebook) return false;
			if (filters.noInstagram && r.instagram) return false;
			if (filters.postWindow !== "any") {
				const d = r.days_since_last_post;
				if (filters.postWindow === "none90") {
					if (d != null && d < 90) return false;
				} else {
					const max = parseInt(filters.postWindow, 10);
					if (d == null || d > max) return false;
				}
			}
			return true;
		});
	}, [rows, filters]);
	function exportCSV() {
		const headers = Object.keys(filtered[0] ?? {});
		const csv = [headers.join(","), ...filtered.map((r) => headers.map((h) => {
			const v = r[h];
			return `"${(v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v)).replace(/"/g, "\"\"")}"`;
		}).join(","))].join("\n");
		downloadBlob(new Blob([csv], { type: "text/csv" }), "gbp-results.csv");
	}
	function exportJSON() {
		downloadBlob(new Blob([JSON.stringify(filtered, null, 2)], { type: "application/json" }), "gbp-results.json");
	}
	function exportXLSX() {
		const ws = utils.json_to_sheet(filtered.map((r) => ({
			...r,
			gps: r.gps ? `${r.gps.lat},${r.gps.lng}` : ""
		})));
		const wb = utils.book_new();
		utils.book_append_sheet(wb, ws, "GBP");
		const buf = writeSync(wb, {
			bookType: "xlsx",
			type: "array"
		});
		downloadBlob(new Blob([buf]), "gbp-results.xlsx");
	}
	function downloadBlob(blob, name) {
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = name;
		a.click();
		URL.revokeObjectURL(url);
	}
	const pct = progress.target ? progress.current / progress.target * 100 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-background text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-border bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6 py-6 flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/sharp.png",
					alt: "Sharp Solutions 360 Logo",
					className: "w-16 h-16 object-contain"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold tracking-tight",
					children: "B2C Leads By Sharp Solutions 360"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Find Google Business Profiles by keyword and city, then filter and export leads."
				})] })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6 py-6 space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 md:grid-cols-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-muted-foreground",
								children: "Keyword"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: keyword,
								onChange: (e) => setKeyword(e.target.value),
								placeholder: "Auto Detailing",
								className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-medium text-muted-foreground",
								children: "City / State"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: location,
								onChange: (e) => setLocation(e.target.value),
								placeholder: "Austin, Texas",
								className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs font-medium text-muted-foreground",
							children: "Radius"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: radius,
							onChange: (e) => setRadius(Number(e.target.value)),
							className: "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm",
							children: [
								5,
								10,
								25,
								50
							].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: r,
								children: [r, " miles"]
							}, r))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-xs font-medium text-muted-foreground",
								children: ["Businesses to scan: ", target]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 50,
								max: 1e3,
								step: 50,
								value: target,
								onChange: (e) => setTarget(Number(e.target.value)),
								className: "mt-2 w-full accent-[color:var(--primary)]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-end gap-2",
							children: [status !== "running" && status !== "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: runSearch,
								className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90",
								children: "Start scan"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									pausedRef.current = !pausedRef.current;
									setStatus(pausedRef.current ? "paused" : "running");
									log(pausedRef.current ? "Paused" : "Resumed");
								},
								className: "rounded-md border border-border bg-background px-3 py-2 text-sm",
								children: pausedRef.current ? "Resume" : "Pause"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									cancelRef.current = true;
									log("Stopping…");
								},
								className: "rounded-md border border-border bg-background px-3 py-2 text-sm",
								children: "Stop"
							})] }), failed.length > 0 && status !== "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: retryFailed,
								className: "rounded-md border border-border bg-background px-3 py-2 text-sm",
								children: [
									"Retry ",
									failed.length,
									" failed"
								]
							})]
						})
					]
				}), progress.target > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: status === "running" ? "Scanning…" : status === "paused" ? "Paused" : status === "done" ? "Done" : "Idle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							progress.current,
							"/",
							progress.target,
							" pages · ",
							rows.length,
							" results"
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-2 w-full overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-primary transition-all",
							style: { width: `${pct}%` }
						})
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-4 rounded-lg border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "Filters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted-foreground",
							children: "Last post"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: filters.postWindow,
							onChange: (e) => setFilters({
								...filters,
								postWindow: e.target.value
							}),
							className: "mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "any",
									children: "Any"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "30",
									children: "Within 30 days"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "60",
									children: "Within 60 days"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "90",
									children: "Within 90 days"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "none90",
									children: "No posts in 90+ days"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-muted-foreground",
								children: "Min rating"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								step: "0.1",
								min: 0,
								max: 5,
								value: filters.minRating ?? "",
								onChange: (e) => setFilters({
									...filters,
									minRating: e.target.value === "" ? null : Number(e.target.value)
								}),
								placeholder: "e.g. 4.5",
								className: "mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs text-muted-foreground",
								children: "Max reviews"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 0,
								value: filters.maxReviews ?? "",
								onChange: (e) => setFilters({
									...filters,
									maxReviews: e.target.value === "" ? null : Number(e.target.value)
								}),
								placeholder: "e.g. 100",
								className: "mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted-foreground",
							children: "Website"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: filters.hasWebsite,
							onChange: (e) => setFilters({
								...filters,
								hasWebsite: e.target.value
							}),
							className: "mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "any",
									children: "Any"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "yes",
									children: "Has website"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "no",
									children: "No website"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted-foreground",
							children: "Facebook"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: filters.hasFacebook,
							onChange: (e) => setFilters({
								...filters,
								hasFacebook: e.target.value
							}),
							className: "mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "any",
									children: "Any"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "yes",
									children: "Has Facebook"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "no",
									children: "No Facebook"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: filters.noInstagram,
								onChange: (e) => setFilters({
									...filters,
									noInstagram: e.target.checked
								})
							}), "No Instagram"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-xs font-medium mb-2",
								children: [
									"Export (",
									filtered.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										disabled: !filtered.length,
										onClick: exportCSV,
										className: "rounded-md border border-border bg-background px-2 py-1 text-xs disabled:opacity-50",
										children: "CSV"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										disabled: !filtered.length,
										onClick: exportXLSX,
										className: "rounded-md border border-border bg-background px-2 py-1 text-xs disabled:opacity-50",
										children: "Excel"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										disabled: !filtered.length,
										onClick: exportJSON,
										className: "rounded-md border border-border bg-background px-2 py-1 text-xs disabled:opacity-50",
										children: "JSON"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-2 border-t border-border",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-medium mb-2",
								children: "Search history"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-1 max-h-56 overflow-auto pr-1",
								children: [history.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "text-xs text-muted-foreground",
									children: "No searches yet."
								}), history.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setKeyword(h.keyword);
										setLocation(h.location);
										setRadius(h.radius);
										setTarget(h.target);
									},
									className: "w-full rounded border border-border bg-background p-2 text-left text-xs hover:bg-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-medium truncate",
										children: h.keyword
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-muted-foreground truncate",
										children: [
											h.location,
											" · ",
											h.radius,
											"mi · ",
											h.count,
											" results"
										]
									})]
								}) }, h.id))]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-lg border border-border bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "min-w-full text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-muted text-xs uppercase text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
										"Name",
										"Category",
										"Rating",
										"Reviews",
										"Phone",
										"Website",
										"Address",
										"Last post",
										"Maps"
									].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-2 text-left font-medium",
										children: h
									}, h)) })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 9,
									className: "px-3 py-10 text-center text-muted-foreground",
									children: status === "running" ? "Scanning…" : "No results yet. Run a scan to begin."
								}) }), filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-medium",
											children: r.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 text-muted-foreground",
											children: r.category ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: r.rating ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: r.reviews ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: r.phone ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 max-w-[200px] truncate",
											children: r.website ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: r.website,
												target: "_blank",
												rel: "noreferrer",
												className: "text-primary hover:underline",
												children: r.website.replace(/^https?:\/\//, "")
											}) : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 max-w-[240px] truncate text-muted-foreground",
											children: r.address ?? "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: r.days_since_last_post != null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: r.days_since_last_post > 90 ? "text-danger" : "text-success",
												children: [r.days_since_last_post, "d"]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "unknown"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: r.maps_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: r.maps_url,
												target: "_blank",
												rel: "noreferrer",
												className: "text-primary hover:underline",
												children: "Open"
											}) : "—"
										})
									]
								}, r.place_id || r.name))] })]
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-2 text-sm font-semibold",
							children: "Live logs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-56 overflow-auto rounded bg-muted p-2 font-mono text-xs",
							children: logs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted-foreground",
								children: "No activity yet."
							}) : logs.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: l }, i))
						})]
					})]
				})]
			})]
		})]
	});
}
//#endregion
export { Index as component };
