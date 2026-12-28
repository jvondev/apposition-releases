const require_rolldown_runtime = require("./rolldown-runtime-C5rMTSut.js");
let path = require("path");
let net = require("net");
let electron = require("electron");
const require_switches = require("./switches-BenFdbFg.js");
const require_rpc = require("./rpc-tHA-IM63.js");
let crypto = require("crypto");
require("./src-CIec67oI.js");
let fs = require("fs");
net = require_rolldown_runtime.__toESM(net);
// src/main/agent/electron/kernelFrames.ts
var REF_FRAME = /^f(\d+):(.+)$/;
function frameRef(index, ref) {
	if (!ref) return ref;
	return index > 0 ? `f${index}:${ref}` : ref;
}
function originOfFrame(frame) {
	try {
		const url = new URL(frame.url);
		if (url.protocol !== "http:" && url.protocol !== "https:") return null;
		return url.origin;
	} catch {
		return frame.origin && frame.origin !== "null" ? frame.origin : null;
	}
}
var FrameIndex = class {
	books = /* @__PURE__ */ new Map();
	book(wc) {
		let book = this.books.get(wc.id);
		if (!book) {
			book = {
				tokens: /* @__PURE__ */ new Map([[wc.mainFrame.frameToken, 0]]),
				next: 1
			};
			this.books.set(wc.id, book);
		}
		return book;
	}
	indexOf(wc, frame) {
		if (frame.frameToken === wc.mainFrame.frameToken) return 0;
		const book = this.book(wc);
		const existing = book.tokens.get(frame.frameToken);
		if (existing !== void 0) return existing;
		const index = book.next++;
		book.tokens.set(frame.frameToken, index);
		return index;
	}
	frameForIndex(wc, index) {
		if (index === 0) return wc.mainFrame;
		const book = this.books.get(wc.id);
		if (!book) return null;
		for (const [token, value] of book.tokens) {
			if (value !== index) continue;
			const found = wc.mainFrame.framesInSubtree.find((frame) => frame.frameToken === token);
			if (found) return found;
		}
		return null;
	}
	sameOrigin(wc) {
		const main = wc.mainFrame;
		const mainOrigin = originOfFrame(main);
		const entries = [{
			frame: main,
			index: 0
		}];
		if (!mainOrigin) return entries;
		for (const frame of main.framesInSubtree) {
			if (frame.frameToken === main.frameToken || frame.detached) continue;
			if (originOfFrame(frame) !== mainOrigin) continue;
			entries.push({
				frame,
				index: this.indexOf(wc, frame)
			});
		}
		return entries;
	}
	drop(wcId) {
		this.books.delete(wcId);
	}
	clear() {
		this.books.clear();
	}
};
// src/main/agent/electron/kernelMerge.ts
function mergeObserve(main, others, entries) {
	const merged = { ...main };
	const textParts = [main.text || ""];
	const elements = [...main.elements ?? []];
	const headings = [...main.headings ?? []];
	let total = main.totalElements;
	let truncated = main.truncated;
	entries.slice(1).forEach((entry, i) => {
		const other = others[i];
		if (!other) return;
		if (other.text) textParts.push(other.text);
		total += other.totalElements;
		truncated = truncated || other.truncated;
		for (const element of other.elements ?? []) elements.push({
			...element,
			ref: frameRef(entry.index, element.ref),
			frame: entry.index
		});
		for (const heading of other.headings ?? []) headings.push(heading);
	});
	if (main.text !== void 0) merged.text = textParts.filter(Boolean).join("\n\n");
	if (main.elements !== void 0 || elements.length > 0) {
		merged.elements = elements;
		merged.totalElements = total;
		merged.truncated = truncated;
	}
	if (main.headings !== void 0) merged.headings = headings;
	if (!merged.heading && headings.length > 0) merged.heading = headings[0];
	return merged;
}
function mergeExtract(main, others) {
	const mode = main.mode;
	if (mode === "text") {
		const parts = [String(main.data ?? "")];
		for (const other of others) if (other && typeof other.data === "string" && other.data) parts.push(other.data);
		return {
			...main,
			data: parts.filter(Boolean).join("\n\n"),
			truncated: main.truncated || others.some((other) => Boolean(other?.truncated))
		};
	}
	if (mode === "links") {
		const links = Array.isArray(main.data) ? [...main.data] : [];
		for (const other of others) if (other && Array.isArray(other.data)) links.push(...other.data);
		return {
			...main,
			data: links.slice(0, 400),
			truncated: main.truncated || links.length > 400
		};
	}
	return main;
}
function mergeProbe(main, others) {
	return {
		...main,
		found: main.found || others.some((other) => Boolean(other?.found))
	};
}
// src/main/agent/electron/kernelBridge.ts
var PaneKernelBridge = class {
	pending = /* @__PURE__ */ new Map();
	frames = new FrameIndex();
	constructor() {
		electron.ipcMain.on(require_switches.AGENT_CHANNELS.KERNEL_RESULT, (event, message) => {
			if (!message || typeof message.id !== "string") return;
			const entry = this.pending.get(message.id);
			if (!entry || entry.wcId !== event.sender.id) return;
			const frameToken = event.senderFrame?.frameToken;
			if (frameToken && frameToken !== entry.frameToken) return;
			clearTimeout(entry.timer);
			this.pending.delete(message.id);
			if (message.ok) entry.resolve(message.result);
			else entry.reject(new Error(message.error || "Agent kernel command failed"));
		});
	}
	frameForIndex(wc, index) {
		return this.frames.frameForIndex(wc, index);
	}
	dropFrames(wcId) {
		this.frames.drop(wcId);
	}
	requestFrame(wc, frame, command, timeoutMs = 6e3) {
		if (!wc || wc.isDestroyed()) return Promise.reject(/* @__PURE__ */ new Error("Pane is not available"));
		if (!frame || frame.detached) return Promise.reject(/* @__PURE__ */ new Error("Frame is not available"));
		const id = `k_${(0, crypto.randomUUID)()}`;
		return new Promise((resolve, reject) => {
			const timer = setTimeout(() => {
				this.pending.delete(id);
				reject(/* @__PURE__ */ new Error("Pane did not answer in time"));
			}, timeoutMs);
			timer.unref?.();
			this.pending.set(id, {
				wcId: wc.id,
				frameToken: frame.frameToken,
				resolve,
				reject,
				timer
			});
			try {
				frame.send(require_switches.AGENT_CHANNELS.KERNEL_CMD, {
					id,
					command
				});
			} catch (error) {
				clearTimeout(timer);
				this.pending.delete(id);
				reject(error);
			}
		});
	}
	others(wc, entries, command, timeoutMs) {
		return entries.slice(1).map((entry) => this.requestFrame(wc, entry.frame, command, timeoutMs).catch(() => null));
	}
	async signals(wc, timeoutMs) {
		const entries = this.frames.sameOrigin(wc);
		const results = await Promise.all(entries.map((entry) => this.requestFrame(wc, entry.frame, { type: "signals" }, timeoutMs).catch(() => null)));
		const merged = [];
		for (const result of results) if (result && Array.isArray(result.signals)) merged.push(...result.signals);
		return merged.slice(0, 50);
	}
	async observeAcross(wc, command, timeoutMs) {
		const entries = this.frames.sameOrigin(wc);
		const main = this.requestFrame(wc, entries[0].frame, command, timeoutMs);
		const others = this.others(wc, entries, command, timeoutMs);
		return mergeObserve(await main, await Promise.all(others), entries);
	}
	async extractAcross(wc, command, timeoutMs) {
		const entries = this.frames.sameOrigin(wc);
		const main = this.requestFrame(wc, entries[0].frame, command, timeoutMs);
		if (entries.length === 1) return main;
		const others = this.others(wc, entries, command, timeoutMs);
		return mergeExtract(await main, await Promise.all(others));
	}
	async probeAcross(wc, command, timeoutMs) {
		const entries = this.frames.sameOrigin(wc);
		const main = this.requestFrame(wc, entries[0].frame, command, timeoutMs);
		if (entries.length === 1) return main;
		const others = this.others(wc, entries, command, timeoutMs);
		return mergeProbe(await main, await Promise.all(others));
	}
	async resolveAcrossFrames(wc, command, timeoutMs) {
		const entries = this.frames.sameOrigin(wc);
		const target = command.target;
		const prefixed = target?.ref ? REF_FRAME.exec(target.ref) : null;
		if (prefixed && target?.ref) {
			const index = Number(prefixed[1]);
			const frame = this.frames.frameForIndex(wc, index);
			if (frame) {
				const stripped = {
					...command,
					target: {
						...target,
						ref: prefixed[2]
					}
				};
				const outcome = await this.requestFrame(wc, frame, stripped, timeoutMs);
				return {
					...outcome,
					ref: frameRef(index, outcome?.ref),
					frame: index
				};
			}
		}
		const main = await this.requestFrame(wc, entries[0].frame, command, timeoutMs);
		if (main?.ok || main?.candidates?.length) return main;
		for (const entry of entries.slice(1)) {
			const outcome = await this.requestFrame(wc, entry.frame, command, timeoutMs).catch(() => null);
			if (!outcome) continue;
			if (outcome.ok) return {
				...outcome,
				ref: frameRef(entry.index, outcome.ref),
				frame: entry.index
			};
			if (outcome.candidates?.length) return {
				...outcome,
				candidates: outcome.candidates.map((candidate) => ({
					...candidate,
					ref: frameRef(entry.index, candidate.ref)
				}))
			};
		}
		return main;
	}
	routeByRef(wc, command) {
		const target = command.target;
		const match = target?.ref ? REF_FRAME.exec(target.ref) : null;
		if (!match || !target?.ref) return null;
		const frame = this.frames.frameForIndex(wc, Number(match[1]));
		if (!frame) return null;
		return {
			frame,
			command: {
				...command,
				target: {
					...target,
					ref: match[2]
				}
			}
		};
	}
	async request(wc, command, timeoutMs = 6e3) {
		if (!wc || wc.isDestroyed()) return Promise.reject(/* @__PURE__ */ new Error("Pane is not available"));
		const cmd = command;
		if (cmd && typeof cmd === "object") {
			if (cmd.type === "observe") return this.observeAcross(wc, cmd, timeoutMs);
			if (cmd.type === "extract") return this.extractAcross(wc, cmd, timeoutMs);
			if (cmd.type === "probe") return this.probeAcross(wc, cmd, timeoutMs);
			if (cmd.type === "resolve") return this.resolveAcrossFrames(wc, cmd, timeoutMs);
			const routed = this.routeByRef(wc, cmd);
			if (routed) return this.requestFrame(wc, routed.frame, routed.command, timeoutMs);
		}
		return this.requestFrame(wc, wc.mainFrame, command, timeoutMs);
	}
	async collectSignals(wc, timeoutMs = 500) {
		if (!wc || wc.isDestroyed()) return [];
		return this.signals(wc, timeoutMs).catch(() => []);
	}
	dispose() {
		for (const entry of this.pending.values()) {
			clearTimeout(entry.timer);
			entry.reject(/* @__PURE__ */ new Error("Agent bridge stopped"));
		}
		this.pending.clear();
		this.frames.clear();
	}
};
// src/main/agent/electron/actuator.ts
var FRAME_REF = /^f(\d+):(.+)$/;
async function performAct(wc, kernel, request) {
	if (!wc || wc.isDestroyed()) return {
		ok: false,
		error: "Pane is not available"
	};
	try {
		if (request.action === "click") return performClick(wc, kernel, request);
		if (request.action === "press") return performPress(wc, kernel, request);
		const target = await resolveTargetRef(wc, kernel, request.target);
		if (!target.ok) return {
			ok: false,
			error: target.error || "Target not found"
		};
		const outcome = await kernel.request(wc, {
			type: "actDom",
			action: request.action,
			target: target.ref ? { ref: target.ref } : request.target,
			value: request.value,
			key: request.key
		});
		if (!outcome?.ok) return {
			ok: false,
			error: outcome?.error || "Action failed"
		};
		return {
			ok: true,
			url: wc.getURL(),
			target: {
				ref: outcome.ref,
				role: outcome.role,
				name: outcome.name
			},
			rect: outcome.rect,
			data: outcome.data
		};
	} catch (error) {
		return {
			ok: false,
			error: error?.message || "Action failed"
		};
	}
}
async function resolveTargetRef(wc, kernel, target) {
	if (target.ref) return {
		ok: true,
		ref: target.ref
	};
	try {
		const resolved = await kernel.request(wc, {
			type: "resolve",
			target
		});
		if (!resolved?.ok) return {
			ok: false,
			error: resolved?.error || "Target not found"
		};
		return {
			ok: true,
			ref: resolved.ref
		};
	} catch {
		return { ok: true };
	}
}
function inSubFrame(wc, kernel, ref) {
	const match = ref ? FRAME_REF.exec(ref) : null;
	if (!match) return false;
	const frame = kernel.frameForIndex(wc, Number(match[1]));
	return Boolean(frame && !frame.detached);
}
async function performClick(wc, kernel, request) {
	const resolved = await kernel.request(wc, {
		type: "resolve",
		target: request.target
	});
	if (!resolved?.ok || !resolved.rect) return {
		ok: false,
		error: resolved?.error || "Target not found"
	};
	const rect = resolved.rect;
	const inFrame = inSubFrame(wc, kernel, resolved.ref);
	const x = Math.round(rect.x + rect.width / 2);
	const y = Math.round(rect.y + rect.height / 2);
	if (!inFrame && typeof wc.sendInputEvent === "function" && rect.width > 0 && rect.height > 0) try {
		wc.sendInputEvent({
			type: "mouseMove",
			x,
			y
		});
		wc.sendInputEvent({
			type: "mouseDown",
			x,
			y,
			button: "left",
			clickCount: 1
		});
		wc.sendInputEvent({
			type: "mouseUp",
			x,
			y,
			button: "left",
			clickCount: 1
		});
		return {
			ok: true,
			url: wc.getURL(),
			target: {
				ref: resolved.ref,
				role: resolved.role,
				name: resolved.name
			},
			rect
		};
	} catch {}
	const fallback = await kernel.request(wc, {
		type: "actDom",
		action: "click",
		target: resolved.ref ? { ref: resolved.ref } : request.target
	});
	if (!fallback?.ok) return {
		ok: false,
		error: fallback?.error || "Click failed"
	};
	return {
		ok: true,
		url: wc.getURL(),
		target: {
			ref: resolved.ref,
			role: resolved.role,
			name: resolved.name
		},
		rect
	};
}
async function performPress(wc, kernel, request) {
	if (request.target) {
		const target = await resolveTargetRef(wc, kernel, request.target);
		if (!target.ok) return {
			ok: false,
			error: target.error || "Target not found"
		};
		const focus = await kernel.request(wc, {
			type: "actDom",
			action: "focus",
			target: target.ref ? { ref: target.ref } : request.target
		});
		if (!focus?.ok) return {
			ok: false,
			error: focus?.error || "Could not focus target"
		};
	}
	const key = request.key || request.value || "Enter";
	if (typeof wc.sendInputEvent === "function") try {
		const keyCode = normalizeKey(key);
		wc.sendInputEvent({
			type: "keyDown",
			keyCode
		});
		wc.sendInputEvent({
			type: "keyUp",
			keyCode
		});
		return {
			ok: true,
			url: wc.getURL(),
			target: request.target ? { name: key } : void 0,
			data: key
		};
	} catch {}
	const outcome = await kernel.request(wc, {
		type: "actDom",
		action: "press",
		target: request.target,
		key
	});
	if (!outcome?.ok) return {
		ok: false,
		error: outcome?.error || "Key press failed"
	};
	return {
		ok: true,
		url: wc.getURL(),
		target: request.target ? { name: key } : void 0,
		data: key
	};
}
function normalizeKey(key) {
	const map = {
		enter: "Enter",
		return: "Enter",
		tab: "Tab",
		escape: "Escape",
		esc: "Escape",
		backspace: "Backspace",
		delete: "Delete",
		space: "Space",
		spacebar: "Space",
		shift: "Shift",
		control: "Control",
		ctrl: "Control",
		alt: "Alt",
		meta: "Meta",
		home: "Home",
		end: "End",
		pageup: "PageUp",
		pagedown: "PageDown",
		arrowup: "Up",
		arrowdown: "Down",
		arrowleft: "Left",
		arrowright: "Right",
		up: "Up",
		down: "Down",
		left: "Left",
		right: "Right"
	};
	const lower = key.toLowerCase();
	if (map[lower]) return map[lower];
	return key.length === 1 ? key.toUpperCase() : key;
}
// src/main/agent/electron/siteTools.ts
var DETECT_SCRIPT = `(() => {
  const mc = document.modelContext;
  return Boolean(mc && typeof mc.getTools === "function" && typeof mc.executeTool === "function");
})()`;
async function readSiteTools(wc, input) {
	if (!wc || wc.isDestroyed()) return {
		available: false,
		error: "Pane is not available"
	};
	if (!await wc.executeJavaScript(DETECT_SCRIPT, true).catch(() => false)) return {
		available: false,
		tools: [],
		error: "This page does not expose WebMCP tools on this Chromium build."
	};
	if (input.action === "list") {
		const tools = await wc.executeJavaScript(`(async () => {
          const list = await document.modelContext.getTools();
          return list.slice(0, 80).map((tool) => ({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema,
            annotations: tool.annotations,
          }));
        })()`, true).catch((error) => ({ error: error.message }));
		if (!Array.isArray(tools)) return {
			available: true,
			tools: [],
			error: String(tools?.error || "Could not list tools")
		};
		return {
			available: true,
			tools
		};
	}
	if (!input.name) return {
		available: true,
		error: "name is required"
	};
	const name = JSON.stringify(input.name);
	const args = JSON.stringify(input.args ?? {});
	const outcome = await wc.executeJavaScript(`(async () => {
        const list = await document.modelContext.getTools();
        const tool = list.find((item) => item.name === ${name});
        if (!tool) return { error: "Tool not found on this page" };
        const result = await document.modelContext.executeTool(tool, ${args});
        return { result };
      })()`, true).catch((error) => ({ error: error.message }));
	if (outcome && typeof outcome === "object" && "error" in outcome) return {
		available: true,
		error: String(outcome.error)
	};
	return {
		available: true,
		result: outcome?.result
	};
}
// src/main/agent/worker/laneGuards.ts
var AGENT_ACCEPT_LANGUAGES = "en-US,en";
var OPEN_GRACE_MS = 1500;
function createLaneReadyGate() {
	let settleNow = null;
	let settled = false;
	return {
		promise: new Promise((resolve) => {
			settleNow = (outcome) => {
				if (settled) return;
				settled = true;
				resolve(outcome);
			};
		}),
		mark: (outcome) => settleNow?.(outcome),
		get settled() {
			return settled;
		}
	};
}
function waitForLaneStart(ready, graceMs = OPEN_GRACE_MS) {
	return new Promise((resolve) => {
		let done = false;
		let timer;
		const finish = (outcome) => {
			if (done) return;
			done = true;
			if (timer) clearTimeout(timer);
			resolve(outcome);
		};
		timer = setTimeout(() => finish("loading"), Math.max(1, graceMs));
		timer.unref?.();
		ready.then(finish, () => finish("failed"));
	});
}
var CLIPBOARD_PERMISSIONS = ["clipboard-read", "clipboard-sanitized-write"];
function hardenAgentSession(ses, options = {}) {
	try {
		const userAgent = options.userAgent?.trim() ? require_switches.cleanUserAgent(options.userAgent) : require_switches.getDefaultChromeUserAgent();
		ses.setUserAgent(userAgent, AGENT_ACCEPT_LANGUAGES);
	} catch {}
	try {
		ses.setPermissionRequestHandler((_wc, permission, callback) => {
			callback(CLIPBOARD_PERMISSIONS.includes(permission));
		});
	} catch {}
	try {
		ses.setPermissionCheckHandler((_wc, permission) => CLIPBOARD_PERMISSIONS.includes(permission));
	} catch {}
	try {
		ses.setDevicePermissionHandler(() => false);
	} catch {}
	try {
		ses.setDisplayMediaRequestHandler((_request, callback) => {
			callback({});
		});
	} catch {}
	try {
		ses.setSpellCheckerEnabled(false);
	} catch {}
	ses.on("will-download", (event, item, webContents) => {
		event.preventDefault();
		options.onDownload?.(webContents, item);
	});
}
function hardenLaneWebContents(wc, onSignal) {
	try {
		wc.setAudioMuted(true);
	} catch {}
	wc.on("will-prevent-unload", (event) => {
		event.preventDefault();
		onSignal({
			kind: "dialog",
			dialog: "beforeunload",
			message: "The page tried to show a leave-confirmation dialog; it was skipped."
		});
	});
}
// src/main/agent/worker/laneView.ts
var MAX_SIGNALS = 25;
function createLaneView(base, preloadPath, session, width, height) {
	const view = new electron.WebContentsView({ webPreferences: {
		preload: preloadPath,
		session,
		contextIsolation: true,
		sandbox: false,
		spellcheck: false,
		backgroundThrottling: false,
		webgl: true,
		disableDialogs: true,
		nodeIntegrationInSubFrames: true,
		offscreen: true
	} });
	base.contentView.addChildView(view);
	view.setBounds({
		x: 0,
		y: 0,
		width,
		height
	});
	return view;
}
function newLaneEntry(input) {
	const now = Date.now();
	return {
		record: {
			id: `lane_${(0, crypto.randomUUID)().slice(0, 8)}`,
			workspaceId: input.workspaceId,
			url: input.url,
			title: "Loading.",
			profileId: input.profileId,
			kind: "lane",
			visible: false,
			viewportWidth: 1280,
			viewportHeight: 900
		},
		createdAt: now,
		lastUsedAt: now,
		view: input.view,
		signals: []
	};
}
async function startLane(entry, url, onClosed) {
	const wc = entry.view.webContents;
	const push = (signal) => {
		if (entry.signals.length < MAX_SIGNALS) entry.signals.push(signal);
	};
	wc.on("destroyed", onClosed);
	hardenLaneWebContents(wc, push);
	wc.setWindowOpenHandler(({ url: next }) => {
		if (next && /^https?:\/\//i.test(next)) wc.loadURL(next).catch(() => {});
		return { action: "deny" };
	});
	wc.on("will-attach-webview", (event) => event.preventDefault());
	const syncUrl = () => {
		if (wc.isDestroyed()) return;
		const current = wc.getURL();
		if (current) entry.record.url = current;
		const title = wc.getTitle();
		if (title) entry.record.title = title;
	};
	wc.on("page-title-updated", (_event, title) => {
		if (title) entry.record.title = title;
	});
	wc.on("did-navigate", syncUrl);
	wc.on("did-navigate-in-page", syncUrl);
	const gate = createLaneReadyGate();
	const failure = { message: "" };
	wc.once("dom-ready", () => {
		entry.record.loading = false;
		gate.mark("ready");
	});
	wc.on("did-fail-load", (_event, errorCode, errorDescription, _url, isMainFrame) => {
		if (!isMainFrame || errorCode === -3) return;
		failure.message = errorDescription || `Error ${errorCode}`;
		gate.mark("failed");
	});
	wc.loadURL(url).then(() => {
		entry.record.loading = false;
		gate.mark("ready");
	}, (error) => {
		if (/ERR_ABORTED|\(-3\)/.test(error?.message || "")) return;
		failure.message = error?.message || "Could not load page";
		gate.mark("failed");
	});
	const outcome = await waitForLaneStart(gate.promise, OPEN_GRACE_MS);
	if (outcome === "failed") {
		try {
			wc.close();
		} catch {}
		throw new Error(`Could not open URL: ${failure.message || "Page failed to load"}`);
	}
	syncUrl();
	if (outcome === "loading") {
		entry.record.loading = true;
		entry.record.title = "Loading.";
	}
}
// src/main/agent/worker/laneSleep.ts
var DEFAULT_IDLE_SLEEP_MS = 12e4;
function configuredIdleMs() {
	const raw = Number(process.env.APPOSITION_AGENT_LANE_SLEEP_MS);
	if (Number.isFinite(raw) && raw >= 0) return Math.floor(raw);
	return DEFAULT_IDLE_SLEEP_MS;
}
async function setLifecycle(lane, state) {
	try {
		const wc = lane.view.webContents;
		if (wc.isDestroyed()) return false;
		if (!wc.debugger.isAttached()) wc.debugger.attach("1.3");
		await wc.debugger.sendCommand("Page.setWebLifecycleState", { state });
		return true;
	} catch {
		return false;
	}
}
function scheduleSleep(lane, idleMs) {
	if (lane.closed || idleMs <= 0) return;
	if (lane.sleepTimer) clearTimeout(lane.sleepTimer);
	lane.sleepTimer = setTimeout(() => {
		lane.sleepTimer = void 0;
		sleepIfIdle(lane, idleMs);
	}, idleMs);
	lane.sleepTimer.unref?.();
}
async function sleepIfIdle(lane, idleMs) {
	if (lane.closed || lane.sleeping) return;
	if (Date.now() - lane.lastUsedAt < idleMs) {
		scheduleSleep(lane, idleMs);
		return;
	}
	const wc = lane.view.webContents;
	if (wc.isDestroyed()) return;
	const frozen = await setLifecycle(lane, "frozen");
	if (lane.closed) return;
	if (!frozen) {
		scheduleSleep(lane, idleMs);
		return;
	}
	lane.sleeping = true;
	try {
		wc.setBackgroundThrottling(true);
	} catch {}
}
function touchLaneIdle(laneEntry, idleMs = configuredIdleMs()) {
	const lane = laneEntry;
	if (lane.closed) return;
	lane.lastUsedAt = Date.now();
	if (lane.sleeping) return;
	scheduleSleep(lane, idleMs);
}
async function wakeLaneIdle(laneEntry, idleMs = configuredIdleMs()) {
	const lane = laneEntry;
	if (lane.sleeping) {
		lane.sleeping = false;
		await setLifecycle(lane, "active");
		try {
			lane.view.webContents.setBackgroundThrottling(false);
		} catch {}
	}
	lane.lastUsedAt = Date.now();
	scheduleSleep(lane, idleMs);
}
function closeLaneIdle(laneEntry) {
	const lane = laneEntry;
	lane.closed = true;
	if (lane.sleepTimer) clearTimeout(lane.sleepTimer);
	lane.sleepTimer = void 0;
}
// src/main/agent/worker/pages.ts
var VIEW_WIDTH = 1280;
var VIEW_HEIGHT = 900;
function safeKey(value) {
	return value.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80) || "default";
}
var WorkerPages = class {
	profilesRoot;
	preloadPath;
	base = null;
	lanes = /* @__PURE__ */ new Map();
	sessions = /* @__PURE__ */ new Map();
	pendingProfiles = /* @__PURE__ */ new Map();
	constructor(profilesRoot, preloadPath) {
		this.profilesRoot = profilesRoot;
		this.preloadPath = preloadPath;
	}
	ensureBase() {
		if (!this.base || this.base.isDestroyed()) {
			this.base = new electron.BaseWindow({
				show: false,
				width: VIEW_WIDTH,
				height: VIEW_HEIGHT,
				backgroundColor: "#0f1112"
			});
			try {
				this.base.setSkipTaskbar(true);
			} catch {}
			this.base.on("show", () => {
				try {
					this.base?.hide();
				} catch {}
			});
		}
		return this.base;
	}
	pushSignal(wc, signal) {
		if (!wc) return;
		for (const entry of this.lanes.values()) if (entry.view.webContents.id === wc.id) {
			if (entry.signals.length < 25) entry.signals.push(signal);
			return;
		}
	}
	detach(entry) {
		try {
			this.base?.contentView.removeChildView(entry.view);
		} catch {}
	}
	async profileSession(key, profile) {
		const existing = this.sessions.get(key);
		if (existing) return existing;
		const pending = this.pendingProfiles.get(key);
		if (pending) return pending;
		const created = (async () => {
			const dir = (0, path.join)(this.profilesRoot, safeKey(key));
			(0, fs.mkdirSync)(dir, { recursive: true });
			const ses = electron.session.fromPath(dir);
			hardenAgentSession(ses, {
				userAgent: profile?.userAgent,
				onDownload: (wc, item) => {
					this.pushSignal(wc, {
						kind: "download",
						message: `Download blocked: ${item.getFilename() || "file"}`
					});
				}
			});
			try {
				if (profile?.proxyServer) await ses.setProxy({ proxyRules: profile.proxyServer });
			} catch {}
			this.sessions.set(key, ses);
			this.pendingProfiles.delete(key);
			return ses;
		})();
		this.pendingProfiles.set(key, created);
		return created;
	}
	async openLane(input) {
		const base = this.ensureBase();
		const profileKey = input.workspaceId || input.profileId || "main";
		const ses = await this.profileSession(profileKey, input.profile);
		const entry = newLaneEntry({
			view: createLaneView(base, this.preloadPath, ses, VIEW_WIDTH, VIEW_HEIGHT),
			url: input.url,
			workspaceId: input.workspaceId,
			profileId: profileKey
		});
		const id = entry.record.id;
		this.lanes.set(id, entry);
		await startLane(entry, input.url, () => {
			this.lanes.delete(id);
			this.detach(entry);
		});
		if (this.lanes.get(id) === entry) touchLaneIdle(entry);
		return {
			record: { ...entry.record },
			createdAt: entry.createdAt,
			lastUsedAt: entry.lastUsedAt
		};
	}
	drainSignals(paneId) {
		const entry = this.lanes.get(paneId);
		if (!entry || entry.signals.length === 0) return [];
		return entry.signals.splice(0, entry.signals.length);
	}
	resize(paneId, rawWidth, rawHeight) {
		const entry = this.lanes.get(paneId);
		if (!entry) throw new Error(`Pane not found or closed: ${paneId}`);
		const width = Math.max(320, Math.min(3840, Math.round(rawWidth)));
		const height = Math.max(240, Math.min(2400, Math.round(rawHeight)));
		if (entry.record.viewportWidth === width && entry.record.viewportHeight === height) return { ...entry.record };
		entry.record.viewportWidth = width;
		entry.record.viewportHeight = height;
		try {
			entry.view.setBounds({
				x: 0,
				y: 0,
				width,
				height
			});
		} catch {}
		const base = this.base;
		if (base && !base.isDestroyed()) {
			const widths = [...this.lanes.values()].map((lane) => lane.record.viewportWidth || VIEW_WIDTH);
			const heights = [...this.lanes.values()].map((lane) => lane.record.viewportHeight || VIEW_HEIGHT);
			try {
				base.setBounds({
					x: 0,
					y: 0,
					width: Math.max(VIEW_WIDTH, ...widths),
					height: Math.max(VIEW_HEIGHT, ...heights)
				});
			} catch {}
		}
		return { ...entry.record };
	}
	get(paneId) {
		const entry = this.lanes.get(paneId);
		if (!entry || entry.view.webContents.isDestroyed()) return void 0;
		return entry;
	}
	touch(paneId) {
		const entry = this.lanes.get(paneId);
		if (entry) touchLaneIdle(entry);
	}
	close(paneId) {
		const entry = this.lanes.get(paneId);
		if (!entry) return false;
		closeLaneIdle(entry);
		this.lanes.delete(paneId);
		this.detach(entry);
		try {
			entry.view.webContents.close();
		} catch {}
		return true;
	}
	count() {
		return this.lanes.size;
	}
	dispose() {
		for (const id of [...this.lanes.keys()]) this.close(id);
		try {
			if (this.base && !this.base.isDestroyed()) this.base.destroy();
		} catch {}
		this.base = null;
	}
};
// src/main/agent/worker/main.ts
async function requirePane(ctx, paneId) {
	const entry = ctx.pages.get(paneId);
	if (!entry) throw new Error(`Pane not found or closed: ${paneId}`);
	await wakeLaneIdle(entry);
	const live = ctx.pages.get(paneId);
	if (!live) throw new Error(`Pane not found or closed: ${paneId}`);
	return live.view.webContents;
}
async function screenshot(ctx, paneId) {
	const image = await (await requirePane(ctx, paneId)).capturePage();
	if (!image || image.isEmpty()) return void 0;
	return `data:image/jpeg;base64,${(image.getSize().width > 1e3 ? image.resize({ width: 1e3 }) : image).toJPEG(70).toString("base64")}`;
}
async function dispatch(ctx, method, params) {
	if (method === "openLane") return ctx.pages.openLane(params);
	if (method === "closeLane") return { closed: ctx.pages.close(String(params.paneId || "")) };
	if (method === "kernel") {
		const wc = await requirePane(ctx, String(params.paneId || ""));
		return ctx.bridge.request(wc, params.command);
	}
	if (method === "signals") {
		const paneId = String(params.paneId || "");
		const wc = await requirePane(ctx, paneId);
		const pageSignals = await ctx.bridge.collectSignals(wc).catch(() => []);
		return { signals: [...ctx.pages.drainSignals(paneId), ...pageSignals].slice(0, 50) };
	}
	if (method === "act") return performAct(await requirePane(ctx, String(params.paneId || "")), ctx.bridge, params.request);
	if (method === "siteTools") return readSiteTools(await requirePane(ctx, String(params.paneId || "")), params.input);
	if (method === "screenshot") return screenshot(ctx, String(params.paneId || ""));
	if (method === "laneInfo") {
		const paneId = String(params.paneId || "");
		const entry = ctx.pages.get(paneId);
		if (!entry) throw new Error(`Pane not found or closed: ${paneId}`);
		ctx.pages.touch(paneId);
		return { ...entry.record };
	}
	if (method === "resizeLane") return ctx.pages.resize(String(params.paneId || ""), Number(params.width), Number(params.height));
	if (method === "shutdown") {
		ctx.pages.dispose();
		setTimeout(() => electron.app.quit(), 30);
		return { ok: true };
	}
	throw new Error(`Unknown worker method: ${method}`);
}
function handleMessage(ctx, message) {
	if (typeof message.method !== "string") return;
	if (message.method === "hello") return;
	const id = message.id;
	const params = message.params ?? {};
	dispatch(ctx, message.method, params).then((result) => {
		if (id !== void 0) ctx.channel.send({
			id,
			result
		});
	}).catch((error) => {
		if (id !== void 0) ctx.channel.send({
			id,
			error: error?.message || "Worker request failed"
		});
	});
}
function startAgentWorker() {
	const userData = process.env.APPOSITION_WORKER_USER_DATA;
	if (userData) try {
		electron.app.setPath("userData", userData);
	} catch {}
	require_switches.applyBrowserSwitches(electron.app);
	electron.app.on("window-all-closed", () => {});
	electron.app.on("browser-window-created", (_event, window) => {
		try {
			window.setSkipTaskbar(true);
			window.hide();
		} catch {}
	});
	electron.app.on("web-contents-created", (_event, contents) => {
		try {
			contents.setWindowOpenHandler(() => ({ action: "deny" }));
		} catch {}
	});
	electron.app.whenReady().then(() => {
		const port = Number(process.env.APPOSITION_AGENT_CORE_PORT) || 0;
		const token = process.env.APPOSITION_AGENT_CORE_TOKEN || "";
		const profilesRoot = process.env.APPOSITION_AGENT_PROFILES || (0, path.join)(electron.app.getPath("userData"), "agent-profiles");
		const appRoot = process.env.APPOSITION_APP_ROOT || electron.app.getAppPath();
		const preloadPath = (0, path.join)(appRoot, "out", "preload", "agentPane.js");
		const socket = net.default.connect({
			host: "127.0.0.1",
			port
		});
		const bridge = new PaneKernelBridge();
		const pages = new WorkerPages(profilesRoot, preloadPath);
		let ctx;
		const channel = new require_rpc.JsonLineChannel(socket, (message) => {
			if (message.method === "hello") return;
			handleMessage(ctx, message);
		});
		ctx = {
			pages,
			bridge,
			channel
		};
		socket.on("connect", () => {
			channel.send({
				method: "hello",
				params: {
					token,
					pid: process.pid
				}
			});
		});
		socket.on("error", () => {
			electron.app.quit();
		});
		socket.on("close", () => {
			pages.dispose();
			electron.app.quit();
		});
		electron.app.on("before-quit", () => {
			pages.dispose();
		});
	});
}
exports.startAgentWorker = startAgentWorker;
