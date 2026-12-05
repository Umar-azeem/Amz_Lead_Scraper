globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"94cd-TS6I2ejc/Qp3klBcnVZBXD4ZefY\"",
		"mtime": "2026-12-04T23:00:14.000Z",
		"size": 38093,
		"path": "../public/favicon.ico"
	},
	"/assets/all-leads-CN6qdawJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-I9FcGAH6cX24UuqQYV+NYpdz6t4\"",
		"mtime": "2026-12-05T00:17:42.959Z",
		"size": 79,
		"path": "../public/assets/all-leads-CN6qdawJ.js"
	},
	"/assets/dashboard-BWYq8T-r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-91d3rb1g2AiD8KD+dG+Qhsu2tI0\"",
		"mtime": "2026-12-05T00:17:42.960Z",
		"size": 79,
		"path": "../public/assets/dashboard-BWYq8T-r.js"
	},
	"/sharp.png": {
		"type": "image/png",
		"etag": "\"102a0-khkNKRXEF2zldN29CIZ63A6ty5M\"",
		"mtime": "2026-12-04T23:00:14.000Z",
		"size": 66208,
		"path": "../public/sharp.png"
	},
	"/assets/excel-export-_6Vbm4G-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1091-oRznjQcu67ihmHGTPbbIIal/je0\"",
		"mtime": "2026-12-05T00:17:42.960Z",
		"size": 4241,
		"path": "../public/assets/excel-export-_6Vbm4G-.js"
	},
	"/assets/file-spreadsheet-C7kvqoOj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a1-okkQEp7bLaOpWqKpl34lyd01pZI\"",
		"mtime": "2026-12-05T00:17:42.961Z",
		"size": 417,
		"path": "../public/assets/file-spreadsheet-C7kvqoOj.js"
	},
	"/assets/find-leads-dXGnAAsh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3d3b-cx4g4DSP/yMsRkSJaU0BHXGzmjU\"",
		"mtime": "2026-12-05T00:17:42.961Z",
		"size": 15675,
		"path": "../public/assets/find-leads-dXGnAAsh.js"
	},
	"/assets/follow-ups-D73eYnuN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14ee-kD/KW1sdEGwor+3AlQvEJynMjWU\"",
		"mtime": "2026-12-05T00:17:42.962Z",
		"size": 5358,
		"path": "../public/assets/follow-ups-D73eYnuN.js"
	},
	"/assets/hot-leads-DzACgp1U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-exWilkYonYbklu8SzaxYQuysEAk\"",
		"mtime": "2026-12-05T00:17:42.962Z",
		"size": 79,
		"path": "../public/assets/hot-leads-DzACgp1U.js"
	},
	"/assets/jsx-runtime-KJkY8l8U.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2157-uh2PnvJKYWZAlieFni6eRY8YAVs\"",
		"mtime": "2026-12-05T00:17:42.963Z",
		"size": 8535,
		"path": "../public/assets/jsx-runtime-KJkY8l8U.js"
	},
	"/assets/LeadListPages-DFDy0MZ-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b3-io+KUrGvvudc+Fxzh/uAAvgFi7E\"",
		"mtime": "2026-12-05T00:17:42.957Z",
		"size": 2227,
		"path": "../public/assets/LeadListPages-DFDy0MZ-.js"
	},
	"/assets/LeadsTable-BUYYYbav.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"376e-bQfhvGfH/kcs2k0C+rh6egxjWtQ\"",
		"mtime": "2026-12-05T00:17:42.959Z",
		"size": 14190,
		"path": "../public/assets/LeadsTable-BUYYYbav.js"
	},
	"/assets/legacy-scanner-DrRpLeOi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4960-d9X13cNAyuiP3r8uFDYOstRMRZs\"",
		"mtime": "2026-12-05T00:17:42.963Z",
		"size": 18784,
		"path": "../public/assets/legacy-scanner-DrRpLeOi.js"
	},
	"/assets/reports-DNYtXnMc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cce-R3Nfj5HMUs0hbAnp12vb8qgnUXY\"",
		"mtime": "2026-12-05T00:17:42.964Z",
		"size": 7374,
		"path": "../public/assets/reports-DNYtXnMc.js"
	},
	"/assets/rotate-ccw-BPTiCL5D.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd-RJq9AewCQKYxdItLF8D7OlKovBY\"",
		"mtime": "2026-12-05T00:17:42.965Z",
		"size": 189,
		"path": "../public/assets/rotate-ccw-BPTiCL5D.js"
	},
	"/assets/index-CT6OTruT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61b2e-hO8VbKmjjQDEGT4WURq5U20NVyo\"",
		"mtime": "2026-12-05T00:17:42.956Z",
		"size": 400174,
		"path": "../public/assets/index-CT6OTruT.js"
	},
	"/assets/saved-leads-BdDt1own.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4f-aCYOBMIMnSCFH2udxQBoJWKF3Bg\"",
		"mtime": "2026-12-05T00:17:42.965Z",
		"size": 79,
		"path": "../public/assets/saved-leads-BdDt1own.js"
	},
	"/assets/settings-B33uby0c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dcc-RSD3I1WV+vgocEHYXkA2sTkZweg\"",
		"mtime": "2026-12-05T00:17:42.966Z",
		"size": 11724,
		"path": "../public/assets/settings-B33uby0c.js"
	},
	"/assets/styles-Cobn_W_n.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"16f8f-l7x5AeRWZFbiMZIlijD57tsU2RE\"",
		"mtime": "2026-12-05T00:17:42.967Z",
		"size": 94095,
		"path": "../public/assets/styles-Cobn_W_n.css"
	},
	"/assets/xlsx-CMLjNvVi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4502c-K5DGEhF+xdOklKT/WUeC7Nr5ags\"",
		"mtime": "2026-12-05T00:17:42.967Z",
		"size": 282668,
		"path": "../public/assets/xlsx-CMLjNvVi.js"
	},
	"/assets/DashboardPage-hwgogBVc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"67c3f-oKLvO2oC9P/SstJo8GOQrbR3CBg\"",
		"mtime": "2026-12-05T00:17:42.957Z",
		"size": 425023,
		"path": "../public/assets/DashboardPage-hwgogBVc.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_O7gJ6o = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_O7gJ6o
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
