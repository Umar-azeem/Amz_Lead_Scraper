//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DFjjBP_d.js
var manifest = { "93817e66f5cb466dafedb402c6397a6c778c9a08bfd6e617bae2d4a573aee3de": {
	functionName: "searchBusinesses_createServerFn_handler",
	importer: () => import("./_ssr/search.functions-CHfjuUNn.mjs")
} };
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ??= await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
