let electron = require("electron");
const require_src = require("./src-C3H6Fsin.js");
// src/preload/agentKernel/dom.ts
function matchesSafe(el, selector) {
	try {
		return el.matches(selector);
	} catch {
		return false;
	}
}
function deepQueryAll(root, selector) {
	const out = [];
	if (root instanceof Element && matchesSafe(root, selector)) out.push(root);
	const visit = (node) => {
		for (const el of Array.from(node.querySelectorAll("*"))) {
			if (matchesSafe(el, selector)) out.push(el);
			const shadow = el.shadowRoot;
			if (shadow) visit(shadow);
		}
	};
	try {
		visit(root);
	} catch {}
	return out;
}
function deepQuery(root, selector) {
	if (root instanceof Element && matchesSafe(root, selector)) return root;
	try {
		for (const el of Array.from(root.querySelectorAll("*"))) {
			if (matchesSafe(el, selector)) return el;
			const shadow = el.shadowRoot;
			if (shadow) {
				const found = deepQuery(shadow, selector);
				if (found) return found;
			}
		}
	} catch {}
	return null;
}
function deepActiveElement() {
	let active = document.activeElement;
	while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
	return active;
}
function clean$2(value, max = 500) {
	const text = (value || "").replace(/\s+/g, " ").trim();
	return text.length > max ? text.slice(0, max - 1) + "." : text;
}
function deepText(root = document) {
	const base = root instanceof Document ? root.body?.innerText || root.body?.textContent || "" : root.innerText || root.textContent || "";
	const hasFlutter = deepQueryAll(root, "flutter-view, flt-semantics, flt-semantics-placeholder").length > 0;
	if (base.trim().length >= 200 && !hasFlutter) return base.trim();
	const parts = [];
	if (base.trim()) parts.push(base.trim());
	const nodes = deepQueryAll(root, "[aria-label],[title],[placeholder],[alt],flt-semantics");
	for (const el of nodes.slice(0, 600)) {
		const values = [
			el.getAttribute("aria-label"),
			el.getAttribute("title"),
			el.getAttribute("placeholder"),
			el.getAttribute("alt"),
			el.tagName.toLowerCase().startsWith("flt-semantics") ? el.innerText : ""
		];
		for (const value of values) {
			const text = clean$2(value);
			if (text && !parts.some((part) => part.includes(text))) parts.push(text);
		}
	}
	return parts.join("\n");
}
// src/preload/agentKernel/semantics.ts
var INTERACTIVE_SELECTOR = [
	"a[href]",
	"button",
	"input:not([type='hidden'])",
	"select",
	"textarea",
	"summary",
	"flt-semantics-placeholder",
	"flt-semantics[role]",
	"[role]",
	"[contenteditable='true']",
	"[tabindex]:not([tabindex='-1'])"
].join(",");
var HEADING_SELECTOR = "h1,h2,h3,h4,h5,h6,[role='heading']";
var MAX_NAME = 140;
function cleanText$1(raw, max = MAX_NAME) {
	const text = (raw || "").replace(/\s+/g, " ").trim();
	return text.length > max ? text.slice(0, max - 1) + "…" : text;
}
function isVisible(el) {
	if (!(el instanceof HTMLElement)) return false;
	if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
	const style = getComputedStyle(el);
	if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
	const rect = el.getBoundingClientRect();
	return rect.width > 0 && rect.height > 0;
}
function rectOf(el) {
	const rect = el.getBoundingClientRect();
	return {
		x: Math.round(rect.left),
		y: Math.round(rect.top),
		width: Math.round(rect.width),
		height: Math.round(rect.height)
	};
}
function roleOf(el) {
	const explicit = el.getAttribute("role");
	if (explicit) return explicit.split(/\s+/)[0].toLowerCase();
	const tag = el.tagName.toLowerCase();
	if (tag === "a") return "link";
	if (tag === "button" || tag === "summary") return "button";
	if (tag === "select") return "combobox";
	if (tag === "textarea") return "textbox";
	if (/^h[1-6]$/.test(tag)) return "heading";
	if (tag === "img") return "img";
	if (el.getAttribute("contenteditable") === "true") return "textbox";
	if (tag === "input") {
		const type = (el.getAttribute("type") || "text").toLowerCase();
		if (type === "checkbox") return "checkbox";
		if (type === "radio") return "radio";
		if (type === "range") return "slider";
		if (type === "button" || type === "submit" || type === "reset") return "button";
		return "textbox";
	}
	return tag;
}
function labelledByText(el) {
	const ids = el.getAttribute("aria-labelledby");
	if (!ids) return "";
	return ids.split(/\s+/).map((id) => el.ownerDocument.getElementById(id)?.textContent || "").join(" ");
}
function labelText(el) {
	if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
		const labels = Array.from(el.labels || []);
		if (labels.length > 0) return labels.map((label) => label.innerText || label.textContent || "").join(" ");
	}
	const id = el.getAttribute("id");
	if (id) {
		const escaped = id.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
		const label = el.ownerDocument.querySelector(`label[for="${escaped}"]`);
		if (label) return label.textContent || "";
	}
	return "";
}
function nameOf(el) {
	const aria = el.getAttribute("aria-label");
	if (aria) return cleanText$1(aria);
	const labelled = cleanText$1(labelledByText(el));
	if (labelled) return labelled;
	const label = cleanText$1(labelText(el));
	if (label) return label;
	if (el instanceof HTMLInputElement) {
		if (el.getAttribute("type") === "submit" || el.getAttribute("type") === "button") return cleanText$1(el.value || el.getAttribute("value") || "button");
	}
	const placeholder = el.getAttribute("placeholder");
	if (placeholder) return cleanText$1(placeholder);
	const title = el.getAttribute("title");
	if (title) return cleanText$1(title);
	const alt = el.getAttribute("alt");
	if (alt) return cleanText$1(alt);
	return cleanText$1(el.innerText ?? el.textContent ?? "");
}
function valueOf(el) {
	if (el instanceof HTMLInputElement) {
		if (el.type === "checkbox" || el.type === "radio") return el.checked ? "true" : "false";
		if (el.type === "password") return el.value ? "••••" : "";
		return el.value;
	}
	if (el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return el.value;
	if (el.getAttribute("contenteditable") === "true") return cleanText$1(el.textContent || "", 500);
}
function isEditable(el) {
	if (el instanceof HTMLInputElement) return ![
		"button",
		"submit",
		"reset",
		"checkbox",
		"radio",
		"file",
		"hidden",
		"range",
		"color"
	].includes((el.getAttribute("type") || "text").toLowerCase());
	return el instanceof HTMLTextAreaElement || el.getAttribute("contenteditable") === "true";
}
function interactiveElements(root = document) {
	return deepQueryAll(root, INTERACTIVE_SELECTOR);
}
function headingElements(root = document) {
	return deepQueryAll(root, HEADING_SELECTOR);
}
function normalize(value) {
	return value.replace(/\s+/g, " ").trim().toLowerCase();
}
// src/preload/agentKernel/indexer.ts
var refs = /* @__PURE__ */ new Map();
var elementRefs = /* @__PURE__ */ new WeakMap();
var nextRef = 1;
var version = 1;
function currentVersion() {
	return version;
}
function bumpVersion() {
	version += 1;
	return version;
}
function resetIndex() {
	refs.clear();
	nextRef = 1;
	version = 1;
}
function refFor(el) {
	const existing = elementRefs.get(el);
	if (existing && refs.get(existing) === el) return existing;
	const ref = `e${nextRef++}`;
	elementRefs.set(el, ref);
	refs.set(ref, el);
	return ref;
}
function elementForRef(ref) {
	const el = refs.get(ref);
	if (!el || !el.isConnected) {
		if (el) refs.delete(ref);
		return;
	}
	return el;
}
function pruneRefs() {
	for (const [ref, el] of refs) if (!el.isConnected) refs.delete(ref);
}
function scanInteractive(maxElements = 160, includeHidden = false) {
	pruneRefs();
	const all = interactiveElements().filter((el) => includeHidden || isVisible(el));
	const limited = all.slice(0, maxElements);
	return {
		elements: limited.map((el) => {
			return {
				el,
				ref: refFor(el),
				role: roleOf(el),
				name: nameOf(el),
				rect: rectOf(el),
				value: valueOf(el),
				placeholder: el.getAttribute("placeholder") || void 0,
				checked: el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio") ? el.checked : void 0,
				disabled: el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true" ? true : void 0
			};
		}),
		total: all.length,
		truncated: all.length > limited.length
	};
}
function scanHeadings(maxHeadings = 24) {
	return headingElements().filter((el) => isVisible(el)).slice(0, maxHeadings).map((el) => ({
		ref: refFor(el),
		role: "heading",
		name: nameOf(el),
		text: el.innerText ?? el.textContent ?? ""
	}));
}
function scoreCandidate(el, target) {
	let score = 0;
	const role = roleOf(el);
	const name = normalize(nameOf(el));
	const text = normalize(el.innerText ?? el.textContent ?? "");
	const placeholder = normalize(el.getAttribute("placeholder") || "");
	if (target.role) {
		if (normalize(target.role) === role || normalize(target.role) === el.tagName.toLowerCase()) score += 30;
		else return -1;
	}
	if (target.name) {
		const wanted = normalize(target.name);
		if (name === wanted) score += 100;
		else if (name.includes(wanted) || wanted.includes(name)) score += 60;
		else if (wanted.split(/\s+/).every((part) => name.includes(part))) score += 35;
		else return -1;
	}
	if (target.text) {
		const wanted = normalize(target.text);
		if (text === wanted || name === wanted) score += 80;
		else if (text.includes(wanted) || name.includes(wanted)) score += 50;
		else return -1;
	}
	if (target.placeholder) {
		const wanted = normalize(target.placeholder);
		if (placeholder === wanted) score += 75;
		else if (placeholder.includes(wanted)) score += 40;
		else return -1;
	}
	return score;
}
function resolveTarget(target) {
	pruneRefs();
	let el = null;
	if (target.ref) {
		el = elementForRef(target.ref) || null;
		if (!el) return {
			ok: false,
			error: `Stale or unknown ref: ${target.ref}. Observe again.`
		};
	} else if (target.selector) {
		try {
			el = deepQuery(document, target.selector);
		} catch {
			return {
				ok: false,
				error: "Invalid CSS selector"
			};
		}
		if (!el) return {
			ok: false,
			error: `No element matches selector: ${target.selector}`
		};
	} else {
		const candidates = interactiveElements().filter((candidate) => isVisible(candidate)).map((candidate) => ({
			candidate,
			score: scoreCandidate(candidate, target)
		})).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score);
		if (candidates.length === 0) return {
			ok: false,
			error: "No matching interactive element found. Observe the pane for refs."
		};
		const topScore = candidates[0].score;
		const top = candidates.filter((entry) => entry.score === topScore);
		if (top.length > 1) return {
			ok: false,
			error: "Multiple elements match. Choose a ref from candidates or pass a more specific target.",
			candidates: top.slice(0, 6).map(({ candidate }) => ({
				ref: refFor(candidate),
				role: roleOf(candidate),
				name: nameOf(candidate)
			}))
		};
		el = candidates[0].candidate;
	}
	if (!el) return {
		ok: false,
		error: "No matching element"
	};
	el.scrollIntoView?.({
		block: "center",
		inline: "nearest"
	});
	const rect = rectOf(el);
	return {
		ok: true,
		ref: refFor(el),
		role: roleOf(el),
		name: nameOf(el),
		rect,
		editable: isEditable(el),
		value: valueOf(el)
	};
}
// src/preload/agentKernel/projection.ts
function observePage(input) {
	const projection = input.projection ?? "controls";
	const maxElements = Math.max(1, Math.min(input.maxElements ?? 90, 300));
	const maxChars = Math.max(100, Math.min(input.maxChars ?? 8e3, 4e4));
	const title = document.title || "";
	const url = location.href;
	const version = currentVersion();
	if (projection === "text") {
		const text = deepText(document).replace(/\n{3,}/g, "\n\n").trim();
		const truncated = text.length > maxChars;
		return {
			version,
			url,
			title,
			text: truncated ? text.slice(0, maxChars) : text,
			totalElements: 0,
			truncated
		};
	}
	const scanned = scanInteractive(maxElements);
	const elements = scanned.elements.map((el) => ({
		ref: el.ref,
		role: el.role,
		name: el.name,
		...el.value !== void 0 ? { value: el.value } : {},
		...el.placeholder ? { placeholder: el.placeholder } : {},
		...el.checked !== void 0 ? { checked: el.checked } : {},
		...el.disabled ? { disabled: true } : {},
		...el.rect ? { rect: el.rect } : {}
	}));
	if (projection === "summary") {
		const headings = scanHeadings();
		const firstHeading = headings[0]?.name;
		return {
			version,
			url,
			title: title || firstHeading || "",
			heading: firstHeading,
			headings: headings.map((heading) => heading.text.slice(0, 120)),
			elements,
			totalElements: scanned.total,
			truncated: scanned.truncated
		};
	}
	return {
		version,
		url,
		title,
		elements,
		totalElements: scanned.total,
		truncated: scanned.truncated
	};
}
function extractPage(input) {
	const maxChars = Math.max(100, Math.min(input.maxChars ?? 12e3, 8e4));
	const mode = input.mode ?? (input.fields || input.schema ? "fields" : "text");
	let root = document;
	if (input.selector) try {
		root = deepQuery(document, input.selector) || document;
	} catch {
		root = document;
	}
	let data;
	let truncated = false;
	if (mode === "links") {
		const links = deepQueryAll(root, "a[href]").slice(0, 250).map((anchor) => ({
			text: cleanText$1(anchor.innerText || anchor.textContent || anchor.getAttribute("aria-label") || "", 160),
			href: anchor.href
		})).filter((link) => link.text || link.href);
		data = links;
		truncated = links.length >= 250;
	} else if (mode === "table") {
		const table = deepQuery(root, "table");
		data = table ? parseTable(table) : {
			headers: [],
			rows: []
		};
	} else if (mode === "fields") data = extractFields(root, input.fields, input.schema);
	else {
		const text = deepText(root).replace(/\n{3,}/g, "\n\n").trim();
		truncated = text.length > maxChars;
		data = truncated ? text.slice(0, maxChars) : text;
	}
	return {
		version: bumpVersion(),
		url: location.href,
		mode,
		data,
		truncated
	};
}
function parseTable(table) {
	const allRows = Array.from(table.querySelectorAll("tr")).slice(0, 200);
	const cellText = (cell) => cleanText$1(cell.innerText || cell.textContent || "", 300);
	const headerRow = table.querySelector("thead tr") || allRows[0];
	return {
		headers: headerRow ? Array.from(headerRow.querySelectorAll("th,td")).map(cellText) : [],
		rows: allRows.filter((row) => row !== headerRow).map((row) => Array.from(row.querySelectorAll("th,td")).map(cellText))
	};
}
function extractFields(root, fields, schema) {
	const schemaProps = schema && typeof schema === "object" && "properties" in schema && schema.properties && typeof schema.properties === "object" ? schema.properties : {};
	const mapping = { ...fields || {} };
	for (const key of Object.keys(schemaProps)) if (!(key in mapping)) mapping[key] = key;
	const result = {};
	for (const [key, hint] of Object.entries(mapping)) {
		const el = findField(root, hint || key);
		if (!el) {
			result[key] = null;
			continue;
		}
		const raw = el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement ? el.value : cleanText$1(el.innerText || el.textContent || "", 1e3);
		const type = schemaProps[key]?.type;
		if ((type === "number" || type === "integer") && raw.trim() !== "" && Number.isFinite(Number(raw.replace(/[$,%\s]/g, "")))) result[key] = Number(raw.replace(/[$,%\s]/g, ""));
		else if (type === "boolean") result[key] = /^(true|yes|1|on)$/i.test(raw.trim());
		else result[key] = cleanText$1(raw, 1e3);
	}
	return result;
}
function findField(root, hint) {
	try {
		if (/^[#.[]/.test(hint)) {
			const direct = deepQuery(root, hint);
			if (direct) return direct;
		}
	} catch {}
	const escaped = hint.replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
	try {
		const byAttr = deepQuery(root, `[name="${escaped}"],[data-testid="${escaped}"],[aria-label="${escaped}"],[id="${escaped}"]`);
		if (byAttr) return byAttr;
	} catch {}
	const wanted = hint.replace(/\s+/g, " ").trim().toLowerCase();
	const candidates = deepQueryAll(root, "input,textarea,select,[aria-label],[data-testid],[contenteditable='true'],span,p,td,dd,strong,h1,h2,h3,h4");
	for (const candidate of candidates) if ((candidate.getAttribute("aria-label") || candidate.getAttribute("placeholder") || candidate.innerText || candidate.textContent || "").replace(/\s+/g, " ").trim().toLowerCase() === wanted) return candidate;
	for (const candidate of candidates) if ((candidate.getAttribute("aria-label") || candidate.getAttribute("placeholder") || candidate.innerText || candidate.textContent || "").replace(/\s+/g, " ").trim().toLowerCase().includes(wanted)) return candidate;
	return null;
}
// src/preload/agentKernel/articleInline.ts
var SKIP_TAGS = /* @__PURE__ */ new Set([
	"script",
	"style",
	"noscript",
	"template",
	"iframe",
	"svg",
	"canvas",
	"video",
	"audio",
	"object",
	"embed",
	"form",
	"input",
	"button",
	"select",
	"textarea",
	"nav",
	"aside",
	"dialog",
	"menu",
	"link",
	"meta"
]);
var SKIP_ROLES = /* @__PURE__ */ new Set([
	"navigation",
	"banner",
	"contentinfo",
	"complementary",
	"dialog",
	"search",
	"menu",
	"menubar",
	"toolbar",
	"button"
]);
var CLUTTER_TOKENS = /* @__PURE__ */ new Set([
	"cookie",
	"cookies",
	"consent",
	"gdpr",
	"newsletter",
	"subscribe",
	"signup",
	"share",
	"sharing",
	"social",
	"related",
	"recommended",
	"recommendations",
	"advert",
	"advertisement",
	"ads",
	"ad",
	"sponsor",
	"sponsored",
	"promo",
	"promotion",
	"banner",
	"popup",
	"modal",
	"overlay",
	"breadcrumb",
	"breadcrumbs",
	"sidebar",
	"navbar",
	"navigation",
	"masthead",
	"site-header",
	"site-footer",
	"skip-link",
	"comments",
	"comment-list",
	"sr-only",
	"visually-hidden",
	"offscreen",
	"catlinks",
	"navbox",
	"noprint",
	"printfooter",
	"editsection",
	"shortdescription",
	"ambox"
]);
var INLINE_TAGS = /* @__PURE__ */ new Set([
	"a",
	"span",
	"strong",
	"b",
	"em",
	"i",
	"u",
	"s",
	"strike",
	"del",
	"code",
	"kbd",
	"samp",
	"var",
	"mark",
	"small",
	"sub",
	"sup",
	"abbr",
	"time",
	"label",
	"q",
	"cite",
	"dfn",
	"bdi",
	"bdo",
	"wbr",
	"img",
	"br",
	"font"
]);
function classHint(el) {
	return `${el.getAttribute("id") || ""} ${el.getAttribute("class") || ""}`;
}
function isClutter(el) {
	const tag = el.tagName.toLowerCase();
	if (SKIP_TAGS.has(tag)) return true;
	if (tag === "header" || tag === "footer") try {
		if (!el.closest("article, [role='article']")) return true;
	} catch {
		return true;
	}
	const role = (el.getAttribute("role") || "").toLowerCase();
	if (role && SKIP_ROLES.has(role)) return true;
	if (el.hasAttribute("hidden") || el.getAttribute("aria-hidden") === "true") return true;
	const style = el.getAttribute("style") || "";
	if (/display\s*:\s*none|visibility\s*:\s*hidden/i.test(style)) return true;
	const hint = classHint(el).toLowerCase();
	if (!hint.trim()) return false;
	return hint.split(/[\s_-]+/).some((token) => CLUTTER_TOKENS.has(token));
}
function cleanText(value) {
	return (value || "").replace(/\s+/g, " ").trim();
}
function resolveUrl(raw, baseUrl, allowMail = false) {
	if (!raw) return "";
	try {
		const url = new URL(raw.trim(), baseUrl);
		if (url.protocol === "http:" || url.protocol === "https:") return url.href;
		if (allowMail && (url.protocol === "mailto:" || url.protocol === "tel:")) return url.href;
	} catch {}
	return "";
}
function imageMarkdown(el, baseUrl) {
	const width = Number(el.getAttribute("width") || 0);
	const height = Number(el.getAttribute("height") || 0);
	if (width > 0 && width <= 2 || height > 0 && height <= 2) return "";
	const src = resolveUrl(el.getAttribute("src"), baseUrl);
	const alt = cleanText(el.getAttribute("alt") || "");
	if (!src) return alt;
	return `![${alt}](${src})`;
}
function inlineElement(el, baseUrl) {
	const tag = el.tagName.toLowerCase();
	if (tag === "br") return "\n";
	if (tag === "img") return imageMarkdown(el, baseUrl);
	if (tag === "a") {
		const href = resolveUrl(el.getAttribute("href"), baseUrl, true);
		const text = cleanText(inlineChildren(el, baseUrl)) || href;
		if (!href) return text;
		if (text === href) return `<${href}>`;
		return `[${text}](${href})`;
	}
	const inner = inlineChildren(el, baseUrl);
	if (tag === "strong" || tag === "b") {
		const text = inner.trim();
		return text ? `**${text}**` : "";
	}
	if (tag === "em" || tag === "i") {
		const text = inner.trim();
		return text ? `*${text}*` : "";
	}
	if (tag === "code" || tag === "kbd" || tag === "samp") {
		const text = cleanText(inner);
		return text ? "`" + text.replace(/`/g, "'") + "`" : "";
	}
	if (tag === "del" || tag === "s" || tag === "strike") {
		const text = inner.trim();
		return text ? `~~${text}~~` : "";
	}
	return inner;
}
function inlineChildren(el, baseUrl) {
	let out = "";
	for (const child of Array.from(el.childNodes)) {
		if (child.nodeType === 3) {
			out += child.textContent || "";
			continue;
		}
		if (child.nodeType !== 1) continue;
		const childEl = child;
		if (isClutter(childEl)) continue;
		out += inlineElement(childEl, baseUrl);
	}
	return out;
}
// src/preload/agentKernel/articleMarkdown.ts
function renderList(el, baseUrl, depth) {
	const ordered = el.tagName.toLowerCase() === "ol";
	const lines = [];
	let index = 0;
	for (const child of Array.from(el.children)) {
		if (child.tagName.toLowerCase() !== "li" || isClutter(child)) continue;
		index += 1;
		const nested = [];
		let text = "";
		for (const node of Array.from(child.childNodes)) {
			if (node.nodeType === 3) {
				text += node.textContent || "";
				continue;
			}
			if (node.nodeType !== 1) continue;
			const nodeEl = node;
			if (isClutter(nodeEl)) continue;
			const tag = nodeEl.tagName.toLowerCase();
			if (tag === "ul" || tag === "ol") nested.push(nodeEl);
			else if (tag === "p" || tag === "div") text += " " + cleanText(inlineChildren(nodeEl, baseUrl));
			else text += inlineElement(nodeEl, baseUrl);
		}
		const content = text.replace(/[ \t]+/g, " ").replace(/\n+/g, " ").trim();
		if (content) lines.push(`${"  ".repeat(depth)}${ordered ? `${index}. ` : "- "}${content}`);
		for (const sub of nested) {
			const rendered = renderList(sub, baseUrl, depth + 1);
			if (rendered) lines.push(rendered);
		}
	}
	return lines.join("\n");
}
function renderTable(table, baseUrl) {
	const rows = Array.from(table.querySelectorAll("tr")).slice(0, 80).map((row) => Array.from(row.querySelectorAll("th,td")).slice(0, 12).map((cell) => cleanText(inlineChildren(cell, baseUrl)).replace(/\|/g, "\\|"))).filter((cells) => cells.length > 0);
	if (rows.length === 0) return "";
	const columns = Math.max(...rows.map((cells) => cells.length));
	const pad = (cells) => [...cells, ...Array(columns - cells.length).fill("")];
	const line = (cells) => `| ${pad(cells).join(" | ")} |`;
	const out = [line(rows[0]), `| ${Array(columns).fill("---").join(" | ")} |`];
	for (const row of rows.slice(1)) out.push(line(row));
	return out.join("\n");
}
function languageOf(pre) {
	const code = pre.querySelector("code");
	const raw = `${pre.getAttribute("class") || ""} ${code?.getAttribute("class") || ""}`;
	const match = /(?:language|lang)-([a-z0-9+#-]+)/i.exec(raw);
	return match ? match[1] : "";
}
function renderBlock(el, out, baseUrl) {
	const tag = el.tagName.toLowerCase();
	if (/^h[1-6]$/.test(tag)) {
		const text = cleanText(inlineChildren(el, baseUrl));
		if (text) out.push(`${"#".repeat(Number(tag[1]))} ${text}`);
		return;
	}
	if (tag === "p") {
		const text = inlineChildren(el, baseUrl).replace(/[ \t]+/g, " ").trim();
		if (text) out.push(text);
		return;
	}
	if (tag === "ul" || tag === "ol") {
		const list = renderList(el, baseUrl, 0);
		if (list) out.push(list);
		return;
	}
	if (tag === "blockquote") {
		const inner = [];
		renderContainer(el, inner, baseUrl);
		const text = inner.join("\n\n").trim();
		if (text) out.push(text.split("\n").map((line) => line ? `> ${line}` : ">").join("\n"));
		return;
	}
	if (tag === "pre") {
		const code = (el.textContent || "").replace(/\r\n/g, "\n").replace(/\n+$/, "");
		if (code.trim()) out.push("```" + languageOf(el) + "\n" + code + "\n```");
		return;
	}
	if (tag === "table") {
		const md = renderTable(el, baseUrl);
		if (md) out.push(md);
		return;
	}
	if (tag === "hr") {
		out.push("---");
		return;
	}
	if (tag === "img") {
		const md = imageMarkdown(el, baseUrl);
		if (md) out.push(md);
		return;
	}
	renderContainer(el, out, baseUrl);
}
function renderContainer(el, out, baseUrl) {
	let buffer = "";
	const flush = () => {
		const text = buffer.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
		if (text) out.push(text);
		buffer = "";
	};
	for (const child of Array.from(el.childNodes)) {
		if (child.nodeType === 3) {
			buffer += child.textContent || "";
			continue;
		}
		if (child.nodeType !== 1) continue;
		const childEl = child;
		if (isClutter(childEl)) continue;
		const tag = childEl.tagName.toLowerCase();
		if (INLINE_TAGS.has(tag)) {
			buffer += inlineElement(childEl, baseUrl);
			continue;
		}
		flush();
		renderBlock(childEl, out, baseUrl);
	}
	flush();
}
function toMarkdown(root, baseUrl) {
	const out = [];
	renderContainer(root, out, baseUrl);
	return out.join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
}
// src/preload/agentKernel/article.ts
var CANDIDATES = [
	"[itemprop='articleBody']",
	"article",
	"[role='article']",
	".post-content",
	".entry-content",
	".article-body",
	".article-content",
	".story-body",
	".markdown-body",
	".prose",
	"#article-body",
	"main",
	"[role='main']"
];
function clean$1(value, max = 400) {
	const text = (value || "").replace(/\s+/g, " ").trim();
	return text.length > max ? text.slice(0, max).trim() : text;
}
function textLength(el) {
	return (el.textContent || "").replace(/\s+/g, " ").trim().length;
}
function linkTextLength(el) {
	let total = 0;
	for (const anchor of Array.from(el.querySelectorAll("a"))) total += (anchor.textContent || "").trim().length;
	return total;
}
function stripClutter(body) {
	for (const el of Array.from(body.querySelectorAll("*"))) {
		if (!isClutter(el)) continue;
		try {
			el.remove();
		} catch {}
	}
}
function pickRoot(body) {
	const found = [];
	for (const selector of CANDIDATES) {
		let matches = [];
		try {
			matches = Array.from(body.querySelectorAll(selector));
		} catch {}
		for (const el of matches) {
			const len = textLength(el);
			if (len < 80) continue;
			const linkRatio = Math.min(.7, linkTextLength(el) / Math.max(1, len));
			found.push({
				el,
				len,
				score: len * (1 - linkRatio)
			});
		}
	}
	if (found.length === 0) return body;
	let root = found.reduce((best, item) => item.score > best.score ? item : best).el;
	let changed = true;
	while (changed) {
		changed = false;
		for (const item of found) {
			if (item.el === root || !root.contains(item.el)) continue;
			if (item.len >= textLength(root) * .8) {
				root = item.el;
				changed = true;
				break;
			}
		}
	}
	return root;
}
function metaValue(el) {
	if (!el) return "";
	const attr = el.getAttribute("content") || el.getAttribute("datetime") || el.getAttribute("href") || "";
	if (attr.trim()) return clean$1(attr, 300);
	return clean$1(el.textContent, 300);
}
function firstMeta(selectors) {
	for (const selector of selectors) try {
		const value = metaValue(document.querySelector(selector));
		if (value) return value;
	} catch {}
	return "";
}
function hostOf$1(url) {
	try {
		return new URL(url).hostname.replace(/^www\./i, "");
	} catch {
		return "";
	}
}
function collectLinks(root, baseUrl) {
	const seen = /* @__PURE__ */ new Set();
	const links = [];
	for (const anchor of Array.from(root.querySelectorAll("a[href]"))) {
		const raw = anchor.getAttribute("href") || "";
		let href = "";
		try {
			const url = new URL(raw.trim(), baseUrl);
			if (url.protocol === "http:" || url.protocol === "https:") href = url.href;
		} catch {}
		if (!href || seen.has(href)) continue;
		seen.add(href);
		links.push({
			text: clean$1(anchor.textContent, 120),
			href
		});
		if (links.length >= 100) break;
	}
	return links;
}
function articlePage(input = {}) {
	const href = typeof location !== "undefined" && location.href ? location.href : "";
	const host = hostOf$1(href);
	const title = firstMeta(["meta[property=\"og:title\"]", "meta[name=\"twitter:title\"]"]) || clean$1(document.querySelector("h1")?.textContent, 300) || clean$1(document.title, 300) || host;
	const siteName = firstMeta(["meta[property=\"og:site_name\"]"]) || host;
	const byline = firstMeta([
		"meta[name=\"author\"]",
		"meta[property=\"article:author\"]",
		"[rel=\"author\"]",
		"[itemprop=\"author\"]",
		".byline",
		".author",
		".post-author"
	]);
	const published = firstMeta([
		"meta[property=\"article:published_time\"]",
		"meta[name=\"date\"]",
		"meta[property=\"article:modified_time\"]",
		"time[datetime]",
		"[itemprop=\"datePublished\"]"
	]);
	const description = firstMeta(["meta[name=\"description\"]", "meta[property=\"og:description\"]"]);
	let markdown = "";
	let links = [];
	const body = document.body;
	if (body) {
		const clone = body.cloneNode(true);
		stripClutter(clone);
		const root = pickRoot(clone);
		markdown = toMarkdown(root, href);
		if (markdown.replace(/\s+/g, " ").length < 160) {
			const fallback = deepText(document).replace(/\n{3,}/g, "\n\n").trim();
			if (fallback.length > markdown.length) markdown = fallback;
		}
		links = collectLinks(root, href);
	}
	const offset = Math.max(0, Math.floor(input.offset ?? 0));
	const maxChars = Math.max(100, Math.min(input.maxChars ?? 2e4, 2e5));
	const total = markdown.length;
	const slice = total > offset ? markdown.slice(offset, offset + maxChars) : "";
	const truncated = offset + slice.length < total;
	const result = {
		version: currentVersion(),
		url: href,
		title,
		markdown: slice,
		length: total,
		truncated,
		readyState: document.readyState
	};
	if (siteName) result.siteName = siteName;
	if (byline) result.byline = byline;
	if (published) result.published = published;
	if (description) result.description = description;
	if (truncated) result.nextOffset = offset + slice.length;
	if (input.includeLinks) result.links = links;
	return result;
}
// src/preload/agentKernel/searchResults.ts
function clean(value, max = 300) {
	const text = (value || "").replace(/\s+/g, " ").trim();
	return text.length > max ? text.slice(0, max).trim() : text;
}
function hostOf(url) {
	try {
		return new URL(url).hostname.replace(/^www\./i, "");
	} catch {
		return "";
	}
}
function engineHost(host) {
	return /(^|\.)(bing\.com|duckduckgo\.com)$/i.test(host);
}
function pageUrl(raw) {
	try {
		return new URL(raw, typeof location !== "undefined" ? location.href : "http://localhost/");
	} catch {
		return null;
	}
}
function decodeDuckDuckGo(raw) {
	const url = pageUrl(raw);
	if (!url) return "";
	if (/(^|\.)duckduckgo\.com$/i.test(url.hostname)) {
		const target = url.searchParams.get("uddg");
		if (target) try {
			const parsed = new URL(target);
			if (parsed.protocol === "http:" || parsed.protocol === "https:") return parsed.href;
		} catch {}
		return "";
	}
	return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
}
function decodeBing(raw) {
	const url = pageUrl(raw);
	if (!url) return "";
	if (/(^|\.)bing\.com$/i.test(url.hostname) && url.pathname.startsWith("/ck/a")) {
		const value = url.searchParams.get("u") || "";
		if (value.startsWith("a1") && typeof atob === "function") try {
			const encoded = value.slice(2).replace(/-/g, "+").replace(/_/g, "/");
			const padded = encoded.padEnd(encoded.length + (4 - encoded.length % 4) % 4, "=");
			const decoded = atob(padded);
			if (/^https?:\/\//i.test(decoded)) return decoded;
		} catch {}
		return "";
	}
	return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
}
function isBlockedPage() {
	if (document.querySelector("form#challenge-form, form[action*='anomaly'], form[action*='challenge'], .anomaly-modal, #b_captcha, .b_captcha, .g-recaptcha, iframe[src*='captcha']")) return true;
	return /captcha|verify you are human|are you a robot|attention required|just a moment|too many requests/i.test(document.title || "");
}
function detectEngine() {
	if (document.querySelector("#urls .result, #urls article.result, article.result h3 a")) return "searxng";
	if (document.querySelector("li.b_algo")) return "bing";
	if (document.querySelector("a.result-link, a.result__a")) return "duckduckgo";
	return "generic";
}
function parseDuckDuckGo(limit) {
	const results = [];
	let total = 0;
	for (const anchor of Array.from(document.querySelectorAll("a.result-link, a.result__a"))) {
		const url = decodeDuckDuckGo(anchor.getAttribute("href") || "");
		const title = clean(anchor.textContent, 200);
		if (!url || !title || results.some((item) => item.url === url)) continue;
		total += 1;
		if (results.length >= limit) continue;
		const row = anchor.closest("tr, .result");
		const nextRow = row?.tagName === "TR" ? row.nextElementSibling : null;
		const snippet = clean((row?.querySelector(".result__snippet, .result-snippet") || nextRow?.querySelector(".result-snippet, .result__snippet"))?.textContent, 300);
		results.push({
			rank: results.length + 1,
			title,
			url,
			...snippet ? { snippet } : {},
			host: hostOf(url)
		});
	}
	return {
		results,
		total
	};
}
function parseBing(limit) {
	const results = [];
	let total = 0;
	for (const block of Array.from(document.querySelectorAll("li.b_algo"))) {
		const anchor = block.querySelector("h2 a[href]");
		if (!anchor) continue;
		const url = decodeBing(anchor.getAttribute("href") || "");
		const title = clean(block.querySelector("h2")?.textContent || anchor.textContent, 200);
		if (!url || !title || results.some((item) => item.url === url)) continue;
		total += 1;
		if (results.length >= limit) continue;
		const snippet = clean(block.querySelector(".b_caption p, .b_caption, .b_snippet, p")?.textContent, 300);
		results.push({
			rank: results.length + 1,
			title,
			url,
			...snippet ? { snippet } : {},
			host: hostOf(url)
		});
	}
	return {
		results,
		total
	};
}
function parseSearxng(limit) {
	const results = [];
	let total = 0;
	for (const block of Array.from(document.querySelectorAll("#urls .result, #urls article.result, article.result"))) {
		const anchor = block.querySelector("h3 a[href], h4 a[href], a.url_header[href], h3 a, a[href]");
		if (!anchor) continue;
		const url = pageUrl(anchor.getAttribute("href") || "");
		const title = clean(block.querySelector("h3, h4")?.textContent || anchor.textContent, 200);
		if (!url || url.protocol !== "http:" && url.protocol !== "https:" || !title) continue;
		if (results.some((item) => item.url === url.href)) continue;
		total += 1;
		if (results.length >= limit) continue;
		const snippet = clean(block.querySelector(".content, .result-content, p")?.textContent, 300);
		results.push({
			rank: results.length + 1,
			title,
			url: url.href,
			...snippet ? { snippet } : {},
			host: hostOf(url.href)
		});
	}
	return {
		results,
		total
	};
}
function parseGeneric(limit) {
	const results = [];
	let total = 0;
	const anchors = Array.from(document.querySelectorAll("main a[href], #search a[href], ol a[href], a[href]"));
	for (const anchor of anchors) {
		const url = pageUrl(anchor.getAttribute("href") || "");
		if (!url || url.protocol !== "http:" && url.protocol !== "https:") continue;
		if (engineHost(url.hostname)) continue;
		const title = clean(anchor.textContent, 200);
		if (title.length < 3 || results.some((item) => item.url === url.href)) continue;
		total += 1;
		if (results.length >= limit) continue;
		const snippet = clean((anchor.closest("li, article, .result, div")?.textContent || "").replace(title, ""), 240);
		results.push({
			rank: results.length + 1,
			title,
			url: url.href,
			...snippet ? { snippet } : {},
			host: hostOf(url.href)
		});
	}
	return {
		results,
		total
	};
}
function searchResultsPage(input = {}) {
	const limit = Math.max(1, Math.min(input.limit ?? 8, 20));
	let query = clean(input.query, 500);
	if (!query) try {
		query = new URL(location.href).searchParams.get("q") || "";
	} catch {}
	if (!query) query = clean(document.title, 200);
	const engine = detectEngine();
	if (isBlockedPage()) return {
		version: currentVersion(),
		engine,
		query,
		results: [],
		truncated: false,
		blocked: true
	};
	const parsed = engine === "duckduckgo" ? parseDuckDuckGo(limit) : engine === "bing" ? parseBing(limit) : engine === "searxng" ? parseSearxng(limit) : parseGeneric(limit);
	return {
		version: currentVersion(),
		engine,
		query,
		results: parsed.results,
		truncated: parsed.total > parsed.results.length
	};
}
// src/preload/agentPaneShims.ts
var AGENT_SIGNAL_ATTR = "data-apposition-signal";
function installAgentPageShims() {
	var STORE = "data-apposition-signal";
	function report(detail) {
		try {
			var root = document.documentElement;
			if (!root) return;
			var list = [];
			try {
				list = JSON.parse(root.getAttribute(STORE) || "[]");
			} catch (e) {
				list = [];
			}
			if (!Array.isArray(list)) list = [];
			if (list.length < 25) list.push(detail);
			root.setAttribute(STORE, JSON.stringify(list));
		} catch (e) {}
	}
	function noteMessage(value) {
		return String(value === void 0 ? "" : value).slice(0, 500);
	}
	try {
		Object.defineProperty(navigator, "webdriver", {
			get: function() {
				return false;
			},
			configurable: true,
			enumerable: true
		});
	} catch (e) {}
	try {
		if (!navigator.plugins || navigator.plugins.length === 0) Object.defineProperty(navigator, "plugins", {
			get: function() {
				return [
					{
						name: "Chrome PDF Plugin",
						filename: "internal-pdf-viewer",
						description: "Portable Document Format"
					},
					{
						name: "Chrome PDF Viewer",
						filename: "mhjfbmdgcfjbbpaeojofohoefgiehjai",
						description: "Portable Document Format"
					},
					{
						name: "Native Client",
						filename: "internal-nacl-plugin",
						description: "Native Client Executable"
					}
				];
			},
			configurable: true,
			enumerable: true
		});
	} catch (e) {}
	try {
		Object.defineProperty(navigator, "language", {
			get: function() {
				return "en-US";
			},
			configurable: true,
			enumerable: true
		});
		Object.defineProperty(navigator, "languages", {
			get: function() {
				return ["en-US", "en"];
			},
			configurable: true,
			enumerable: true
		});
	} catch (e) {}
	try {
		var chrome = window.chrome;
		if (!chrome) chrome = window.chrome = {};
		if (!chrome.runtime) chrome.runtime = {};
		if (!chrome.csi) chrome.csi = function() {
			return {
				startE: Date.now(),
				onloadT: Date.now(),
				pageT: performance.now(),
				tran: 15
			};
		};
		if (!chrome.loadTimes) chrome.loadTimes = function() {
			return {
				commitLoadTime: Date.now() / 1e3,
				connectionInfo: "h2",
				finishDocumentLoadTime: Date.now() / 1e3,
				finishLoadTime: Date.now() / 1e3,
				firstPaintAfterLoadTime: 0,
				firstPaintTime: Date.now() / 1e3,
				navigationType: "Other",
				npnNegotiatedProtocol: "h2",
				requestTime: Date.now() / 1e3 - .16,
				startLoadTime: Date.now() / 1e3 - .3,
				wasAlternateProtocolAvailable: false,
				wasFetchedViaSpdy: true,
				wasNpnNegotiated: true
			};
		};
	} catch (e) {}
	try {
		var PKC = window.PublicKeyCredential;
		if (PKC) {
			PKC.isUserVerifyingPlatformAuthenticatorAvailable = function() {
				return Promise.resolve(false);
			};
			PKC.isConditionalMediationAvailable = function() {
				return Promise.resolve(false);
			};
		}
	} catch (e) {}
	try {
		Document.prototype.hasFocus = function() {
			return true;
		};
		window.addEventListener("blur", function(e) {
			if (e.target === window) e.stopImmediatePropagation();
		}, true);
	} catch (e) {}
	try {
		window.alert = function(message) {
			report({
				kind: "dialog",
				dialog: "alert",
				message: noteMessage(message)
			});
		};
		window.confirm = function(message) {
			report({
				kind: "dialog",
				dialog: "confirm",
				message: noteMessage(message)
			});
			return false;
		};
		window.prompt = function(message, fallback) {
			report({
				kind: "dialog",
				dialog: "prompt",
				message: noteMessage(message)
			});
			return fallback === void 0 || fallback === null ? null : String(fallback);
		};
		window.print = function() {
			report({
				kind: "dialog",
				dialog: "print",
				message: "Print dialog blocked"
			});
		};
	} catch (e) {}
	try {
		function isFileInput(node) {
			var el = node;
			return Boolean(el && el.tagName === "INPUT" && String(el.type).toLowerCase() === "file");
		}
		function blockFilePicker() {
			report({
				kind: "file-picker",
				message: "File upload needs a person to choose a file."
			});
		}
		document.addEventListener("click", function(event) {
			var path = typeof event.composedPath === "function" ? event.composedPath() : [event.target];
			for (var i = 0; i < path.length; i++) if (isFileInput(path[i])) {
				event.preventDefault();
				event.stopImmediatePropagation();
				blockFilePicker();
				return;
			}
		}, true);
		var nativeClick = HTMLInputElement.prototype.click;
		HTMLInputElement.prototype.click = function() {
			if (isFileInput(this)) {
				blockFilePicker();
				return;
			}
			return nativeClick.apply(this, arguments);
		};
		if (typeof window.showOpenFilePicker === "function") window.showOpenFilePicker = function() {
			blockFilePicker();
			return Promise.reject(new DOMException("File picker is unavailable in a headless agent page", "AbortError"));
		};
	} catch (e) {}
	try {
		var nativePlay = HTMLMediaElement.prototype.play;
		HTMLMediaElement.prototype.play = function() {
			try {
				this.muted = true;
			} catch (e) {}
			if (typeof nativePlay === "function") return nativePlay.apply(this, arguments);
			return Promise.resolve();
		};
		function silence(event) {
			var target = event && event.target;
			if (target && typeof target.muted === "boolean") target.muted = true;
		}
		document.addEventListener("play", silence, true);
		document.addEventListener("playing", silence, true);
	} catch (e) {}
}
// src/preload/agentKernel/signals.ts
var MAX_SIGNALS = 25;
var ALLOWED_KINDS = /* @__PURE__ */ new Set([
	"dialog",
	"file-picker",
	"download"
]);
function takeSignals() {
	if (typeof document === "undefined") return [];
	const root = document.documentElement;
	if (!root) return [];
	const raw = root.getAttribute(AGENT_SIGNAL_ATTR);
	if (!raw) return [];
	root.removeAttribute(AGENT_SIGNAL_ATTR);
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return [];
	}
	if (!Array.isArray(parsed)) return [];
	const out = [];
	for (const item of parsed.slice(0, MAX_SIGNALS)) {
		if (!item || typeof item !== "object") continue;
		const signal = item;
		if (!ALLOWED_KINDS.has(signal.kind)) continue;
		out.push({
			kind: signal.kind,
			dialog: signal.dialog,
			message: typeof signal.message === "string" ? signal.message.slice(0, 500) : void 0
		});
	}
	return out;
}
// src/preload/agentKernel/execute.ts
function executeKernelCommand(command) {
	try {
		switch (command.type) {
			case "observe": return {
				ok: true,
				result: observePage(command)
			};
			case "resolve": return {
				ok: true,
				result: resolveTarget(command.target)
			};
			case "extract": return {
				ok: true,
				result: extractPage(command)
			};
			case "probe": return {
				ok: true,
				result: probePage(command)
			};
			case "article": return {
				ok: true,
				result: articlePage(command)
			};
			case "searchResults": return {
				ok: true,
				result: searchResultsPage(command)
			};
			case "signals": return {
				ok: true,
				result: { signals: takeSignals() }
			};
			case "actDom": {
				const result = applyDomAction(command.action, command.target, command.value, command.key);
				return result.ok ? {
					ok: true,
					result
				} : {
					ok: false,
					error: result.error,
					result
				};
			}
			default: return {
				ok: false,
				error: "Unknown kernel command"
			};
		}
	} catch (error) {
		return {
			ok: false,
			error: error?.message || "Kernel command failed"
		};
	}
}
function applyDomAction(action, target, value, key) {
	let el = null;
	let resolvedRef;
	if (target) {
		const resolved = resolveTarget(target);
		if (!resolved.ok) return resolved;
		resolvedRef = resolved.ref;
		el = resolved.ref ? elementForRef(resolved.ref) || null : null;
	} else if (action === "press") el = deepActiveElement();
	if (action === "scroll" && !el) {
		window.scrollBy({
			top: Number(value || 600),
			behavior: "instant"
		});
		bumpVersion();
		return {
			ok: true,
			data: "scrolled"
		};
	}
	if (!el) return {
		ok: false,
		error: "No target element"
	};
	const base = () => {
		el.scrollIntoView?.({
			block: "center",
			inline: "nearest"
		});
		const rect = el.getBoundingClientRect();
		return {
			ok: true,
			ref: resolvedRef,
			role: roleOf(el),
			name: nameOf(el),
			rect: {
				x: Math.round(rect.left),
				y: Math.round(rect.top),
				width: Math.round(rect.width),
				height: Math.round(rect.height)
			},
			editable: isEditable(el)
		};
	};
	if (action === "click") {
		el.focus?.();
		el.click?.();
		bumpVersion();
		return base();
	}
	if (action === "focus") {
		el.focus?.();
		bumpVersion();
		return base();
	}
	if (action === "scroll") {
		el.scrollIntoView?.({
			block: "center",
			inline: "nearest"
		});
		window.scrollBy?.({
			top: Number(value || 0),
			behavior: "instant"
		});
		bumpVersion();
		return base();
	}
	if (action === "fill") {
		if (!isEditable(el)) return {
			ok: false,
			error: "Target is not editable"
		};
		const text = value ?? "";
		el.focus?.();
		if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
			const proto = el instanceof HTMLInputElement ? HTMLInputElement.prototype : HTMLTextAreaElement.prototype;
			const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
			if (setter) setter.call(el, text);
			else el.value = text;
		} else el.textContent = text;
		el.dispatchEvent(new InputEvent("input", {
			bubbles: true,
			composed: true,
			data: text,
			inputType: "insertText"
		}));
		el.dispatchEvent(new Event("change", { bubbles: true }));
		bumpVersion();
		return {
			...base(),
			data: text
		};
	}
	if (action === "select") {
		if (!(el instanceof HTMLSelectElement)) return {
			ok: false,
			error: "Target is not a select"
		};
		const wanted = value ?? "";
		const match = Array.from(el.options).find((option) => option.value === wanted || option.text.trim() === wanted.trim());
		if (!match) return {
			ok: false,
			error: `Option not found: ${wanted}`
		};
		el.value = match.value;
		el.dispatchEvent(new Event("input", { bubbles: true }));
		el.dispatchEvent(new Event("change", { bubbles: true }));
		bumpVersion();
		return {
			...base(),
			data: el.value
		};
	}
	if (action === "check" || action === "uncheck") {
		if (!(el instanceof HTMLInputElement) || el.type !== "checkbox" && el.type !== "radio") return {
			ok: false,
			error: "Target is not a checkbox or radio"
		};
		const next = action === "check";
		if (el.checked !== next) {
			el.click?.();
			if (el.checked !== next) el.checked = next;
			el.dispatchEvent(new Event("input", { bubbles: true }));
			el.dispatchEvent(new Event("change", { bubbles: true }));
		}
		bumpVersion();
		return {
			...base(),
			data: String(el.checked)
		};
	}
	if (action === "press") {
		el.focus?.();
		const keyName = key || value || "Enter";
		const init = {
			key: keyName,
			bubbles: true,
			cancelable: true
		};
		el.dispatchEvent(new KeyboardEvent("keydown", init));
		el.dispatchEvent(new KeyboardEvent("keypress", init));
		el.dispatchEvent(new KeyboardEvent("keyup", init));
		bumpVersion();
		return {
			...base(),
			data: keyName
		};
	}
	return {
		ok: false,
		error: `Unsupported action: ${action}`
	};
}
function probePage(input) {
	const title = document.title || "";
	const url = location.href;
	let found = true;
	if (input.selector) try {
		found = found && Boolean(deepQuery(document, input.selector));
	} catch {
		found = false;
	}
	if (input.text) {
		const body = deepText(document).toLowerCase();
		found = found && body.includes(input.text.toLowerCase());
	}
	if (input.url) found = found && url.includes(input.url);
	return {
		version: currentVersion(),
		url,
		title,
		readyState: document.readyState,
		found
	};
}
// src/preload/agentKernel/index.ts
var initialized = false;
function initAgentKernel() {
	if (initialized) return;
	initialized = true;
	electron.ipcRenderer.on(require_src.AGENT_CHANNELS.KERNEL_CMD, (_event, request) => {
		if (!request || typeof request.id !== "string" || !request.command) return;
		try {
			if (request.command.type === "observe" && document.readyState === "loading") resetIndex();
			const outcome = executeKernelCommand(request.command);
			electron.ipcRenderer.send(require_src.AGENT_CHANNELS.KERNEL_RESULT, {
				id: request.id,
				ok: outcome.ok,
				result: outcome.result,
				error: outcome.error
			});
		} catch (error) {
			electron.ipcRenderer.send(require_src.AGENT_CHANNELS.KERNEL_RESULT, {
				id: request.id,
				ok: false,
				error: error?.message || "Agent kernel failed"
			});
		}
	});
}
Object.defineProperty(exports, "initAgentKernel", {
	enumerable: true,
	get: function() {
		return initAgentKernel;
	}
});
Object.defineProperty(exports, "installAgentPageShims", {
	enumerable: true,
	get: function() {
		return installAgentPageShims;
	}
});
