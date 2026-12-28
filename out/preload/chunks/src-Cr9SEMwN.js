require("./src-C3H6Fsin.js");
// packages/contracts/src/models/layout.ts
function asPaneId(id) {
	return id;
}
// packages/contracts/src/ipc/channels.ts
var IPC_CHANNELS = {
	DB: {
		GET_INITIAL_STATE: "db.getInitialAppState",
		GET_WORKSPACES: "db.getWorkspaces",
		CREATE_WORKSPACE: "db.createWorkspace",
		UPDATE_WORKSPACE: "db.updateWorkspace",
		DELETE_WORKSPACE: "db.deleteWorkspace",
		SET_WORKSPACE_DEFAULT_PROFILE: "db.setWorkspaceDefaultProfile",
		SET_TAB_DEFAULT_PROFILE: "db.setTabDefaultProfile",
		UPDATE_PANE_PROFILES_FOR_WORKSPACE: "db.updatePaneProfilesForWorkspace",
		UPDATE_PANE_PROFILES_FOR_TAB: "db.updatePaneProfilesForTab",
		GET_TABS: "db.getTabs",
		CREATE_TAB: "db.createTab",
		UPDATE_TAB: "db.updateTab",
		DELETE_TAB: "db.deleteTab",
		MOVE_NODE_TO_TAB: "db.moveNodeToTab",
		GET_PROFILES: "db.getProfiles",
		CREATE_PROFILE: "db.createProfile",
		UPDATE_PROFILE: "db.updateProfile",
		DELETE_PROFILE: "db.deleteProfile",
		GET_NODES: "db.getNodes",
		SAVE_NODE: "db.saveNode",
		DELETE_NODE: "db.deleteNode",
		SAVE_TAB_LAYOUT: "db.saveTabLayout",
		SET_UI_MODE: "db.setUiMode"
	},
	WINDOW: {
		MINIMIZE: "window.minimize",
		MAXIMIZE: "window.maximize",
		CLOSE: "window.close",
		TOGGLE_FULLSCREEN: "window.toggle-fullscreen",
		SET_FULLSCREEN: "window.set-fullscreen",
		IS_FULLSCREEN: "window.is-fullscreen",
		OPEN_EXTERNAL: "window.openExternal",
		SET_IGNORE_MOUSE_EVENTS: "set-ignore-mouse-events",
		SET_WAKE_REGIONS: "set-wake-regions",
		OPEN_INTERNAL_DEVTOOLS: "app.openInternalDevTools",
		CLOSE_INTERNAL_DEVTOOLS: "app.closeInternalDevTools",
		SET_THEME: "window.setTheme"
	},
	VIEW: {
		RELOAD: "view.reload",
		SCREENSHOT: "view.screenshot",
		CAPTURE_FULL_PAGE: "view.captureFullPage",
		CAPTURE_VIEWPORT: "view.captureViewport",
		GET_SEARCH_SUGGESTIONS: "view.getSearchSuggestions",
		REGISTER_WEB_CONTENTS: "view.registerWebContents",
		CREATE_PANE: "view.createPane",
		SET_BOUNDS: "view.setBounds",
		SET_ALL_BOUNDS: "view.setAllBounds",
		DESTROY_PANE: "view.destroyPane",
		NAVIGATE: "view.navigate",
		FOCUS: "view.focusPane",
		SET_AUDIO_MUTED: "view.setAudioMuted",
		REPARENT: "view.reparentPane",
		SET_DEVICE_EMULATION: "view.setDeviceEmulation",
		SET_NETWORK_THROTTLE: "view.setNetworkThrottle",
		EXTRACT_READER_MODE: "view.extractReaderMode",
		PICK_COLOR: "view.pickColor",
		COPY_IMAGE: "view.copyImage",
		GO_BACK: "view.goBack",
		GO_FORWARD: "view.goForward",
		GO_TO_INDEX: "view.goToIndex",
		GET_NAV_HISTORY: "view.getNavHistory",
		RESIDENCY_ACK: "pane.residency-ack"
	},
	SLEEP: {
		ENABLE_TRACKER: "sleep:enable-tracker",
		PROBE: "sleep:probe",
		CAPTURE: "sleep:capture",
		CAPTURE_RESUME: "sleep:capture-resume",
		RESUME_STATE: "sleep:resume-state",
		REHYDRATE: "sleep:rehydrate",
		VERIFY: "sleep:verify",
		PROBE_REPLY: "sleep:probe-reply",
		CAPTURE_REPLY: "sleep:capture-reply",
		RESUME_CAPTURE_REPLY: "sleep:resume-capture-reply",
		REHYDRATE_REPLY: "sleep:rehydrate-reply",
		VERIFY_REPLY: "sleep:verify-reply"
	},
	SEARCH: {
		FIND_IN_ALL_PANES: "search.findInAllPanes",
		STOP_FIND: "search.stopFind"
	},
	CATALOG: {
		GET_DISCOVERED: "catalog.getDiscovered",
		SAVE_DISCOVERED: "catalog.saveDiscovered",
		DELETE_DISCOVERED: "catalog.deleteDiscovered",
		SAVE_USER_PRESET: "catalog.saveUserPreset",
		GET_USER_PRESETS: "catalog.getUserPresets",
		DELETE_USER_PRESET: "catalog.deleteUserPreset",
		RECORD_SPLIT_SESSION: "catalog.recordSplitSession",
		GET_LAST_SPLIT_SESSION: "catalog.getLastSplitSession"
	},
	MEMORY: {
		GET_STATS: "memory.getStats",
		SUSPEND_PANE: "memory.suspendPane",
		RESUME_PANE: "memory.resumePane"
	},
	OVERLAY: {
		FORWARD_POINTER: "overlay.forwardPointer",
		CURSOR: "overlay.cursor",
		SHOW: "overlay.show",
		HIDE: "overlay.hide",
		INTENT: "overlay.intent",
		SPECS: "overlay.specs"
	},
	LICENSING: {
		ACTIVATE: "licensing.activate",
		VALIDATE: "licensing.validate",
		DEACTIVATE: "licensing.deactivate",
		GET_KEY: "licensing.getKey",
		GET_STATE: "licensing.getState",
		CHECK_PREMIUM: "licensing.checkPremium",
		GET_CAPABILITIES: "licensing.getCapabilities",
		IS_DEV: "licensing.isDev",
		GET_CHECKOUT_URL: "licensing.getCheckoutUrl",
		SAVE_ATTRIBUTION: "licensing.saveAttribution",
		CHECK_FOR_UPDATES: "updater.check"
	},
	CHANGELOG: {
		GET_STATUS: "changelog.getStatus",
		MARK_SEEN: "changelog.markSeen",
		GET_RELEASES: "changelog.getReleases"
	},
	AUTH: {
		CLEAR_SITE_DATA: "auth.clearSiteData",
		START_RELAY: "auth.startRelay",
		OPEN_GOOGLE_AUTH: "auth.openGoogleAuth",
		CONNECT_ACCOUNT: "auth.connectAccount",
		DISCONNECT_ACCOUNT: "auth.disconnectAccount",
		SCAN_IDENTITIES: "auth.scanIdentities",
		EXPORT_VAULT: "vault.exportSession",
		IMPORT_VAULT: "vault.importSession"
	},
	METRICS: {
		MEMORY: "metrics.memory",
		PREFETCH: "net.prefetch"
	},
	TEARING: {
		UPDATE: "tear-update",
		HIDE: "tear-hide",
		COMMIT: "tear-commit"
	},
	UPDATER: {
		CHECK: "updater.check",
		DOWNLOAD: "updater.download",
		APPLY: "updater.apply",
		GET_STATE: "updater.getState",
		OPEN_EXTERNAL: "updater.openExternal"
	},
	PRIVACY: {
		GET_STATE: "privacy.getState",
		SET_ENABLED: "privacy.setEnabled",
		SET_GLOBAL_ENABLED: "privacy.setGlobalEnabled",
		SET_MODE: "privacy.setMode",
		PAUSE_SITE: "privacy.pauseSite",
		RESUME_SITE: "privacy.resumeSite",
		ALLOW_SITE: "privacy.allowSite",
		DISALLOW_SITE: "privacy.disallowSite",
		RETRY_PACK: "privacy.retryPack",
		SHADOW_DIFF: "privacy.shadowDiff",
		PICK_ELEMENT: "privacy.pickElement",
		PICKED_LIST: "privacy.pickedList",
		CLEAR_PICKED: "privacy.clearPicked"
	},
	THEME_WAVE: {
		START: "theme-wave:start",
		COMMIT_PANE: "theme-wave:commit-pane",
		FINISH: "theme-wave:finish",
		FRAME: "theme-wave:frame",
		PANE_READY: "theme-wave:pane-ready"
	},
	EVENTS: {
		FULLSCREEN_CHANGED: "window:fullscreen-changed",
		MAXIMIZE_CHANGED: "window:maximize-changed",
		UPDATE_STATE_CHANGED: "app:update-state-changed",
		PRIVACY_CHANGED: "app:privacy-changed",
		AUTH_DETECTED: "pane.auth-detected",
		DEEP_LINK_WORKSPACE: "app.deep-link.workspace",
		DEEP_LINK_LICENSE: "app.deep-link.license",
		DEEP_LINK_DOCS: "app.deep-link.docs",
		OPEN_IN_NEW_PANE: "open-in-new-pane",
		TOAST: "app:toast",
		VIEW_NAVIGATED: "view.navigated",
		VIEW_MEDIA_STATUS: "view.media-status",
		VIEW_CRASHED: "view.crashed",
		FORWARDED_KEY: "forwarded-key",
		DEVTOOLS_CLOSED: "view.devtools-closed",
		AUTH_COMPLETED: "app.auth-completed",
		PROFILES_UPDATED: "app.profiles-updated",
		PROFILE_IDENTITIES_UPDATED: "app.profile-identities-updated",
		CONTEXT_MENU_NATIVE: "view.context-menu-native",
		CONTEXT_MENU_SHOW: "view.context-menu-show",
		CONTEXT_MENU_DISMISS: "view.context-menu-dismiss",
		VIEW_FOCUS_WC: "view.focus-wc",
		SPLIT_PANE_WC: "app:split-pane-wc",
		MAXIMIZE_PANE_WC: "app:maximize-pane-wc",
		CLOSE_PANE_WC: "app:close-pane-wc",
		PANE_RELOADED_WC: "pane.reloaded-wc",
		VIEW_LOAD_START: "view.load-start",
		VIEW_LOADED: "view.loaded",
		PANE_FIRST_PAINT: "pane.first-paint",
		PANE_MEDIA_TIMESTAMP: "pane.media-timestamp",
		PANE_MEDIA_PLAYING: "pane.media-playing",
		PANE_DYNAMIC_MEDIA_STATUS: "pane.dynamic-media-status",
		PANE_SCROLL_POSITION: "pane.scroll-position",
		PANE_IDENTITY_HARVESTED: "pane.identity-harvested",
		PANE_MANIFEST_HARVESTED: "pane.manifest-harvested",
		PANE_SEMANTIC_TITLE: "pane.semantic-title",
		PANE_FOCUS_CHANGE: "pane.focus-change",
		PANE_CLICKED: "pane.clicked",
		PANE_NOTIFICATION_POSTED: "pane.notification-posted",
		PANE_LINK_INTENT: "pane:link-intent",
		GUEST_CONTEXT_PROBE: "guest:context-probe",
		AIRSPACE_CHROME_CLICKED: "airspace:chrome-clicked",
		AIRSPACE_CHROME_ENTERED: "airspace:chrome-entered",
		AIRSPACE_CONTEXT_GESTURE: "airspace:context-gesture",
		UI_MOUNTED: "app:ui-mounted",
		FOCUS_OVERLAY_WINDOW: "app:focus-overlay-window",
		WINDOW_FOCUS_MAIN: "window.focus-main",
		VIEW_UPDATE_PROFILE: "view.updateProfile",
		VIEW_CAPTURE: "view.capture",
		TRPC_IPC: "trpc-ipc",
		BROWSER_RESTORE_VERIFICATION: "browser.restore-verification",
		BROWSER_TAB_SLEEPING: "browser.tab-sleeping"
	},
	COMMUNICATOR: {
		SHOW_DRAWER: "communicator.showDrawer",
		HIDE_DRAWER: "communicator.hideDrawer",
		GET_STATE: "communicator.getState",
		CREATE_STACK: "communicator.createStack",
		UPDATE_STACK: "communicator.updateStack",
		DELETE_STACK: "communicator.deleteStack",
		CREATE_APP: "communicator.createApp",
		UPDATE_APP: "communicator.updateApp",
		DELETE_APP: "communicator.deleteApp",
		SAVE_PROVIDER: "communicator.saveProvider",
		DELETE_PROVIDER: "communicator.deleteProvider",
		CAPTURE_SNAPSHOT: "communicator.captureSnapshot",
		DESTROY_VIEW: "communicator.destroyView",
		RELOAD_APP: "communicator.reloadApp"
	},
	AUDIO: {
		TOGGLE_MUTE: "audio:toggle-mute",
		TOGGLE_MASTER_MUTE: "audio:toggle-master-mute",
		GET_ACTIVE_SOURCES: "audio:get-active-sources"
	},
	PROXY: {
		TEST_CONNECTION: "proxy.test-connection",
		GET_TELEMETRY: "proxy.get-telemetry"
	},
	SHADOW_VAULT: {
		SAVE_STATE: "vault:save-shadow-state",
		GET_STATE: "vault:get-shadow-state"
	},
	BROWSER: {
		GET_STATE: "browser.getState",
		SAVE_STATE: "browser.saveState",
		PARK_TAB: "browser.parkTab",
		UNPARK_TAB: "browser.unparkTab",
		SLEEP_TAB: "browser.sleepTab",
		NOTIFY_WAKE: "browser.notifyWake",
		REMOVE_TAB: "browser.removeTab"
	}
};
// packages/core/src/layout/spatialBspArbiter.ts
var RESIZER_THICKNESS = 8;
/**
* Closed-Form Binary Space Partition (BSP) Hit-Testing Engine
*
* Invariant (INV-BSP-01):
* For any canvas rectangle C and layout tree T, every coordinate (x, y) in C
* resolves to exactly one leaf pane in O(log N) time with zero DOM dependencies,
* zero IPC roundtrips, and zero intermediate animation desync.
*/
function resolveBspHitAt(tree, canvasRect, x, y, maximizedPaneId) {
	if (!tree.rootId || !tree.nodes[tree.rootId]) return void 0;
	if (x < canvasRect.x || x >= canvasRect.x + canvasRect.width || y < canvasRect.y || y >= canvasRect.y + canvasRect.height) return;
	if (maximizedPaneId && tree.nodes[asPaneId(maximizedPaneId)]) {
		const node = tree.nodes[asPaneId(maximizedPaneId)];
		if (node && node.type === "pane") {
			const isNative = Boolean(node.url || node.paneType === "terminal");
			return {
				paneId: node.id,
				isNative,
				rect: canvasRect,
				localX: Math.round(x - canvasRect.x),
				localY: Math.round(y - canvasRect.y)
			};
		}
	}
	function traverse(nodeId, rect) {
		const node = tree.nodes[nodeId];
		if (!node) return void 0;
		if (node.type === "pane") {
			const isNative = Boolean(node.url || node.paneType === "terminal");
			return {
				paneId: node.id,
				isNative,
				rect,
				localX: Math.round(x - rect.x),
				localY: Math.round(y - rect.y)
			};
		}
		if (node.type === "split") {
			const split = node;
			const ratio = Math.max(.05, Math.min(.95, split.ratio || .5));
			if (split.direction === "horizontal") {
				const available = Math.max(0, rect.width - RESIZER_THICKNESS);
				const leftWidth = Math.round(available * ratio);
				const resizerStart = rect.x + leftWidth;
				const resizerEnd = resizerStart + RESIZER_THICKNESS;
				if (x < resizerStart) return traverse(split.a, {
					x: rect.x,
					y: rect.y,
					width: leftWidth,
					height: rect.height
				});
				else if (x >= resizerEnd) {
					const rightWidth = Math.max(0, rect.width - (leftWidth + RESIZER_THICKNESS));
					return traverse(split.b, {
						x: resizerEnd,
						y: rect.y,
						width: rightWidth,
						height: rect.height
					});
				} else return {
					paneId: split.id,
					isNative: false,
					rect: {
						x: resizerStart,
						y: rect.y,
						width: RESIZER_THICKNESS,
						height: rect.height
					},
					localX: Math.round(x - resizerStart),
					localY: Math.round(y - rect.y),
					isResizer: true
				};
			} else {
				const available = Math.max(0, rect.height - RESIZER_THICKNESS);
				const topHeight = Math.round(available * ratio);
				const resizerStart = rect.y + topHeight;
				const resizerEnd = resizerStart + RESIZER_THICKNESS;
				if (y < resizerStart) return traverse(split.a, {
					x: rect.x,
					y: rect.y,
					width: rect.width,
					height: topHeight
				});
				else if (y >= resizerEnd) {
					const bottomHeight = Math.max(0, rect.height - (topHeight + RESIZER_THICKNESS));
					return traverse(split.b, {
						x: rect.x,
						y: resizerEnd,
						width: rect.width,
						height: bottomHeight
					});
				} else return {
					paneId: split.id,
					isNative: false,
					rect: {
						x: rect.x,
						y: resizerStart,
						width: rect.width,
						height: RESIZER_THICKNESS
					},
					localX: Math.round(x - rect.x),
					localY: Math.round(y - resizerStart),
					isResizer: true
				};
			}
		}
	}
	return traverse(tree.rootId, canvasRect);
}
// packages/core/src/identity/geo.ts
var row = (locale, timezone, extra) => ({
	locale,
	timezone,
	languages: extra ? [locale, `${extra};q=0.9`] : [locale, `${locale.split("-")[0]};q=0.9`]
});
row("en-US", "America/New_York"), row("en-CA", "America/Toronto"), row("en-GB", "Europe/London"), row("en-IE", "Europe/Dublin"), row("en-AU", "Australia/Sydney"), row("en-NZ", "Pacific/Auckland"), row("de-DE", "Europe/Berlin"), row("de-AT", "Europe/Vienna"), row("de-CH", "Europe/Zurich"), row("fr-FR", "Europe/Paris"), row("nl-BE", "Europe/Brussels", "fr-BE"), row("nl-NL", "Europe/Amsterdam"), row("es-ES", "Europe/Madrid"), row("pt-PT", "Europe/Lisbon"), row("it-IT", "Europe/Rome"), row("pl-PL", "Europe/Warsaw"), row("cs-CZ", "Europe/Prague"), row("sk-SK", "Europe/Bratislava"), row("hu-HU", "Europe/Budapest"), row("ro-RO", "Europe/Bucharest"), row("sv-SE", "Europe/Stockholm"), row("nb-NO", "Europe/Oslo"), row("da-DK", "Europe/Copenhagen"), row("fi-FI", "Europe/Helsinki"), row("uk-UA", "Europe/Kyiv", "ru-UA"), row("tr-TR", "Europe/Istanbul"), row("he-IL", "Asia/Jerusalem"), row("ar-AE", "Asia/Dubai", "en-AE"), row("ar-SA", "Asia/Riyadh"), row("ar-EG", "Africa/Cairo"), row("en-ZA", "Africa/Johannesburg"), row("en-NG", "Africa/Lagos"), row("en-KE", "Africa/Nairobi"), row("en-IN", "Asia/Kolkata"), row("en-SG", "Asia/Singapore"), row("ms-MY", "Asia/Kuala_Lumpur", "en-MY"), row("id-ID", "Asia/Jakarta"), row("th-TH", "Asia/Bangkok"), row("vi-VN", "Asia/Ho_Chi_Minh"), row("en-PH", "Asia/Manila"), row("ja-JP", "Asia/Tokyo"), row("ko-KR", "Asia/Seoul"), row("zh-CN", "Asia/Shanghai"), row("zh-HK", "Asia/Hong_Kong", "en-HK"), row("zh-TW", "Asia/Taipei"), row("pt-BR", "America/Sao_Paulo"), row("es-MX", "America/Mexico_City"), row("es-AR", "America/Argentina/Buenos_Aires"), row("es-CL", "America/Santiago"), row("es-CO", "America/Bogota");
Object.defineProperty(exports, "IPC_CHANNELS", {
	enumerable: true,
	get: function() {
		return IPC_CHANNELS;
	}
});
Object.defineProperty(exports, "resolveBspHitAt", {
	enumerable: true,
	get: function() {
		return resolveBspHitAt;
	}
});
