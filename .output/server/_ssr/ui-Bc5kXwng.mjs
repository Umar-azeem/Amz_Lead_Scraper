import { i as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { P as Inbox, R as FlaskConical, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-Bc5kXwng.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DEMO_DATA_SOURCE = "Demo data (fictional)";
var DEMO_VERIFICATION = "Not verified — demo record";
var TEAM_MEMBERS = [
	"Ayesha Khan",
	"Bilal Ahmed",
	"Sara Malik",
	"Usman Tariq",
	"Hira Siddiqui"
];
var DEMO_CITIES = [
	{
		city: "Dallas",
		state: "Texas",
		stateCode: "TX",
		lat: 32.7767,
		lng: -96.797,
		areaCode: "214",
		zipPrefix: "752"
	},
	{
		city: "Houston",
		state: "Texas",
		stateCode: "TX",
		lat: 29.7604,
		lng: -95.3698,
		areaCode: "713",
		zipPrefix: "770"
	},
	{
		city: "Austin",
		state: "Texas",
		stateCode: "TX",
		lat: 30.2672,
		lng: -97.7431,
		areaCode: "512",
		zipPrefix: "787"
	},
	{
		city: "San Antonio",
		state: "Texas",
		stateCode: "TX",
		lat: 29.4241,
		lng: -98.4936,
		areaCode: "210",
		zipPrefix: "782"
	},
	{
		city: "Fort Worth",
		state: "Texas",
		stateCode: "TX",
		lat: 32.7555,
		lng: -97.3308,
		areaCode: "817",
		zipPrefix: "761"
	},
	{
		city: "Plano",
		state: "Texas",
		stateCode: "TX",
		lat: 33.0198,
		lng: -96.6989,
		areaCode: "972",
		zipPrefix: "750"
	},
	{
		city: "Los Angeles",
		state: "California",
		stateCode: "CA",
		lat: 34.0522,
		lng: -118.2437,
		areaCode: "213",
		zipPrefix: "900"
	},
	{
		city: "San Diego",
		state: "California",
		stateCode: "CA",
		lat: 32.7157,
		lng: -117.1611,
		areaCode: "619",
		zipPrefix: "921"
	},
	{
		city: "San Jose",
		state: "California",
		stateCode: "CA",
		lat: 37.3382,
		lng: -121.8863,
		areaCode: "408",
		zipPrefix: "951"
	},
	{
		city: "Sacramento",
		state: "California",
		stateCode: "CA",
		lat: 38.5816,
		lng: -121.4944,
		areaCode: "916",
		zipPrefix: "958"
	},
	{
		city: "Miami",
		state: "Florida",
		stateCode: "FL",
		lat: 25.7617,
		lng: -80.1918,
		areaCode: "305",
		zipPrefix: "331"
	},
	{
		city: "Orlando",
		state: "Florida",
		stateCode: "FL",
		lat: 28.5383,
		lng: -81.3792,
		areaCode: "407",
		zipPrefix: "328"
	},
	{
		city: "Tampa",
		state: "Florida",
		stateCode: "FL",
		lat: 27.9506,
		lng: -82.4572,
		areaCode: "813",
		zipPrefix: "336"
	},
	{
		city: "Jacksonville",
		state: "Florida",
		stateCode: "FL",
		lat: 30.3322,
		lng: -81.6557,
		areaCode: "904",
		zipPrefix: "322"
	},
	{
		city: "New York",
		state: "New York",
		stateCode: "NY",
		lat: 40.7128,
		lng: -74.006,
		areaCode: "212",
		zipPrefix: "100"
	},
	{
		city: "Buffalo",
		state: "New York",
		stateCode: "NY",
		lat: 42.8864,
		lng: -78.8784,
		areaCode: "716",
		zipPrefix: "142"
	},
	{
		city: "Chicago",
		state: "Illinois",
		stateCode: "IL",
		lat: 41.8781,
		lng: -87.6298,
		areaCode: "312",
		zipPrefix: "606"
	},
	{
		city: "Atlanta",
		state: "Georgia",
		stateCode: "GA",
		lat: 33.749,
		lng: -84.388,
		areaCode: "404",
		zipPrefix: "303"
	},
	{
		city: "Phoenix",
		state: "Arizona",
		stateCode: "AZ",
		lat: 33.4484,
		lng: -112.074,
		areaCode: "602",
		zipPrefix: "850"
	},
	{
		city: "Scottsdale",
		state: "Arizona",
		stateCode: "AZ",
		lat: 33.4942,
		lng: -111.9261,
		areaCode: "480",
		zipPrefix: "852"
	},
	{
		city: "Denver",
		state: "Colorado",
		stateCode: "CO",
		lat: 39.7392,
		lng: -104.9903,
		areaCode: "303",
		zipPrefix: "802"
	},
	{
		city: "Seattle",
		state: "Washington",
		stateCode: "WA",
		lat: 47.6062,
		lng: -122.3321,
		areaCode: "206",
		zipPrefix: "981"
	},
	{
		city: "Charlotte",
		state: "North Carolina",
		stateCode: "NC",
		lat: 35.2271,
		lng: -80.8431,
		areaCode: "704",
		zipPrefix: "282"
	},
	{
		city: "Raleigh",
		state: "North Carolina",
		stateCode: "NC",
		lat: 35.7796,
		lng: -78.6382,
		areaCode: "919",
		zipPrefix: "276"
	},
	{
		city: "Nashville",
		state: "Tennessee",
		stateCode: "TN",
		lat: 36.1627,
		lng: -86.7816,
		areaCode: "615",
		zipPrefix: "372"
	},
	{
		city: "Las Vegas",
		state: "Nevada",
		stateCode: "NV",
		lat: 36.1699,
		lng: -115.1398,
		areaCode: "702",
		zipPrefix: "891"
	},
	{
		city: "Boston",
		state: "Massachusetts",
		stateCode: "MA",
		lat: 42.3601,
		lng: -71.0589,
		areaCode: "617",
		zipPrefix: "021"
	},
	{
		city: "Philadelphia",
		state: "Pennsylvania",
		stateCode: "PA",
		lat: 39.9526,
		lng: -75.1652,
		areaCode: "215",
		zipPrefix: "191"
	},
	{
		city: "Columbus",
		state: "Ohio",
		stateCode: "OH",
		lat: 39.9612,
		lng: -82.9988,
		areaCode: "614",
		zipPrefix: "432"
	},
	{
		city: "Detroit",
		state: "Michigan",
		stateCode: "MI",
		lat: 42.3314,
		lng: -83.0458,
		areaCode: "313",
		zipPrefix: "482"
	},
	{
		city: "Minneapolis",
		state: "Minnesota",
		stateCode: "MN",
		lat: 44.9778,
		lng: -93.265,
		areaCode: "612",
		zipPrefix: "554"
	},
	{
		city: "Portland",
		state: "Oregon",
		stateCode: "OR",
		lat: 45.5152,
		lng: -122.6784,
		areaCode: "503",
		zipPrefix: "972"
	}
];
var CITY_WEIGHTS = DEMO_CITIES.map((c) => c.stateCode === "TX" ? 4 : c.stateCode === "CA" || c.stateCode === "FL" ? 2 : 1);
var US_STATES = Array.from(new Map(DEMO_CITIES.map((c) => [c.stateCode, {
	code: c.stateCode,
	name: c.state
}])).values()).sort((a, b) => a.name.localeCompare(b.name));
var NAME_PREFIX = [
	"Bluebonnet",
	"Lone Ridge",
	"Silver Oak",
	"Harborline",
	"Keystone Path",
	"Prairie Gate",
	"Northstar Avenue",
	"Cedar Hollow",
	"Granite Bay",
	"Maple Crest",
	"Redwood Line",
	"Sunvale",
	"Copperfield Lane",
	"Brightwater",
	"Pinecrest Way",
	"Ironleaf",
	"Westbrook Arc",
	"Clearview Hill",
	"Amber Field",
	"Stonegate Row",
	"Willow Bend",
	"Highmark Lane",
	"Riverside Arch",
	"Oakhaven",
	"Summit Trail",
	"Bayfront",
	"Goldleaf",
	"Meadowlark"
];
var NAME_SUFFIX = {
	"Mortgage Broker": [
		"Mortgage Brokers",
		"Mortgage Group",
		"Home Loan Brokers",
		"Mortgage Advisors"
	],
	"Mortgage Lender": [
		"Lending Co.",
		"Home Lending",
		"Mortgage Lending",
		"Funding Group"
	],
	"Loan Officer": [
		"Loan Team",
		"Home Loans",
		"Lending Partners"
	],
	"Refinance Specialist": [
		"Refi Center",
		"Refinance Advisors",
		"Refinance Group"
	]
};
var FIRST = [
	"Jordan",
	"Taylor",
	"Morgan",
	"Casey",
	"Riley",
	"Avery",
	"Quinn",
	"Jamie",
	"Reese",
	"Parker",
	"Drew",
	"Logan",
	"Cameron",
	"Skyler",
	"Harper",
	"Rowan",
	"Emerson",
	"Blake",
	"Sydney",
	"Dakota"
];
var LAST = [
	"Whitfield",
	"Calder",
	"Brennan",
	"Okafor",
	"Lindqvist",
	"Marlowe",
	"Delgado",
	"Ashby",
	"Prescott",
	"Navarro",
	"Hollis",
	"Kendrick",
	"Vance",
	"Sorensen",
	"Albright",
	"Castillo",
	"Pemberton",
	"Rourke",
	"Fairbanks",
	"Ellison"
];
var STREETS = [
	"Commerce St",
	"Main St",
	"Oak Ave",
	"Elm St",
	"Park Blvd",
	"Center Dr",
	"Market St",
	"Lakeview Dr",
	"Broadway",
	"Highland Ave",
	"Cedar Ln",
	"Washington Ave"
];
var TAG_POOL = [
	"no-website",
	"needs-reviews",
	"seo",
	"web-redesign",
	"google-ads",
	"priority",
	"referral",
	"branding"
];
var NOTE_POOL = [
	"Owner mentioned they rely mostly on referrals.",
	"Asked for a proposal for a new website.",
	"Gatekeeper said to call back after 3 PM.",
	"Interested in review-generation package.",
	"Already working with an agency, contract ends in Q2.",
	"Wants pricing for local SEO."
];
function mulberry32(seed) {
	return function() {
		let t = seed += 1831565813;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function slugify(s) {
	return s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function toISODate(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function addDays(base, days) {
	const d = new Date(base);
	d.setDate(d.getDate() + days);
	return d;
}
function generateDemoLeads(count = 160, now = /* @__PURE__ */ new Date()) {
	const rand = mulberry32(20261205);
	const pick = (arr) => arr[Math.floor(rand() * arr.length)];
	const totalWeight = CITY_WEIGHTS.reduce((a, b) => a + b, 0);
	const pickCity = () => {
		let r = rand() * totalWeight;
		for (let i = 0; i < DEMO_CITIES.length; i++) {
			r -= CITY_WEIGHTS[i];
			if (r <= 0) return DEMO_CITIES[i];
		}
		return DEMO_CITIES[0];
	};
	const usedNames = /* @__PURE__ */ new Set();
	const leads = [];
	for (let i = 0; i < count; i++) {
		const c = pickCity();
		const cat = rand() < .55 ? "Mortgage Broker" : pick([
			"Mortgage Lender",
			"Loan Officer",
			"Refinance Specialist"
		]);
		let businessName = "";
		for (let tries = 0; tries < 10; tries++) {
			businessName = `${pick(NAME_PREFIX)} ${pick(NAME_SUFFIX[cat])}`;
			if (!usedNames.has(businessName)) break;
		}
		if (usedNames.has(businessName)) businessName = `${businessName} of ${c.city}`;
		usedNames.add(businessName);
		const contactName = `${pick(FIRST)} ${pick(LAST)}`;
		const slug = slugify(businessName);
		const wsRoll = rand();
		const websiteStatus = wsRoll < .3 ? "None" : wsRoll < .6 ? "Outdated" : "Active";
		const website = websiteStatus === "None" ? null : `https://www.${slug}.example`;
		const reviewRoll = rand();
		const reviewCount = reviewRoll < .45 ? Math.floor(rand() * 10) : reviewRoll < .8 ? 10 + Math.floor(rand() * 60) : 70 + Math.floor(rand() * 400);
		const rating = reviewCount === 0 ? 0 : Math.round((3 + rand() * 2) * 10) / 10;
		const phone = rand() > .12 ? `(${c.areaCode}) 555-01${String(Math.floor(rand() * 100)).padStart(2, "0")}` : null;
		const email = rand() > .35 ? `info@${slug}.example` : null;
		const lat = c.lat + (rand() - .5) * .18;
		const lng = c.lng + (rand() - .5) * .22;
		const daysAgo = Math.floor(rand() * 360);
		const collected = addDays(now, -daysAgo);
		const sRoll = rand();
		let status = "New";
		if (daysAgo > 20) status = sRoll < .3 ? "New" : sRoll < .55 ? "Contacted" : sRoll < .7 ? "Interested" : sRoll < .82 ? "Follow-up" : sRoll < .93 ? "Not Interested" : "Converted";
		const callHistory = [];
		let lastContacted = null;
		if (status !== "New") {
			const calls = 1 + Math.floor(rand() * 3);
			for (let k = 0; k < calls; k++) {
				const d = addDays(now, -(1 + Math.floor(rand() * Math.max(1, daysAgo - 1))));
				d.setHours(9 + Math.floor(rand() * 8), Math.floor(rand() * 60));
				if (d > now) d.setTime(now.getTime() - 36e5);
				const outcome = pick([
					"No Answer",
					"Left Voicemail",
					"Spoke - Interested",
					"Call Back Later",
					"Meeting Booked"
				]);
				callHistory.push({
					id: `call_${i}_${k}`,
					date: d.toISOString(),
					outcome,
					note: "",
					by: pick(TEAM_MEMBERS)
				});
			}
			callHistory.sort((a, b) => b.date.localeCompare(a.date));
			lastContacted = callHistory[0].date;
		}
		let followUpDate = null;
		if (status === "Follow-up" || status === "Interested" || status === "Contacted" && rand() < .5) followUpDate = toISODate(addDays(now, Math.floor(rand() * 24) - 6));
		const tags = rand() < .6 ? Array.from(/* @__PURE__ */ new Set([pick(TAG_POOL), ...rand() < .4 ? [pick(TAG_POOL)] : []])) : [];
		const notes = status !== "New" && rand() < .6 ? [{
			id: `note_${i}`,
			text: pick(NOTE_POOL),
			createdAt: lastContacted ?? collected.toISOString(),
			author: pick(TEAM_MEMBERS)
		}] : [];
		const id = `demo_${String(i + 1).padStart(4, "0")}`;
		leads.push({
			id,
			businessName,
			contactName,
			businessCategory: cat,
			phone,
			email,
			website,
			websiteStatus,
			googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(5)},${lng.toFixed(5)}`,
			street: `${100 + Math.floor(rand() * 9800)} ${pick(STREETS)}`,
			city: c.city,
			state: c.state,
			stateCode: c.stateCode,
			zip: `${c.zipPrefix}${String(Math.floor(rand() * 100)).padStart(2, "0")}`,
			lat,
			lng,
			rating,
			reviewCount,
			profileComplete: rand() > .45,
			weakBranding: rand() < .45,
			status,
			saved: rand() < .22,
			tags,
			notes,
			callHistory,
			followUpDate,
			assignedTo: status === "New" && rand() < .6 ? null : pick(TEAM_MEMBERS),
			lastContacted,
			dateCollected: toISODate(collected),
			dataSource: DEMO_DATA_SOURCE,
			contactVerification: DEMO_VERIFICATION,
			isDemo: true
		});
	}
	return leads;
}
function generateDemoActivity(leads) {
	const items = [];
	for (const l of leads) {
		for (const c of l.callHistory) items.push({
			id: `act_${c.id}`,
			at: c.date,
			type: "call",
			leadId: l.id,
			leadName: l.businessName,
			message: `${c.by} logged a call — ${c.outcome}`
		});
		for (const n of l.notes) items.push({
			id: `act_${n.id}`,
			at: n.createdAt,
			type: "note",
			leadId: l.id,
			leadName: l.businessName,
			message: `${n.author} added a note`
		});
	}
	items.sort((a, b) => b.at.localeCompare(a.at));
	return items.slice(0, 60);
}
var SCORING_RULE_ORDER = [
	"fewReviews",
	"lowRating",
	"noWebsite",
	"outdatedWebsite",
	"incompleteProfile",
	"weakBranding",
	"publicPhone"
];
function ruleLabel(key, s) {
	switch (key) {
		case "fewReviews": return `Fewer than ${s.reviewThreshold} reviews`;
		case "lowRating": return `Rating below ${s.ratingThreshold}`;
		case "noWebsite": return "No website";
		case "outdatedWebsite": return "Outdated website";
		case "incompleteProfile": return "Incomplete business profile";
		case "weakBranding": return "Weak branding";
		case "publicPhone": return "Public business phone available";
	}
}
var RULE_HELP = {
	fewReviews: "Low social proof — a strong reason to offer reputation / review services.",
	lowRating: "Below-average rating suggests a reputation management opportunity.",
	noWebsite: "No website at all — highest-value web design prospect.",
	outdatedWebsite: "Website exists but looks dated or is not mobile friendly.",
	incompleteProfile: "Missing hours, photos or description on the business profile.",
	weakBranding: "Inconsistent logo, colours or messaging across channels.",
	publicPhone: "A public phone number means the lead is reachable right away."
};
function ruleApplies(key, lead, s) {
	switch (key) {
		case "fewReviews": return lead.reviewCount < s.reviewThreshold;
		case "lowRating": return lead.rating < s.ratingThreshold;
		case "noWebsite": return lead.websiteStatus === "None" || !lead.website;
		case "outdatedWebsite": return lead.websiteStatus === "Outdated" && !!lead.website;
		case "incompleteProfile": return !lead.profileComplete;
		case "weakBranding": return lead.weakBranding;
		case "publicPhone": return !!lead.phone;
	}
}
function categorize(score, s) {
	if (score >= s.thresholds.hot) return "Hot";
	if (score >= s.thresholds.warm) return "Warm";
	return "Cold";
}
function scoreLead(lead, s) {
	const breakdown = SCORING_RULE_ORDER.map((key) => {
		const rule = s.scoring[key];
		const applied = rule.enabled && ruleApplies(key, lead, s);
		return {
			key,
			label: ruleLabel(key, s),
			points: rule.enabled ? rule.points : 0,
			applied
		};
	});
	const raw = breakdown.reduce((sum, b) => sum + (b.applied ? b.points : 0), 0);
	const score = Math.max(0, Math.min(100, raw));
	return {
		...lead,
		score,
		scoreCategory: categorize(score, s),
		breakdown
	};
}
function scoreLeads(leads, s) {
	return leads.map((l) => scoreLead(l, s));
}
var KEYS = {
	leads: "mlp.leads.v1",
	settings: "mlp.settings.v1",
	activity: "mlp.activity.v1"
};
var ALL_TABLE_COLUMNS = [
	{
		key: "contact",
		label: "Contact name"
	},
	{
		key: "phone",
		label: "Phone"
	},
	{
		key: "email",
		label: "Email"
	},
	{
		key: "website",
		label: "Website"
	},
	{
		key: "location",
		label: "City / State"
	},
	{
		key: "rating",
		label: "Rating"
	},
	{
		key: "reviews",
		label: "Reviews"
	},
	{
		key: "score",
		label: "Lead score"
	},
	{
		key: "category",
		label: "Lead category"
	},
	{
		key: "status",
		label: "Lead status"
	}
];
var DEFAULT_SETTINGS = {
	scoring: {
		fewReviews: {
			enabled: true,
			points: 20
		},
		lowRating: {
			enabled: true,
			points: 15
		},
		noWebsite: {
			enabled: true,
			points: 20
		},
		outdatedWebsite: {
			enabled: true,
			points: 15
		},
		incompleteProfile: {
			enabled: true,
			points: 10
		},
		weakBranding: {
			enabled: true,
			points: 10
		},
		publicPhone: {
			enabled: true,
			points: 10
		}
	},
	reviewThreshold: 10,
	ratingThreshold: 4,
	thresholds: {
		hot: 60,
		warm: 35
	},
	table: {
		pageSize: 10,
		density: "comfortable",
		visibleColumns: ALL_TABLE_COLUMNS.map((c) => c.key)
	},
	export: {
		filePrefix: "mortgage-leads",
		includeNotes: true,
		includeAboutSheet: true
	}
};
function isBrowser() {
	return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}
function read(key) {
	if (!isBrowser()) return null;
	try {
		const raw = window.localStorage.getItem(key);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function write(key, value) {
	if (!isBrowser()) return false;
	try {
		window.localStorage.setItem(key, JSON.stringify(value));
		return true;
	} catch {
		return false;
	}
}
function loadLeads() {
	const v = read(KEYS.leads);
	return Array.isArray(v) ? v : null;
}
var saveLeads = (leads) => write(KEYS.leads, leads);
function loadActivity() {
	const v = read(KEYS.activity);
	return Array.isArray(v) ? v : null;
}
var saveActivity = (a) => write(KEYS.activity, a.slice(0, 300));
/** Merge stored settings over defaults so newly added settings keys always exist. */
function loadSettings() {
	const s = read(KEYS.settings);
	if (!s) return DEFAULT_SETTINGS;
	return {
		...DEFAULT_SETTINGS,
		...s,
		scoring: {
			...DEFAULT_SETTINGS.scoring,
			...s.scoring ?? {}
		},
		thresholds: {
			...DEFAULT_SETTINGS.thresholds,
			...s.thresholds ?? {}
		},
		table: {
			...DEFAULT_SETTINGS.table,
			...s.table ?? {}
		},
		export: {
			...DEFAULT_SETTINGS.export,
			...s.export ?? {}
		}
	};
}
var saveSettings = (s) => write(KEYS.settings, s);
function clearAllStorage() {
	if (!isBrowser()) return;
	Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
}
function uid(prefix = "id") {
	const r = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10);
	return `${prefix}_${Date.now().toString(36)}${r}`;
}
var LeadsContext = (0, import_react.createContext)(null);
function LeadsProvider({ children }) {
	const [ready, setReady] = (0, import_react.useState)(false);
	const [rawLeads, setRawLeads] = (0, import_react.useState)([]);
	const [settings, setSettings] = (0, import_react.useState)(DEFAULT_SETTINGS);
	const [activity, setActivity] = (0, import_react.useState)([]);
	const [openLeadId, setOpenLeadId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const leads = loadLeads() ?? generateDemoLeads();
		setRawLeads(leads);
		setActivity(loadActivity() ?? generateDemoActivity(leads));
		setSettings(loadSettings());
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (ready) saveLeads(rawLeads);
	}, [rawLeads, ready]);
	(0, import_react.useEffect)(() => {
		if (ready) saveActivity(activity);
	}, [activity, ready]);
	(0, import_react.useEffect)(() => {
		if (ready) saveSettings(settings);
	}, [settings, ready]);
	const leads = (0, import_react.useMemo)(() => scoreLeads(rawLeads, settings), [rawLeads, settings]);
	const byId = (0, import_react.useMemo)(() => new Map(leads.map((l) => [l.id, l])), [leads]);
	const logActivity = (0, import_react.useCallback)((type, message, lead) => {
		setActivity((a) => [{
			id: uid("act"),
			at: (/* @__PURE__ */ new Date()).toISOString(),
			type,
			message,
			leadId: lead?.id,
			leadName: lead?.businessName
		}, ...a].slice(0, 300));
	}, []);
	const patchMany = (0, import_react.useCallback)((ids, fn) => {
		const set = new Set(ids);
		setRawLeads((prev) => prev.map((l) => set.has(l.id) ? fn(l) : l));
	}, []);
	const value = {
		ready,
		leads,
		settings,
		activity,
		getLead: (id) => byId.get(id),
		updateLead: (0, import_react.useCallback)((id, patch, log) => {
			const lead = byId.get(id);
			patchMany([id], (l) => ({
				...l,
				...patch
			}));
			if (log && lead) logActivity(log.type, log.message, lead);
		}, [
			byId,
			patchMany,
			logActivity
		]),
		setStatus: (0, import_react.useCallback)((ids, status) => {
			patchMany(ids, (l) => ({
				...l,
				status
			}));
			if (ids.length === 1) {
				const l = byId.get(ids[0]);
				if (l) logActivity("status", `Status changed to ${status}`, l);
			} else logActivity("status", `${ids.length} leads moved to ${status}`);
		}, [
			patchMany,
			byId,
			logActivity
		]),
		setSaved: (0, import_react.useCallback)((ids, saved) => {
			patchMany(ids, (l) => ({
				...l,
				saved
			}));
			if (ids.length === 1) {
				const l = byId.get(ids[0]);
				if (l) logActivity("save", saved ? "Saved to prospects" : "Removed from saved prospects", l);
			} else logActivity("save", `${ids.length} leads ${saved ? "saved" : "unsaved"}`);
		}, [
			patchMany,
			byId,
			logActivity
		]),
		deleteLeads: (0, import_react.useCallback)((ids) => {
			const set = new Set(ids);
			const names = ids.map((i) => byId.get(i)?.businessName).filter(Boolean);
			setRawLeads((prev) => prev.filter((l) => !set.has(l.id)));
			setOpenLeadId((cur) => cur && set.has(cur) ? null : cur);
			logActivity("delete", ids.length === 1 ? `Deleted lead ${names[0] ?? ""}` : `Deleted ${ids.length} leads`);
		}, [byId, logActivity]),
		addNote: (0, import_react.useCallback)((id, text) => {
			const note = {
				id: uid("note"),
				text,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				author: "You"
			};
			patchMany([id], (l) => ({
				...l,
				notes: [note, ...l.notes]
			}));
			const l = byId.get(id);
			if (l) logActivity("note", "Note added", l);
		}, [
			patchMany,
			byId,
			logActivity
		]),
		deleteNote: (0, import_react.useCallback)((id, noteId) => patchMany([id], (l) => ({
			...l,
			notes: l.notes.filter((n) => n.id !== noteId)
		})), [patchMany]),
		logCall: (0, import_react.useCallback)((id, outcome, note) => {
			const now = (/* @__PURE__ */ new Date()).toISOString();
			const call = {
				id: uid("call"),
				date: now,
				outcome,
				note,
				by: "You"
			};
			patchMany([id], (l) => {
				let status = l.status;
				if (status === "New") status = "Contacted";
				if (outcome === "Spoke - Interested" || outcome === "Meeting Booked") status = "Interested";
				if (outcome === "Spoke - Not Interested") status = "Not Interested";
				return {
					...l,
					status,
					lastContacted: now,
					callHistory: [call, ...l.callHistory]
				};
			});
			const l = byId.get(id);
			if (l) logActivity("call", `Call logged — ${outcome}`, l);
		}, [
			patchMany,
			byId,
			logActivity
		]),
		logActivity,
		updateSettings: (0, import_react.useCallback)((s) => setSettings(s), []),
		resetDemoData: (0, import_react.useCallback)(() => {
			const leads = generateDemoLeads();
			setRawLeads(leads);
			setActivity([{
				id: uid("act"),
				at: (/* @__PURE__ */ new Date()).toISOString(),
				type: "system",
				message: "Demo data reset"
			}, ...generateDemoActivity(leads)]);
			setOpenLeadId(null);
		}, []),
		clearAllData: (0, import_react.useCallback)(() => {
			clearAllStorage();
			setRawLeads([]);
			setActivity([{
				id: uid("act"),
				at: (/* @__PURE__ */ new Date()).toISOString(),
				type: "system",
				message: "All local data cleared"
			}]);
			setSettings(DEFAULT_SETTINGS);
			setOpenLeadId(null);
		}, []),
		openLeadId,
		openLead: setOpenLeadId
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeadsContext.Provider, {
		value,
		children
	});
}
function useLeads() {
	const ctx = (0, import_react.useContext)(LeadsContext);
	if (!ctx) throw new Error("useLeads must be used inside <LeadsProvider>");
	return ctx;
}
function cx(...c) {
	return c.filter(Boolean).join(" ");
}
var VARIANTS = {
	primary: "bg-orange-600 text-white shadow-sm hover:bg-orange-700 focus-visible:ring-orange-500/40",
	secondary: "bg-slate-900 text-white shadow-sm hover:bg-slate-800 focus-visible:ring-slate-500/40",
	outline: "border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 hover:text-slate-900 focus-visible:ring-slate-400/30",
	ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-400/30",
	danger: "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500/40"
};
function buttonStyles(variant = "outline", size = "md", className) {
	return cx("inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-50", size === "sm" && "h-8 px-3 text-xs", size === "md" && "h-9 px-4 text-sm", size === "icon" && "h-8 w-8 text-sm", VARIANTS[variant], className);
}
function Button({ variant = "outline", size = "md", className, children, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		...rest,
		className: buttonStyles(variant, size, className),
		children
	});
}
function Card({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cx("rounded-xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]", className),
		children
	});
}
function CardHeader({ title, subtitle, action, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-start gap-3",
			children: [icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-0.5 text-slate-400",
				children: icon
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-semibold text-slate-900",
					children: title
				}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-xs text-slate-500",
					children: subtitle
				})]
			})]
		}), action]
	});
}
function Label({ children, htmlFor }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		htmlFor,
		className: "mb-1.5 block text-xs font-medium text-slate-600",
		children
	});
}
function Input({ className, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		...rest,
		className: cx(!/(^|\s)w-/.test(className ?? "") && "w-full", "h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10 disabled:bg-slate-50", className)
	});
}
function Select({ className, children, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		...rest,
		className: cx(!/(^|\s)w-/.test(className ?? "") && "w-full", "h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-900 shadow-sm transition focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/10", className),
		children
	});
}
function Badge({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cx("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ring-1 ring-inset", className),
		children
	});
}
function DemoBadge({ compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		className: "bg-violet-50 text-violet-700 ring-violet-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-3 w-3" }), compact ? "Demo" : "Demo data"]
	});
}
var CATEGORY_STYLE = {
	Hot: "bg-red-50 text-red-700 ring-red-200",
	Warm: "bg-amber-50 text-amber-700 ring-amber-200",
	Cold: "bg-sky-50 text-sky-700 ring-sky-200"
};
function CategoryBadge({ category }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		className: CATEGORY_STYLE[category],
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cx("h-1.5 w-1.5 rounded-full", category === "Hot" ? "bg-red-500" : category === "Warm" ? "bg-amber-500" : "bg-sky-500") }), category]
	});
}
var STATUS_STYLE = {
	New: "bg-slate-100 text-slate-700 ring-slate-200",
	Contacted: "bg-blue-50 text-blue-700 ring-blue-200",
	Interested: "bg-emerald-50 text-emerald-700 ring-emerald-200",
	"Follow-up": "bg-orange-50 text-orange-700 ring-orange-200",
	"Not Interested": "bg-zinc-100 text-zinc-500 ring-zinc-200",
	Converted: "bg-green-600 text-white ring-green-600"
};
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		className: STATUS_STYLE[status],
		children: status
	});
}
function WebsiteBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		className: status === "Active" ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : status === "Outdated" ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-red-50 text-red-700 ring-red-200",
		children: status === "None" ? "No website" : status
	});
}
function ScoreBar({ score, category, showValue = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-1.5 w-14 overflow-hidden rounded-full bg-slate-100",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cx("h-full rounded-full", category === "Hot" ? "bg-red-500" : category === "Warm" ? "bg-amber-500" : "bg-sky-500"),
				style: { width: `${Math.min(100, score)}%` }
			})
		}), showValue && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-7 text-xs font-semibold tabular-nums text-slate-700",
			children: score
		})]
	});
}
function EmptyState({ title, description, action, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center px-6 py-14 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400",
				children: icon ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-slate-900",
				children: title
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-sm text-sm text-slate-500",
				children: description
			}),
			action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: action
			})
		]
	});
}
function Skeleton({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cx("animate-pulse rounded-md bg-slate-200/70", className) });
}
function Modal({ open, onClose, title, children, footer, width = "max-w-md" }) {
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (e) => e.key === "Escape" && onClose();
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-[70] flex items-center justify-center p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			className: cx("relative w-full rounded-2xl bg-white shadow-2xl", width),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold text-slate-900",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						onClick: onClose,
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 py-4 text-sm text-slate-600",
					children
				}),
				footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end gap-2 border-t border-slate-100 px-5 py-3",
					children: footer
				})
			]
		})]
	});
}
function ConfirmDialog({ open, title, message, confirmLabel = "Delete", onConfirm, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		open,
		onClose,
		title,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: onClose,
			children: "Cancel"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "danger",
			onClick: () => {
				onConfirm();
				onClose();
			},
			children: confirmLabel
		})] }),
		children: message
	});
}
function PageHeader({ title, description, actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold tracking-tight text-slate-900",
			children: title
		}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-slate-500",
			children: description
		})] }), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: actions
		})]
	});
}
function PageSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-8 w-56" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-4 lg:grid-cols-4",
				children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-28 rounded-xl" }, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-80 rounded-xl" })
		]
	});
}
//#endregion
export { useLeads as A, US_STATES as C, ruleLabel as D, cx as E, scoreLead as O, TEAM_MEMBERS as S, buttonStyles as T, SCORING_RULE_ORDER as _, CategoryBadge as a, Skeleton as b, DEMO_CITIES as c, Input as d, Label as f, RULE_HELP as g, PageSkeleton as h, CardHeader as i, toISODate as k, DemoBadge as l, PageHeader as m, Button as n, ConfirmDialog as o, LeadsProvider as p, Card as r, DEFAULT_SETTINGS as s, ALL_TABLE_COLUMNS as t, EmptyState as u, ScoreBar as v, WebsiteBadge as w, StatusBadge as x, Select as y };
