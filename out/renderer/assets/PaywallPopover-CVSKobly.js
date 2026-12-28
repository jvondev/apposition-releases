import { B as isFounderLifetimeAvailable, D as DoubleBezel, G as effect, H as addEvent, I as syncOverlayFocus, J as readShallow, K as insert, L as layoutStore, R as setLayoutStore, U as className, V as Portal, W as delegateEvents, et as style, ft as onSettled, q as memo, rt as For, st as createComponent, tt as template, ut as createSignal, z as PRICING } from "./index-BSpGJaQW.js";
import { n as useLicenseActivationController, t as UniversalActivationCard } from "./UniversalActivationCard-CDvLeRLl.js";
// packages/ui/src/FeatureComparisonTable.tsx
var _tmpl$$3 = /* @__PURE__ */ template(`<div class="w-full font-sans select-none"><div class="overflow-x-auto rounded-xl border border-line-subtle bg-surface-panel shadow-2xs [webkit-overflow-scrolling:touch]"><div class="sm:hidden text-center py-1.5 px-3 type-telemetry text-content-muted font-telemetry flex items-center justify-center gap-1.5 border-b border-line-subtle bg-surface-elevated/40"><span>Swipe horizontally to compare plans</span><span>→</span></div><table class="w-full min-w-[780px] text-left border-collapse"><thead><tr class="border-b border-line-subtle bg-surface-elevated/80 type-caption font-semibold text-content-primary"><th>Feature</th><th>Free</th><th><div class="font-bold text-content-primary">Solo</div><div class="type-caption text-content-muted font-normal mt-0.5">$4–$5/mo</div></th><th><div class="font-semibold text-content-primary">Team</div><div class="type-caption text-content-muted font-normal mt-0.5">Waitlist only</div></th><th><div class="font-bold text-content-primary">Lifetime</div><div class="type-caption text-content-muted font-normal mt-0.5">$99 one-time • 2027</div></th></tr></thead><tbody class="divide-y divide-line-subtle type-caption text-content-secondary">`);
var _tmpl$2$2 = /* @__PURE__ */ template(`<tr class="hover:bg-surface-elevated/40 transition-colors"><td></td><td></td><td></td><td></td><td>`);
var _tmpl$3$2 = /* @__PURE__ */ template(`<tr class="bg-surface-elevated/50 font-semibold text-content-primary type-telemetry uppercase tracking-wider"><td colspan=5>`);
var COMPARISON_DATA = [
	{
		name: "Workspace & Window Canvas",
		free: "",
		solo: "",
		team: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Dedicated Workspaces",
		free: "Unlimited",
		solo: "Unlimited",
		team: "Unlimited",
		lifetime: "Unlimited"
	},
	{
		name: "Split-View Canvas Tiling",
		free: "Unlimited Panes",
		solo: "Unlimited Panes",
		team: "Unlimited Panes",
		lifetime: "Unlimited Panes"
	},
	{
		name: "Floating Windows (PiP)",
		free: "1 Active Window",
		solo: "Unlimited",
		team: "Unlimited",
		lifetime: "Unlimited"
	},
	{
		name: "Spotlight Command Palette (Cmd+K)",
		free: "✓ Included",
		solo: "✓ Included",
		team: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Workspace Themes & Custom Icons",
		free: "✓ Included",
		solo: "✓ Included",
		team: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Session & Tab State Persistence",
		free: "✓ Local SQLite",
		solo: "✓ Local SQLite",
		team: "✓ Local SQLite",
		lifetime: "✓ Local SQLite"
	},
	{
		name: "Power-Ups",
		free: "",
		solo: "",
		team: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Free Power-Ups",
		free: "Unlimited",
		solo: "Unlimited",
		team: "Unlimited",
		lifetime: "Unlimited"
	},
	{
		name: "Premium Power-Ups",
		free: "— (Solo/Team only)",
		solo: "✓ All Included",
		team: "✓ All Included",
		lifetime: "✓ All Included"
	},
	{
		name: "Ad Blocking & Auto-Focus Expansion",
		free: "✓ Free Power-Ups",
		solo: "✓ Free Power-Ups",
		team: "✓ Free Power-Ups",
		lifetime: "✓ Free Power-Ups"
	},
	{
		name: "Multi-Account & Profile Sandboxing",
		free: "",
		solo: "",
		team: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Isolated Account Profiles (Multi-Login)",
		free: "2 Profiles",
		solo: "Unlimited Profiles",
		team: "Unlimited Profiles",
		lifetime: "Unlimited Profiles"
	},
	{
		name: "Custom Proxy Integration (HTTP & SOCKS5)",
		free: "—",
		solo: "✓ Included (BYO Proxy)",
		team: "✓ Included (BYO Proxy)",
		lifetime: "✓ Included (BYO Proxy)"
	},
	{
		name: "Custom User-Agent & Device Emulation",
		free: "—",
		solo: "✓ Included",
		team: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Local-First Privacy (Zero Cloud Telemetry)",
		free: "✓ 100% On-Device",
		solo: "✓ 100% On-Device",
		team: "✓ 100% On-Device",
		lifetime: "✓ 100% On-Device"
	},
	{
		name: "Performance & Multitasking Continuity",
		free: "",
		solo: "",
		team: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Smart Background Tab Hibernation",
		free: "—",
		solo: "✓ Automatic",
		team: "✓ Automatic",
		lifetime: "✓ Automatic"
	},
	{
		name: "Split Session Snapshots & Instant Restore",
		free: "—",
		solo: "✓ Included",
		team: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Licensing, Updates & Support",
		free: "",
		solo: "",
		team: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Active Computers",
		free: "1 Computer",
		solo: "2 Computers",
		team: "2 per seat",
		lifetime: "2 Computers (1 seat)"
	},
	{
		name: "Team Features",
		free: "—",
		solo: "—",
		team: "Min. 2 seats (waitlist)",
		lifetime: "— (excluded)"
	},
	{
		name: "Self-Serve Device License Migration",
		free: "—",
		solo: "✓ Instant Portal",
		team: "✓ Instant Portal",
		lifetime: "✓ Instant Portal"
	},
	{
		name: "Software Updates",
		free: "Core Updates",
		solo: "✓ All Solo Releases",
		team: "✓ All Solo Releases",
		lifetime: "✓ Future Solo Updates"
	},
	{
		name: "30-Day Money-Back Guarantee",
		free: "—",
		solo: "✓ 100% Full Refund",
		team: "—",
		lifetime: "✓ 100% Full Refund"
	},
	{
		name: "Customer Support Channel",
		free: "Online Guides",
		solo: "Priority Email (<12h)",
		team: "Priority Email",
		lifetime: "Priority Email"
	}
];
var FeatureComparisonTable = (props) => {
	var _el$ = _tmpl$$3();
	var _el$5 = _el$.firstChild.firstChild.nextSibling.firstChild;
	var _el$7 = _el$5.firstChild.firstChild;
	var _el$8 = _el$7.nextSibling;
	var _el$9 = _el$8.nextSibling;
	var _el$10 = _el$9.nextSibling;
	var _el$11 = _el$10.nextSibling;
	var _el$12 = _el$5.nextSibling;
	insert(_el$12, createComponent(For, {
		each: COMPARISON_DATA,
		children: (row) => memo(() => {
			return memo(() => {
				return !row.isHeader;
			})() ? (() => {
				var _el$13 = _tmpl$2$2();
				var _el$14 = _el$13.firstChild;
				var _el$15 = _el$14.nextSibling;
				var _el$16 = _el$15.nextSibling;
				var _el$17 = _el$16.nextSibling;
				var _el$18 = _el$17.nextSibling;
				insert(_el$14, () => {
					return row.name;
				});
				insert(_el$15, () => {
					return row.free;
				});
				insert(_el$16, () => {
					return row.solo;
				});
				insert(_el$17, () => {
					return row.team;
				});
				insert(_el$18, () => {
					return row.lifetime;
				});
				effect(() => {
					return {
						e: `px-4 font-medium text-content-primary ${props.compact ? "py-1.5" : "py-2"}`,
						t: `px-3 text-center text-content-muted ${props.compact ? "py-1.5" : "py-2"}`,
						a: `px-3 text-center font-medium bg-surface-elevated/60 text-content-primary ${props.compact ? "py-1.5" : "py-2"}`,
						o: `px-3 text-center text-content-muted ${props.compact ? "py-1.5" : "py-2"}`,
						i: `px-3 text-center font-semibold text-content-primary ${props.compact ? "py-1.5" : "py-2"}`
					};
				}, ({ e, t, a, o, i }, _p$) => {
					className(_el$14, e, _p$?.e);
					className(_el$15, t, _p$?.t);
					className(_el$16, a, _p$?.a);
					className(_el$17, o, _p$?.o);
					className(_el$18, i, _p$?.i);
				});
				return _el$13;
			})() : (() => {
				var _el$19 = _tmpl$3$2();
				var _el$20 = _el$19.firstChild;
				insert(_el$20, () => {
					return row.name;
				});
				effect(() => `px-4 text-content-muted ${props.compact ? "py-1.5" : "py-2"}`, (_v$, _$p) => {
					className(_el$20, _v$, _$p);
				});
				return _el$19;
			})();
		})
	}));
	effect(() => {
		return {
			e: `px-4 w-[28%] ${props.compact ? "py-2" : "py-3"}`,
			t: `px-3 w-[18%] text-center text-content-muted ${props.compact ? "py-2" : "py-3"}`,
			a: `px-3 w-[18%] text-center bg-surface-elevated/60 ${props.compact ? "py-2" : "py-3"}`,
			o: `px-3 w-[18%] text-center text-content-muted ${props.compact ? "py-2" : "py-3"}`,
			i: `px-3 w-[18%] text-center ${props.compact ? "py-2" : "py-3"}`
		};
	}, ({ e, t, a, o, i }, _p$) => {
		className(_el$7, e, _p$?.e);
		className(_el$8, t, _p$?.t);
		className(_el$9, a, _p$?.a);
		className(_el$10, o, _p$?.o);
		className(_el$11, i, _p$?.i);
	});
	return _el$;
};
// src/renderer/src/features/modals/paywallReason.ts
function getPaywallReasonText(reason) {
	switch (reason) {
		case "profile":
		case "multi_account": return "Free plan includes 2 isolated client profiles. Upgrade to Solo to manage unlimited client logins simultaneously.";
		case "proxy_feature": return "Custom proxy setup (HTTP & SOCKS5) is included in Solo. Upgrade to configure your own proxies for each account.";
		case "floating_pane": return "Free plan includes 1 floating PiP window. Upgrade to Solo to keep unlimited notes, spreadsheets, and reference docs open on top.";
		case "premium_power_up": return "This Power-Up is included in Solo. Upgrade to unlock all Premium Power-Ups.";
		default: return "Upgrade to Solo to manage all your client accounts and work projects in one clean desktop app.";
	}
}
// src/renderer/src/features/modals/usePaywallController.ts
function usePaywallController() {
	const [selectedCycle, setSelectedCycle] = createSignal(isFounderLifetimeAvailable() ? "lifetime" : "annual");
	const activation = useLicenseActivationController({
		onSuccess: () => {
			setLayoutStore((draft) => {
				draft.showPaywall = false;
			});
			setLayoutStore((draft) => {
				draft.paywallAnchor = null;
			});
		},
		closeDelayMs: 1200
	});
	onSettled(() => {
		const __solidCleanups = [];
		syncOverlayFocus();
		const handleKeyDown = (e) => {
			if (e.key === "Escape" && layoutStore.showPaywall) {
				e.preventDefault();
				close();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		__solidCleanups.push(() => window.removeEventListener("keydown", handleKeyDown));
		if (__solidCleanups.length > 0) return () => {
			for (const __cleanup of __solidCleanups) __cleanup();
		};
	});
	const getReasonText = () => getPaywallReasonText(layoutStore.paywallReason);
	const getPopoverStyle = (isWide = false) => {
		const anchor = layoutStore.paywallAnchor;
		if (!anchor) return {
			top: "50%",
			left: "50%",
			transform: "translate(-50%, -50%)"
		};
		const popoverWidth = isWide ? 1040 : 420;
		const popoverHeight = isWide ? 620 : activation.requiresEmail() ? 540 : 480;
		let left = anchor.left + anchor.width + 16;
		if (left + popoverWidth > window.innerWidth - 20) left = Math.max(20, anchor.left - popoverWidth - 16);
		let top = Math.max(20, anchor.top + anchor.height / 2 - popoverHeight / 2);
		if (top + popoverHeight > window.innerHeight - 20) top = Math.max(20, window.innerHeight - popoverHeight - 20);
		return {
			top: `${top}px`,
			left: `${left}px`
		};
	};
	const handleBuy = async () => {
		if (typeof navigator !== "undefined" && !navigator.onLine) {
			window.dispatchEvent(new CustomEvent("app:toast", { detail: {
				message: "You are offline. Connect to the internet to purchase.",
				type: "error"
			} }));
			return;
		}
		try {
			let checkoutUrl = await window.api?.getCheckoutUrl?.();
			if (!checkoutUrl) checkoutUrl = "https://checkout.freemius.com/mode/dialog/plugin/38794/plan/65379/";
			try {
				const parsed = new URL(checkoutUrl);
				const cycle = selectedCycle() === "lifetime" && !isFounderLifetimeAvailable() ? "annual" : selectedCycle();
				parsed.searchParams.set("billing_cycle", cycle);
				checkoutUrl = parsed.toString();
			} catch {}
			window.electron?.ipcRenderer.send("window.openExternal", checkoutUrl);
		} catch {
			window.electron?.ipcRenderer.send("window.openExternal", "https://checkout.freemius.com/mode/dialog/plugin/38794/plan/65379/");
		}
	};
	const close = () => {
		setLayoutStore((draft) => {
			draft.showPaywall = false;
		});
		setLayoutStore((draft) => {
			draft.paywallAnchor = null;
		});
		activation.reset();
	};
	return {
		...activation,
		selectedCycle,
		setSelectedCycle,
		getReasonText,
		getPopoverStyle,
		handleBuy,
		close
	};
}
// src/renderer/src/features/modals/PaywallPlanSelector.tsx
var _tmpl$$2 = /* @__PURE__ */ template(`<div class="flex items-center justify-between"><div class="min-w-0 pr-2"><h4 class="type-body font-semibold text-content-primary leading-tight"></h4><p class="type-caption text-content-secondary mt-0.5 leading-normal"></p></div><div class="text-right shrink-0"><div class="flex items-baseline justify-end gap-0.5 font-telemetry"><span class="type-title font-bold text-content-primary"></span></div><span class="type-telemetry text-content-muted font-normal">`);
var _tmpl$2$1 = /* @__PURE__ */ template(`<button type=button class="w-full py-2.5 bg-surface-elevated border border-line-strong hover:bg-surface-hover text-content-primary font-medium rounded-xl type-ui transition-all shadow-double-bezel-flat active:shadow-double-bezel-active flex items-center justify-center gap-1.5 cursor-pointer"><span></span><svg xmlns=http://www.w3.org/2000/svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round class="opacity-70 group-hover:opacity-100"><line x1=5 y1=12 x2=19 y2=12></line><polyline points="12 5 19 12 12 19">`);
var _tmpl$3$1 = /* @__PURE__ */ template(`<div class="flex flex-col gap-3"><div class="flex items-center p-1 bg-surface-panel rounded-xl border border-line-subtle">`);
var _tmpl$4$1 = /* @__PURE__ */ template(`<button type=button><span></span><span class="type-telemetry font-telemetry px-1 py-0.2 rounded font-semibold bg-surface-panel text-content-secondary border border-line-subtle">`);
var _tmpl$5$1 = /* @__PURE__ */ template(`<span class="type-caption text-content-muted font-sans">/mo`);
function PaywallPlanSelector(props) {
	const cycles = () => isFounderLifetimeAvailable() ? [
		"lifetime",
		"annual",
		"monthly"
	] : ["annual", "monthly"];
	const priceFor = (cycle) => {
		if (cycle === "lifetime") return `$${PRICING.founderLifetime.priceUsd}`;
		if (cycle === "annual") return `$${PRICING.solo.yearlyMonthlyUsd}/mo`;
		return `$${PRICING.solo.monthlyUsd}/mo`;
	};
	const titleFor = (cycle) => cycle === "lifetime" ? PRICING.founderLifetime.name : cycle === "annual" ? `${PRICING.solo.name} — Annual` : `${PRICING.solo.name} — Monthly`;
	const descFor = (cycle) => cycle === "lifetime" ? `Pay once, use forever. Solo features and future Solo updates, through 2027. Capped at ${PRICING.founderLifetime.licenseCap.toLocaleString("en-US")} licenses.` : cycle === "annual" ? `Billed once a year ($${PRICING.solo.yearlyUsd}/yr). Save 20% with all Premium Power-Ups.` : `Billed monthly ($${PRICING.solo.monthlyUsd}/mo). Cancel anytime with one click.`;
	const mainPriceFor = (cycle) => cycle === "lifetime" ? `$${PRICING.founderLifetime.priceUsd}` : cycle === "annual" ? `$${PRICING.solo.yearlyMonthlyUsd}` : `$${PRICING.solo.monthlyUsd}`;
	const subPriceFor = (cycle) => cycle === "lifetime" ? "One-time fee • Solo, 1 seat" : cycle === "annual" ? `$${PRICING.solo.yearlyUsd} billed yearly` : "Billed monthly";
	const ctaFor = (cycle) => cycle === "lifetime" ? `Get Lifetime — $${PRICING.founderLifetime.priceUsd}` : cycle === "annual" ? `Subscribe Yearly — $${PRICING.solo.yearlyUsd}/yr` : `Subscribe Monthly — $${PRICING.solo.monthlyUsd}/mo`;
	var _el$ = _tmpl$3$1();
	var _el$2 = _el$.firstChild;
	insert(_el$2, createComponent(For, {
		get each() {
			return cycles();
		},
		children: (cycle) => (() => {
			var _el$13 = _tmpl$4$1();
			var _el$14 = _el$13.firstChild;
			var _el$15 = _el$14.nextSibling;
			_el$13._$$click = () => props.setSelectedCycle(cycle);
			insert(_el$14, cycle === "lifetime" ? "Lifetime" : cycle === "annual" ? "Annual" : "Monthly");
			insert(_el$15, () => {
				return priceFor(cycle);
			});
			effect(() => `flex-1 py-1.5 type-caption rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${props.selectedCycle() === cycle ? "bg-surface-elevated text-content-primary shadow-xs font-semibold border border-line-subtle" : "text-content-muted hover:text-content-primary font-medium"}`, (_v$, _$p) => {
				className(_el$13, _v$, _$p);
			});
			return _el$13;
		})()
	}));
	insert(_el$, createComponent(DoubleBezel, {
		size: "md",
		elevation: "flat",
		class: "w-full",
		innerClass: "bg-surface-panel/70 p-3.5 rounded-xl border border-line-subtle flex flex-col gap-3",
		get children() {
			return [(() => {
				var _el$3 = _tmpl$$2();
				var _el$4 = _el$3.firstChild;
				var _el$5 = _el$4.firstChild;
				var _el$6 = _el$5.nextSibling;
				var _el$8 = _el$4.nextSibling.firstChild;
				var _el$9 = _el$8.firstChild;
				var _el$10 = _el$8.nextSibling;
				insert(_el$5, () => {
					return titleFor(props.selectedCycle());
				});
				insert(_el$6, () => {
					return descFor(props.selectedCycle());
				});
				insert(_el$9, () => {
					return mainPriceFor(props.selectedCycle());
				});
				insert(_el$8, (() => {
					var _c$ = memo(() => {
						return props.selectedCycle() !== "lifetime";
					});
					return () => {
						return _c$() ? _tmpl$5$1() : void 0;
					};
				})(), null);
				insert(_el$10, () => {
					return subPriceFor(props.selectedCycle());
				});
				return _el$3;
			})(), (() => {
				var _el$11 = _tmpl$2$1();
				var _el$12 = _el$11.firstChild;
				addEvent(_el$11, "click", props.onBuy, true);
				insert(_el$12, () => {
					return ctaFor(props.selectedCycle());
				});
				return _el$11;
			})()];
		}
	}), null);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/modals/PaywallComparisonPanel.tsx
var _tmpl$$1 = /* @__PURE__ */ template(`<div class="w-[620px] max-h-[calc(100vh-48px)] overflow-y-auto bg-surface-elevated text-content-primary ring-1 ring-white/10 border border-line-default rounded-[18px] shadow-double-bezel-elevated p-5 animate-in fade-in slide-in-from-left-6 duration-300 pointer-events-auto select-none flex flex-col gap-3"><div class="flex items-center justify-between pb-3 border-b border-line-subtle"><div><div class="inline-flex items-center gap-1.5 px-2 py-0.5 bg-surface-panel rounded-full border border-line-subtle mb-1"><span class="w-1.5 h-1.5 rounded-full bg-content-primary"></span><span class="type-telemetry font-semibold tracking-wide text-content-secondary uppercase leading-none">Detailed Plan Specs</span></div><h3 class="type-title font-bold text-content-primary leading-tight">Compare Features & Limits</h3><p class="type-caption text-content-muted mt-0.5 font-normal">Everything included in Free, Solo, Team (waitlist), and Lifetime</p></div><button type=button class="text-content-muted hover:text-content-primary transition-colors p-1.5 rounded-lg hover:bg-surface-hover cursor-pointer"title="Close comparison"><svg xmlns=http://www.w3.org/2000/svg width=16 height=16 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18>`);
function PaywallComparisonPanel(props) {
	var _el$ = _tmpl$$1();
	var _el$4 = _el$.firstChild.firstChild.nextSibling;
	addEvent(_el$4, "click", props.onClose, true);
	insert(_el$, createComponent(FeatureComparisonTable, { compact: true }), null);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/modals/PaywallPopover.tsx
var _tmpl$ = /* @__PURE__ */ template(`<div data-overlay-chrome class="fixed inset-0 z-[99998] bg-transparent pointer-events-auto">`);
var _tmpl$2 = /* @__PURE__ */ template(`<div data-overlay-chrome role=dialog aria-modal=true data-overlay-modal=true class="fixed z-[99999] flex items-start gap-4 transition-all duration-300 ease-out pointer-events-auto"><div class="w-[420px] max-h-[calc(100vh-40px)] overflow-y-auto bg-surface-elevated text-content-primary ring-1 ring-white/10 border border-line-default rounded-[18px] shadow-double-bezel-elevated p-5 animate-in fade-in zoom-in-[0.98] duration-200 select-none relative"><button class="absolute top-4 right-4 text-content-muted hover:text-content-primary transition-colors p-1.5 rounded-lg hover:bg-surface-hover cursor-pointer"title=Close><svg width=14 height=14 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18></line></svg></button><div class="flex flex-col gap-3"><div><div class="inline-flex items-center gap-1.5 px-2 py-0.5 bg-surface-panel rounded-md border border-line-subtle mb-2"><span class="type-telemetry font-semibold tracking-wider text-content-secondary uppercase leading-none">Apposition Solo</span></div><h3 class="type-title font-semibold text-content-primary leading-tight">Unlock full access</h3></div><p class="type-body text-content-secondary leading-relaxed font-normal">`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class="flex flex-col gap-2.5"><button type=button class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-surface-panel hover:bg-surface-hover border border-line-subtle text-left transition-colors group cursor-pointer"><div class="flex items-center gap-2"><svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round class="text-content-muted group-hover:text-content-primary transition-colors"><rect width=18 height=18 x=3 y=3 rx=2></rect><path d="M9 3v18"></path><path d="M15 3v18"></path></svg><span class="type-ui font-medium text-content-secondary group-hover:text-content-primary transition-colors">See full plan comparison</span></div><div class="flex items-center gap-1.5 type-caption font-medium text-content-muted group-hover:text-content-secondary transition-colors"><span></span><svg width=12 height=12 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round class="transition-transform duration-200"><polyline points="9 18 15 12 9 6"></polyline></svg></div></button><div class=pt-1>`);
var _tmpl$4 = /* @__PURE__ */ template(`<div class="flex flex-col items-center justify-center py-4 text-center animate-in zoom-in-95 duration-200"><div class="w-10 h-10 bg-surface-panel rounded-full flex items-center justify-center text-content-primary mb-2 border border-line-subtle"><svg xmlns=http://www.w3.org/2000/svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2.5 stroke-linecap=round stroke-linejoin=round><polyline points="20 6 9 17 4 12"></polyline></svg></div><p class="type-ui font-semibold text-content-primary">Solo Activated!</p><p class="type-caption text-content-muted mt-0.5 font-normal">You're all set. Unlimited client profiles, Premium Power-Ups, proxy, and unlimited floating windows are ready to use.`);
var _tmpl$5 = /* @__PURE__ */ template(`<div class="pt-2 border-t border-line-subtle space-y-2 animate-in fade-in duration-150"><div class="flex items-center justify-between type-caption text-content-secondary font-medium"><span>Activate License</span><button type=button class="text-content-muted hover:text-content-primary type-telemetry cursor-pointer">Close`);
var _tmpl$6 = /* @__PURE__ */ template(`<div class="text-center pt-1 border-t border-line-subtle"><button type=button class="type-caption text-content-muted hover:text-content-primary transition-colors cursor-pointer">Already have a license key? <span class="underline underline-offset-2">Enter key`);
function PaywallPopover() {
	const ctrl = usePaywallController();
	const [showActivation, setShowActivation] = createSignal(false);
	const [showComparison, setShowComparison] = createSignal(false);
	const isActivationOpen = () => showActivation() || !!ctrl.key() || ctrl.requiresEmail() || !!ctrl.error();
	return memo(() => {
		return memo(() => {
			return !!layoutStore.showPaywall;
		})() ? createComponent(Portal, { get children() {
			return [(() => {
				var _el$ = _tmpl$();
				_el$._$$mousedown = (e) => {
					e.preventDefault();
					e.stopPropagation();
					ctrl.close();
				};
				return _el$;
			})(), (() => {
				var _el$2 = _tmpl$2();
				var _el$4 = _el$2.firstChild.firstChild;
				var _el$5 = _el$4.nextSibling;
				var _el$7 = _el$5.firstChild.nextSibling;
				_el$2._$$mousedown = (e) => {
					syncOverlayFocus();
					e.stopPropagation();
				};
				addEvent(_el$4, "click", ctrl.close, true);
				insert(_el$7, () => {
					return ctrl.getReasonText();
				});
				insert(_el$5, (() => {
					var _c$ = memo(() => {
						return !ctrl.success();
					});
					return () => {
						return _c$() ? (() => {
							var _el$8 = _tmpl$3();
							var _el$9 = _el$8.firstChild;
							var _el$12 = _el$9.firstChild.nextSibling.firstChild;
							var _el$13 = _el$12.nextSibling;
							var _el$14 = _el$9.nextSibling;
							insert(_el$8, createComponent(PaywallPlanSelector, {
								get selectedCycle() {
									return ctrl.selectedCycle;
								},
								get setSelectedCycle() {
									return ctrl.setSelectedCycle;
								},
								get onBuy() {
									return ctrl.handleBuy;
								}
							}), _el$9);
							_el$9._$$click = () => setShowComparison(!showComparison());
							insert(_el$12, () => {
								return showComparison() ? "Hide comparison" : "All features";
							});
							insert(_el$14, (() => {
								var _c$3 = memo(() => {
									return !!isActivationOpen();
								});
								return () => {
									return _c$3() ? (() => {
										var _el$16 = _tmpl$5();
										var _el$19 = _el$16.firstChild.firstChild.nextSibling;
										_el$19._$$click = () => setShowActivation(false);
										insert(_el$16, createComponent(UniversalActivationCard, {
											controller: ctrl,
											variant: "inline",
											showTitle: false
										}), null);
										return _el$16;
									})() : (() => {
										var _el$20 = _tmpl$6();
										var _el$21 = _el$20.firstChild;
										_el$21._$$click = () => setShowActivation(true);
										return _el$20;
									})();
								};
							})());
							effect(() => !!showComparison(), (_v$) => {
								_el$13.classList.toggle("rotate-180", _v$);
							});
							return _el$8;
						})() : _tmpl$4();
					};
				})(), null);
				insert(_el$2, (() => {
					var _c$2 = memo(() => {
						return !!showComparison();
					});
					return () => {
						return _c$2() ? createComponent(PaywallComparisonPanel, { onClose: () => setShowComparison(false) }) : void 0;
					};
				})(), null);
				effect(() => readShallow(ctrl.getPopoverStyle(showComparison())), (_v$, _$p) => {
					style(_el$2, _v$, _$p);
				});
				return _el$2;
			})()];
		} }) : void 0;
	});
}
delegateEvents(["mousedown", "click"]);
export { PaywallPopover as default };
