let electron = require("electron");
const require_src = require("./chunks/src-Cr9SEMwN.js");
require("./chunks/src-C3H6Fsin.js");
const require_agentKernel = require("./chunks/agentKernel-DV73jyHy.js");
// packages/core/src/shadow/invariants.ts
var SENSITIVE_KEYWORDS = /password|passcode|token|pin|secret|cvv|cvc|cardnumber|ssn/i;
var SENSITIVE_AUTOCOMPLETE = [
	"current-password",
	"new-password",
	"cc-number",
	"cc-csc",
	"one-time-code"
];
/**
* Invariant INV-SHADOW-SENSITIVE:
* Sensitive fields (passwords, payment cards, PINs, OTPs) must NEVER be serialized or retained.
*/
function isSensitiveField(type, name, autocomplete, placeholder, ariaLabel) {
	if (type === "password") return true;
	if (name && SENSITIVE_KEYWORDS.test(name)) return true;
	if (placeholder && SENSITIVE_KEYWORDS.test(placeholder)) return true;
	if (ariaLabel && SENSITIVE_KEYWORDS.test(ariaLabel)) return true;
	if (autocomplete && SENSITIVE_AUTOCOMPLETE.includes(autocomplete.toLowerCase())) return true;
	return false;
}
// packages/core/src/shadow/serializer.ts
function safeCssEscape(str) {
	if (typeof CSS !== "undefined" && typeof CSS.escape === "function") return CSS.escape(str);
	return str.replace(/([!"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function getElementSelector(el) {
	if (el.id) return `#${safeCssEscape(el.id)}`;
	const name = el.getAttribute("name");
	if (name) return `${el.tagName.toLowerCase()}[name="${safeCssEscape(name)}"]`;
	let path = el.tagName.toLowerCase();
	let parent = el.parentElement;
	let current = el;
	while (parent && parent !== document.body && parent !== document.documentElement) {
		const siblings = Array.from(parent.children).filter((c) => c.tagName === current.tagName);
		if (siblings.length > 1) {
			const idx = siblings.indexOf(current) + 1;
			path = `${parent.tagName.toLowerCase()} > ${current.tagName.toLowerCase()}:nth-of-type(${idx})`;
		} else path = `${parent.tagName.toLowerCase()} > ${current.tagName.toLowerCase()}`;
		current = parent;
		parent = parent.parentElement;
		if (path.length > 80) break;
	}
	return path;
}
function serializeShadowState(doc = document, win = window, observedScrollers) {
	const forms = [];
	const scrollContainers = [];
	doc.querySelectorAll("input, textarea, select, [contenteditable='true']").forEach((el) => {
		const tag = el.tagName.toLowerCase();
		const type = el.type?.toLowerCase() || tag;
		const name = el.getAttribute("name") || void 0;
		if (isSensitiveField(type, name, el.getAttribute("autocomplete") || void 0, el.getAttribute("placeholder") || void 0, el.getAttribute("aria-label") || void 0)) return;
		if (type === "hidden" || type === "button" || type === "submit" || type === "file") return;
		const selector = getElementSelector(el);
		if (tag === "input") {
			const input = el;
			if (type === "checkbox" || type === "radio") forms.push({
				selector,
				name,
				id: el.id || void 0,
				type,
				value: input.value,
				checked: input.checked
			});
			else if (input.value) forms.push({
				selector,
				name,
				id: el.id || void 0,
				type,
				value: input.value
			});
		} else if (tag === "textarea") {
			const textarea = el;
			if (textarea.value) forms.push({
				selector,
				name,
				id: el.id || void 0,
				type: "textarea",
				value: textarea.value
			});
		} else if (tag === "select") {
			const select = el;
			forms.push({
				selector,
				name,
				id: el.id || void 0,
				type: "select",
				value: select.value
			});
		} else if (el.getAttribute("contenteditable") === "true") {
			const html = el.innerHTML;
			if (html && html.trim().length > 0) forms.push({
				selector,
				id: el.id || void 0,
				type: "contenteditable",
				value: html
			});
		}
	});
	(observedScrollers ? Array.from(observedScrollers) : Array.from(doc.querySelectorAll("main, article, [role='main'], [style*='overflow'], [class*='overflow']"))).forEach((el) => {
		if (el.scrollTop > 5 || el.scrollLeft > 5) scrollContainers.push({
			selector: getElementSelector(el),
			scrollLeft: Math.round(el.scrollLeft),
			scrollTop: Math.round(el.scrollTop)
		});
	});
	let activeElement;
	const active = doc.activeElement;
	if (active && active !== doc.body && active !== doc.documentElement) {
		const selector = getElementSelector(active);
		let selectionStart;
		let selectionEnd;
		if ("selectionStart" in active && typeof active.selectionStart === "number") {
			selectionStart = active.selectionStart ?? void 0;
			selectionEnd = active.selectionEnd ?? void 0;
		}
		activeElement = {
			selector,
			selectionStart,
			selectionEnd
		};
	}
	return {
		url: win.location.href,
		title: doc.title,
		timestamp: Date.now(),
		windowScroll: {
			x: Math.round(win.scrollX || doc.documentElement.scrollLeft || 0),
			y: Math.round(win.scrollY || doc.documentElement.scrollTop || 0)
		},
		forms,
		scrollContainers,
		activeElement
	};
}
// packages/core/src/shadow/rehydrator.ts
function findShadowElement(form, doc) {
	if (form.id) {
		const el = doc.getElementById(form.id);
		if (el) return el;
	}
	if (form.name) try {
		const el = doc.querySelector(`[name="${safeCssEscape(form.name)}"]`);
		if (el) return el;
	} catch {}
	if (form.selector) try {
		const el = doc.querySelector(form.selector);
		if (el) return el;
	} catch {}
	return null;
}
function nativeSetValue(el, value) {
	try {
		const tag = el.tagName;
		const proto = tag === "TEXTAREA" ? HTMLTextAreaElement.prototype : tag === "SELECT" ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
		const desc = Object.getOwnPropertyDescriptor(proto, "value");
		if (desc?.set) desc.set.call(el, value);
		else el.value = value;
	} catch {
		try {
			el.value = value;
		} catch {}
	}
	if (el.value !== value) try {
		el.value = value;
	} catch {}
}
function dispatchInputEvents(el) {
	try {
		el.dispatchEvent(new Event("input", {
			bubbles: true,
			cancelable: true
		}));
		el.dispatchEvent(new Event("change", {
			bubbles: true,
			cancelable: true
		}));
	} catch {}
}
function stripTags(html) {
	return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
function normalizeText(value) {
	return (value || "").replace(/\s+/g, " ").trim();
}
function rehydrateShadowState(snapshot, doc = document, win = window) {
	if (!snapshot) return false;
	for (const form of snapshot.forms) {
		const el = findShadowElement(form, doc);
		if (!el) continue;
		if (form.type === "checkbox" || form.type === "radio") {
			const input = el;
			if (typeof form.checked === "boolean" && input.checked !== form.checked) {
				input.checked = form.checked;
				dispatchInputEvents(input);
			}
		} else if (form.type === "contenteditable") {
			if (form.value && typeof form.value === "string") {
				if (normalizeText(el.textContent || "") !== stripTags(form.value)) {
					el.innerHTML = form.value;
					dispatchInputEvents(el);
				}
			}
		} else if (form.type === "textarea" || form.type === "select" || el.tagName === "INPUT") {
			const input = el;
			if (form.value !== void 0 && String(input.value) !== String(form.value)) {
				nativeSetValue(input, String(form.value));
				dispatchInputEvents(input);
			}
		}
	}
	for (const sc of snapshot.scrollContainers) try {
		const el = doc.querySelector(sc.selector);
		if (el) {
			el.scrollLeft = sc.scrollLeft;
			el.scrollTop = sc.scrollTop;
		}
	} catch {}
	if (snapshot.windowScroll && (snapshot.windowScroll.x > 0 || snapshot.windowScroll.y > 0)) try {
		win.scrollTo({
			left: snapshot.windowScroll.x,
			top: snapshot.windowScroll.y,
			behavior: "instant"
		});
	} catch {}
	if (snapshot.activeElement) try {
		const el = findShadowElement({ selector: snapshot.activeElement.selector }, doc);
		if (el && typeof el.focus === "function") {
			el.focus();
			if ("setSelectionRange" in el && typeof snapshot.activeElement.selectionStart === "number" && typeof snapshot.activeElement.selectionEnd === "number") el.setSelectionRange(snapshot.activeElement.selectionStart, snapshot.activeElement.selectionEnd);
		}
	} catch {}
	return true;
}
function verifyShadowState(snapshot, doc = document) {
	const forms = Array.isArray(snapshot?.forms) ? snapshot.forms : [];
	const missing = [];
	let verified = 0;
	for (const form of forms) {
		const el = findShadowElement(form, doc);
		const label = String(form.name || form.id || form.selector || "field").slice(0, 120);
		if (!el) {
			missing.push(label);
			continue;
		}
		let ok = false;
		if (form.type === "checkbox" || form.type === "radio") ok = typeof form.checked !== "boolean" || el.checked === form.checked;
		else if (form.type === "contenteditable") {
			const expected = stripTags(String(form.value ?? ""));
			ok = normalizeText(el.textContent || "") === expected || el.innerHTML === form.value;
		} else ok = String(el.value) === String(form.value ?? "");
		if (ok) verified++;
		else missing.push(label);
	}
	return {
		total: forms.length,
		verified,
		missing: missing.slice(0, 50)
	};
}
var MAX_RESUME_VALUE_BYTES = 16384;
var SENSITIVE_STORAGE_KEY = /password|passcode|token|secret|csrf|jwt|bearer|cookie|cardnumber|cvv|cvc|ssn|one-time|otp/i;
function isSensitiveResumeKey(key) {
	return SENSITIVE_STORAGE_KEY.test(key);
}
function utf8Bytes(value) {
	if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(value).length;
	return value.length * 2;
}
function cleanJsonValue(value, depth = 0) {
	if (depth > 4) return void 0;
	if (value === null || typeof value === "boolean" || typeof value === "string") return typeof value === "string" ? value.slice(0, 2048) : value;
	if (typeof value === "number") return Number.isFinite(value) ? value : void 0;
	if (Array.isArray(value)) return value.slice(0, 64).map((item) => cleanJsonValue(item, depth + 1)).filter((item) => item !== void 0);
	if (typeof value === "object") {
		const out = {};
		for (const [key, entry] of Object.entries(value).slice(0, 64)) {
			if (isSensitiveResumeKey(key)) continue;
			const cleaned = cleanJsonValue(entry, depth + 1);
			if (cleaned !== void 0) out[key.slice(0, 128)] = cleaned;
		}
		return out;
	}
}
function sanitizeResumeState(raw) {
	if (!raw || typeof raw !== "object") return void 0;
	const candidate = raw;
	if (typeof candidate.url !== "string" || !candidate.url.trim()) return void 0;
	const storage = [];
	let totalBytes = 0;
	if (Array.isArray(candidate.sessionStorage)) for (const item of candidate.sessionStorage) {
		if (!item || typeof item !== "object") continue;
		const key = String(item.key ?? "");
		const value = String(item.value ?? "");
		if (!key || key.length > 256 || isSensitiveResumeKey(key)) continue;
		const bytes = utf8Bytes(key) + utf8Bytes(value);
		if (bytes > 16384 || totalBytes + bytes > 65536) continue;
		storage.push({
			key,
			value: value.slice(0, MAX_RESUME_VALUE_BYTES)
		});
		totalBytes += bytes;
		if (storage.length >= 200) break;
	}
	const media = [];
	if (Array.isArray(candidate.media)) for (const item of candidate.media) {
		if (!item || typeof item !== "object") continue;
		const entry = item;
		const index = Math.floor(Number(entry.index));
		const currentTime = Number(entry.currentTime);
		if (!Number.isFinite(index) || index < 0 || !Number.isFinite(currentTime) || currentTime < 0) continue;
		media.push({
			index,
			currentTime,
			paused: Boolean(entry.paused)
		});
		if (media.length >= 24) break;
	}
	const historyState = cleanJsonValue(candidate.historyState);
	return {
		version: 2,
		url: candidate.url.slice(0, 4096),
		sessionStorage: storage,
		...typeof candidate.windowName === "string" && candidate.windowName ? { windowName: candidate.windowName.slice(0, 256) } : {},
		...historyState !== void 0 ? { historyState } : {},
		media,
		capturedAt: typeof candidate.capturedAt === "number" && Number.isFinite(candidate.capturedAt) && candidate.capturedAt > 0 ? Math.floor(candidate.capturedAt) : Date.now()
	};
}
function validateResumeState(raw) {
	if (!raw || typeof raw !== "object") return false;
	const state = raw;
	if (state.version !== 2) return false;
	if (typeof state.url !== "string" || !state.url || state.url.length > 4096) return false;
	if (!Array.isArray(state.sessionStorage) || state.sessionStorage.length > 200) return false;
	if (!Array.isArray(state.media) || state.media.length > 24) return false;
	if (!Number.isFinite(state.capturedAt) || (state.capturedAt ?? 0) <= 0) return false;
	if (state.windowName !== void 0 && (typeof state.windowName !== "string" || state.windowName.length > 256)) return false;
	let total = 0;
	for (const entry of state.sessionStorage) {
		if (!entry || typeof entry.key !== "string" || typeof entry.value !== "string") return false;
		if (!entry.key || entry.key.length > 256 || isSensitiveResumeKey(entry.key)) return false;
		const bytes = utf8Bytes(entry.key) + utf8Bytes(entry.value);
		if (bytes > 16384) return false;
		total += bytes;
		if (total > 65536) return false;
	}
	for (const entry of state.media) {
		if (!entry || !Number.isFinite(entry.index) || entry.index < 0) return false;
		if (!Number.isFinite(entry.currentTime) || entry.currentTime < 0) return false;
	}
	return true;
}
// src/preload/continuity/mediaContinuity.ts
function initMediaContinuity() {
	let lastMediaSyncAt = 0;
	let lastRestoredUrl = "";
	let hasRestoredMedia = false;
	const isEligibleMedia = (media) => {
		if (!(media instanceof HTMLMediaElement)) return false;
		const dur = media.duration;
		return isFinite(dur) && dur > 15 && dur < 86400;
	};
	const getMediaStorageKey = () => {
		try {
			const url = new URL(window.location.href);
			url.searchParams.delete("t");
			return `apposition:last-media-time:${url.pathname}${url.search}`;
		} catch {
			return `apposition:last-media-time:${window.location.pathname}${window.location.search}`;
		}
	};
	const getStoredTime = () => {
		try {
			const key = getMediaStorageKey();
			const val = localStorage.getItem(key) || sessionStorage.getItem(key);
			return val ? parseFloat(val) : 0;
		} catch {
			return 0;
		}
	};
	const setStoredTime = (time) => {
		try {
			const key = getMediaStorageKey();
			if (time > 0) {
				localStorage.setItem(key, String(time));
				sessionStorage.setItem(key, String(time));
			} else {
				localStorage.removeItem(key);
				sessionStorage.removeItem(key);
			}
		} catch {}
	};
	const syncMediaTimestamp = (force = false) => {
		const now = Date.now();
		if (!force && now - lastMediaSyncAt < 3e3) return;
		lastMediaSyncAt = now;
		const mediaList = Array.from(document.querySelectorAll("video, audio"));
		const primary = mediaList.find((m) => !m.paused && isEligibleMedia(m)) || mediaList.find((m) => isEligibleMedia(m));
		if (primary && isFinite(primary.duration) && primary.duration > 0) {
			const t = primary.currentTime;
			const dur = primary.duration;
			if (t < 5 && !hasRestoredMedia) return;
			const isEnd = t >= dur - 5;
			const validTime = !isEnd && t >= 5 ? t : 0;
			if (isEnd) setStoredTime(0);
			else if (validTime > 0) setStoredTime(validTime);
			const payload = {
				currentTime: validTime,
				duration: dur,
				url: window.location.href
			};
			try {
				electron.ipcRenderer.sendToHost("pane.media-timestamp", payload);
			} catch {}
			try {
				electron.ipcRenderer.send("pane.media-timestamp", payload);
			} catch {}
		}
	};
	const tryRestoreMedia = () => {
		const currentHref = window.location.href;
		if (lastRestoredUrl !== currentHref) {
			lastRestoredUrl = currentHref;
			hasRestoredMedia = false;
		}
		if (hasRestoredMedia) return;
		if (/[?&#]t=\d+/.test(currentHref)) {
			hasRestoredMedia = true;
			return;
		}
		const savedTime = getStoredTime();
		if (savedTime < 5) return;
		if (window.location.hostname.includes("youtube.com")) {
			const moviePlayer = document.getElementById("movie_player") || window.moviePlayer;
			if (moviePlayer && typeof moviePlayer.seekTo === "function" && typeof moviePlayer.getCurrentTime === "function") {
				if (moviePlayer.getCurrentTime() < 3) try {
					moviePlayer.seekTo(savedTime, true);
					hasRestoredMedia = true;
					return;
				} catch {}
			}
		}
		const primary = Array.from(document.querySelectorAll("video, audio")).find((m) => isEligibleMedia(m));
		if (primary && primary.currentTime < 3 && isFinite(primary.duration)) {
			if (savedTime <= primary.duration - 5) try {
				primary.currentTime = savedTime;
				hasRestoredMedia = true;
			} catch {}
		}
	};
	window.addEventListener("yt-navigate-finish", () => {
		lastRestoredUrl = "";
		hasRestoredMedia = false;
		setTimeout(tryRestoreMedia, 500);
		setTimeout(tryRestoreMedia, 1500);
	});
	window.addEventListener("play", (e) => {
		if (e.target instanceof HTMLMediaElement) {
			electron.ipcRenderer.send("pane.media-playing", true);
			tryRestoreMedia();
			syncMediaTimestamp(true);
		}
	}, true);
	const handleMediaStop = (e) => {
		if (e.target instanceof HTMLMediaElement) {
			const anyPlaying = Array.from(document.querySelectorAll("video, audio")).some((m) => !m.paused && !m.ended && m.currentTime > 0 && !m.muted);
			electron.ipcRenderer.send("pane.media-playing", anyPlaying);
			syncMediaTimestamp(true);
		}
	};
	window.addEventListener("pause", handleMediaStop, true);
	window.addEventListener("ended", handleMediaStop, true);
	window.addEventListener("loadedmetadata", tryRestoreMedia, true);
	window.addEventListener("canplay", tryRestoreMedia, true);
	window.addEventListener("timeupdate", (e) => {
		if (e.target instanceof HTMLMediaElement && isEligibleMedia(e.target)) syncMediaTimestamp(false);
	}, {
		passive: true,
		capture: true
	});
	window.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "hidden") syncMediaTimestamp(true);
	});
	window.addEventListener("pagehide", () => syncMediaTimestamp(true));
	window.addEventListener("beforeunload", () => syncMediaTimestamp(true));
}
// src/preload/continuity/scrollContinuity.ts
function initScrollContinuity() {
	let lastScrollSyncAt = 0;
	let hasRestoredScroll = false;
	let lastRestoredUrl = "";
	const getScrollStorageKey = () => `apposition:last-scroll-y:${window.location.pathname}${window.location.search}`;
	const syncScrollPosition = (force = false) => {
		const now = Date.now();
		if (!force && now - lastScrollSyncAt < 2e3) return;
		lastScrollSyncAt = now;
		const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
		try {
			if (scrollY > 0) sessionStorage.setItem(getScrollStorageKey(), String(scrollY));
		} catch {}
		const payload = {
			scrollY,
			url: window.location.href
		};
		try {
			electron.ipcRenderer.sendToHost("pane.scroll-position", payload);
		} catch {}
		try {
			electron.ipcRenderer.send("pane.scroll-position", payload);
		} catch {}
	};
	const tryRestoreScroll = () => {
		const currentHref = window.location.href;
		if (lastRestoredUrl !== currentHref) {
			lastRestoredUrl = currentHref;
			hasRestoredScroll = false;
		}
		if (hasRestoredScroll) return;
		let savedScrollY = 0;
		try {
			const stored = sessionStorage.getItem(getScrollStorageKey());
			if (stored) savedScrollY = parseFloat(stored);
		} catch {}
		if (savedScrollY > 10) {
			window.scrollTo({
				top: savedScrollY,
				behavior: "instant"
			});
			hasRestoredScroll = true;
			setTimeout(() => {
				if (window.scrollY < 10) window.scrollTo({
					top: savedScrollY,
					behavior: "instant"
				});
			}, 300);
		}
	};
	window.addEventListener("scroll", () => syncScrollPosition(false), { passive: true });
	window.addEventListener("DOMContentLoaded", tryRestoreScroll);
	window.addEventListener("load", tryRestoreScroll);
	window.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "hidden") syncScrollPosition(true);
	});
	window.addEventListener("pagehide", () => syncScrollPosition(true));
	window.addEventListener("beforeunload", () => syncScrollPosition(true));
}
// src/preload/continuity/mediaSensor.ts
var lastReportedState = null;
var reportTimer = null;
var activeAudioContexts = 0;
var activePeerConnections = 0;
var activeStreamTracks = 0;
function evaluateMediaStatus() {
	try {
		const mediaElements = Array.from(document.querySelectorAll("video, audio"));
		const hasMedia = mediaElements.length > 0;
		const mediaPlaying = mediaElements.some((m) => !m.paused && !m.ended && m.readyState > 1);
		const mediaAudible = mediaElements.some((m) => !m.paused && !m.ended && !m.muted && m.volume > .01);
		return {
			isPlaying: hasMedia ? mediaPlaying : activeAudioContexts > 0,
			isAudible: hasMedia ? mediaAudible : activeAudioContexts > 0,
			hasLiveStream: mediaElements.some((m) => !m.paused && (!isFinite(m.duration) || m.duration <= 0 || m.duration > 86400)),
			hasWebRtc: activePeerConnections > 0 || activeStreamTracks > 0
		};
	} catch {
		return {
			isPlaying: false,
			isAudible: false,
			hasLiveStream: false,
			hasWebRtc: false
		};
	}
}
function getMediaActivitySnapshot() {
	return evaluateMediaStatus();
}
function scheduleReport(immediate = false) {
	const checkAndEmit = () => {
		reportTimer = null;
		const current = evaluateMediaStatus();
		if (!lastReportedState || lastReportedState.isPlaying !== current.isPlaying || lastReportedState.isAudible !== current.isAudible || lastReportedState.hasLiveStream !== current.hasLiveStream || lastReportedState.hasWebRtc !== current.hasWebRtc) {
			lastReportedState = current;
			try {
				electron.ipcRenderer.send("pane.dynamic-media-status", current);
			} catch {}
		}
	};
	if (immediate) {
		if (reportTimer) clearTimeout(reportTimer);
		checkAndEmit();
	} else if (!reportTimer) reportTimer = setTimeout(checkAndEmit, 200);
}
function initMediaSensor() {
	if (typeof window === "undefined") return;
	if (window.self !== window.top) return;
	const immediateEvents = [
		"play",
		"playing",
		"pause",
		"ended",
		"volumechange"
	];
	const throttledEvents = ["waiting", "canplay"];
	immediateEvents.forEach((ev) => {
		window.addEventListener(ev, () => scheduleReport(true), true);
	});
	throttledEvents.forEach((ev) => {
		window.addEventListener(ev, () => scheduleReport(false), true);
	});
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (AudioCtx && AudioCtx.prototype) {
			const origResume = AudioCtx.prototype.resume;
			const origSuspend = AudioCtx.prototype.suspend;
			const origClose = AudioCtx.prototype.close;
			AudioCtx.prototype.resume = function() {
				if (this.state !== "running") {
					activeAudioContexts = Math.max(1, activeAudioContexts + 1);
					scheduleReport(true);
				}
				return origResume.call(this);
			};
			AudioCtx.prototype.suspend = function() {
				activeAudioContexts = Math.max(0, activeAudioContexts - 1);
				scheduleReport(false);
				return origSuspend.call(this);
			};
			AudioCtx.prototype.close = function() {
				activeAudioContexts = Math.max(0, activeAudioContexts - 1);
				scheduleReport(false);
				return origClose.call(this);
			};
		}
	} catch {}
	try {
		const OrigPeerConn = window.RTCPeerConnection || window.webkitRTCPeerConnection;
		if (OrigPeerConn) {
			const PatchedPeerConn = function(...args) {
				const pc = new OrigPeerConn(...args);
				activePeerConnections++;
				scheduleReport(true);
				pc.addEventListener("connectionstatechange", () => {
					if (pc.connectionState === "closed" || pc.connectionState === "failed") {
						activePeerConnections = Math.max(0, activePeerConnections - 1);
						scheduleReport(true);
					}
				});
				return pc;
			};
			PatchedPeerConn.prototype = OrigPeerConn.prototype;
			const origClose = OrigPeerConn.prototype.close;
			OrigPeerConn.prototype.close = function() {
				activePeerConnections = Math.max(0, activePeerConnections - 1);
				scheduleReport(true);
				return origClose.call(this);
			};
			window.RTCPeerConnection = PatchedPeerConn;
			if (window.webkitRTCPeerConnection) window.webkitRTCPeerConnection = PatchedPeerConn;
		}
	} catch {}
	try {
		const md = navigator?.mediaDevices;
		if (md) {
			const trackStream = (stream) => {
				stream.getTracks().forEach((track) => {
					activeStreamTracks++;
					scheduleReport(true);
					track.addEventListener("ended", () => {
						activeStreamTracks = Math.max(0, activeStreamTracks - 1);
						scheduleReport(true);
					}, { once: true });
				});
			};
			if (md.getUserMedia) {
				const origGUM = md.getUserMedia.bind(md);
				md.getUserMedia = async (...args) => {
					const stream = await origGUM(...args);
					trackStream(stream);
					return stream;
				};
			}
			if (md.getDisplayMedia) {
				const origGDM = md.getDisplayMedia.bind(md);
				md.getDisplayMedia = async (...args) => {
					const stream = await origGDM(...args);
					trackStream(stream);
					return stream;
				};
			}
		}
	} catch {}
	scheduleReport(true);
}
// src/preload/manifestHarvester.ts
function initManifestHarvester() {
	try {
		const harvest = () => {
			const url = window.location.href;
			if (!url || !url.startsWith("http")) return;
			let iconUrl = "";
			const appleIcon = document.querySelector("link[rel=\"apple-touch-icon\"], link[rel=\"apple-touch-icon-precomposed\"]");
			if (appleIcon?.href) iconUrl = appleIcon.href;
			else {
				const icon = document.querySelector("link[rel=\"icon\"][sizes=\"192x192\"], link[rel=\"icon\"][sizes=\"512x512\"], link[rel=\"icon\"]");
				if (icon?.href) iconUrl = icon.href;
			}
			const ogImage = document.querySelector("meta[property=\"og:image\"]");
			if (!iconUrl && ogImage?.content) iconUrl = ogImage.content;
			const themeColor = document.querySelector("meta[name=\"theme-color\"]")?.content;
			const title = document.querySelector("meta[property=\"og:site_name\"]")?.content || document.title;
			electron.ipcRenderer.send("pane.manifest-harvested", {
				url,
				title,
				iconUrl,
				themeColor
			});
		};
		if (document.readyState === "complete" || document.readyState === "interactive") setTimeout(harvest, 1500);
		else window.addEventListener("DOMContentLoaded", () => {
			setTimeout(harvest, 1500);
		});
	} catch (err) {}
}
// src/preload/identityHarvester.ts
var EMAIL_REGEX = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/;
function extractGoogleIdentity() {
	const host = window.location.hostname.toLowerCase();
	if (!host.includes("google.") && !host.includes("youtube.com")) return null;
	let email;
	let displayName;
	let avatarUrl;
	try {
		const globals = window.GLOBALS;
		if (Array.isArray(globals)) {
			for (const item of globals) if (typeof item === "string") {
				const m = item.match(EMAIL_REGEX);
				if (m && !m[1].endsWith("@google.com")) {
					email = m[1];
					break;
				}
			}
		}
	} catch {}
	if (!email && host.includes("youtube.com")) try {
		const ytcfg = window.ytcfg;
		if (ytcfg && typeof ytcfg.get === "function") {
			const u = ytcfg.get("USER_DISPLAY_NAME") || ytcfg.get("LOGGED_IN_USER");
			if (typeof u === "string" && u.trim()) displayName = u.trim();
		}
		const handleEl = document.querySelector("#channel-handle, ytd-channel-name #text");
		if (handleEl?.textContent?.trim()) {
			const t = handleEl.textContent.trim();
			if (t.startsWith("@")) displayName = t;
		}
	} catch {}
	if (!email) {
		const el = document.querySelector("a[aria-label*=\"@\"], div[aria-label*=\"@\"], a[href*=\"SignOutOptions\"], [data-email], #profileIdentifier, div[data-profile-identifier]");
		if (el) {
			const m = (el.getAttribute("data-email") || el.getAttribute("aria-label") || el.innerText || el.getAttribute("title") || "").match(EMAIL_REGEX);
			if (m && !m[1].endsWith("@google.com")) email = m[1];
		}
	}
	if (!email) {
		const input = document.querySelector("input[type=\"email\"]");
		if (input && input.value && EMAIL_REGEX.test(input.value)) email = input.value.trim();
	}
	const avatarEl = document.querySelector("a[href*=\"SignOutOptions\"] img, img.gb_k, button#avatar-btn img, img[alt*=\"Google Account\"]");
	if (avatarEl?.src) avatarUrl = avatarEl.src;
	if (email || displayName) return {
		providerId: "google",
		email,
		displayName: displayName || email,
		avatarUrl
	};
	return null;
}
function extractGithubIdentity() {
	if (!window.location.hostname.includes("github.com")) return null;
	const meta = document.querySelector("meta[name=\"user-login\"]")?.getAttribute("content") || document.querySelector("meta[name=\"octolytics-actor-login\"]")?.getAttribute("content");
	if (meta && meta.trim()) {
		const handle = `@${meta.trim().replace(/^@/, "")}`;
		const avatar = document.querySelector("img.avatar-user")?.src;
		return {
			providerId: "github",
			handle,
			email: handle,
			displayName: meta.trim(),
			avatarUrl: avatar
		};
	}
	return null;
}
function extractMicrosoftIdentity() {
	const host = window.location.hostname.toLowerCase();
	if (!host.includes("microsoft") && !host.includes("live.com") && !host.includes("office.com")) return null;
	try {
		for (let i = 0; i < localStorage.length; i++) {
			const k = localStorage.key(i) || "";
			if (k.includes("msal") || k.includes("account")) {
				const m = (localStorage.getItem(k) || "").match(EMAIL_REGEX);
				if (m) return {
					providerId: "microsoft",
					email: m[1],
					displayName: m[1]
				};
			}
		}
	} catch {}
	const el = document.querySelector("#mectrl_currentAccount_secondary, [data-test-id=\"user-email\"]");
	if (el) {
		const m = (el.textContent || "").match(EMAIL_REGEX);
		if (m) return {
			providerId: "microsoft",
			email: m[1],
			displayName: m[1]
		};
	}
	return null;
}
function extractGenericIdentity() {
	return extractGoogleIdentity() || extractGithubIdentity() || extractMicrosoftIdentity();
}
function initIdentityHarvester() {
	try {
		let lastDispatched = "";
		const scanAndDispatch = () => {
			const identity = extractGenericIdentity();
			if (!identity) return;
			const key = `${identity.providerId}:${identity.email || ""}:${identity.handle || ""}`;
			if (key === lastDispatched) return;
			lastDispatched = key;
			electron.ipcRenderer.send("pane.identity-harvested", identity);
		};
		if (document.readyState === "complete" || document.readyState === "interactive") setTimeout(scanAndDispatch, 1e3);
		else window.addEventListener("DOMContentLoaded", () => setTimeout(scanAndDispatch, 1e3), { once: true });
		window.addEventListener("load", () => setTimeout(scanAndDispatch, 1500), { once: true });
	} catch {}
}
// src/preload/semanticTitleHarvester.ts
/**
* In-Guest Semantic DOM Title Harvester
* Probes the live rendered guest DOM for high-signal active view labels,
* active navigation anchors, and document/canvas title inputs when
* standard document.title is silent, delayed, or generic.
*/
var GENERIC_NOISE = /* @__PURE__ */ new Set([
	"home",
	"dashboard",
	"overview",
	"welcome",
	"log in",
	"login",
	"sign in",
	"signin",
	"sign up",
	"signup",
	"app",
	"menu",
	"navigation",
	"back",
	"cancel",
	"search",
	"loading",
	"untitled",
	"new tab"
]);
function cleanCandidate(text) {
	if (!text) return "";
	const collapsed = text.replace(/^\s*(\(\d+[\d,.]*\)|\[\d+[\d,.]*\]|[•*🔴])\s*/, "").replace(/\s+/g, " ").trim();
	if (collapsed.length < 2 || collapsed.length > 70) return "";
	if (GENERIC_NOISE.has(collapsed.toLowerCase())) return "";
	if (/^\d+$/.test(collapsed)) return "";
	if (/^[a-f0-9-]{8,}$/i.test(collapsed)) return "";
	return collapsed;
}
function probeActiveNavigation() {
	for (const sel of [
		"nav [aria-current=\"page\"]",
		"aside [aria-current=\"page\"]",
		"[role=\"navigation\"] [aria-current=\"page\"]",
		"[aria-current=\"page\"]",
		"[aria-current=\"location\"]",
		"nav [aria-selected=\"true\"]",
		"aside [aria-selected=\"true\"]",
		"[role=\"tree\"] [aria-selected=\"true\"]",
		"aside [class*=\"selected\"]",
		"aside [class*=\"active\"]",
		"nav [class*=\"selected\"]",
		"nav [class*=\"active\"]",
		"[class*=\"sidebar\"] [class*=\"selected\"]",
		"[class*=\"sidebar\"] [class*=\"active\"]"
	]) {
		const el = document.querySelector(sel);
		if (el) {
			const text = cleanCandidate(el.innerText || el.textContent || "");
			if (text && text.length >= 2 && text.length <= 40) return text;
		}
	}
	return "";
}
function probeDocumentTitleInput() {
	for (const sel of [
		"#docs-title-widget input",
		"input[aria-label*=\"Document title\" i]",
		"input[aria-label*=\"Board title\" i]",
		"input[aria-label*=\"Board name\" i]",
		"input[aria-label*=\"File name\" i]",
		"input[data-testid*=\"title\" i]",
		"input[data-testid*=\"board-title\" i]",
		"input[data-testid*=\"file-title\" i]",
		"[contenteditable][role=\"heading\"]",
		"h1[contenteditable=\"true\"]",
		"[data-content-editable-leaf=\"true\"]"
	]) {
		const el = document.querySelector(sel);
		if (el) {
			const text = cleanCandidate(el instanceof HTMLInputElement ? el.value : el.innerText || el.textContent || "");
			if (text) return text;
		}
	}
	return "";
}
function probeHeading() {
	for (const sel of [
		"h1:not([aria-hidden=\"true\"])",
		"[role=\"heading\"][aria-level=\"1\"]:not([aria-hidden=\"true\"])",
		"h2.hP",
		"[data-testid=\"issue-title\"]"
	]) {
		const el = document.querySelector(sel);
		if (el) {
			const text = cleanCandidate(el.innerText || el.textContent || "");
			if (text) return text;
		}
	}
	return "";
}
function harvestSemanticTitle() {
	try {
		const docTitle = probeDocumentTitleInput();
		if (docTitle) return docTitle;
		const navItem = probeActiveNavigation();
		if (navItem) return navItem;
		const heading = probeHeading();
		if (heading) return heading;
		const docTitleEl = cleanCandidate(document.title);
		if (docTitleEl) return docTitleEl;
	} catch {}
	return "";
}
function initSemanticTitleHarvester() {
	try {
		let lastDispatched = "";
		const scanAndDispatch = () => {
			const title = harvestSemanticTitle();
			if (!title || title === lastDispatched) return;
			lastDispatched = title;
			electron.ipcRenderer.send("pane.semantic-title", {
				title,
				confidence: 1
			});
		};
		if (document.readyState === "complete" || document.readyState === "interactive") {
			setTimeout(scanAndDispatch, 600);
			setTimeout(scanAndDispatch, 1800);
		} else {
			window.addEventListener("DOMContentLoaded", () => setTimeout(scanAndDispatch, 600), { once: true });
			window.addEventListener("load", () => setTimeout(scanAndDispatch, 1500), { once: true });
		}
		let debounceTimer = null;
		const observer = new MutationObserver(() => {
			if (debounceTimer) clearTimeout(debounceTimer);
			debounceTimer = setTimeout(scanAndDispatch, 400);
		});
		const titleEl = document.querySelector("title");
		if (titleEl) observer.observe(titleEl, {
			childList: true,
			characterData: true
		});
		else if (document.head) observer.observe(document.head, { childList: true });
		window.addEventListener("popstate", () => setTimeout(scanAndDispatch, 400), { passive: true });
		window.addEventListener("hashchange", () => setTimeout(scanAndDispatch, 400), { passive: true });
	} catch {}
}
// src/preload/paneContextMenuProbe.ts
var APP_MENU_SELECTORS = [
	":popover-open",
	"dialog[open]",
	"[role='menu']",
	"[role='listbox']",
	"[role='dialog']",
	"[data-radix-popper-content-wrapper]",
	".goog-menu",
	".docs-material-menu",
	".monaco-menu-container",
	".ytp-contextmenu",
	".ytp-popup",
	".vjs-contextmenu",
	".figma-menu",
	".context-menu",
	".contextMenu",
	".dropdown-menu",
	"[data-menu-container]"
].join(",");
function isAnyMenuVisible() {
	try {
		const list = document.querySelectorAll(APP_MENU_SELECTORS);
		for (let i = 0; i < list.length; i++) {
			const el = list[i];
			if (typeof el.checkVisibility === "function" ? el.checkVisibility() : el.offsetParent !== null || el.offsetWidth > 0) return true;
		}
	} catch {}
	return false;
}
var probeInstalled = false;
function initPaneContextMenuProbe() {
	if (probeInstalled) return;
	probeInstalled = true;
	window.addEventListener("contextmenu", (ev) => {
		const shiftKey = ev.shiftKey;
		const path = typeof ev.composedPath === "function" ? ev.composedPath() : [];
		const target = path[0] || ev.target;
		let linkEl = null;
		let imgEl = null;
		let isVideoOrPlayer = false;
		let isCanvas = false;
		let isAppSurface = false;
		let isEditable = false;
		let clickedInsideMenu = false;
		for (const node of path) {
			if (!(node instanceof HTMLElement || node instanceof SVGElement)) continue;
			if (!linkEl && node instanceof HTMLAnchorElement && node.href) linkEl = node;
			if (!imgEl && node instanceof HTMLImageElement && node.src) imgEl = node;
			if (!isVideoOrPlayer && (node instanceof HTMLVideoElement || node instanceof HTMLAudioElement || node.matches?.("video, audio, .html5-video-player, ytd-player, .ytp-player-content, .ytp-cued-thumbnail-overlay, [data-player], .vjs-tech, .plyr"))) isVideoOrPlayer = true;
			if (!isCanvas && (node instanceof HTMLCanvasElement || node.matches?.("canvas, .figma-canvas, [data-canvas]"))) isCanvas = true;
			if (!isAppSurface && node.matches?.("[role='application'], .docs-editor, .kix-appview, .kix-canvas-tile-content, .monaco-editor, [data-lexical-editor], .notion-page-content")) isAppSurface = true;
			if (!clickedInsideMenu && node.matches?.("[role='menu'], [role='menuitem'], .ytp-contextmenu, .ytp-popup, .figma-menu, .context-menu, .dropdown-menu, dialog[open]")) clickedInsideMenu = true;
			if (!isEditable && node instanceof HTMLElement && (node.isContentEditable || node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement)) isEditable = true;
		}
		const selection = window.getSelection()?.toString().trim() || "";
		const menuAlreadyOpen = clickedInsideMenu || isAnyMenuVisible();
		queueMicrotask(() => {
			const isPrevented = ev.defaultPrevented;
			if (shiftKey) {
				electron.ipcRenderer.send("guest:context-probe", {
					classification: "FORCE_OVERRIDE",
					linkURL: linkEl?.href || "",
					srcURL: imgEl?.src || "",
					selectionText: selection,
					targetTag: target?.tagName || "",
					isCanvas,
					isVideoOrPlayer,
					isAppSurface,
					isEditable
				});
				return;
			}
			const menuNowOpen = isAnyMenuVisible();
			const hasActiveMenu = menuAlreadyOpen || menuNowOpen;
			const classification = isCanvas || isVideoOrPlayer || isAppSurface || hasActiveMenu || isPrevented ? "APP_ACTIVE" : "STANDARD";
			electron.ipcRenderer.send("guest:context-probe", {
				classification,
				linkURL: linkEl?.href || "",
				srcURL: imgEl?.src || "",
				selectionText: selection,
				targetTag: target?.tagName || "",
				isCanvas,
				isVideoOrPlayer,
				isAppSurface,
				hasAriaMenu: hasActiveMenu,
				isMenuAlreadyOpen: menuAlreadyOpen,
				isEditable
			});
		});
	}, {
		capture: true,
		passive: false
	});
}
// src/preload/paneLinkIntentProbe.ts
function resolveAnchor(e) {
	const target = e.target;
	if (!target) return null;
	const directAnchor = target.closest?.("a[href]");
	if (directAnchor?.href) return directAnchor;
	if (typeof e.composedPath === "function") {
		const path = e.composedPath();
		for (const node of path) if (node?.tagName === "A" && node?.href) return node;
	}
	return null;
}
function isValidWebUrl(href) {
	if (!href) return false;
	const lower = href.trim().toLowerCase();
	if (lower.startsWith("javascript:") || lower === "#" || lower.startsWith("about:blank") || lower.startsWith("data:") || lower.startsWith("file:") || lower.startsWith("blob:")) return false;
	const currentBase = window.location.href.split("#")[0];
	if (href.startsWith(currentBase + "#")) return false;
	return true;
}
function initPaneLinkIntentProbe() {
	const handlePointerIntent = (e) => {
		const isModifierLeftClick = e.button === 0 && (e.ctrlKey || e.metaKey);
		const isMiddleClick = e.button === 1;
		if (!isModifierLeftClick && !isMiddleClick) return;
		const anchor = resolveAnchor(e);
		if (!anchor || !isValidWebUrl(anchor.href)) return;
		e.preventDefault();
		e.stopPropagation();
		e.stopImmediatePropagation();
		electron.ipcRenderer.send("pane:link-intent", {
			url: anchor.href,
			isBackground: !e.shiftKey,
			disposition: "split-or-tab"
		});
	};
	window.addEventListener("click", handlePointerIntent, {
		capture: true,
		passive: false
	});
	window.addEventListener("auxclick", handlePointerIntent, {
		capture: true,
		passive: false
	});
}
// src/preload/continuity/shadowStateVault.ts
function initShadowStateVault() {
	let hasRestored = false;
	let saveTimer = null;
	const scrolledElements = /* @__PURE__ */ new Set();
	window.addEventListener("scroll", (e) => {
		const target = e.target;
		if (target && target instanceof HTMLElement && target !== document.body && target !== document.documentElement) scrolledElements.add(target);
	}, {
		passive: true,
		capture: true
	});
	const saveCurrentShadowState = () => {
		try {
			const snapshot = serializeShadowState(document, window, scrolledElements);
			electron.ipcRenderer.send("vault:save-shadow-state", snapshot);
		} catch {}
	};
	const debouncedSave = () => {
		if (saveTimer) clearTimeout(saveTimer);
		saveTimer = setTimeout(() => {
			saveTimer = null;
			saveCurrentShadowState();
		}, 1e3);
	};
	const tryRestoreShadowState = async () => {
		if (hasRestored) return;
		try {
			const snapshot = await electron.ipcRenderer.invoke("vault:get-shadow-state");
			if (snapshot && snapshot.url === window.location.href) {
				rehydrateShadowState(snapshot, document, window);
				hasRestored = true;
			}
		} catch {}
	};
	window.addEventListener("input", debouncedSave, { passive: true });
	window.addEventListener("change", debouncedSave, { passive: true });
	window.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "hidden") saveCurrentShadowState();
	});
	window.addEventListener("pagehide", saveCurrentShadowState);
	window.addEventListener("beforeunload", saveCurrentShadowState);
	if (document.readyState === "complete" || document.readyState === "interactive") tryRestoreShadowState();
	else {
		window.addEventListener("DOMContentLoaded", tryRestoreShadowState, { once: true });
		window.addEventListener("load", tryRestoreShadowState, { once: true });
	}
	electron.ipcRenderer.on("vault:capture-state", (_event, replyChannel) => {
		try {
			const snapshot = serializeShadowState(document, window);
			electron.ipcRenderer.send(replyChannel || "vault:capture-state-reply", snapshot);
		} catch {}
	});
}
// src/preload/continuity/sleepTrackerSource.ts
var TRACKER_SOURCE = `(function(){
  if (window.__apSleepTracker) return;
  window.__apSleepTracker = true;
  var now = function(){ return Date.now(); };
  var net = { req: 0, sock: 0, up: 0, msgs: [], bgEvents: 0, lastBg: 0, hiddenAt: 0, title: 0, favicon: 0, notif: 0, beforeUnload: false };
  function emit() {
    try { document.documentElement.setAttribute("data-ap-sleep-net", JSON.stringify(net)); } catch (e) {}
  }
  function bg() {
    try { if (document.visibilityState === "hidden") { net.bgEvents++; net.lastBg = now(); emit(); } } catch (e) {}
  }
  function prune() {
    var cutoff = now() - 60000;
    while (net.msgs.length && net.msgs[0] < cutoff) net.msgs.shift();
  }
  function markMsg() { net.msgs.push(now()); prune(); bg(); }
  emit();
  try {
    var origFetch = window.fetch;
    if (origFetch) {
      window.fetch = function(input, init) {
        var isForm = false;
        try { isForm = !!(init && init.body && Object.prototype.toString.call(init.body) === "[object FormData]"); } catch (e) {}
        net.req++; if (isForm) net.up++; emit();
        var done = function() { net.req = Math.max(0, net.req - 1); if (isForm) net.up = Math.max(0, net.up - 1); emit(); };
        try {
          return origFetch.apply(this, arguments).then(function(r) { done(); return r; }, function(e) { done(); throw e; });
        } catch (e) { done(); throw e; }
      };
    }
  } catch (e) {}
  try {
    var origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function(body) {
      var isForm = false;
      try { isForm = !!(body && Object.prototype.toString.call(body) === "[object FormData]"); } catch (e) {}
      net.req++; if (isForm) net.up++; emit();
      var done = function() { net.req = Math.max(0, net.req - 1); if (isForm) net.up = Math.max(0, net.up - 1); emit(); };
      this.addEventListener("loadend", done, { once: true });
      try { return origSend.call(this, body); } catch (e) { done(); throw e; }
    };
  } catch (e) {}
  try {
    var OrigWS = window.WebSocket;
    if (OrigWS) {
      var WrappedWS = function(url, protocols) {
        var ws = protocols === undefined ? new OrigWS(url) : new OrigWS(url, protocols);
        net.sock++; emit();
        try { ws.addEventListener("message", markMsg); } catch (e) {}
        ws.addEventListener("close", function() { net.sock = Math.max(0, net.sock - 1); emit(); });
        return ws;
      };
      WrappedWS.prototype = OrigWS.prototype;
      ["CONNECTING", "OPEN", "CLOSING", "CLOSED"].forEach(function(k) { WrappedWS[k] = OrigWS[k]; });
      window.WebSocket = WrappedWS;
    }
  } catch (e) {}
  try {
    var OrigES = window.EventSource;
    if (OrigES) {
      var WrappedES = function(url, config) {
        var es = new OrigES(url, config);
        net.sock++; emit();
        try { es.addEventListener("message", markMsg); } catch (e) {}
        var origClose = es.close;
        es.close = function() { net.sock = Math.max(0, net.sock - 1); emit(); return origClose.call(es); };
        return es;
      };
      WrappedES.prototype = OrigES.prototype;
      window.EventSource = WrappedES;
    }
  } catch (e) {}
  try {
    var origAdd = window.addEventListener;
    window.addEventListener = function(type, listener, opts) {
      if (type === "beforeunload") net.beforeUnload = true;
      if (type === "visibilitychange") {
        try {
          if (document.visibilityState === "hidden") { net.hiddenAt = now(); net.bgEvents = 0; }
          else { net.hiddenAt = 0; }
          emit();
        } catch (e) {}
      }
      return origAdd.call(this, type, listener, opts);
    };
  } catch (e) {}
  try {
    var OrigNotification = window.Notification;
    if (OrigNotification) {
      var WrappedNotification = function() {
        net.notif++; bg();
        var args = arguments;
        var self = this;
        if (new.target) return new (Function.prototype.bind.apply(OrigNotification, [null].concat(Array.prototype.slice.call(args))))();
        return OrigNotification.apply(self, args);
      };
      WrappedNotification.prototype = OrigNotification.prototype;
      WrappedNotification.permission = OrigNotification.permission;
      WrappedNotification.requestPermission = function() { return OrigNotification.requestPermission.apply(OrigNotification, arguments); };
      window.Notification = WrappedNotification;
    }
  } catch (e) {}
  try {
    var mo = new MutationObserver(function(records) {
      for (var i = 0; i < records.length; i++) {
        var target = records[i].target;
        if (!target) continue;
        if (target.nodeName === "TITLE" || (target.parentElement && target.parentElement.nodeName === "TITLE")) { net.title++; bg(); }
        else if (target.nodeName === "LINK" && /icon/i.test(target.getAttribute("rel") || "")) { net.favicon++; bg(); }
      }
    });
    mo.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["href", "rel"] });
  } catch (e) {}
  setInterval(function() { prune(); emit(); }, 1000);
})();`;
// src/preload/continuity/sleepInspect.ts
var trackerInstalled = false;
var dirtyEditables = /* @__PURE__ */ new WeakSet();
var trackedEditables = /* @__PURE__ */ new Set();
function installSleepTracker() {
	if (trackerInstalled) return;
	trackerInstalled = true;
	try {
		electron.webFrame.executeJavaScript(TRACKER_SOURCE).catch(() => {});
	} catch {}
}
function emptyNet() {
	return {
		activeRequests: 0,
		openSockets: 0,
		uploads: 0,
		socketMessagesPerMin: 0,
		backgroundMs: 0,
		backgroundEvents: 0,
		lastBackgroundActivityMs: -1,
		titleChanges: 0,
		faviconChanges: 0,
		notificationCount: 0
	};
}
function readTrackedNet() {
	try {
		const raw = document.documentElement.getAttribute("data-ap-sleep-net");
		if (!raw) return emptyNet();
		const parsed = JSON.parse(raw);
		const msgs = Array.isArray(parsed.msgs) ? parsed.msgs : [];
		const cutoff = Date.now() - 6e4;
		const hiddenAt = Number(parsed.hiddenAt) || 0;
		const lastBg = Number(parsed.lastBg) || 0;
		return {
			activeRequests: Math.max(0, Number(parsed.req) || 0),
			openSockets: Math.max(0, Number(parsed.sock) || 0),
			uploads: Math.max(0, Number(parsed.up) || 0),
			socketMessagesPerMin: msgs.filter((at) => typeof at === "number" && at >= cutoff).length,
			backgroundMs: hiddenAt > 0 ? Math.max(0, Date.now() - hiddenAt) : 0,
			backgroundEvents: Math.max(0, Number(parsed.bgEvents) || 0),
			lastBackgroundActivityMs: lastBg > 0 ? Math.max(0, Date.now() - lastBg) : -1,
			titleChanges: Math.max(0, Number(parsed.title) || 0),
			faviconChanges: Math.max(0, Number(parsed.favicon) || 0),
			notificationCount: Math.max(0, Number(parsed.notif) || 0)
		};
	} catch {
		return emptyNet();
	}
}
function isEditable(el) {
	if (!el) return false;
	const tag = el.tagName;
	if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
	if (el.getAttribute("contenteditable") === "true") return true;
	return Boolean(el.closest?.("[contenteditable='true']"));
}
function recordEditableInput(event) {
	try {
		const path = typeof event.composedPath === "function" ? event.composedPath() : [event.target];
		for (const node of path) if (node instanceof Element && (node.getAttribute("contenteditable") === "true" || node.closest?.("[contenteditable='true']"))) {
			const editable = node.getAttribute("contenteditable") === "true" ? node : node.closest("[contenteditable='true']");
			if (editable) {
				dirtyEditables.add(editable);
				trackedEditables.add(editable);
			}
			break;
		}
	} catch {}
}
function countDirtyFields() {
	let dirty = 0;
	document.querySelectorAll("input, textarea, select").forEach((el) => {
		const type = el.type?.toLowerCase();
		if (type === "hidden" || type === "button" || type === "submit" || type === "reset" || type === "image") return;
		if (type === "checkbox" || type === "radio") {
			if (el.checked !== el.defaultChecked) dirty++;
			return;
		}
		if (el.tagName === "SELECT") {
			const select = el;
			const def = Array.from(select.options).find((o) => o.defaultSelected)?.value ?? select.options[0]?.value ?? "";
			if (select.value !== def) dirty++;
			return;
		}
		if (el.value !== el.defaultValue) dirty++;
	});
	for (const el of trackedEditables) {
		if (!el.isConnected) {
			trackedEditables.delete(el);
			continue;
		}
		if (dirtyEditables.has(el) && (el.textContent || "").trim().length > 0) dirty++;
	}
	return dirty;
}
function hasPendingFile() {
	const inputs = document.querySelectorAll("input[type='file']");
	for (const input of Array.from(inputs)) if (input.files && input.files.length > 0) return true;
	return false;
}
function collectProbeSignals(lastInputAt) {
	const netNow = readTrackedNet();
	const media = getMediaActivitySnapshot();
	return {
		url: window.location.href,
		dirtyFields: countDirtyFields(),
		focusedEditable: isEditable(document.activeElement),
		fileInputPending: hasPendingFile(),
		activeRequests: netNow.activeRequests,
		openSockets: netNow.openSockets,
		uploads: netNow.uploads,
		downloads: 0,
		audible: media.isAudible,
		inCall: media.hasWebRtc,
		recentInputMs: lastInputAt > 0 ? Math.max(0, Date.now() - lastInputAt) : -1,
		unresponsive: false,
		socketMessagesPerMin: netNow.socketMessagesPerMin,
		backgroundMs: netNow.backgroundMs,
		backgroundEvents: netNow.backgroundEvents,
		lastBackgroundActivityMs: netNow.lastBackgroundActivityMs,
		beforeUnloadPending: false,
		titleChanges: netNow.titleChanges,
		faviconChanges: netNow.faviconChanges,
		notificationCount: netNow.notificationCount
	};
}
// src/preload/continuity/sleepAgent.ts
var lastInputAt = 0;
function initSleepAgent() {
	installSleepTracker();
	window.addEventListener("input", (event) => {
		lastInputAt = Date.now();
		recordEditableInput(event);
	}, {
		capture: true,
		passive: true
	});
	window.addEventListener("change", (event) => {
		lastInputAt = Date.now();
		recordEditableInput(event);
	}, {
		capture: true,
		passive: true
	});
	window.addEventListener("keydown", () => {
		lastInputAt = Date.now();
	}, {
		capture: true,
		passive: true
	});
	electron.ipcRenderer.on(require_src.IPC_CHANNELS.SLEEP.ENABLE_TRACKER, () => installSleepTracker());
	electron.ipcRenderer.on(require_src.IPC_CHANNELS.SLEEP.PROBE, (_event, reqId) => {
		try {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.PROBE_REPLY, reqId, collectProbeSignals(lastInputAt));
		} catch {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.PROBE_REPLY, reqId, null);
		}
	});
	electron.ipcRenderer.on(require_src.IPC_CHANNELS.SLEEP.CAPTURE, (_event, reqId) => {
		try {
			const snapshot = serializeShadowState(document, window);
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.CAPTURE_REPLY, reqId, snapshot);
		} catch {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.CAPTURE_REPLY, reqId, null);
		}
	});
	electron.ipcRenderer.on(require_src.IPC_CHANNELS.SLEEP.REHYDRATE, async (_event, reqId, payload) => {
		const snapshot = payload?.snapshot;
		if (!snapshot) {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.REHYDRATE_REPLY, reqId, {
				total: 0,
				verified: 0,
				missing: []
			});
			return;
		}
		rehydrateShadowState(snapshot, document, window);
		let result = verifyShadowState(snapshot, document);
		for (let attempt = 0; attempt < 9 && result.verified < result.total && result.total > 0; attempt++) {
			await new Promise((resolve) => setTimeout(resolve, 260));
			rehydrateShadowState(snapshot, document, window);
			result = verifyShadowState(snapshot, document);
		}
		electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.REHYDRATE_REPLY, reqId, result);
	});
	electron.ipcRenderer.on(require_src.IPC_CHANNELS.SLEEP.VERIFY, (_event, reqId, payload) => {
		try {
			const snapshot = payload?.snapshot;
			const result = snapshot ? verifyShadowState(snapshot, document) : {
				total: 0,
				verified: 0,
				missing: []
			};
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.VERIFY_REPLY, reqId, result);
		} catch {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.VERIFY_REPLY, reqId, {
				total: 0,
				verified: 0,
				missing: []
			});
		}
	});
}
// src/preload/continuity/resumeStateV2.ts
function currentPaneId() {
	const arg = process.argv.find((value) => value.startsWith("--apposition-pane-id="));
	return arg ? arg.slice(21) : null;
}
function readPendingResumeState() {
	const paneId = currentPaneId();
	if (!paneId) return null;
	try {
		const raw = electron.ipcRenderer.sendSync(require_src.IPC_CHANNELS.SLEEP.RESUME_STATE, paneId);
		return validateResumeState(raw) ? raw : null;
	} catch {
		return null;
	}
}
function applySessionState(state) {
	try {
		for (const entry of state.sessionStorage) {
			if (isSensitiveResumeKey(entry.key)) continue;
			sessionStorage.setItem(entry.key, entry.value);
		}
	} catch {}
	if (state.windowName !== void 0) try {
		window.name = state.windowName;
	} catch {}
	try {
		if (state.historyState !== void 0 && window.location.href === state.url) window.history.replaceState(state.historyState, document.title);
	} catch {}
}
function applyMediaPositions(state) {
	if (state.media.length === 0) return;
	try {
		const elements = Array.from(document.querySelectorAll("video, audio"));
		for (const entry of state.media) {
			const element = elements[entry.index];
			if (!element) continue;
			const apply = () => {
				try {
					if (Number.isFinite(entry.currentTime) && entry.currentTime > 0 && Number.isFinite(element.duration)) element.currentTime = Math.min(entry.currentTime, Math.max(0, element.duration - .1));
					if (entry.paused) element.pause();
				} catch {}
			};
			if (element.readyState >= 1) apply();
			else element.addEventListener("loadedmetadata", apply, { once: true });
		}
	} catch {}
}
function captureSessionStorage() {
	const entries = [];
	try {
		for (let i = 0; i < sessionStorage.length && entries.length < 200; i++) {
			const key = sessionStorage.key(i);
			if (!key || key.length > 256 || isSensitiveResumeKey(key)) continue;
			const value = sessionStorage.getItem(key) ?? "";
			entries.push({
				key,
				value: value.slice(0, 16384)
			});
		}
	} catch {}
	return entries;
}
function captureMediaPositions() {
	const out = [];
	try {
		Array.from(document.querySelectorAll("video, audio")).forEach((element, index) => {
			if (out.length >= 24 || !Number.isFinite(element.currentTime) || element.currentTime < 0) return;
			out.push({
				index,
				currentTime: Math.round(element.currentTime * 1e3) / 1e3,
				paused: element.paused
			});
		});
	} catch {}
	return out;
}
function captureResumeState() {
	try {
		let historyState;
		try {
			historyState = window.history.state;
		} catch {}
		return sanitizeResumeState({
			version: 2,
			url: window.location.href,
			sessionStorage: captureSessionStorage(),
			...window.name ? { windowName: window.name } : {},
			...historyState !== void 0 && historyState !== null ? { historyState } : {},
			media: captureMediaPositions(),
			capturedAt: Date.now()
		});
	} catch {
		return;
	}
}
function initResumeStateV2() {
	const state = readPendingResumeState();
	if (state) {
		applySessionState(state);
		applyMediaPositions(state);
		if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", () => applyMediaPositions(state), { once: true });
	}
	electron.ipcRenderer.on(require_src.IPC_CHANNELS.SLEEP.CAPTURE_RESUME, (_event, reqId) => {
		try {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.RESUME_CAPTURE_REPLY, reqId, captureResumeState() ?? null);
		} catch {
			electron.ipcRenderer.send(require_src.IPC_CHANNELS.SLEEP.RESUME_CAPTURE_REPLY, reqId, null);
		}
	});
}
// src/preload/pane.ts
try {
	electron.webFrame.executeJavaScript(`(function() {
    try {
      Object.defineProperty(navigator, 'webdriver', {
        get: () => false,
        configurable: true,
        enumerable: true
      });
    } catch {}

    try {
      if (!navigator.plugins || navigator.plugins.length === 0) {
        Object.defineProperty(navigator, 'plugins', {
          get: () => [
            { name: 'Chrome PDF Plugin', filename: 'internal-pdf-viewer', description: 'Portable Document Format' },
            { name: 'Chrome PDF Viewer', filename: 'mhjfbmdgcfjbbpaeojofohoefgiehjai', description: 'Portable Document Format' },
            { name: 'Native Client', filename: 'internal-nacl-plugin', description: 'Native Client Executable' }
          ],
          configurable: true,
          enumerable: true
        });
      }
    } catch {}

    try {
      if (!navigator.languages || navigator.languages.length === 0) {
        Object.defineProperty(navigator, 'languages', {
          get: () => ['en-US', 'en'],
          configurable: true,
          enumerable: true
        });
      }
    } catch {}

    try {
      if (!window.chrome) (window).chrome = {};
      if (!window.chrome.runtime) (window).chrome.runtime = {};
      if (!window.chrome.csi) {
        window.chrome.csi = function() {
          return { startE: Date.now(), onloadT: Date.now(), pageT: performance.now(), tran: 15 };
        };
      }
      if (!window.chrome.loadTimes) {
        window.chrome.loadTimes = function() {
          return {
            commitLoadTime: Date.now() / 1000,
            connectionInfo: 'h2',
            finishDocumentLoadTime: Date.now() / 1000,
            finishLoadTime: Date.now() / 1000,
            firstPaintAfterLoadTime: 0,
            firstPaintTime: Date.now() / 1000,
            navigationType: 'Other',
            npnNegotiatedProtocol: 'h2',
            requestTime: Date.now() / 1000 - 0.16,
            startLoadTime: Date.now() / 1000 - 0.3,
            wasAlternateProtocolAvailable: false,
            wasFetchedViaSpdy: true,
            wasNpnNegotiated: true
          };
        };
      }
    } catch {}

    try {
      if (window.PublicKeyCredential) {
        PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable = () => Promise.resolve(false);
        PublicKeyCredential.isConditionalMediationAvailable = () => Promise.resolve(false);
      }
    } catch {}

    try {
      Document.prototype.hasFocus = function() {
        return true;
      };
      window.addEventListener(
        "blur",
        function(e) {
          if (e.target === window) {
            e.stopImmediatePropagation();
          }
        },
        true
      );
    } catch {}
  })();`);
} catch {}
try {
	let isInputFocused = false;
	window.addEventListener("focusin", (e) => {
		const target = e.target;
		if (target) {
			const tag = target.tagName;
			const isContentEditable = target.isContentEditable || target.getAttribute("contenteditable") === "true";
			isInputFocused = tag === "INPUT" || tag === "TEXTAREA" || isContentEditable;
			electron.ipcRenderer.send("pane.focus-change", isInputFocused);
		}
	}, { passive: true });
	window.addEventListener("focusout", () => {
		isInputFocused = false;
		electron.ipcRenderer.send("pane.focus-change", false);
	}, { passive: true });
	window.addEventListener("mousedown", () => {
		electron.ipcRenderer.send("pane.clicked");
	}, { passive: true });
	initMediaContinuity();
	initScrollContinuity();
	initMediaSensor();
	initShadowStateVault();
	initResumeStateV2();
	initSleepAgent();
	initManifestHarvester();
	initIdentityHarvester();
	initSemanticTitleHarvester();
	initPaneContextMenuProbe();
	initPaneLinkIntentProbe();
	require_agentKernel.initAgentKernel();
	try {
		class ProxiedNotification extends EventTarget {
			static permission = "granted";
			static requestPermission(callback) {
				if (callback) callback("granted");
				return Promise.resolve("granted");
			}
			title;
			body;
			icon;
			constructor(title, options = {}) {
				super();
				this.title = title;
				this.body = options.body || "";
				this.icon = options.icon || "";
				electron.ipcRenderer.send("pane.notification-posted", {
					title,
					body: options.body || "",
					icon: options.icon || ""
				});
			}
			close() {}
		}
		window.Notification = ProxiedNotification;
	} catch {}
} catch {}
