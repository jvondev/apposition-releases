import { D as DoubleBezel, E as ModalShell, H as addEvent, K as insert, W as delegateEvents, ft as onSettled, rt as For, st as createComponent, tt as template } from "./index-BSpGJaQW.js";
// src/renderer/src/features/modals/WhatsNewModal.tsx
var _tmpl$ = /* @__PURE__ */ template(`<div class="p-6 flex flex-col gap-5 text-content-primary select-none"><div class="flex flex-col gap-2"><div class="flex items-center justify-between"><span class="inline-flex items-center px-2 py-0.5 rounded-full type-telemetry font-medium bg-surface-canvas border border-line-subtle text-content-secondary"></span><button class="text-content-muted hover:text-content-primary transition-colors p-1 -mr-1 rounded-md cursor-pointer"aria-label=Close><svg width=16 height=16 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18></line></svg></button></div><h2 class="type-title font-bold text-content-primary leading-snug"></h2></div><div class="flex flex-col gap-3 py-1"></div><div class="flex items-center justify-between pt-3 border-t border-line-subtle"><button class="type-caption font-medium text-content-secondary hover:text-content-primary transition-colors inline-flex items-center gap-1 cursor-pointer"><span>All release notes</span><svg width=12 height=12 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><line x1=5 y1=12 x2=19 y2=12></line><polyline points="12 5 19 12 12 19"></polyline></svg></button><button class="px-4 py-2 rounded-xl bg-surface-elevated border border-line-strong text-content-primary hover:bg-surface-hover active:bg-surface-hover type-ui font-semibold transition-all shadow-double-bezel-flat cursor-pointer">Got it`);
var _tmpl$2 = /* @__PURE__ */ template(`<div class="w-6 h-6 rounded-lg bg-surface-elevated text-content-primary flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-line-subtle"><svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2.5 stroke-linecap=round stroke-linejoin=round><polyline points="20 6 9 17 4 12">`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class="flex flex-col gap-0.5"><h3 class="type-ui font-semibold text-content-primary leading-tight"></h3><p class="type-caption text-content-secondary leading-relaxed">`);
function WhatsNewModal(props) {
	const versionTag = () => props.release?.tag || `v${props.release?.version || "1.0.0"}`;
	onSettled(() => {
		const __solidCleanups = [];
		const handleKeyDown = (e) => {
			if (e.key === "Enter" && props.isOpen) {
				e.preventDefault();
				props.onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		__solidCleanups.push(() => window.removeEventListener("keydown", handleKeyDown));
		if (__solidCleanups.length > 0) return () => {
			for (const __cleanup of __solidCleanups) __cleanup();
		};
	});
	return createComponent(ModalShell, {
		get isOpen() {
			return props.isOpen;
		},
		get onClose() {
			return props.onClose;
		},
		maxWidthClass: "max-w-md",
		get children() {
			var _el$ = _tmpl$();
			var _el$2 = _el$.firstChild;
			var _el$3 = _el$2.firstChild;
			var _el$4 = _el$3.firstChild;
			var _el$5 = _el$4.nextSibling;
			var _el$6 = _el$3.nextSibling;
			var _el$7 = _el$2.nextSibling;
			var _el$9 = _el$7.nextSibling.firstChild;
			var _el$10 = _el$9.nextSibling;
			insert(_el$4, versionTag);
			addEvent(_el$5, "click", props.onClose, true);
			insert(_el$6, () => {
				return props.release?.title || `What's New in Apposition ${versionTag()}`;
			});
			insert(_el$7, createComponent(For, {
				get each() {
					return props.release?.highlights || [];
				},
				children: (item, idx) => createComponent(DoubleBezel, {
					size: "md",
					elevation: "flat",
					variant: "light",
					class: "w-full",
					innerClass: "p-3.5 flex items-start gap-3 bg-surface-canvas hover:bg-surface-hover transition-colors",
					get children() {
						return [_tmpl$2(), (() => {
							var _el$12 = _tmpl$3();
							var _el$13 = _el$12.firstChild;
							var _el$14 = _el$13.nextSibling;
							insert(_el$13, () => {
								return item.title;
							});
							insert(_el$14, () => {
								return item.description;
							});
							return _el$12;
						})()];
					}
				})
			}));
			addEvent(_el$9, "click", props.onViewAll, true);
			addEvent(_el$10, "click", props.onClose, true);
			return _el$;
		}
	});
}
delegateEvents(["click"]);
export { WhatsNewModal as default };
