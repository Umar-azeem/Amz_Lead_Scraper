import { a as TSS_SERVER_FUNCTION, l as createServerFn } from "./createServerFn-BPR289oA.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/search.functions-CHfjuUNn.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
async function fetchPostsForDataId(dataId, apiKey) {
	try {
		const url = `https://serpapi.com/search.json?${new URLSearchParams({
			engine: "google_maps_posts",
			data_id: dataId,
			api_key: apiKey
		}).toString()}`;
		const resp = await fetch(url);
		const text = await resp.text();
		if (!resp.ok) return { error: `SerpApi Posts ${resp.status}: ${text.slice(0, 300)}` };
		return JSON.parse(text);
	} catch (e) {
		return { error: e instanceof Error ? e.message : "Network error" };
	}
}
function toRow(r, postsResult) {
	const placeId = r.place_id || r.data_id || "";
	const gps = r.gps_coordinates ? {
		lat: r.gps_coordinates.latitude,
		lng: r.gps_coordinates.longitude
	} : null;
	const mapsUrl = placeId ? `https://www.google.com/maps/place/?q=place_id:${placeId}` : gps ? `https://www.google.com/maps/search/?api=1&query=${gps.lat},${gps.lng}` : null;
	let latestPostDate = null;
	let daysSinceLastPost = null;
	let postedLast90Days = "Unknown";
	if (postsResult?.posts && postsResult.posts.length > 0) {
		latestPostDate = [...postsResult.posts].sort((a, b) => {
			if (!a.posted_at) return 1;
			if (!b.posted_at) return -1;
			return new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime();
		})[0].posted_at || null;
		if (latestPostDate) {
			const postDate = new Date(latestPostDate);
			daysSinceLastPost = Math.floor(((/* @__PURE__ */ new Date()).getTime() - postDate.getTime()) / (1e3 * 60 * 60 * 24));
			postedLast90Days = daysSinceLastPost <= 90 ? "Yes" : "No";
		}
	}
	return {
		place_id: placeId,
		name: r.title || "—",
		maps_url: mapsUrl,
		website: r.website || null,
		phone: r.phone || null,
		address: r.address || null,
		rating: typeof r.rating === "number" ? r.rating : null,
		reviews: typeof r.reviews === "number" ? r.reviews : null,
		category: r.type || r.types && r.types[0] || null,
		latest_post_date: latestPostDate,
		days_since_last_post: daysSinceLastPost,
		posted_last_90_days: postedLast90Days,
		facebook: null,
		instagram: null,
		linkedin: null,
		website_tech: null,
		email: null,
		gps
	};
}
var searchBusinesses_createServerFn_handler = createServerRpc({
	id: "93817e66f5cb466dafedb402c6397a6c778c9a08bfd6e617bae2d4a573aee3de",
	name: "searchBusinesses",
	filename: "src/lib/search.functions.ts"
}, (opts) => searchBusinesses.__executeServer(opts));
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
}).handler(searchBusinesses_createServerFn_handler, async ({ data }) => {
	const key = processModule.env.SERPAPI_KEY;
	if (!key) return {
		page: Math.floor(data.start / 20),
		results: [],
		total_returned: 0,
		has_more: false,
		error: "SERPAPI_KEY is not configured on the server."
	};
	const params = new URLSearchParams({
		engine: "google_maps",
		type: "search",
		q: `${data.keyword} in ${data.location}`,
		google_domain: "google.com",
		hl: "en",
		start: String(data.start),
		api_key: key
	});
	let json;
	try {
		const url = `https://serpapi.com/search.json?${params.toString()}`;
		const resp = await fetch(url);
		const text = await resp.text();
		if (!resp.ok) return {
			page: Math.floor(data.start / 20),
			results: [],
			total_returned: 0,
			has_more: false,
			error: `SerpApi ${resp.status}: ${text.slice(0, 300)}`
		};
		json = JSON.parse(text);
	} catch (e) {
		return {
			page: Math.floor(data.start / 20),
			results: [],
			total_returned: 0,
			has_more: false,
			error: e instanceof Error ? e.message : "Network error"
		};
	}
	if (json.error) return {
		page: Math.floor(data.start / 20),
		results: [],
		total_returned: 0,
		has_more: false,
		error: String(json.error)
	};
	const list = Array.isArray(json.local_results) ? json.local_results : Array.isArray(json.place_results) ? [json.place_results] : [];
	const postPromises = list.map((result) => result.data_id ? fetchPostsForDataId(result.data_id, key) : Promise.resolve(void 0));
	const postsResults = await Promise.all(postPromises);
	const rows = list.map((result, index) => toRow(result, postsResults[index]));
	const hasMore = Boolean(json.serpapi_pagination?.next || json.serpapi_pagination?.next_link);
	return {
		page: Math.floor(data.start / 20),
		results: rows,
		total_returned: rows.length,
		has_more: hasMore
	};
});
//#endregion
export { searchBusinesses_createServerFn_handler };
