import { $ as createSignal, A as Portal, D as syncOverlayFocus, F as insert, I as memo, K as For, L as readShallow, M as className, N as delegateEvents, O as layoutStore, P as effect, U as style, W as template, X as createComponent, j as addEvent, k as setLayoutStore, o as DoubleBezel, tt as onSettled } from "./index-BGPjesaK.js";
import { n as useLicenseActivationController, t as UniversalActivationCard } from "./UniversalActivationCard-CArgEWn6.js";
// packages/ui/src/FeatureComparisonTable.tsx
var _tmpl$$3 = /* @__PURE__ */ template(`<div class="w-full font-sans select-none"><div class="overflow-x-auto rounded-xl border border-line-subtle bg-surface-panel shadow-2xs [webkit-overflow-scrolling:touch]"><div class="sm:hidden text-center py-1.5 px-3 type-telemetry text-content-muted font-telemetry flex items-center justify-center gap-1.5 border-b border-line-subtle bg-surface-elevated/40"><span>Swipe horizontally to compare plans</span><span>→</span></div><table class="w-full min-w-[620px] text-left border-collapse"><thead><tr class="border-b border-line-subtle bg-surface-elevated/80 type-caption font-semibold text-content-primary"><th>Feature</th><th>Free Forever</th><th>Pro ($10 - $12/mo)</th><th><div class="font-bold text-content-primary">Lifetime ($149)</div><div class="type-caption text-content-muted font-normal mt-0.5">Pay once, own forever</div></th></tr></thead><tbody class="divide-y divide-line-subtle type-caption text-content-secondary">`);
var _tmpl$2$2 = /* @__PURE__ */ template(`<tr class="hover:bg-surface-elevated/40 transition-colors"><td></td><td></td><td></td><td>`);
var _tmpl$3$2 = /* @__PURE__ */ template(`<tr class="bg-surface-elevated/50 font-semibold text-content-primary type-telemetry uppercase tracking-wider"><td colspan=4>`);
var COMPARISON_DATA = [
	{
		name: "Workspace & Window Canvas",
		starter: "",
		pro: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Dedicated Workspaces",
		starter: "5 Workspaces",
		pro: "Unlimited",
		lifetime: "Unlimited"
	},
	{
		name: "Split-View Canvas Tiling",
		starter: "Unlimited Panes",
		pro: "Unlimited Panes",
		lifetime: "Unlimited Panes"
	},
	{
		name: "Detached Floating Windows (PiP)",
		starter: "1 Active Window",
		pro: "Unlimited",
		lifetime: "Unlimited"
	},
	{
		name: "Spotlight Command Palette (Cmd+K)",
		starter: "✓ Included",
		pro: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Workspace Themes & Custom Icons",
		starter: "✓ Included",
		pro: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Session & Tab State Persistence",
		starter: "✓ Local SQLite",
		pro: "✓ Local SQLite",
		lifetime: "✓ Local SQLite"
	},
	{
		name: "Multi-Account & Profile Sandboxing",
		starter: "",
		pro: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Isolated Account Profiles (Multi-Login)",
		starter: "2 Profiles",
		pro: "Unlimited Profiles",
		lifetime: "Unlimited Profiles"
	},
	{
		name: "Cookie Partition Sandboxing",
		starter: "✓ Sandboxed (Up to 2)",
		pro: "✓ Sandboxed per Profile",
		lifetime: "✓ Sandboxed per Profile"
	},
	{
		name: "Custom Proxy Integration (HTTP & SOCKS5)",
		starter: "—",
		pro: "✓ Supported (BYO Proxy)",
		lifetime: "✓ Supported (BYO Proxy)"
	},
	{
		name: "Custom User-Agent & Device Emulation",
		starter: "—",
		pro: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Local-First Privacy (Zero Cloud Telemetry)",
		starter: "✓ 100% On-Device",
		pro: "✓ 100% On-Device",
		lifetime: "✓ 100% On-Device"
	},
	{
		name: "Performance & Multitasking Continuity",
		starter: "",
		pro: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Smart Background Tab Hibernation",
		starter: "—",
		pro: "✓ Automatic",
		lifetime: "✓ Automatic"
	},
	{
		name: "Background Audio & Media Continuity",
		starter: "—",
		pro: "✓ Persistent Playback",
		lifetime: "✓ Persistent Playback"
	},
	{
		name: "Split Session Snapshots & Instant Restore",
		starter: "—",
		pro: "✓ Included",
		lifetime: "✓ Included"
	},
	{
		name: "Licensing, Updates & Support",
		starter: "",
		pro: "",
		lifetime: "",
		isHeader: true
	},
	{
		name: "Active Workstation License",
		starter: "1 Computer",
		pro: "1 Active Seat",
		lifetime: "1 Active Seat"
	},
	{
		name: "Self-Serve Device License Migration",
		starter: "—",
		pro: "✓ Instant Portal",
		lifetime: "✓ Instant Portal"
	},
	{
		name: "Software Updates",
		starter: "Core Updates",
		pro: "✓ All Pro Releases",
		lifetime: "✓ All Future Releases Included"
	},
	{
		name: "14-Day Money-Back Guarantee",
		starter: "—",
		pro: "✓ 100% Full Refund",
		lifetime: "✓ 100% Full Refund"
	},
	{
		name: "Customer Support Channel",
		starter: "Online Guides",
		pro: "Priority Email (<12h)",
		lifetime: "Direct Founder Priority"
	}
];
var FeatureComparisonTable = (props) => {
	var _el$ = _tmpl$$3();
	var _el$5 = _el$.firstChild.firstChild.nextSibling.firstChild;
	var _el$7 = _el$5.firstChild.firstChild;
	var _el$8 = _el$7.nextSibling;
	var _el$9 = _el$8.nextSibling;
	var _el$10 = _el$9.nextSibling;
	var _el$11 = _el$5.nextSibling;
	insert(_el$11, createComponent(For, {
		each: COMPARISON_DATA,
		children: (row) => memo(() => {
			return memo(() => {
				return !row.isHeader;
			})() ? (() => {
				var _el$12 = _tmpl$2$2();
				var _el$13 = _el$12.firstChild;
				var _el$14 = _el$13.nextSibling;
				var _el$15 = _el$14.nextSibling;
				var _el$16 = _el$15.nextSibling;
				insert(_el$13, () => {
					return row.name;
				});
				insert(_el$14, () => {
					return row.starter;
				});
				insert(_el$15, () => {
					return row.pro;
				});
				insert(_el$16, () => {
					return row.lifetime;
				});
				effect(() => {
					return {
						e: `px-4 font-medium text-content-primary ${props.compact ? "py-1.5" : "py-2"}`,
						t: `px-3 text-center text-content-muted ${props.compact ? "py-1.5" : "py-2"}`,
						a: `px-3 text-center font-medium bg-brand-primary/10 text-brand-primary ${props.compact ? "py-1.5" : "py-2"}`,
						o: `px-3 text-center font-semibold text-content-primary ${props.compact ? "py-1.5" : "py-2"}`
					};
				}, ({ e, t, a, o }, _p$) => {
					className(_el$13, e, _p$?.e);
					className(_el$14, t, _p$?.t);
					className(_el$15, a, _p$?.a);
					className(_el$16, o, _p$?.o);
				});
				return _el$12;
			})() : (() => {
				var _el$17 = _tmpl$3$2();
				var _el$18 = _el$17.firstChild;
				insert(_el$18, () => {
					return row.name;
				});
				effect(() => `px-4 text-content-muted ${props.compact ? "py-1.5" : "py-2"}`, (_v$, _$p) => {
					className(_el$18, _v$, _$p);
				});
				return _el$17;
			})();
		})
	}));
	effect(() => {
		return {
			e: `px-4 w-2/5 ${props.compact ? "py-2" : "py-3"}`,
			t: `px-3 w-1/5 text-center text-content-muted ${props.compact ? "py-2" : "py-3"}`,
			a: `px-3 w-1/5 text-center bg-brand-primary/10 text-brand-primary ${props.compact ? "py-2" : "py-3"}`,
			o: `px-3 w-1/5 text-center ${props.compact ? "py-2" : "py-3"}`
		};
	}, ({ e, t, a, o }, _p$) => {
		className(_el$7, e, _p$?.e);
		className(_el$8, t, _p$?.t);
		className(_el$9, a, _p$?.a);
		className(_el$10, o, _p$?.o);
	});
	return _el$;
};
// src/renderer/src/features/modals/paywallReason.ts
function getPaywallReasonText(reason) {
	const tier = layoutStore.capabilities?.tier ?? "free";
	switch (reason) {
		case "workspace_limit": return "Free plan includes up to 5 workspaces. Upgrade to Pro to organize unlimited client and business projects side-by-side.";
		case "profile":
		case "multi_account":
			if (tier === "tier1") return "Managing 3 or more client accounts on the same site requires Tier 2 or Pro. Upgrade your plan to manage all client logins at once.";
			return "Free plan includes 2 isolated account profiles. Upgrade to Pro to manage unlimited client logins simultaneously.";
		case "proxy_feature":
			if (tier === "tier1" || tier === "tier2") return "Custom proxy setup (HTTP & SOCKS5) requires Tier 3 or Pro. Upgrade your plan to configure your own proxies for each account.";
			return "Custom proxy setup (HTTP & SOCKS5) is a Pro feature. Upgrade to Pro to configure your own proxies for each account.";
		case "floating_pane": return "Free plan includes 1 pinned reference window. Upgrade to Pro to keep unlimited notes, spreadsheets, and reference docs open on top.";
		case "power_up_limit": return "Free plan runs up to 2 Power-Ups at a time. Upgrade to Pro to run them all at once.";
		default: return "Upgrade to Pro to manage all your client accounts and work projects in one clean desktop app.";
	}
}
// src/renderer/src/features/modals/usePaywallController.ts
function usePaywallController() {
	const [selectedCycle, setSelectedCycle] = createSignal("lifetime");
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
				parsed.searchParams.set("billing_cycle", selectedCycle());
				if (selectedCycle() === "lifetime") parsed.searchParams.set("coupon", "FOUNDER149");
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
var _tmpl$$2 = /* @__PURE__ */ template(`<div class="flex items-center justify-between"><div class="min-w-0 pr-2"><h4 class="type-body font-semibold text-content-primary leading-tight"></h4><p class="type-caption text-content-secondary mt-0.5 leading-normal"></p></div><div class="text-right shrink-0"><!><!><!>`);
var _tmpl$2$1 = /* @__PURE__ */ template(`<button type=button class="w-full py-2.5 bg-surface-elevated border border-line-strong hover:bg-surface-hover text-content-primary font-medium rounded-xl type-ui transition-all shadow-double-bezel-flat active:shadow-double-bezel-active flex items-center justify-center gap-1.5 cursor-pointer"><span></span><svg xmlns=http://www.w3.org/2000/svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round class="opacity-70 group-hover:opacity-100"><line x1=5 y1=12 x2=19 y2=12></line><polyline points="12 5 19 12 12 19">`);
var _tmpl$3$1 = /* @__PURE__ */ template(`<div class="flex flex-col gap-3"><div class="flex items-center p-1 bg-surface-panel rounded-xl border border-line-subtle"><button type=button><span>Lifetime</span><span class="type-telemetry font-telemetry px-1 py-0.2 rounded font-semibold bg-surface-panel text-content-secondary border border-line-subtle">$149</span></button><button type=button><span>Annual</span><span class="type-telemetry font-telemetry px-1 py-0.2 rounded font-semibold bg-surface-panel text-content-secondary border border-line-subtle">-17%</span></button><button type=button><span>Monthly`);
var _tmpl$4$1 = /* @__PURE__ */ template(`<div class="flex items-baseline justify-end font-telemetry"><span class="type-title font-bold text-content-primary">$149`);
var _tmpl$5$1 = /* @__PURE__ */ template(`<span class="type-telemetry text-content-muted font-medium">One-time fee`);
var _tmpl$6$1 = /* @__PURE__ */ template(`<div class="flex items-baseline justify-end gap-0.5 font-telemetry"><span class="type-title font-bold text-content-primary">$10</span><span class="type-caption text-content-muted font-sans">/mo`);
var _tmpl$7 = /* @__PURE__ */ template(`<span class="type-telemetry text-content-muted font-normal">$120 billed yearly`);
var _tmpl$8 = /* @__PURE__ */ template(`<div class="flex items-baseline justify-end gap-0.5 font-telemetry"><span class="type-title font-bold text-content-primary">$12</span><span class="type-caption text-content-muted font-sans">/mo`);
var _tmpl$9 = /* @__PURE__ */ template(`<span class="type-telemetry text-content-muted font-normal">Billed monthly`);
function PaywallPlanSelector(props) {
	var _el$ = _tmpl$3$1();
	var _el$3 = _el$.firstChild.firstChild;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$4.nextSibling;
	_el$3._$$click = () => props.setSelectedCycle("lifetime");
	_el$4._$$click = () => props.setSelectedCycle("annual");
	_el$5._$$click = () => props.setSelectedCycle("monthly");
	insert(_el$, createComponent(DoubleBezel, {
		size: "md",
		elevation: "flat",
		class: "w-full",
		innerClass: "bg-surface-panel/70 p-3.5 rounded-xl border border-line-subtle flex flex-col gap-3",
		get children() {
			return [(() => {
				var _el$6 = _tmpl$$2();
				var _el$7 = _el$6.firstChild;
				var _el$8 = _el$7.firstChild;
				var _el$9 = _el$8.nextSibling;
				var _el$10 = _el$7.nextSibling;
				var _el$11 = _el$10.firstChild;
				var _el$12 = _el$11.nextSibling;
				var _el$13 = _el$12.nextSibling;
				insert(_el$8, (() => {
					var _c$ = memo(() => {
						return props.selectedCycle() === "lifetime";
					});
					return () => {
						return _c$() ? "Lifetime License" : props.selectedCycle() === "annual" ? "Annual Plan" : "Monthly Plan";
					};
				})());
				insert(_el$9, (() => {
					var _c$2 = memo(() => {
						return props.selectedCycle() === "lifetime";
					});
					return () => {
						return _c$2() ? "Pay once, use forever. All future updates included." : props.selectedCycle() === "annual" ? "Billed once a year ($120/yr). Save 17% with priority support." : "Billed monthly ($12/mo). Cancel anytime with one click.";
					};
				})());
				insert(_el$10, (() => {
					var _c$3 = memo(() => {
						return props.selectedCycle() === "lifetime";
					});
					return () => {
						return _c$3() ? [_tmpl$4$1(), _tmpl$5$1()] : void 0;
					};
				})(), _el$11);
				insert(_el$10, (() => {
					var _c$4 = memo(() => {
						return props.selectedCycle() === "annual";
					});
					return () => {
						return _c$4() ? [_tmpl$6$1(), _tmpl$7()] : void 0;
					};
				})(), _el$12);
				insert(_el$10, (() => {
					var _c$5 = memo(() => {
						return props.selectedCycle() === "monthly";
					});
					return () => {
						return _c$5() ? [_tmpl$8(), _tmpl$9()] : void 0;
					};
				})(), _el$13);
				return _el$6;
			})(), (() => {
				var _el$14 = _tmpl$2$1();
				var _el$15 = _el$14.firstChild;
				addEvent(_el$14, "click", props.onBuy, true);
				insert(_el$15, (() => {
					var _c$6 = memo(() => {
						return props.selectedCycle() === "lifetime";
					});
					return () => {
						return _c$6() ? "Get Lifetime License — $149" : props.selectedCycle() === "annual" ? "Subscribe Yearly — $120/yr" : "Subscribe Monthly — $12/mo";
					};
				})());
				return _el$14;
			})()];
		}
	}), null);
	effect(() => {
		return {
			e: `flex-1 py-1.5 type-caption rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${props.selectedCycle() === "lifetime" ? "bg-surface-elevated text-content-primary shadow-xs font-semibold border border-line-subtle" : "text-content-muted hover:text-content-primary font-medium"}`,
			t: `flex-1 py-1.5 type-caption rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${props.selectedCycle() === "annual" ? "bg-surface-elevated text-content-primary shadow-xs font-semibold border border-line-subtle" : "text-content-muted hover:text-content-primary font-medium"}`,
			a: `flex-1 py-1.5 type-caption rounded-lg transition-all flex items-center justify-center cursor-pointer ${props.selectedCycle() === "monthly" ? "bg-surface-elevated text-content-primary shadow-xs font-semibold border border-line-subtle" : "text-content-muted hover:text-content-primary font-medium"}`
		};
	}, ({ e, t, a }, _p$) => {
		className(_el$3, e, _p$?.e);
		className(_el$4, t, _p$?.t);
		className(_el$5, a, _p$?.a);
	});
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/modals/PaywallComparisonPanel.tsx
var _tmpl$$1 = /* @__PURE__ */ template(`<div class="w-[620px] max-h-[calc(100vh-48px)] overflow-y-auto bg-surface-elevated text-content-primary ring-1 ring-white/10 border border-line-default rounded-[18px] shadow-double-bezel-elevated p-5 animate-in fade-in slide-in-from-left-6 duration-300 pointer-events-auto select-none flex flex-col gap-3"><div class="flex items-center justify-between pb-3 border-b border-line-subtle"><div><div class="inline-flex items-center gap-1.5 px-2 py-0.5 bg-surface-panel rounded-full border border-line-subtle mb-1"><span class="w-1.5 h-1.5 rounded-full bg-content-primary"></span><span class="type-telemetry font-semibold tracking-wide text-content-secondary uppercase leading-none">Detailed Plan Specs</span></div><h3 class="type-title font-bold text-content-primary leading-tight">Compare Features & Limits</h3><p class="type-caption text-content-muted mt-0.5 font-normal">Everything included in Free, Pro, and Founder Lifetime Deal</p></div><button type=button class="text-content-muted hover:text-content-primary transition-colors p-1.5 rounded-lg hover:bg-surface-hover cursor-pointer"title="Close comparison"><svg xmlns=http://www.w3.org/2000/svg width=16 height=16 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18>`);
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
var _tmpl$2 = /* @__PURE__ */ template(`<div data-overlay-chrome role=dialog aria-modal=true data-overlay-modal=true class="fixed z-[99999] flex items-start gap-4 transition-all duration-300 ease-out pointer-events-auto"><div class="w-[420px] max-h-[calc(100vh-40px)] overflow-y-auto bg-surface-elevated text-content-primary ring-1 ring-white/10 border border-line-default rounded-[18px] shadow-double-bezel-elevated p-5 animate-in fade-in zoom-in-[0.98] duration-200 select-none relative"><button class="absolute top-4 right-4 text-content-muted hover:text-content-primary transition-colors p-1.5 rounded-lg hover:bg-surface-hover cursor-pointer"title=Close><svg width=14 height=14 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18></line></svg></button><div class="flex flex-col gap-3"><div><div class="inline-flex items-center gap-1.5 px-2 py-0.5 bg-surface-panel rounded-md border border-line-subtle mb-2"><span class="type-telemetry font-semibold tracking-wider text-content-secondary uppercase leading-none">Apposition Pro</span></div><h3 class="type-title font-semibold text-content-primary leading-tight">Unlock full access</h3></div><p class="type-body text-content-secondary leading-relaxed font-normal">`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class="flex flex-col gap-2.5"><button type=button class="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-surface-panel hover:bg-surface-hover border border-line-subtle text-left transition-colors group cursor-pointer"><div class="flex items-center gap-2"><svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round class="text-content-muted group-hover:text-content-primary transition-colors"><rect width=18 height=18 x=3 y=3 rx=2></rect><path d="M9 3v18"></path><path d="M15 3v18"></path></svg><span class="type-ui font-medium text-content-secondary group-hover:text-content-primary transition-colors">See full plan comparison</span></div><div class="flex items-center gap-1.5 type-caption font-medium text-content-muted group-hover:text-content-secondary transition-colors"><span></span><svg width=12 height=12 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round class="transition-transform duration-200"><polyline points="9 18 15 12 9 6"></polyline></svg></div></button><div class=pt-1>`);
var _tmpl$4 = /* @__PURE__ */ template(`<div class="flex flex-col items-center justify-center py-4 text-center animate-in zoom-in-95 duration-200"><div class="w-10 h-10 bg-surface-panel rounded-full flex items-center justify-center text-content-primary mb-2 border border-line-subtle"><svg xmlns=http://www.w3.org/2000/svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2.5 stroke-linecap=round stroke-linejoin=round><polyline points="20 6 9 17 4 12"></polyline></svg></div><p class="type-ui font-semibold text-content-primary">Pro Activated!</p><p class="type-caption text-content-muted mt-0.5 font-normal">You're all set. Unlimited workspaces and multi-account logins are ready to use.`);
var _tmpl$5 = /* @__PURE__ */ template(`<div class="pt-2 border-t border-line-subtle space-y-2 animate-in fade-in duration-150"><div class="flex items-center justify-between type-caption text-content-secondary font-medium"><span>Activate Pro License</span><button type=button class="text-content-muted hover:text-content-primary type-telemetry cursor-pointer">Close`);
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
