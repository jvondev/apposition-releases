// packages/contracts/src/agent/channels.ts
var AGENT_CHANNELS = {
	GET_STATE: "agent:get-state",
	GET_CONNECTION: "agent:get-connection",
	SET_ENABLED: "agent:set-enabled",
	SET_POLICY: "agent:set-policy",
	ROTATE_TOKEN: "agent:rotate-token",
	APPROVE: "agent:approve",
	DENY: "agent:deny",
	SETUP_CLIENT: "agent:setup-client",
	CLOSE_LANE: "agent:close-lane",
	CLOSE_ALL_LANES: "agent:close-all-lanes",
	CLEAR_MEMORY: "agent:clear-memory",
	CLEAR_AUDIT: "agent:clear-audit",
	CLEAR_WATCHES: "agent:clear-watches",
	REMOVE_WATCH: "agent:remove-watch",
	CHECK_WATCH: "agent:check-watch",
	RECEIPT: "agent:receipt",
	LANE_FRAME: "agent:lane-frame",
	SET_CONTEXT: "agent:set-context",
	OPEN_CURRENT: "agent:open-current",
	REPAIR: "agent:repair-connection",
	EVENT: "agent:event",
	KERNEL_CMD: "agent:kernel-command",
	KERNEL_RESULT: "agent:kernel-result",
	WORKSPACE_CMD: "agent:workspace-command",
	WORKSPACE_RESULT: "agent:workspace-result"
};
// src/main/auth/engineIdentity.ts
var CHROMIUM_VERSION = typeof process !== "undefined" && process.versions?.chrome ? process.versions.chrome : "152.0.7977.54";
var ELECTRON_VERSION = typeof process !== "undefined" && process.versions?.electron ? process.versions.electron : "44.0.0";
function hostPlatform() {
	if (typeof process !== "undefined" && process.platform === "darwin") return "Macintosh; Intel Mac OS X 10_15_7";
	if (typeof process !== "undefined" && process.platform === "linux") return "X11; Linux x86_64";
	return "Windows NT 10.0; Win64; x64";
}
/**
* The identity a pane presents on Google auth hosts.
*
* Google's sign-in policy is explicit: the browser must identify itself clearly
* and must not adopt another browser's user agent. A Chromium engine posing as
* Chrome or Firefox is precisely that, and Google answers with
* /v3/signin/rejected. Stating what the engine is passes. The string carries no
* Apposition token, so a client pane never advertises the app to a third party.
*/
function engineAuthUserAgent() {
	return `Mozilla/5.0 (${hostPlatform()}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_VERSION} Electron/${ELECTRON_VERSION} Safari/537.36`;
}
/** True when a webContents already carries the honest engine identity. */
function isEngineIdentity(ua) {
	return Boolean(ua) && ua === engineAuthUserAgent();
}
// src/main/auth/googleHosts.ts
/**
* One definition of "this URL is a Google sign-in surface".
*
* Three copies of this rule used to exist (request headers, the browser
* persona, and the in-page navigator shield) and they disagreed: the header
* rule covered `/signin` paths, the pane rule only `accounts.google.com`.
* A pane could therefore claim the honest engine identity on the wire while
* its own navigation handler still thought it was on a normal site.
*/
/** Hosts that only ever serve sign-in or account security. */
var GOOGLE_AUTH_HOSTS = [
	"accounts.google.com",
	"accounts.youtube.com",
	"myaccount.google.com"
];
/** Paths on any google.com host that belong to a sign-in flow. */
var GOOGLE_AUTH_PATHS = [
	"/signin",
	"/o/oauth2",
	"/ServiceLogin",
	"/AccountChooser",
	"/v3/signin",
	"/gsi/",
	"/accounts"
];
function isGoogleAuthUrl(url) {
	if (!url || typeof url !== "string") return false;
	try {
		const parsed = new URL(url);
		const host = parsed.hostname.toLowerCase();
		const path = parsed.pathname.toLowerCase();
		if (GOOGLE_AUTH_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return true;
		if (!(host === "google.com" || host.endsWith(".google.com"))) return false;
		return GOOGLE_AUTH_PATHS.some((p) => path.startsWith(p.toLowerCase()));
	} catch {
		const lower = url.toLowerCase();
		const bare = lower.replace(/^[a-z]+:\/\//, "").split("/")[0];
		if (GOOGLE_AUTH_HOSTS.some((h) => bare === h || bare.endsWith(`.${h}`))) return true;
		return (bare === "google.com" || bare.endsWith(".google.com")) && GOOGLE_AUTH_PATHS.some((p) => lower.includes(p.toLowerCase()));
	}
}
engineAuthUserAgent();
// src/main/browser/personas/slackEnterprisePersona.ts
var DEFAULT_CHROME_VERSION = "144.0.7550.80";
function getHostPlatformName() {
	if (typeof process !== "undefined" && process.platform) {
		if (process.platform === "darwin") return "macOS";
		if (process.platform === "linux") return "Linux";
	}
	return "Windows";
}
function cleanUserAgent(ua) {
	if (!ua || typeof ua !== "string" || !ua.trim()) return getDefaultChromeUserAgent();
	const cleaned = ua.replace(/Electron\/\S*/gi, "").replace(/Apposition\w*\/\S*/gi, "").replace(/(\)\s+)\S+\s+(Chrome\/)/, "$1$2").replace(/\s{2,}/g, " ").trim();
	return cleaned.length > 10 ? cleaned : getDefaultChromeUserAgent();
}
function getDefaultChromeUserAgent() {
	const chromeVersion = typeof process !== "undefined" && process.versions?.chrome && Number(process.versions.chrome.split(".")[0]) >= 144 ? process.versions.chrome : DEFAULT_CHROME_VERSION;
	const platform = getHostPlatformName();
	if (platform === "macOS") return `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36`;
	if (platform === "Linux") return `Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36`;
	return `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chromeVersion} Safari/537.36`;
}
function generateClientHints(chromeVersion = DEFAULT_CHROME_VERSION, platform = getHostPlatformName()) {
	const major = chromeVersion.split(".")[0] || "144";
	const brand = "Google Chrome";
	const secChUa = `"${brand}";v="${major}", "Chromium";v="${major}", "Not/A)Brand";v="24"`;
	const secChUaFull = `"${brand}";v="${chromeVersion}", "Chromium";v="${chromeVersion}", "Not/A)Brand";v="24.0.0.0"`;
	return {
		"sec-ch-ua": secChUa,
		"sec-ch-ua-mobile": "?0",
		"sec-ch-ua-platform": `"${platform}"`,
		"sec-ch-ua-full-version-list": secChUaFull
	};
}
getDefaultChromeUserAgent(), generateClientHints();
// src/main/browser/personas/personaRouter.ts
var activeOAuthPopupIds = /* @__PURE__ */ new Set();
function registerOAuthPopup(webContentsId) {
	activeOAuthPopupIds.add(webContentsId);
}
function unregisterOAuthPopup(webContentsId) {
	activeOAuthPopupIds.delete(webContentsId);
}
// src/main/browser/switches.ts
function appendProcessPerSite(app, options) {
	if (options.processPerSite === false) return;
	app.commandLine.appendSwitch("process-per-site");
}
function applyBrowserSwitches(app, options = {}) {
	process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = "true";
	app.userAgentFallback = getDefaultChromeUserAgent();
	app.commandLine.appendSwitch("lang", "en-US");
	app.commandLine.appendSwitch("enable-gpu-rasterization");
	app.commandLine.appendSwitch("max-active-webgl-contexts", "32");
	app.commandLine.appendSwitch("hide-scrollbars");
	app.commandLine.appendSwitch("js-flags", "--max-old-space-size=256 --optimize_for_size --expose-gc");
	app.commandLine.appendSwitch("renderer-process-limit", "8");
	app.commandLine.appendSwitch("disable-background-networking");
	appendProcessPerSite(app, options);
	if (process.platform === "darwin") app.commandLine.appendSwitch("disable-skia-graphite");
	if (process.platform === "linux") {
		app.commandLine.appendSwitch("ozone-platform-hint", "auto");
		app.commandLine.appendSwitch("enable-features", "WaylandWindowDecorations");
	}
	app.commandLine.appendSwitch("disable-features", "MediaRouter,WebAuthentication,WebAuthenticationConditionalUI,WebAuthenticationPermitLocalhost,FedCm,AiaFetching,AudioServiceOutOfProcess");
	app.commandLine.appendSwitch("disable-blink-features", "AutomationControlled,WebAuthentication,WebAuthenticationConditionalUI");
	app.commandLine.appendSwitch("force-webrtc-ip-handling-policy", "disable_non_proxied_udp");
}
Object.defineProperty(exports, "AGENT_CHANNELS", {
	enumerable: true,
	get: function() {
		return AGENT_CHANNELS;
	}
});
Object.defineProperty(exports, "GOOGLE_AUTH_HOSTS", {
	enumerable: true,
	get: function() {
		return GOOGLE_AUTH_HOSTS;
	}
});
Object.defineProperty(exports, "GOOGLE_AUTH_PATHS", {
	enumerable: true,
	get: function() {
		return GOOGLE_AUTH_PATHS;
	}
});
Object.defineProperty(exports, "applyBrowserSwitches", {
	enumerable: true,
	get: function() {
		return applyBrowserSwitches;
	}
});
Object.defineProperty(exports, "cleanUserAgent", {
	enumerable: true,
	get: function() {
		return cleanUserAgent;
	}
});
Object.defineProperty(exports, "engineAuthUserAgent", {
	enumerable: true,
	get: function() {
		return engineAuthUserAgent;
	}
});
Object.defineProperty(exports, "getDefaultChromeUserAgent", {
	enumerable: true,
	get: function() {
		return getDefaultChromeUserAgent;
	}
});
Object.defineProperty(exports, "isEngineIdentity", {
	enumerable: true,
	get: function() {
		return isEngineIdentity;
	}
});
Object.defineProperty(exports, "isGoogleAuthUrl", {
	enumerable: true,
	get: function() {
		return isGoogleAuthUrl;
	}
});
Object.defineProperty(exports, "registerOAuthPopup", {
	enumerable: true,
	get: function() {
		return registerOAuthPopup;
	}
});
Object.defineProperty(exports, "unregisterOAuthPopup", {
	enumerable: true,
	get: function() {
		return unregisterOAuthPopup;
	}
});
