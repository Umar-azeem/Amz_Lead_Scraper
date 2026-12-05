import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { K as CircleCheck, N as Info, i as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/toast-BPXqLz46.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ToastContext = (0, import_react.createContext)(null);
var counter = 0;
function ToastProvider({ children }) {
	const [items, setItems] = (0, import_react.useState)([]);
	const dismiss = (0, import_react.useCallback)((id) => setItems((s) => s.filter((t) => t.id !== id)), []);
	const push = (0, import_react.useCallback)((kind, title, description) => {
		const id = ++counter;
		setItems((s) => [...s.slice(-3), {
			id,
			kind,
			title,
			description
		}]);
		setTimeout(() => dismiss(id), 3800);
	}, [dismiss]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ToastContext.Provider, {
		value: push,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-live": "polite",
			className: "pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[22rem] max-w-[calc(100vw-2rem)] flex-col gap-2",
			children: items.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "toast",
				className: "pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg shadow-slate-900/10 animate-in slide-in-from-bottom-2 fade-in",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-0.5",
						children: [
							t.kind === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-emerald-600" }),
							t.kind === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5 text-red-600" }),
							t.kind === "info" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "h-5 w-5 text-sky-600" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-slate-900",
							children: t.title
						}), t.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-slate-500 break-words",
							children: t.description
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => dismiss(t.id),
						className: "text-slate-400 hover:text-slate-600",
						"aria-label": "Dismiss",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})
				]
			}, t.id))
		})]
	});
}
function useToast() {
	const push = (0, import_react.useContext)(ToastContext);
	if (!push) throw new Error("useToast must be used inside <ToastProvider>");
	return {
		success: (title, description) => push("success", title, description),
		error: (title, description) => push("error", title, description),
		info: (title, description) => push("info", title, description)
	};
}
//#endregion
export { useToast as n, ToastProvider as t };
