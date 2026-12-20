// packages/contracts/src/models/layout.ts
function asPaneId(id) {
	return id;
}
Object.freeze({
	tier: "free",
	maxWorkspaces: 5,
	maxTabsPerWorkspace: 1e400,
	maxActiveProfiles: 2,
	maxFloatingPanes: 1,
	allowProxy: false,
	allowCustomUa: false,
	autoTabHibernation: false,
	autoSessionRestore: false,
	maxDeviceSeats: 1,
	dualDeviceSeats: false,
	maxActivePowerUps: 2
});
Object.freeze({
	tier: "tier1",
	maxWorkspaces: 1e400,
	maxTabsPerWorkspace: 1e400,
	maxActiveProfiles: 2,
	maxFloatingPanes: 1,
	allowProxy: false,
	allowCustomUa: false,
	autoTabHibernation: true,
	autoSessionRestore: false,
	maxDeviceSeats: 1,
	dualDeviceSeats: false,
	maxActivePowerUps: 3
});
Object.freeze({
	tier: "tier2",
	maxWorkspaces: 1e400,
	maxTabsPerWorkspace: 1e400,
	maxActiveProfiles: 1e400,
	maxFloatingPanes: 1e400,
	allowProxy: false,
	allowCustomUa: true,
	autoTabHibernation: true,
	autoSessionRestore: true,
	maxDeviceSeats: 2,
	dualDeviceSeats: true,
	maxActivePowerUps: 1e400
});
Object.freeze({
	tier: "tier3",
	maxWorkspaces: 1e400,
	maxTabsPerWorkspace: 1e400,
	maxActiveProfiles: 1e400,
	maxFloatingPanes: 1e400,
	allowProxy: true,
	allowCustomUa: true,
	autoTabHibernation: true,
	autoSessionRestore: true,
	maxDeviceSeats: 5,
	dualDeviceSeats: true,
	maxActivePowerUps: 1e400
});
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
Object.defineProperty(exports, "resolveBspHitAt", {
	enumerable: true,
	get: function() {
		return resolveBspHitAt;
	}
});
