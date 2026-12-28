import { $ as spread, A as saveShortcut, C as playSoundCue, F as canSwitchProfile, G as effect, H as addEvent, I as syncOverlayFocus, J as readShallow, K as insert, L as layoutStore, M as DEFAULT_SHORTCUTS, N as isMacPlatform, Q as setStyleProperty, R as setLayoutStore, S as ThemeToggle, T as soundCuesEnabled, U as className, V as Portal, W as delegateEvents, X as setAttribute, Z as setProperty, _ as ExtensionsTab, a as connectedClients, at as Show, b as RollingDigits, c as trpc, d as getSortedIdentities, dt as onCleanup, et as style, f as scanProfileIdentities, ft as onSettled, g as WorkspaceIcon, h as profileSummary, i as clientDisplayName, it as Match, j as setActiveShortcuts, k as activeShortcuts, l as ProfileForm, m as draftFromProfile, o as initUpdateStore, ot as Switch, p as useProfileEditor, q as memo, r as useAgentAccess, rt as For, s as updateStore, st as createComponent, tt as template, u as getProviderDomain, ut as createSignal, v as emitCelebration, w as setSoundCuesEnabled, x as MaterialSwatch } from "./index-BSpGJaQW.js";
import { n as useLicenseActivationController, t as UniversalActivationCard } from "./UniversalActivationCard-CDvLeRLl.js";
import { t as Switch$1 } from "./Switch-DDR3-1Cc.js";
// src/renderer/src/features/updater/components/UpdateCard.tsx
var _tmpl$$25 = /* @__PURE__ */ template(`<div><div class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-content-primary"></span><span class="font-medium text-content-primary">`);
var _tmpl$2$24 = /* @__PURE__ */ template(`<p class=text-content-secondary>Checking for a newer version…`);
var _tmpl$3$20 = /* @__PURE__ */ template(`<div class=space-y-1><p class="font-medium text-content-primary">Version <!> is downloading quietly in the background.</p><p class="text-content-secondary type-caption">You can keep working. The update installs itself when Apposition restarts.`);
var _tmpl$4$17 = /* @__PURE__ */ template(`<div class="space-y-2 pt-1"><div class="flex justify-between type-caption font-medium text-content-secondary"><span>Downloading update in the background…</span><span class=font-telemetry>%<!></span></div><div class="w-full bg-surface-elevated h-2 rounded-full overflow-hidden border border-line-default/50"><div class="bg-content-primary h-full rounded-full transition-all duration-300 ease-out">`);
var _tmpl$5$15 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 text-content-primary bg-surface-panel border border-line-default p-2.5 rounded-xl font-medium shadow-2xs"><span class="w-2 h-2 rounded-full bg-content-primary shrink-0"></span><span>Version <!> is ready. It installs itself on the next restart.`);
var _tmpl$6$10 = /* @__PURE__ */ template(`<p class="text-content-secondary font-medium type-caption">The update paused and retries on its own. Nothing is needed from you.`);
var _tmpl$7$8 = /* @__PURE__ */ template(`<div class="bg-surface-panel/60 border border-line-subtle rounded-xl p-4 space-y-3 shadow-2xs select-none"><div class="flex items-center justify-between"><div class="flex items-center gap-2"><span class="type-ui font-semibold text-content-primary">Application Updates</span><span class="type-telemetry font-medium text-content-secondary bg-surface-elevated border border-line-subtle px-2 py-0.5 rounded-md shadow-2xs font-telemetry">v</span></div><span class="type-caption font-medium text-content-secondary">Automatic</span></div><div class="type-caption text-content-secondary">`);
var _tmpl$8$6 = /* @__PURE__ */ template(`<p class="type-caption text-content-muted mt-1 pl-3 font-telemetry">`);
function checkedLabel(ts) {
	if (!ts) return null;
	const diff = Math.floor((Date.now() - ts) / 1e3);
	if (diff < 60) return "Checked just now";
	if (diff < 3600) return `Checked ${Math.floor(diff / 60)}m ago`;
	return `Checked ${new Date(ts).toLocaleTimeString([], {
		hour: "numeric",
		minute: "2-digit"
	})}`;
}
function UpdateCard() {
	onSettled(() => {
		initUpdateStore();
	});
	var _el$ = _tmpl$7$8();
	var _el$2 = _el$.firstChild;
	var _el$5 = _el$2.firstChild.firstChild.nextSibling;
	var _el$7 = _el$2.nextSibling;
	insert(_el$5, () => {
		return updateStore.currentVersion;
	}, null);
	insert(_el$7, createComponent(Switch, { get children() {
		return [
			createComponent(Match, {
				get when() {
					return updateStore.status === "idle";
				},
				get children() {
					var _el$8 = _tmpl$$25();
					var _el$11 = _el$8.firstChild.firstChild.nextSibling;
					insert(_el$11, () => {
						return updateStore.isDev ? "Running in development mode (updates disabled)." : "Apposition keeps itself up to date. You never have to download anything.";
					});
					insert(_el$8, (() => {
						var _c$ = memo(() => {
							return !!checkedLabel(updateStore.lastCheckedAt);
						});
						return () => {
							return _c$() ? (() => {
								var _el$33 = _tmpl$8$6();
								insert(_el$33, () => {
									return checkedLabel(updateStore.lastCheckedAt);
								});
								return _el$33;
							})() : void 0;
						};
					})(), null);
					return _el$8;
				}
			}),
			createComponent(Match, {
				get when() {
					return updateStore.status === "checking";
				},
				get children() {
					return _tmpl$2$24();
				}
			}),
			createComponent(Match, {
				get when() {
					return updateStore.status === "available";
				},
				get children() {
					var _el$13 = _tmpl$3$20();
					var _el$14 = _el$13.firstChild;
					var _el$16 = _el$14.firstChild.nextSibling;
					insert(_el$14, () => {
						return updateStore.targetVersion;
					}, _el$16);
					return _el$13;
				}
			}),
			createComponent(Match, {
				get when() {
					return updateStore.status === "downloading";
				},
				get children() {
					var _el$18 = _tmpl$4$17();
					var _el$19 = _el$18.firstChild;
					var _el$21 = _el$19.firstChild.nextSibling;
					var _el$22 = _el$21.firstChild;
					var _el$23 = _el$22.nextSibling;
					var _el$25 = _el$19.nextSibling.firstChild;
					insert(_el$21, () => {
						return updateStore.percent || 0;
					}, _el$22);
					insert(_el$21, (() => {
						var _c$2 = memo(() => {
							return !!updateStore.bytesPerSec;
						});
						return () => {
							return _c$2() ? [
								" ",
								"· ",
								memo(() => {
									return Math.round(updateStore.bytesPerSec / 1048576 * 10) / 10;
								}),
								" MB/s"
							] : void 0;
						};
					})(), _el$23);
					effect(() => `${updateStore.percent || 0}%`, (_v$) => {
						setStyleProperty(_el$25, "width", _v$);
					});
					return _el$18;
				}
			}),
			createComponent(Match, {
				get when() {
					return updateStore.status === "ready";
				},
				get children() {
					var _el$26 = _tmpl$5$15();
					var _el$28 = _el$26.firstChild.nextSibling;
					var _el$30 = _el$28.firstChild.nextSibling;
					insert(_el$28, () => {
						return updateStore.targetVersion;
					}, _el$30);
					return _el$26;
				}
			}),
			createComponent(Match, {
				get when() {
					return updateStore.status === "error";
				},
				get children() {
					return _tmpl$6$10();
				}
			})
		];
	} }));
	return _el$;
}
// src/renderer/src/features/settings/tabs/AccountDevicesList.tsx
var _tmpl$$24 = /* @__PURE__ */ template(`<div class="space-y-2.5 pt-3.5 border-t border-line-subtle"><div class="flex items-center justify-between"><span class="type-telemetry font-bold text-content-muted uppercase tracking-wider">Assigned Computers</span><div class="flex items-center gap-2"><span class="type-telemetry font-mono font-semibold text-content-secondary bg-surface-panel border border-line-subtle px-2 py-0.5 rounded-md"> of <!> Devices Used</span><button type=button class="type-telemetry font-semibold text-content-secondary hover:text-content-primary bg-surface-panel hover:bg-surface-hover border border-line-default px-2 py-0.5 rounded-md transition-colors shadow-2xs cursor-pointer"title="Manage all connected computers online">Manage Online ↗</button></div></div><div class=space-y-1.5></div><div class="pt-1 flex items-center justify-between type-caption text-content-secondary"><span>Move license to a new computer anytime with 1 click</span><button type=button class="font-semibold text-content-primary hover:underline cursor-pointer">Instant Transfer`);
var _tmpl$2$23 = /* @__PURE__ */ template(`<div class="flex items-center justify-between bg-surface-elevated rounded-xl border border-line-default p-3 shadow-double-bezel-flat hover:border-line-strong transition-colors"><div class="flex items-center gap-3 min-w-0"><span></span><div class=min-w-0><div class="flex items-center gap-2"><span class="text-xs font-semibold text-content-primary truncate"></span></div><div class="type-caption text-content-muted font-mono">`);
var _tmpl$3$19 = /* @__PURE__ */ template(`<span class="type-telemetry font-mono font-bold uppercase px-1.5 py-0.2 rounded bg-surface-panel text-content-secondary border border-line-subtle">This Device`);
var _tmpl$4$16 = /* @__PURE__ */ template(`<button type=button class="type-caption font-semibold text-content-secondary hover:text-content-primary hover:bg-surface-hover px-2.5 py-1 rounded-lg border border-line-default transition-colors disabled:opacity-50 shrink-0 cursor-pointer">1-Click Move`);
var _tmpl$5$14 = /* @__PURE__ */ template(`<span class="type-telemetry font-mono font-medium text-content-muted px-2 py-1">Active`);
function AccountDevicesList(props) {
	const openPortal = () => {
		window.electron?.ipcRenderer.send("window.openExternal", "https://users.freemius.com/");
	};
	var _el$ = _tmpl$$24();
	var _el$2 = _el$.firstChild;
	var _el$5 = _el$2.firstChild.nextSibling.firstChild;
	var _el$6 = _el$5.firstChild;
	var _el$7 = _el$6.nextSibling;
	var _el$9 = _el$5.nextSibling;
	var _el$10 = _el$2.nextSibling;
	var _el$13 = _el$10.nextSibling.firstChild.nextSibling;
	insert(_el$5, () => {
		return props.devices.length;
	}, _el$6);
	insert(_el$5, () => {
		return props.maxSeats ?? 1;
	}, _el$7);
	_el$9._$$click = openPortal;
	insert(_el$10, createComponent(For, {
		get each() {
			return props.devices;
		},
		children: (device) => (() => {
			var _el$14 = _tmpl$2$23();
			var _el$16 = _el$14.firstChild.firstChild;
			var _el$18 = _el$16.nextSibling.firstChild;
			var _el$19 = _el$18.firstChild;
			var _el$20 = _el$18.nextSibling;
			insert(_el$19, () => {
				return device.name;
			});
			insert(_el$18, (() => {
				var _c$ = memo(() => {
					return !!device.isCurrent;
				});
				return () => {
					return _c$() ? _tmpl$3$19() : void 0;
				};
			})(), null);
			insert(_el$20, () => {
				return device.os;
			});
			insert(_el$14, (() => {
				var _c$2 = memo(() => {
					return !device.isCurrent;
				});
				return () => {
					return _c$2() ? (() => {
						var _el$22 = _tmpl$4$16();
						_el$22._$$click = () => props.onDeactivate(device.id);
						effect(() => props.deactivating, (_v$) => {
							setAttribute(_el$22, "disabled", _v$);
						});
						return _el$22;
					})() : _tmpl$5$14();
				};
			})(), null);
			effect(() => `w-2 h-2 rounded-full shrink-0 ${device.isCurrent ? "bg-emerald-500" : "bg-content-muted"}`, (_v$, _$p) => {
				className(_el$16, _v$, _$p);
			});
			return _el$14;
		})()
	}));
	_el$13._$$click = openPortal;
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/AccountActivationBox.tsx
var AccountActivationBox = (props) => {
	onSettled(() => {
		syncOverlayFocus();
	});
	const controller = useLicenseActivationController({ onSuccess: () => {
		emitCelebration({ cue: "success" });
		window.dispatchEvent(new CustomEvent("app:toast", { detail: {
			message: "License activated! All features unlocked.",
			type: "success"
		} }));
	} });
	return createComponent(UniversalActivationCard, {
		controller,
		title: "Activate License Key",
		badge: "Redeem",
		showFooterLink: true,
		footerLinkLabel: "Don't have a license key yet? View pricing and upgrades →",
		onFooterLinkClick: () => {
			props.onClose();
			setLayoutStore((draft) => {
				draft.paywallReason = null;
			});
			setLayoutStore((draft) => {
				draft.showPaywall = true;
			});
		}
	});
};
// src/renderer/src/features/settings/tabs/AccountProfileHeader.tsx
var _tmpl$$23 = /* @__PURE__ */ template(`<div class="flex items-center gap-3.5 p-3.5 bg-surface-elevated border border-line-default rounded-xl shadow-double-bezel-flat"><div class="relative shrink-0"><!><!></div><div class="min-w-0 flex-1"><h3 class="type-ui font-semibold text-content-primary truncate"></h3><p class="type-caption text-content-secondary font-normal truncate"></p></div><div>`);
var _tmpl$2$22 = /* @__PURE__ */ template(`<img class="w-11 h-11 rounded-full border border-line-default object-cover shadow-2xs">`);
var _tmpl$3$18 = /* @__PURE__ */ template(`<div class="w-11 h-11 rounded-full bg-surface-panel border border-line-subtle flex items-center justify-center text-content-secondary shadow-2xs"><svg width=18 height=18 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.75><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx=12 cy=7 r=4>`);
var _tmpl$4$15 = /* @__PURE__ */ template(`<div class="absolute -bottom-1 -right-1 bg-content-primary text-surface-base type-telemetry font-bold tracking-wider px-1.5 py-0.2 rounded-full border border-line-strong shadow-2xs">PRO`);
var _tmpl$5$13 = /* @__PURE__ */ template(`<span class="type-caption font-semibold text-content-primary bg-surface-panel border border-line-default px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active`);
var _tmpl$6$9 = /* @__PURE__ */ template(`<span class="type-caption font-medium text-content-secondary bg-surface-panel border border-line-subtle px-2.5 py-1 rounded-lg shadow-2xs">Free Plan`);
var AccountProfileHeader = () => {
	var _el$ = _tmpl$$23();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$2.nextSibling;
	var _el$6 = _el$5.firstChild;
	var _el$7 = _el$6.nextSibling;
	var _el$8 = _el$5.nextSibling;
	insert(_el$2, (() => {
		var _c$ = memo(() => {
			return !!layoutStore.licenseState?.customer?.avatar_url;
		});
		return () => {
			return _c$() ? (() => {
				var _el$9 = _tmpl$2$22();
				effect(() => layoutStore.licenseState?.customer?.avatar_url, (_v$) => {
					setAttribute(_el$9, "src", _v$);
				});
				return _el$9;
			})() : _tmpl$3$18();
		};
	})(), _el$3);
	insert(_el$2, (() => {
		var _c$2 = memo(() => {
			return !!layoutStore.isPremium;
		});
		return () => {
			return _c$2() ? _tmpl$4$15() : void 0;
		};
	})(), _el$4);
	insert(_el$6, () => {
		return layoutStore.licenseState?.customer?.name || "Local Profile";
	});
	insert(_el$7, () => {
		return layoutStore.licenseState?.customer?.email || layoutStore.licenseState?.customerEmail || "No connected email";
	});
	insert(_el$8, (() => {
		var _c$3 = memo(() => {
			return !!layoutStore.isPremium;
		});
		return () => {
			return _c$3() ? _tmpl$5$13() : _tmpl$6$9();
		};
	})());
	return _el$;
};
// src/renderer/src/features/settings/tabs/AccountTab.tsx
var _tmpl$$22 = /* @__PURE__ */ template(`<div class="space-y-3.5 select-none"><div class="bg-surface-panel/60 border border-line-subtle rounded-xl p-4 shadow-2xs space-y-3.5"><div class="flex items-center justify-between pb-3 border-b border-line-subtle"><div><span class="type-telemetry font-bold text-content-muted uppercase tracking-wider block">Plan</span><div class="flex items-center gap-2 mt-0.5"><span class="type-ui font-bold text-content-primary"></span></div></div></div><!><!></div><div>`);
var _tmpl$2$21 = /* @__PURE__ */ template(`<span class="type-telemetry font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-surface-hover text-content-primary border border-line-default shadow-2xs">Active`);
var _tmpl$3$17 = /* @__PURE__ */ template(`<div class="flex items-center gap-1.5"><button class="type-telemetry font-semibold text-content-secondary hover:text-content-primary px-2 py-1 rounded-md hover:bg-surface-hover transition-colors cursor-pointer">Validate</button><span class=text-content-muted>·</span><button class="type-telemetry font-semibold text-content-secondary hover:text-content-primary px-2 py-1 rounded-md hover:bg-surface-hover transition-colors cursor-pointer">Manage ↗</button><span class=text-content-muted>·</span><button class="type-telemetry font-semibold text-red-500 hover:text-red-400 px-2 py-1 rounded-md hover:bg-red-500/10 transition-colors disabled:opacity-50 cursor-pointer">`);
var _tmpl$4$14 = /* @__PURE__ */ template(`<div class=space-y-1.5><span class="type-caption font-medium text-content-secondary">License Key</span><div class="flex items-center justify-between bg-surface-elevated rounded-xl border border-line-subtle p-2.5 shadow-2xs"><span class="font-telemetry type-caption font-semibold text-content-primary tracking-wide"></span><button class="type-caption font-medium text-content-secondary hover:text-content-primary hover:bg-surface-hover px-2.5 py-1 rounded-lg transition-colors cursor-pointer">Copy`);
var _tmpl$5$12 = /* @__PURE__ */ template(`<div class="p-2.5 bg-surface-panel border border-line-subtle rounded-xl text-content-primary type-caption flex items-center justify-between"><div class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-content-primary"></span><span>Offline Mode (7-Day Grace Lease)</span></div><span class="type-telemetry font-telemetry text-content-secondary">`);
var _tmpl$6$8 = /* @__PURE__ */ template(`<div class="pt-1 flex justify-between items-center type-caption"><span class=text-content-muted>Renewal Date</span><span class="text-content-primary font-medium">`);
function AccountTab(props) {
	const [deactivating, setDeactivating] = createSignal(false);
	const devices = () => {
		const custom = layoutStore.licenseState?.devices;
		if (Array.isArray(custom) && custom.length > 0) return custom;
		if (!layoutStore.isPremium) return [];
		const os = typeof navigator !== "undefined" && navigator.platform?.includes("Win") ? "Windows 11" : "macOS";
		return [{
			id: "dev_current",
			name: layoutStore.licenseState?.label || "Office Workstation",
			os,
			isCurrent: true
		}];
	};
	const planName = () => {
		if (!layoutStore.isPremium) return "Free Plan";
		const custom = layoutStore.licenseState?.planName;
		if (custom) return custom;
		return "Solo Plan";
	};
	const handleDeactivate = async () => {
		if (!confirm("Remove license from this computer? This frees up your license to use on another computer.")) return;
		setDeactivating(true);
		try {
			await window.api?.deactivateLicenseKey?.();
			setLayoutStore((draft) => {
				draft.isPremium = false;
			});
			setLayoutStore((draft) => {
				draft.licenseState = null;
			});
			const caps = await window.api?.getCapabilities?.();
			if (caps) ((__value) => setLayoutStore((draft) => {
				if (__value === void 0) delete draft.capabilities;
				else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.capabilities && typeof draft.capabilities === "object" && !Array.isArray(draft.capabilities)) Object.assign(draft.capabilities, __value);
				else draft.capabilities = __value;
			}))(caps);
			window.dispatchEvent(new CustomEvent("app:toast", { detail: {
				message: "License removed from this computer.",
				type: "success"
			} }));
		} catch {
			window.dispatchEvent(new CustomEvent("app:toast", { detail: {
				message: "Failed to remove license.",
				type: "error"
			} }));
		} finally {
			setDeactivating(false);
		}
	};
	const handleRefresh = async () => {
		const key = layoutStore.licenseState?.key;
		if (!key) return;
		const res = await window.api?.validateLicenseKey(key);
		const isPrem = await window.api?.checkPremiumStatus?.();
		((__value) => setLayoutStore((draft) => {
			if (__value === void 0) delete draft.isPremium;
			else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.isPremium && typeof draft.isPremium === "object" && !Array.isArray(draft.isPremium)) Object.assign(draft.isPremium, __value);
			else draft.isPremium = __value;
		}))(Boolean(isPrem));
		const [caps, state] = await Promise.all([window.api?.getCapabilities?.(), window.api?.getLicenseState?.()]);
		if (caps) ((__value) => setLayoutStore((draft) => {
			if (__value === void 0) delete draft.capabilities;
			else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.capabilities && typeof draft.capabilities === "object" && !Array.isArray(draft.capabilities)) Object.assign(draft.capabilities, __value);
			else draft.capabilities = __value;
		}))(caps);
		if (state) ((__value) => setLayoutStore((draft) => {
			if (__value === void 0) delete draft.licenseState;
			else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.licenseState && typeof draft.licenseState === "object" && !Array.isArray(draft.licenseState)) Object.assign(draft.licenseState, __value);
			else draft.licenseState = __value;
		}))(state);
		const msg = res?.success ? "License validated." : res?.error || "License is inactive";
		window.dispatchEvent(new CustomEvent("app:toast", { detail: {
			message: msg,
			type: res?.success ? "success" : "error"
		} }));
	};
	const formatDate = (dateStr) => {
		if (!dateStr) return "";
		try {
			return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(new Date(dateStr));
		} catch {
			return dateStr;
		}
	};
	var _el$ = _tmpl$$22();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$6 = _el$3.firstChild.firstChild.nextSibling;
	var _el$7 = _el$6.firstChild;
	var _el$8 = _el$3.nextSibling;
	var _el$9 = _el$8.nextSibling;
	var _el$10 = _el$2.nextSibling;
	insert(_el$, createComponent(AccountProfileHeader, {}), _el$2);
	insert(_el$7, planName);
	insert(_el$6, (() => {
		var _c$ = memo(() => {
			return !!layoutStore.isPremium;
		});
		return () => {
			return _c$() ? _tmpl$2$21() : void 0;
		};
	})(), null);
	insert(_el$3, (() => {
		var _c$2 = memo(() => {
			return !!(layoutStore.isPremium && layoutStore.licenseState?.key);
		});
		return () => {
			return _c$2() ? (() => {
				var _el$12 = _tmpl$3$17();
				var _el$13 = _el$12.firstChild;
				var _el$15 = _el$13.nextSibling.nextSibling;
				var _el$17 = _el$15.nextSibling.nextSibling;
				_el$13._$$click = handleRefresh;
				_el$15._$$click = () => window.electron?.ipcRenderer.send("window.openExternal", "https://users.freemius.com/");
				_el$17._$$click = handleDeactivate;
				insert(_el$17, () => {
					return deactivating() ? "Removing..." : "Remove";
				});
				effect(() => deactivating(), (_v$) => {
					setAttribute(_el$17, "disabled", _v$);
				});
				return _el$12;
			})() : void 0;
		};
	})(), null);
	insert(_el$2, (() => {
		var _c$3 = memo(() => {
			return !!layoutStore.licenseState?.key;
		});
		return () => {
			return _c$3() ? [
				(() => {
					var _el$18 = _tmpl$4$14();
					var _el$21 = _el$18.firstChild.nextSibling.firstChild;
					var _el$22 = _el$21.nextSibling;
					insert(_el$21, () => {
						return (layoutStore.licenseState?.key || "").replace(/^(.{8}).*(.{4})$/, "$1-****-****-$2");
					});
					_el$22._$$click = () => {
						if (layoutStore.licenseState?.key) navigator.clipboard.writeText(layoutStore.licenseState.key);
					};
					return _el$18;
				})(),
				createComponent(Show, {
					get when() {
						return layoutStore.licenseState?.isGracePeriod;
					},
					get children() {
						var _el$23 = _tmpl$5$12();
						var _el$25 = _el$23.firstChild.nextSibling;
						insert(_el$25, (() => {
							var _c$5 = memo(() => {
								return !!layoutStore.licenseState?.graceExpiresAt;
							});
							return () => {
								return _c$5() ? `${Math.max(1, Math.ceil((layoutStore.licenseState.graceExpiresAt - Date.now()) / 864e5))}d left` : "Active";
							};
						})());
						return _el$23;
					}
				}),
				createComponent(Show, {
					get when() {
						return layoutStore.licenseState?.expiresAt;
					},
					get children() {
						var _el$26 = _tmpl$6$8();
						var _el$28 = _el$26.firstChild.nextSibling;
						insert(_el$28, () => {
							return formatDate(layoutStore.licenseState?.expiresAt);
						});
						return _el$26;
					}
				}),
				createComponent(Show, {
					get when() {
						return memo(() => {
							return !!layoutStore.isPremium;
						})() ? devices().length > 0 : layoutStore.isPremium;
					},
					get children() {
						return createComponent(AccountDevicesList, {
							get devices() {
								return devices();
							},
							onDeactivate: handleDeactivate,
							get deactivating() {
								return deactivating();
							},
							get maxSeats() {
								return layoutStore.capabilities?.maxDeviceSeats ?? 1;
							}
						});
					}
				})
			] : void 0;
		};
	})(), _el$8);
	insert(_el$2, (() => {
		var _c$4 = memo(() => {
			return !layoutStore.isPremium;
		});
		return () => {
			return _c$4() ? createComponent(AccountActivationBox, { get onClose() {
				return props.onClose;
			} }) : void 0;
		};
	})(), _el$9);
	insert(_el$10, createComponent(UpdateCard, {}));
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/AppearanceTab.tsx
var _tmpl$$21 = /* @__PURE__ */ template(`<div class="max-w-[560px] space-y-3 select-none"><section class="relative overflow-hidden rounded-2xl border border-line-subtle bg-surface-panel p-4"><div class="flex flex-wrap items-start justify-between gap-6"><div class=min-w-0><h3 class="type-title text-content-primary">Theme</h3><p class="type-body mt-1 max-w-[42ch] text-content-secondary">Pick Light or Dark, or let Auto follow this computer. Your choice is remembered on this device.</p></div></div></section><section class="rounded-2xl border border-line-subtle bg-surface-panel p-4"><div class="flex flex-wrap items-start justify-between gap-6"><div class=min-w-0><h3 class="type-title text-content-primary">Sound cues</h3><p class="type-body mt-1 max-w-[46ch] text-content-secondary">Optional quiet clicks for theme changes, copied release links, saved feedback, and finished license activation. Off by default.</p></div></div></section><section class="rounded-2xl border border-line-subtle bg-surface-panel p-4"><h3 class="type-title text-content-primary">Web pages</h3><p class="type-body mt-1 max-w-[56ch] text-content-secondary">Pages you open in the app follow your theme when the site supports dark mode. Sites that only offer a light page are darkened automatically while Dark is on.`);
function AppearanceTab() {
	const [sounds, setSounds] = createSignal(false);
	onSettled(() => {
		setSounds(soundCuesEnabled());
	});
	const toggleSounds = (checked) => {
		setSounds(checked);
		setSoundCuesEnabled(checked);
		if (checked) playSoundCue("toggle");
	};
	var _el$ = _tmpl$$21();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$6 = _el$2.nextSibling.firstChild;
	insert(_el$3, createComponent(ThemeToggle, { variant: "segmented" }), null);
	insert(_el$6, createComponent(Switch$1, {
		get checked() {
			return sounds();
		},
		onChange: toggleSounds,
		label: "Play interface sounds"
	}), null);
	return _el$;
}
// src/renderer/src/features/settings/tabs/sleepTabConfig.ts
var SLEEP_OPTIONS = [
	{
		id: "capsule",
		label: "On (recommended)",
		detail: "Sleeps background workspaces after a quiet period or when memory is low. Visible panes, calls, drafts, uploads and downloads stay live."
	},
	{
		id: "shadow",
		label: "Observe only",
		detail: "Records what would sleep without changing anything you see. Useful when trying a new setup."
	},
	{
		id: "off",
		label: "Off (previous timer)",
		detail: "Use the earlier 3-second freeze and 60-second sleep timer."
	}
];
var AUDIENCE_OPTIONS = [
	{
		id: "general",
		label: "General use",
		detail: "Balanced sleep timing for mixed browsing and work."
	},
	{
		id: "agency",
		label: "Client work",
		detail: "Keeps client workspaces ready and protects calls, forms and uploads."
	},
	{
		id: "ecommerce",
		label: "Online store",
		detail: "Protects store admin, orders, uploads and checkout; sleeps research first."
	},
	{
		id: "marketing",
		label: "Social media",
		detail: "Protects drafts, composers and media uploads until publishing is done."
	},
	{
		id: "support",
		label: "Customer support",
		detail: "Keeps recent inboxes and chats ready; protects calls and sound."
	},
	{
		id: "research",
		label: "Research and reading",
		detail: "Keeps the current multi-pane workspace live and restores where you stopped."
	},
	{
		id: "low-memory",
		label: "Save as much memory as possible",
		detail: "Sleeps background work sooner and pre-loads nothing."
	}
];
var MODE_LABELS = {
	normal: "Normal",
	"rapid-switch": "Fast switching",
	"deep-work": "Focused work",
	call: "Call or screen share",
	away: "Away",
	"low-power": "Battery saver",
	launch: "Launch window"
};
var POLICY_ARM_LABELS = {
	save: "Memory first",
	balanced: "Balanced",
	keep: "Keeps more ready"
};
var PRESSURE_LABELS = {
	comfortable: "Memory is comfortable",
	guarded: "Memory is getting tight",
	tight: "Low memory",
	critical: "Very low memory"
};
function sleepModeLabel(mode) {
	if (mode === "capsule") return "Capsule";
	if (mode === "shadow") return "Observe only";
	return "Off";
}
function workingModeLabel(mode) {
	return MODE_LABELS[mode ?? "normal"] ?? "Normal";
}
function pressureLabel(pressure) {
	return PRESSURE_LABELS[pressure ?? "comfortable"] ?? "Memory is comfortable";
}
function policyArmLabel(arm) {
	return POLICY_ARM_LABELS[arm ?? "balanced"] ?? "Balanced";
}
// src/renderer/src/features/settings/tabs/sleep/AudienceSection.tsx
var _tmpl$$20 = /* @__PURE__ */ template(`<section class="rounded-2xl border border-line-subtle bg-surface-panel p-4"><div class="flex flex-wrap items-start justify-between gap-3"><div class=min-w-0><h3 class="type-title text-content-primary">How do you use Apposition?</h3><p class="type-body mt-1 max-w-[50ch] text-content-secondary">This sets sensible defaults for sleep timing and what gets protected. It never changes your logins.</p></div><button type=button class="type-caption shrink-0 rounded-lg border border-line-subtle px-2.5 py-1.5 text-content-secondary transition-colors hover:bg-surface-hover hover:text-content-primary disabled:cursor-default disabled:opacity-50 cursor-pointer">Clear learned habits</button></div><div class="mt-3 grid gap-1.5 sm:grid-cols-2"></div><button type=button><span class="type-ui text-content-primary">Sale or launch window </span><span class="type-caption text-content-secondary">Keeps recent store and admin Boards ready and turns off background pre-loading while a launch is running.`);
var _tmpl$2$20 = /* @__PURE__ */ template(`<button type=button><span class="type-ui text-content-primary"></span><span class="type-caption text-content-secondary">`);
function AudienceSection(props) {
	var _el$ = _tmpl$$20();
	var _el$2 = _el$.firstChild;
	var _el$4 = _el$2.firstChild.nextSibling;
	var _el$5 = _el$2.nextSibling;
	var _el$6 = _el$5.nextSibling;
	var _el$7 = _el$6.firstChild;
	addEvent(_el$4, "click", props.onResetLearning, true);
	insert(_el$5, createComponent(For, {
		each: AUDIENCE_OPTIONS,
		children: (option) => {
			const active = () => props.selected === option.id;
			var _el$9 = _tmpl$2$20();
			var _el$10 = _el$9.firstChild;
			var _el$11 = _el$10.nextSibling;
			_el$9._$$click = () => props.onSelect(option.id);
			insert(_el$10, () => {
				return option.label;
			});
			insert(_el$11, () => {
				return option.detail;
			});
			effect(() => {
				return {
					e: active() ? "true" : "false",
					t: props.busy,
					a: `flex flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer disabled:cursor-default ${active() ? "border-line-strong bg-surface-hover shadow-double-bezel-flat" : "border-line-subtle bg-surface-panel hover:bg-surface-hover"}`
				};
			}, ({ e, t, a }, _p$) => {
				e !== _p$?.e && setAttribute(_el$9, "aria-pressed", e);
				t !== _p$?.t && setAttribute(_el$9, "disabled", t);
				className(_el$9, a, _p$?.a);
			});
			return _el$9;
		}
	}));
	_el$6._$$click = () => props.onToggleLaunch(!props.launchMode);
	insert(_el$7, () => {
		return props.launchMode ? "· On" : "· Off";
	}, null);
	effect(() => {
		return {
			e: props.busy,
			t: props.launchMode ? "true" : "false",
			a: props.busy,
			o: `mt-2 flex w-full flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer disabled:cursor-default ${props.launchMode ? "border-line-strong bg-surface-hover shadow-double-bezel-flat" : "border-line-subtle bg-surface-panel hover:bg-surface-hover"}`
		};
	}, ({ e, t, a, o }, _p$) => {
		e !== _p$?.e && setAttribute(_el$4, "disabled", e);
		t !== _p$?.t && setAttribute(_el$6, "aria-pressed", t);
		a !== _p$?.a && setAttribute(_el$6, "disabled", a);
		className(_el$6, o, _p$?.o);
	});
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/sleep/SleepModeSection.tsx
var _tmpl$$19 = /* @__PURE__ */ template(`<section class="rounded-2xl border border-line-subtle bg-surface-panel p-4"><h3 class="type-title text-content-primary">How background tabs sleep</h3><p class="type-body mt-1 max-w-[52ch] text-content-secondary">Visible panes and work that is still running stay live. Background workspaces save their picture and release memory. A call, sound, draft, upload or download keeps a pane awake.</p><div role=radiogroup aria-label="Background tab sleep mode"class="mt-4 space-y-1.5">`);
var _tmpl$2$19 = /* @__PURE__ */ template(`<button type=button role=radio><span class="type-ui text-content-primary"></span><span class="type-caption text-content-secondary">`);
function SleepModeSection(props) {
	var _el$ = _tmpl$$19();
	var _el$4 = _el$.firstChild.nextSibling.nextSibling;
	insert(_el$4, createComponent(For, {
		each: SLEEP_OPTIONS,
		children: (option) => {
			const active = () => props.selected === option.id;
			var _el$5 = _tmpl$2$19();
			var _el$6 = _el$5.firstChild;
			var _el$7 = _el$6.nextSibling;
			_el$5._$$click = () => props.onSelect(option.id);
			insert(_el$6, () => {
				return option.label;
			});
			insert(_el$7, () => {
				return option.detail;
			});
			effect(() => {
				return {
					e: active() ? "true" : "false",
					t: props.busy,
					a: `flex w-full flex-col items-start gap-1 rounded-xl border px-3.5 py-3 text-left transition-colors cursor-pointer disabled:cursor-default ${active() ? "border-line-strong bg-surface-hover shadow-double-bezel-flat" : "border-line-subtle bg-surface-panel hover:bg-surface-hover"}`
				};
			}, ({ e, t, a }, _p$) => {
				e !== _p$?.e && setAttribute(_el$5, "aria-checked", e);
				t !== _p$?.t && setAttribute(_el$5, "disabled", t);
				className(_el$5, a, _p$?.a);
			});
			return _el$5;
		}
	}));
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/sleep/SleepStatusSection.tsx
var _tmpl$$18 = /* @__PURE__ */ template(`<section class="rounded-2xl border border-line-subtle bg-surface-panel p-4"><div class="flex flex-wrap items-start justify-between gap-3"><div class=min-w-0><h3 class="type-title text-content-primary">Right now</h3><p class="type-body mt-1 max-w-[50ch] text-content-secondary"></p></div><span class="type-caption text-content-muted"></span></div><dl class="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4"><div><dt class="type-caption text-content-secondary">Live panes</dt><dd class="type-title text-content-primary"></dd></div><div><dt class="type-caption text-content-secondary">Asleep</dt><dd class="type-title text-content-primary"></dd></div><div><dt class="type-caption text-content-secondary">Waiting to load</dt><dd class="type-title text-content-primary"></dd></div><div><dt class="type-caption text-content-secondary">Memory freed</dt><dd class="type-title text-content-primary"> MB</dd></div></dl><!><!><!>`);
var _tmpl$2$18 = /* @__PURE__ */ template(`<p class="type-caption mt-3 text-content-secondary"> hidden <!> paused to save CPU. They resume when you open them.`);
var _tmpl$3$16 = /* @__PURE__ */ template(`<div class="mt-4 border-t border-line-subtle pt-3"><p class="type-caption text-content-secondary">Kept awake</p><ul class="mt-1.5 space-y-1.5">`);
var _tmpl$4$13 = /* @__PURE__ */ template(`<li class="flex min-w-0 items-start justify-between gap-2"><div class="flex min-w-0 flex-col gap-0.5"><span class="type-ui truncate text-content-primary"></span><span class="type-caption text-content-secondary"></span></div><button type=button class="type-caption shrink-0 rounded-md border border-line-subtle px-2 py-1 text-content-secondary transition-colors hover:bg-surface-hover hover:text-content-primary disabled:cursor-default disabled:opacity-50 cursor-pointer">`);
var _tmpl$5$11 = /* @__PURE__ */ template(`<div class="mt-3 border-t border-line-subtle pt-3"><p class="type-caption text-content-secondary">Asleep in the background</p><p class="type-caption mt-1 truncate text-content-muted">`);
function SleepStatusSection(props) {
	const tiers = () => props.status?.tiers ?? {};
	const liveCount = () => (tiers().LIVE ?? 0) + (tiers().WARM ?? 0) + (tiers().RESTORING ?? 0);
	const deferredCount = () => tiers().DEFERRED ?? 0;
	const capsuledCount = () => tiers().CAPSULED ?? 0;
	const legacySleeping = () => props.status?.hibernation?.hibernatedCount ?? 0;
	const savedMb = () => props.status?.hibernation?.estimatedSavedMb ?? 0;
	const parkedCount = () => props.status?.parkedPaneIds?.length ?? 0;
	const ws = () => props.status?.workingSet;
	const awake = () => (props.status?.reasons ?? []).filter((entry) => entry.reasons.length > 0 || entry.tier === "WARM").slice(0, 6);
	const sleeping = () => (props.status?.reasons ?? []).filter((entry) => entry.reasons.length === 0 && entry.tier === "CAPSULED").slice(0, 4);
	var _el$ = _tmpl$$18();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$5 = _el$3.firstChild.nextSibling;
	var _el$6 = _el$3.nextSibling;
	var _el$7 = _el$2.nextSibling;
	var _el$8 = _el$7.firstChild;
	var _el$10 = _el$8.firstChild.nextSibling;
	var _el$11 = _el$8.nextSibling;
	var _el$13 = _el$11.firstChild.nextSibling;
	var _el$14 = _el$11.nextSibling;
	var _el$16 = _el$14.firstChild.nextSibling;
	var _el$19 = _el$14.nextSibling.firstChild.nextSibling;
	var _el$20 = _el$19.firstChild;
	var _el$21 = _el$7.nextSibling;
	var _el$22 = _el$21.nextSibling;
	var _el$23 = _el$22.nextSibling;
	insert(_el$5, (() => {
		var _c$ = memo(() => {
			return !!props.status?.active;
		});
		return () => {
			return _c$() ? memo(() => {
				return !!props.status?.panicked;
			})() ? "Safe mode is on. Open panes stay live and new sleeping is paused." : `${sleepModeLabel(props.status?.mode)} is on · ${workingModeLabel(ws()?.mode)} · ${pressureLabel(ws()?.pressure)} · ${policyArmLabel(ws()?.policyArm)}. ${ws()?.freeMb != null && ws()?.totalMb ? `${Math.round(ws().freeMb / ws().totalMb * 100)}% of computer memory is free.` : ""}` : "The previous sleep timer is running.";
		};
	})());
	insert(_el$6, () => {
		return props.busy ? "Saving." : "Updates every few seconds";
	});
	insert(_el$10, liveCount);
	insert(_el$13, (() => {
		var _c$2 = memo(() => {
			return !!props.status?.active;
		});
		return () => {
			return _c$2() ? capsuledCount() : legacySleeping();
		};
	})());
	insert(_el$16, deferredCount);
	insert(_el$19, savedMb, _el$20);
	insert(_el$, (() => {
		var _c$3 = memo(() => {
			return parkedCount() > 0;
		});
		return () => {
			return _c$3() ? (() => {
				var _el$24 = _tmpl$2$18();
				var _el$25 = _el$24.firstChild;
				var _el$26 = _el$25.nextSibling;
				insert(_el$24, parkedCount, _el$25);
				insert(_el$24, () => {
					return parkedCount() === 1 ? "pane is" : "panes are";
				}, _el$26);
				return _el$24;
			})() : void 0;
		};
	})(), _el$21);
	insert(_el$, (() => {
		var _c$4 = memo(() => {
			return awake().length > 0;
		});
		return () => {
			return _c$4() ? (() => {
				var _el$28 = _tmpl$3$16();
				var _el$30 = _el$28.firstChild.nextSibling;
				insert(_el$30, createComponent(For, {
					get each() {
						return awake();
					},
					children: (entry) => (() => {
						var _el$31 = _tmpl$4$13();
						var _el$32 = _el$31.firstChild;
						var _el$33 = _el$32.firstChild;
						var _el$34 = _el$33.nextSibling;
						var _el$35 = _el$32.nextSibling;
						insert(_el$33, () => {
							return entry.title;
						});
						insert(_el$34, (() => {
							var _c$6 = memo(() => {
								return entry.reasons.length > 0;
							});
							return () => {
								return _c$6() ? entry.reasons.join(" · ") : "Kept ready in the background";
							};
						})());
						_el$35._$$click = () => props.onTogglePin(entry.paneId, !entry.pinned);
						insert(_el$35, () => {
							return entry.pinned ? "Release" : "Keep awake";
						});
						effect(() => props.busy, (_v$) => {
							setAttribute(_el$35, "disabled", _v$);
						});
						return _el$31;
					})()
				}));
				return _el$28;
			})() : void 0;
		};
	})(), _el$22);
	insert(_el$, (() => {
		var _c$5 = memo(() => {
			return sleeping().length > 0;
		});
		return () => {
			return _c$5() ? (() => {
				var _el$36 = _tmpl$5$11();
				var _el$38 = _el$36.firstChild.nextSibling;
				insert(_el$38, () => {
					return sleeping().map((entry) => entry.title).join(" · ");
				});
				return _el$36;
			})() : void 0;
		};
	})(), _el$23);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/sleep/useSleepStatus.ts
function useSleepStatus() {
	const [status, setStatus] = createSignal(null);
	const [busy, setBusy] = createSignal(false);
	const [notice, setNotice] = createSignal("");
	const refresh = async () => {
		try {
			const next = await trpc.residency.getStatus();
			setStatus(next);
		} catch {}
	};
	let timer;
	onSettled(() => {
		refresh();
		timer = window.setInterval(() => {
			refresh();
		}, 2500);
	});
	onCleanup(() => {
		if (timer !== void 0) window.clearInterval(timer);
	});
	const run = async (action, failure) => {
		if (busy()) return;
		setBusy(true);
		setNotice("");
		try {
			await action();
		} catch {
			setNotice(failure);
		} finally {
			setBusy(false);
		}
	};
	const selectMode = (mode) => run(async () => {
		const res = await trpc.residency.setMode(mode, "settings");
		await refresh();
		setNotice(res.restartRequired ? `Restart Apposition to finish switching to ${mode === "shadow" ? "Observe only" : mode === "off" ? "Off" : "On"}.` : "Saved.");
	}, "Could not save the setting. Try again.");
	const stopNow = () => run(async () => {
		await trpc.residency.panic("settings");
		await refresh();
		setNotice("Background sleeping stopped. Open panes stay live, and the previous setting returns on next launch.");
	}, "Could not stop background sleeping. Try again.");
	const selectAudience = (audience) => run(async () => {
		await trpc.residency.setAudience(audience);
		await refresh();
		setNotice("Usage profile saved.");
	}, "Could not save the usage profile. Try again.");
	const resetLearning = () => run(async () => {
		await trpc.residency.resetLearning();
		await refresh();
		setNotice("Learned switching habits and memory balance were cleared.");
	}, "Could not clear learned habits. Try again.");
	const toggleLaunch = (enabled) => run(async () => {
		await trpc.residency.setLaunchMode(enabled);
		await refresh();
		setNotice(enabled ? "Launch window is on." : "Launch window is off.");
	}, "Could not change the launch window. Try again.");
	const togglePin = (paneId, pinned) => run(async () => {
		await trpc.residency.setPinned(paneId, pinned);
		await refresh();
	}, "Could not change that pane. Try again.");
	return {
		status,
		busy,
		notice,
		selectMode,
		stopNow,
		selectAudience,
		resetLearning,
		toggleLaunch,
		togglePin
	};
}
// src/renderer/src/features/settings/tabs/SleepTab.tsx
var _tmpl$$17 = /* @__PURE__ */ template(`<div class="max-w-[560px] space-y-3 select-none"><!><!><section class="rounded-2xl border border-line-subtle bg-surface-panel p-4"><div class="flex flex-wrap items-start justify-between gap-4"><div class=min-w-0><h3 class="type-title text-content-primary">Stop background sleeping now</h3><p class="type-body mt-1 max-w-[46ch] text-content-secondary">If sleeping causes trouble, open panes stay live and sleeping panes reopen. The previous setting returns the next time Apposition starts.</p></div><button type=button class="type-ui shrink-0 rounded-lg border border-line-default bg-surface-elevated px-3 py-2 text-content-primary shadow-double-bezel-flat transition-colors hover:bg-surface-hover active:shadow-double-bezel-active disabled:cursor-default disabled:opacity-50 cursor-pointer"></button></div></section><!>`);
var _tmpl$2$17 = /* @__PURE__ */ template(`<p role=status class="type-caption px-1 text-content-secondary">`);
function SleepTab() {
	const state = useSleepStatus();
	const selectedMode = () => state.status()?.persistedMode ?? state.status()?.mode ?? "capsule";
	const selectedAudience = () => state.status()?.workingSet?.audience ?? "general";
	const launchMode = () => Boolean(state.status()?.workingSet?.launchMode);
	var _el$ = _tmpl$$17();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.nextSibling;
	var _el$4 = _el$3.nextSibling;
	var _el$7 = _el$4.firstChild.firstChild.nextSibling;
	var _el$8 = _el$4.nextSibling;
	insert(_el$, createComponent(SleepModeSection, {
		get selected() {
			return selectedMode();
		},
		get busy() {
			return state.busy();
		},
		onSelect: (mode) => void state.selectMode(mode)
	}), _el$2);
	insert(_el$, createComponent(SleepStatusSection, {
		get status() {
			return state.status();
		},
		get busy() {
			return state.busy();
		},
		onTogglePin: (paneId, pinned) => void state.togglePin(paneId, pinned)
	}), _el$3);
	insert(_el$, createComponent(AudienceSection, {
		get selected() {
			return selectedAudience();
		},
		get launchMode() {
			return launchMode();
		},
		get busy() {
			return state.busy();
		},
		onSelect: (audience) => void state.selectAudience(audience),
		onToggleLaunch: (enabled) => void state.toggleLaunch(enabled),
		onResetLearning: () => void state.resetLearning()
	}), _el$4);
	_el$7._$$click = () => void state.stopNow();
	insert(_el$7, () => {
		return state.status()?.panicked ? "Safe mode on" : "Stop now";
	});
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return !!state.notice();
		});
		return () => {
			return _c$() ? (() => {
				var _el$9 = _tmpl$2$17();
				insert(_el$9, () => {
					return state.notice();
				});
				return _el$9;
			})() : void 0;
		};
	})(), _el$8);
	effect(() => state.busy() || !state.status()?.active || Boolean(state.status()?.panicked), (_v$) => {
		setAttribute(_el$7, "disabled", _v$);
	});
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/components/ProfileCard.tsx
var _tmpl$$16 = /* @__PURE__ */ template(`<div class="flex flex-col gap-2.5 p-3.5 bg-surface-elevated rounded-xl border border-line-subtle shadow-2xs hover:border-line-specular transition-all group select-none"><div class="flex items-center justify-between"><div class="flex items-center gap-2.5 min-w-0"><div class="flex items-center justify-center w-7 h-7 rounded-lg text-white type-caption font-bold shadow-2xs shrink-0"></div><div class=min-w-0><div class="flex items-center gap-1.5 min-w-0 flex-wrap"><span class="type-ui font-semibold text-content-primary truncate"></span><!><!><!></div><p class="type-caption mt-0.5 truncate text-content-secondary"></p></div></div><div class="flex items-center gap-1 shrink-0"><button class="px-2.5 py-1 type-caption font-medium text-content-secondary hover:text-content-primary bg-surface-elevated hover:bg-surface-hover rounded-lg transition-all shrink-0 cursor-pointer border border-line-subtle shadow-2xs active:scale-[0.98]">Edit</button></div></div><div class="flex items-center justify-between pt-2 border-t border-line-subtle min-h-[30px]"><div class="flex items-center gap-1.5 overflow-hidden min-w-0">`);
var _tmpl$2$16 = /* @__PURE__ */ template(`<span class="type-caption font-normal text-content-muted">(Default)`);
var _tmpl$3$15 = /* @__PURE__ */ template(`<span class="type-telemetry font-medium text-content-secondary bg-surface-panel border border-line-subtle px-1.5 py-0.2 rounded-md">Incognito`);
var _tmpl$4$12 = /* @__PURE__ */ template(`<span class="type-telemetry font-semibold text-content-secondary bg-surface-panel border border-line-subtle px-1.5 py-0.2 rounded-md tracking-wider">PRO (Inactive)`);
var _tmpl$5$10 = /* @__PURE__ */ template(`<button title="Delete Profile"class="p-1 text-content-muted hover:text-red-500 hover:bg-red-500/100/10 rounded-md transition-colors cursor-pointer"><svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2">`);
var _tmpl$6$7 = /* @__PURE__ */ template(`<div class="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface-panel/80 hover:bg-surface-elevated border border-line-subtle shadow-2xs transition-all cursor-pointer min-w-0"><div class="w-3.5 h-3.5 rounded-full bg-surface-elevated border border-line-subtle flex items-center justify-center p-0.5 shrink-0 overflow-hidden"><img class="w-3 h-3 object-contain"></div><span class="type-ui font-normal text-content-primary truncate max-w-[190px]">`);
var _tmpl$7$7 = /* @__PURE__ */ template(`<button type=button class="flex items-center gap-1 px-2 py-0.5 rounded-md border border-line-subtle bg-surface-panel/60 hover:bg-surface-hover/80 type-caption font-medium text-content-secondary hover:text-content-primary transition-all cursor-pointer shadow-2xs"><span>+</span><span>Connect account`);
var _tmpl$8$5 = /* @__PURE__ */ template(`<div class="w-6 h-6 rounded-md bg-surface-panel border border-line-subtle flex items-center justify-center shrink-0 shadow-2xs"><img class="w-3 h-3 object-contain">`);
function ProfileCard(props) {
	const [copied, setCopied] = createSignal(false);
	const activeIdentitiesList = () => getSortedIdentities(props.profile.identities_json);
	const isDefault = () => props.profile.id === "main";
	const isInactive = () => !canSwitchProfile(props.profile.id, "main", layoutStore.capabilities ?? layoutStore.isPremium, layoutStore.profiles);
	const primaryIdentity = () => activeIdentitiesList()[0];
	const secondaryIdentities = () => activeIdentitiesList().slice(1);
	const handleCopyEmail = (e) => {
		e.stopPropagation();
		const text = primaryIdentity()?.email || primaryIdentity()?.handle;
		if (text) {
			navigator.clipboard?.writeText(text);
			setCopied(true);
			setTimeout(() => setCopied(false), 1500);
		}
	};
	var _el$ = _tmpl$$16();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$4 = _el$3.firstChild;
	var _el$6 = _el$4.nextSibling.firstChild;
	var _el$7 = _el$6.firstChild;
	var _el$8 = _el$7.nextSibling;
	var _el$9 = _el$8.nextSibling;
	var _el$10 = _el$9.nextSibling;
	var _el$11 = _el$6.nextSibling;
	var _el$12 = _el$3.nextSibling;
	var _el$13 = _el$12.firstChild;
	var _el$15 = _el$2.nextSibling.firstChild;
	insert(_el$4, () => {
		return props.profile.name.charAt(0).toUpperCase();
	});
	insert(_el$7, () => {
		return props.profile.name;
	});
	insert(_el$6, (() => {
		var _c$ = memo(() => {
			return !!isDefault();
		});
		return () => {
			return _c$() ? _tmpl$2$16() : void 0;
		};
	})(), _el$8);
	insert(_el$6, (() => {
		var _c$2 = memo(() => {
			return !!props.profile.is_ephemeral;
		});
		return () => {
			return _c$2() ? _tmpl$3$15() : void 0;
		};
	})(), _el$9);
	insert(_el$6, (() => {
		var _c$3 = memo(() => {
			return !!isInactive();
		});
		return () => {
			return _c$3() ? _tmpl$4$12() : void 0;
		};
	})(), _el$10);
	insert(_el$11, () => {
		return profileSummary(props.profile);
	});
	insert(_el$12, (() => {
		var _c$4 = memo(() => {
			return !!props.onDelete;
		});
		return () => {
			return _c$4() ? (() => {
				var _el$19 = _tmpl$5$10();
				_el$19._$$click = (e) => {
					e.stopPropagation();
					props.onDelete?.();
				};
				return _el$19;
			})() : void 0;
		};
	})(), _el$13);
	addEvent(_el$13, "click", props.onConfigure, true);
	insert(_el$15, (() => {
		var _c$5 = memo(() => {
			return !!primaryIdentity();
		});
		return () => {
			return _c$5() ? [(() => {
				var _el$20 = _tmpl$6$7();
				var _el$21 = _el$20.firstChild;
				var _el$22 = _el$21.firstChild;
				var _el$23 = _el$21.nextSibling;
				_el$20._$$click = handleCopyEmail;
				_el$22.addEventListener("error", (e) => {
					e.currentTarget.style.display = "none";
				});
				insert(_el$23, (() => {
					var _c$6 = memo(() => {
						return !!copied();
					});
					return () => {
						return _c$6() ? "✓ Copied" : primaryIdentity()?.email || primaryIdentity()?.handle;
					};
				})());
				effect(() => {
					return {
						e: `Click to copy: ${primaryIdentity()?.email || primaryIdentity()?.handle}`,
						t: `https://www.google.com/s2/favicons?domain=${getProviderDomain(primaryIdentity()?.providerId)}&sz=64`,
						a: primaryIdentity()?.providerId
					};
				}, ({ e, t, a }, _p$) => {
					e !== _p$?.e && setAttribute(_el$20, "title", e);
					t !== _p$?.t && setAttribute(_el$22, "src", t);
					a !== _p$?.a && setAttribute(_el$22, "alt", a);
				});
				return _el$20;
			})(), createComponent(For, {
				get each() {
					return secondaryIdentities();
				},
				children: (ident) => (() => {
					var _el$25 = _tmpl$8$5();
					var _el$26 = _el$25.firstChild;
					_el$26.addEventListener("error", (e) => {
						e.currentTarget.style.display = "none";
					});
					effect(() => {
						return {
							e: `${ident.providerId}: ${ident.email || ident.handle || ""}`,
							t: `https://www.google.com/s2/favicons?domain=${getProviderDomain(ident.providerId)}&sz=64`,
							a: ident.providerId
						};
					}, ({ e, t, a }, _p$) => {
						e !== _p$?.e && setAttribute(_el$25, "title", e);
						t !== _p$?.t && setAttribute(_el$26, "src", t);
						a !== _p$?.a && setAttribute(_el$26, "alt", a);
					});
					return _el$25;
				})()
			})] : (() => {
				var _el$24 = _tmpl$7$7();
				addEvent(_el$24, "click", props.onConfigure, true);
				return _el$24;
			})();
		};
	})());
	effect(() => {
		return {
			e: props.profile.color || "#40403e",
			t: `profile-edit-${props.profile.id}`
		};
	}, ({ e, t }, _p$) => {
		e !== _p$?.e && setStyleProperty(_el$4, "background-color", e);
		t !== _p$?.t && setAttribute(_el$13, "data-testid", t);
	});
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/ProfilesTab.tsx
var _tmpl$$15 = /* @__PURE__ */ template(`<div class=space-y-4><div class="flex items-center justify-between"><p class="type-caption text-content-secondary"></p><button type=button class="flex cursor-pointer items-center gap-1.5 rounded-lg bg-surface-elevated border border-line-strong px-3 py-1.5 type-ui font-semibold text-content-primary shadow-double-bezel-flat transition-all hover:bg-surface-hover active:scale-[0.98]"><span aria-hidden=true>+</span> New profile</button></div><div class=profile-card-grid>`);
var _tmpl$2$15 = /* @__PURE__ */ template(`<div class=space-y-4><button type=button class="flex cursor-pointer items-center gap-1.5 type-ui text-content-secondary transition-colors hover:text-content-primary"><span aria-hidden=true>←</span> All client profiles`);
function ProfilesTab(props) {
	onSettled(() => {
		scanProfileIdentities();
	});
	const editing = () => Boolean(props.editor.editingProfileId()) || props.editor.isCreatingProfile();
	const formKey = () => props.editor.isCreatingProfile() ? "new" : props.editor.editingProfileId() || "none";
	const currentProfile = () => layoutStore.profiles.find((profile) => profile.id === props.editor.editingProfileId());
	return memo(() => {
		return memo(() => {
			return !editing();
		})() ? (() => {
			var _el$ = _tmpl$$15();
			var _el$2 = _el$.firstChild;
			var _el$3 = _el$2.firstChild;
			var _el$4 = _el$3.nextSibling;
			var _el$5 = _el$2.nextSibling;
			insert(_el$3, (() => {
				var _c$ = memo(() => {
					return layoutStore.profiles.length === 1;
				});
				return () => {
					return _c$() ? "1 profile on this computer" : `${layoutStore.profiles.length} profiles on this computer`;
				};
			})());
			_el$4._$$click = () => props.editor.startCreate();
			insert(_el$5, createComponent(For, {
				get each() {
					return layoutStore.profiles;
				},
				children: (profile) => createComponent(ProfileCard, {
					profile,
					onConfigure: () => props.editor.startEdit(profile.id),
					get onDelete() {
						return profile.id !== "main" ? () => props.editor.handleDeleteProfile(profile.id) : void 0;
					}
				})
			}));
			return _el$;
		})() : (() => {
			var _el$6 = _tmpl$2$15();
			var _el$7 = _el$6.firstChild;
			_el$7._$$click = () => props.editor.resetForm();
			insert(_el$6, createComponent(Show, {
				get when() {
					return formKey();
				},
				keyed: true,
				children: (key) => createComponent(ProfileForm, {
					get initialData() {
						return key === "new" ? void 0 : draftFromProfile(currentProfile());
					},
					get saving() {
						return props.editor.saving();
					},
					get error() {
						return props.editor.error();
					},
					get onSave() {
						return props.editor.handleSaveProfile;
					},
					onCancel: () => props.editor.resetForm(),
					onDelete: key !== "new" ? () => props.editor.handleDeleteProfile(key) : void 0
				})
			}), null);
			return _el$6;
		})();
	});
}
delegateEvents(["click"]);
// src/renderer/src/features/settings/tabs/ShortcutsTab.tsx
var _tmpl$$14 = /* @__PURE__ */ template(`<div class="flex items-center"><kbd class="px-2 py-0.5 rounded-md bg-surface-elevated border border-line-subtle shadow-2xs type-caption font-telemetry font-semibold text-content-primary tracking-wide">`);
var _tmpl$2$14 = /* @__PURE__ */ template(`<span class="text-content-muted mx-1 type-telemetry font-medium">+`);
var _tmpl$3$14 = /* @__PURE__ */ template(`<div data-shortcut-recorder=true tabindex=0>`);
var _tmpl$4$11 = /* @__PURE__ */ template(`<div class="flex items-center">`);
var _tmpl$5$9 = /* @__PURE__ */ template(`<span class="type-caption font-medium text-content-primary animate-pulse">Press keys...`);
var _tmpl$6$6 = /* @__PURE__ */ template(`<div class="space-y-4 select-none"><div class="flex items-center justify-end px-0.5"><button class="type-caption font-medium text-content-secondary hover:text-red-500 transition-colors px-2 py-1 rounded-md hover:bg-red-500/100/100/10 cursor-pointer">Reset Defaults</button></div><div class="space-y-4 pb-2">`);
var _tmpl$7$6 = /* @__PURE__ */ template(`<div class=space-y-2><span class="type-telemetry font-semibold text-content-muted uppercase tracking-wider block px-1"></span><div class="bg-surface-elevated border border-line-subtle rounded-xl overflow-hidden divide-y divide-line-subtle shadow-2xs">`);
var _tmpl$8$4 = /* @__PURE__ */ template(`<div class="flex items-center justify-between p-3 hover:bg-surface-hover/70 transition-colors"><span class="type-ui font-medium text-content-primary">`);
function ShortcutRecorder(props) {
	const [isRecording, setIsRecording] = createSignal(false);
	const handleKeyDown = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.key === "Escape") {
			setIsRecording(false);
			return;
		}
		const mod = isMacPlatform() ? e.metaKey : e.ctrlKey;
		const key = e.key.toLowerCase();
		if ([
			"control",
			"shift",
			"alt",
			"meta"
		].includes(key)) return;
		saveShortcut(props.shortcut.id, {
			key,
			mod,
			shift: e.shiftKey,
			alt: e.altKey
		});
		setIsRecording(false);
	};
	const displayKey = (s) => {
		const isMac = isMacPlatform();
		const parts = [];
		if (s.mod) parts.push(isMac ? "⌘" : "Ctrl");
		if (s.ctrl) parts.push(isMac ? "⌃" : "Ctrl");
		if (s.alt) parts.push(isMac ? "⌥" : "Alt");
		if (s.shift) parts.push(isMac ? "⇧" : "Shift");
		let keyName = (s.key || s.code || "").toUpperCase();
		if (keyName === " ") keyName = "Space";
		if (keyName === "ARROWUP") keyName = "↑";
		if (keyName === "ARROWDOWN") keyName = "↓";
		if (keyName === "ARROWLEFT") keyName = "←";
		if (keyName === "ARROWRIGHT") keyName = "→";
		if (keyName === "ESCAPE") keyName = "Esc";
		if (keyName === "BACKSLASH") keyName = "\\";
		parts.push(keyName);
		return parts.map((p, i) => (() => {
			var _el$ = _tmpl$$14();
			var _el$2 = _el$.firstChild;
			insert(_el$2, p);
			insert(_el$, (() => {
				var _c$ = memo(() => {
					return i < parts.length - 1;
				});
				return () => {
					return _c$() ? _tmpl$2$14() : void 0;
				};
			})(), null);
			return _el$;
		})());
	};
	var _el$4 = _tmpl$3$14();
	_el$4.addEventListener("blur", () => setIsRecording(false));
	addEvent(_el$4, "keydown", isRecording() ? handleKeyDown : void 0, true);
	_el$4._$$click = () => setIsRecording(true);
	insert(_el$4, (() => {
		var _c$2 = memo(() => {
			return !isRecording();
		});
		return () => {
			return _c$2() ? (() => {
				var _el$5 = _tmpl$4$11();
				insert(_el$5, () => {
					return displayKey(props.shortcut);
				});
				return _el$5;
			})() : _tmpl$5$9();
		};
	})());
	effect(() => `flex items-center justify-end min-w-[120px] h-8 px-2 rounded-lg transition-all cursor-pointer ${isRecording() ? "bg-surface-panel ring-1 ring-brand-primary shadow-2xs" : "hover:bg-surface-hover border border-transparent hover:border-line-default/60"}`, (_v$, _$p) => {
		className(_el$4, _v$, _$p);
	});
	return _el$4;
}
function ShortcutsTab() {
	var _el$7 = _tmpl$6$6();
	var _el$8 = _el$7.firstChild;
	var _el$9 = _el$8.firstChild;
	var _el$10 = _el$8.nextSibling;
	_el$9._$$click = () => {
		localStorage.removeItem("apposition_shortcuts");
		setActiveShortcuts([...DEFAULT_SHORTCUTS]);
	};
	insert(_el$10, createComponent(For, {
		get each() {
			return [...new Set(activeShortcuts().map((s) => s.category || "Other"))];
		},
		children: (category) => (() => {
			var _el$11 = _tmpl$7$6();
			var _el$12 = _el$11.firstChild;
			var _el$13 = _el$12.nextSibling;
			insert(_el$12, category);
			insert(_el$13, createComponent(For, {
				get each() {
					return activeShortcuts().filter((s) => s.category === category);
				},
				children: (shortcut) => (() => {
					var _el$14 = _tmpl$8$4();
					var _el$15 = _el$14.firstChild;
					insert(_el$15, () => {
						return shortcut.label || shortcut.id;
					});
					insert(_el$14, createComponent(ShortcutRecorder, { shortcut }), null);
					return _el$14;
				})()
			}));
			return _el$11;
		})()
	}));
	return _el$7;
}
delegateEvents(["click", "keydown"]);
// src/renderer/src/features/settings/tabs/WorkspacesTab.tsx
var _tmpl$$13 = /* @__PURE__ */ template(`<div class="space-y-3.5 select-none"><div class="flex items-center justify-between px-0.5"><p class="type-caption text-content-secondary">Each workspace can open with its own profile.</p></div><div class="bg-surface-elevated border border-line-subtle rounded-xl shadow-2xs overflow-hidden divide-y divide-line-subtle">`);
var _tmpl$2$13 = /* @__PURE__ */ template(`<div class="flex items-center justify-between p-3.5 hover:bg-surface-hover/70 transition-colors"><div class="flex items-center gap-3 min-w-0"><div class="relative w-8 h-8 rounded-lg bg-surface-panel border border-line-subtle flex items-center justify-center text-content-secondary shrink-0 overflow-hidden"><span class="relative z-10 flex"></span></div><div class=min-w-0><div class="type-ui font-semibold text-content-primary truncate"></div><div class="type-telemetry text-content-muted font-telemetry"></div></div></div><div class="relative shrink-0"><select class="appearance-none type-caption font-medium bg-surface-panel hover:bg-surface-hover/80 border border-line-subtle rounded-lg py-1.5 pl-3 pr-7 text-content-primary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:bg-surface-elevated transition-all shadow-2xs cursor-pointer"><option value=main>Main (Default)</option></select><div class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-content-muted flex items-center"><svg width=11 height=11 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2.5 stroke-linecap=round stroke-linejoin=round><polyline points="6 9 12 15 18 9">`);
var _tmpl$3$13 = /* @__PURE__ */ template(`<option>`);
function WorkspacesTab(props) {
	var _el$ = _tmpl$$13();
	var _el$3 = _el$.firstChild.nextSibling;
	insert(_el$3, createComponent(For, {
		get each() {
			return props.ws.workspaces();
		},
		children: (workspace) => (() => {
			var _el$4 = _tmpl$2$13();
			var _el$5 = _el$4.firstChild;
			var _el$6 = _el$5.firstChild;
			var _el$7 = _el$6.firstChild;
			var _el$9 = _el$6.nextSibling.firstChild;
			var _el$10 = _el$9.nextSibling;
			var _el$12 = _el$5.nextSibling.firstChild;
			insert(_el$6, createComponent(MaterialSwatch, {
				get seed() {
					return `workspace:${workspace.id}`;
				},
				class: "pointer-events-none absolute inset-0 rounded-lg opacity-60"
			}), _el$7);
			insert(_el$7, createComponent(WorkspaceIcon, {
				get icon() {
					return workspace.icon;
				},
				get name() {
					return workspace.name;
				},
				size: 15,
				strokeWidth: 1.75
			}));
			insert(_el$9, () => {
				return workspace.name;
			});
			insert(_el$10, () => {
				return workspace.id;
			});
			_el$12.addEventListener("change", async (e) => {
				const val = e.currentTarget.value;
				if (val) {
					await window.api?.setWorkspaceDefaultProfile?.(workspace.id, val === "main" ? null : val);
					window.dispatchEvent(new CustomEvent("app:prompt-cascade-profile", { detail: {
						targetType: "workspace",
						targetId: workspace.id,
						targetName: workspace.name,
						profileId: val === "main" ? null : val
					} }));
					const refreshed = await window.api?.getWorkspaces?.();
					if (refreshed) props.ws.setWorkspaces(refreshed);
				}
			});
			insert(_el$12, createComponent(For, {
				get each() {
					return layoutStore.profiles.filter((p) => p.id !== "main");
				},
				children: (profile) => (() => {
					var _el$14 = _tmpl$3$13();
					insert(_el$14, () => {
						return profile.name;
					});
					effect(() => profile.id, (_v$) => {
						_el$14.value = _v$;
					});
					return _el$14;
				})()
			}), null);
			effect(() => workspace.default_profile_id || "main", (_v$) => {
				setProperty(_el$12, "value", _v$);
			});
			return _el$4;
		})()
	}));
	return _el$;
}
// src/renderer/src/features/agent-access/setupLinks.ts
function maskToken(text, token) {
	return token ? text.split(token).join("••••••") : text;
}
function base64(text) {
	const bytes = new TextEncoder().encode(text);
	let binary = "";
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary);
}
function cursorInstallLink(connection) {
	const config = {
		url: connection.url,
		headers: connection.httpHeaders
	};
	return `cursor://anysphere.cursor-deeplink/mcp/install?name=apposition&config=${encodeURIComponent(base64(JSON.stringify(config)))}`;
}
function vscodeInstallLink(connection) {
	const config = {
		name: "apposition",
		type: "http",
		url: connection.url,
		headers: connection.httpHeaders
	};
	return `vscode:mcp/install?${encodeURIComponent(JSON.stringify(config))}`;
}
function setupSnippet(id, title, hint, copyLabel, copyText, token) {
	return {
		id,
		title,
		hint,
		copyLabel,
		copyText,
		displayText: maskToken(copyText, token)
	};
}
// src/renderer/src/features/agent-access/clientSetup.ts
var AGENT_CLIENTS = [
	{
		id: "claude-code",
		label: "Claude Code"
	},
	{
		id: "codex",
		label: "Codex"
	},
	{
		id: "cursor",
		label: "Cursor"
	},
	{
		id: "opencode",
		label: "OpenCode"
	},
	{
		id: "any",
		label: "Any AI"
	}
];
function buildClientSetup(client, connection) {
	const token = connection.token;
	const authHeader = connection.httpHeaders.Authorization ?? `Bearer ${token}`;
	const headers = { Authorization: authHeader };
	const stdioArgs = JSON.stringify(connection.stdioArgs);
	const stdioConfigJson = JSON.stringify({ mcpServers: { apposition: {
		command: connection.stdioCommand,
		args: connection.stdioArgs
	} } }, null, 2);
	const httpConfig = JSON.stringify({ mcpServers: { apposition: {
		type: "http",
		url: connection.url,
		headers
	} } }, null, 2);
	const commandLine = `${connection.stdioCommand} ${connection.stdioArgs.map((arg) => JSON.stringify(arg)).join(" ")}`;
	const cursorLink = {
		id: "cursor",
		label: "Open in Cursor",
		href: cursorInstallLink(connection)
	};
	const vscodeLink = {
		id: "vscode",
		label: "Open in VS Code",
		href: vscodeInstallLink(connection)
	};
	const autoSteps = (label, restart) => [
		`Click Set up for ${label} below. Apposition adds itself for you.`,
		`${restart} so the tools load.`,
		"Come back here; Connected appears automatically."
	];
	const configSnippet = (id, title, hint, copyText) => setupSnippet(id, title, hint, "Copy config", copyText, token);
	if (client === "claude-code") {
		const command = `claude mcp add apposition -- ${connection.stdioCommand} ${connection.stdioArgs.map((arg) => JSON.stringify(arg)).join(" ")}`;
		return {
			label: "Claude Code",
			steps: autoSteps("Claude Code", "Restart Claude Code"),
			canAutoSetup: true,
			links: [],
			snippets: [setupSnippet("command", "Install command", "Run this in your terminal, or ask your coding agent to run it.", "Copy install command", command, token), configSnippet("config", "Config file", "Or merge into ~/.claude.json under mcpServers. Apposition starts its own daemon when needed; no URL or token is stored here.", JSON.stringify({ mcpServers: { apposition: {
				type: "stdio",
				command: connection.stdioCommand,
				args: connection.stdioArgs
			} } }, null, 2))]
		};
	}
	if (client === "codex") {
		const toml = [
			"[mcp_servers.apposition]",
			`command = ${JSON.stringify(connection.stdioCommand)}`,
			`args = ${stdioArgs}`,
			"enabled = true"
		].join("\n");
		return {
			label: "Codex",
			steps: autoSteps("Codex", "Restart Codex"),
			canAutoSetup: true,
			links: [],
			snippets: [configSnippet("config", "Config file", "Merge into ~/.codex/config.toml, or ask your coding agent to merge it. No URL or token is stored here.", toml)]
		};
	}
	if (client === "cursor") return {
		label: "Cursor",
		steps: autoSteps("Cursor", "Reload the window or restart Cursor"),
		canAutoSetup: true,
		links: [cursorLink],
		snippets: [configSnippet("config", "Config file", "Or merge into ~/.cursor/mcp.json, or ask your coding agent to merge it. No URL or token is stored here.", stdioConfigJson)]
	};
	if (client === "opencode") {
		const openCodeConfig = JSON.stringify({ mcp: { servers: { apposition: {
			type: "local",
			command: [connection.stdioCommand, ...connection.stdioArgs]
		} } } }, null, 2);
		return {
			label: "OpenCode",
			steps: autoSteps("OpenCode", "Restart OpenCode"),
			canAutoSetup: true,
			links: [],
			snippets: [configSnippet("config", "Config file", "Merge into ~/.config/opencode/opencode.json, or ask your coding agent to merge it. No URL or token is stored here.", openCodeConfig)]
		};
	}
	const stdio = JSON.stringify({
		command: connection.stdioCommand,
		args: connection.stdioArgs
	}, null, 2);
	return {
		label: "Any AI",
		steps: [
			"Open your AI app's MCP or tool settings.",
			"Add Apposition as a local command using the command below, or copy the config if your app reads MCP JSON.",
			"Restart or reload the app so the tools load, then come back here; Connected appears automatically."
		],
		canAutoSetup: false,
		links: [cursorLink, vscodeLink],
		snippets: [],
		supportNote: "Works with any AI app that supports MCP over a local command or remote HTTP. Apps without MCP support cannot connect directly.",
		connection: {
			display: `Command: ${commandLine}\nServer URL: ${connection.url}\nAuthorization: Bearer ••••••`,
			copyText: `Command: ${commandLine}\nServer URL: ${connection.url}\nAuthorization: ${authHeader}`,
			httpConfig: setupSnippet("http-config", "MCP config (HTTP, advanced)", "Use only if your app cannot launch a local command.", "Copy HTTP config", httpConfig, token),
			stdioConfig: setupSnippet("stdio-config", "MCP config (local command)", "Recommended. Apposition starts or restarts its local daemon automatically.", "Copy stdio config", stdio, token)
		}
	};
}
// src/renderer/src/features/agent-access/AgentPromptBlock.tsx
var _tmpl$$12 = /* @__PURE__ */ template(`<div class="rounded-xl border border-line-subtle bg-surface-panel p-4"><div class="flex items-center justify-between gap-3"><p class="type-ui text-content-primary"></p><button type=button class="type-ui shrink-0 rounded-lg border border-line-strong bg-surface-elevated px-3 py-1.5 text-content-primary shadow-double-bezel-flat cursor-pointer"></button></div><pre class="mt-3 max-h-[240px] select-text cursor-text overflow-auto whitespace-pre-wrap break-words rounded-lg border border-line-subtle bg-surface-canvas p-3"><code class="type-caption select-text font-mono text-content-secondary"></code></pre><!><!>`);
var _tmpl$2$12 = /* @__PURE__ */ template(`<p class="type-caption mt-1 text-content-muted">`);
var _tmpl$3$12 = /* @__PURE__ */ template(`<p class="type-caption mt-2 text-content-muted">Copied to clipboard.`);
var _tmpl$4$10 = /* @__PURE__ */ template(`<p class="type-caption mt-2 text-content-muted">Clipboard is unavailable. Select the text above and copy it.`);
function AgentPromptBlock(props) {
	const [copied, setCopied] = createSignal("idle");
	const copyLabel = () => props.copyLabel ?? "Copy";
	const copyPrompt = async () => {
		const ok = await props.onCopy(props.copyText ?? props.prompt);
		setCopied(ok ? "copied" : "failed");
		if (ok) setTimeout(() => setCopied("idle"), 1800);
	};
	var _el$ = _tmpl$$12();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$2.nextSibling;
	var _el$6 = _el$5.firstChild;
	var _el$7 = _el$5.nextSibling;
	var _el$8 = _el$7.nextSibling;
	insert(_el$3, () => {
		return props.title;
	});
	_el$4._$$click = () => void copyPrompt();
	insert(_el$4, (() => {
		var _c$ = memo(() => {
			return copied() === "copied";
		});
		return () => {
			return _c$() ? "Copied" : memo(() => {
				return copied() === "failed";
			})() ? "Copy failed" : copyLabel();
		};
	})());
	insert(_el$, createComponent(Show, {
		get when() {
			return props.hint;
		},
		children: (hint) => (() => {
			var _el$9 = _tmpl$2$12();
			insert(_el$9, hint);
			return _el$9;
		})()
	}), _el$5);
	insert(_el$6, () => {
		return props.prompt;
	});
	insert(_el$, (() => {
		var _c$2 = memo(() => {
			return copied() === "copied";
		});
		return () => {
			return _c$2() ? _tmpl$3$12() : void 0;
		};
	})(), _el$7);
	insert(_el$, (() => {
		var _c$3 = memo(() => {
			return copied() === "failed";
		});
		return () => {
			return _c$3() ? _tmpl$4$10() : void 0;
		};
	})(), _el$8);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/AgentConnectionSetup.tsx
var _tmpl$$11 = /* @__PURE__ */ template(`<div class=space-y-3><!><!><details class="rounded-xl border border-line-subtle bg-surface-panel p-3"><summary class="type-caption cursor-pointer select-none text-content-secondary"></summary><div class=mt-3></div></details><p class="type-caption text-content-muted">The connection token is hidden on screen and included only when you copy.`);
var _tmpl$2$11 = /* @__PURE__ */ template(`<div class="flex flex-wrap items-center gap-2">`);
var _tmpl$3$11 = /* @__PURE__ */ template(`<button type=button class="type-ui rounded-lg border border-line-default px-4 py-2 text-content-secondary hover:bg-surface-hover cursor-pointer">`);
function AgentConnectionSetup(props) {
	var _el$ = _tmpl$$11();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.nextSibling;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$4.firstChild;
	var _el$6 = _el$5.nextSibling;
	insert(_el$, createComponent(AgentPromptBlock, {
		title: "Connection details",
		get prompt() {
			return props.connection.display;
		},
		get copyText() {
			return props.connection.copyText;
		},
		copyLabel: "Copy connection details",
		get onCopy() {
			return props.onCopy;
		}
	}), _el$2);
	insert(_el$, createComponent(AgentPromptBlock, {
		get title() {
			return props.connection.httpConfig.title;
		},
		get prompt() {
			return props.connection.httpConfig.displayText;
		},
		get copyText() {
			return props.connection.httpConfig.copyText;
		},
		get copyLabel() {
			return props.connection.httpConfig.copyLabel;
		},
		get hint() {
			return props.connection.httpConfig.hint;
		},
		get onCopy() {
			return props.onCopy;
		}
	}), _el$3);
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return props.links.length > 0;
		});
		return () => {
			return _c$() ? (() => {
				var _el$7 = _tmpl$2$11();
				insert(_el$7, createComponent(For, {
					get each() {
						return props.links;
					},
					children: (link) => (() => {
						var _el$8 = _tmpl$3$11();
						_el$8._$$click = () => props.onOpenLink(link.href);
						insert(_el$8, () => {
							return link.label;
						});
						effect(() => link.id, (_v$) => {
							setAttribute(_el$8, "data-setup-link", _v$);
						});
						return _el$8;
					})()
				}));
				return _el$7;
			})() : void 0;
		};
	})(), _el$4);
	insert(_el$5, () => {
		return props.connection.stdioConfig.title;
	});
	insert(_el$6, createComponent(AgentPromptBlock, {
		get title() {
			return props.connection.stdioConfig.title;
		},
		get prompt() {
			return props.connection.stdioConfig.displayText;
		},
		get copyText() {
			return props.connection.stdioConfig.copyText;
		},
		get copyLabel() {
			return props.connection.stdioConfig.copyLabel;
		},
		get hint() {
			return props.connection.stdioConfig.hint;
		},
		get onCopy() {
			return props.onCopy;
		}
	}));
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/ProviderLogo.tsx
var _tmpl$$10 = /* @__PURE__ */ template(`<svg><!><!><!><!><!>`);
var _tmpl$2$10 = /* @__PURE__ */ template(`<svg><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5 4.2 16.5M12 6l2.5-2.5M12 6 9.5 3.5M12 18l2.5 2.5M12 18l-2.5 2.5"></svg>`, 2);
var _tmpl$3$10 = /* @__PURE__ */ template(`<svg><path d="M12 2.8 19 6.8v8.4L12 19.2 5 15.2V6.8z"></svg>`, 2);
var _tmpl$4$9 = /* @__PURE__ */ template(`<svg><path d="M12 7.4 15.4 9.4v4L12 15.4 8.6 13.4v-4z"></svg>`, 2);
var _tmpl$5$8 = /* @__PURE__ */ template(`<svg><path d="M5 3.5 19 10.7l-6.2 1.8-2 6.2z"></svg>`, 2);
var _tmpl$6$5 = /* @__PURE__ */ template(`<svg><path d="m13.2 12.8 4.6 4.6"></svg>`, 2);
var _tmpl$7$5 = /* @__PURE__ */ template(`<svg><rect x=3 y=4.5 width=18 height=15 rx=3></svg>`, 2);
var _tmpl$8$3 = /* @__PURE__ */ template(`<svg><path d="m7 9 3 3-3 3M12.5 15h4"></svg>`, 2);
var _tmpl$9$2 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=12 r=8.5></svg>`, 2);
var _tmpl$10$2 = /* @__PURE__ */ template(`<svg><path d="M3.5 12h17M12 3.5c3.2 3.3 3.2 13.7 0 17M12 3.5c-3.2 3.3-3.2 13.7 0 17"></svg>`, 2);
function ProviderLogo(props) {
	const common = {
		width: "14",
		height: "14",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.8",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true"
	};
	var _el$ = _tmpl$$10();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.nextSibling;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$4.nextSibling;
	var _el$6 = _el$5.nextSibling;
	spread(_el$, common, true);
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return props.id === "claude-code";
		});
		return () => {
			return _c$() ? _tmpl$2$10() : void 0;
		};
	})(), _el$2);
	insert(_el$, (() => {
		var _c$2 = memo(() => {
			return props.id === "codex";
		});
		return () => {
			return _c$2() ? [_tmpl$3$10(), _tmpl$4$9()] : void 0;
		};
	})(), _el$3);
	insert(_el$, (() => {
		var _c$3 = memo(() => {
			return props.id === "cursor";
		});
		return () => {
			return _c$3() ? [_tmpl$5$8(), _tmpl$6$5()] : void 0;
		};
	})(), _el$4);
	insert(_el$, (() => {
		var _c$4 = memo(() => {
			return props.id === "opencode";
		});
		return () => {
			return _c$4() ? [_tmpl$7$5(), _tmpl$8$3()] : void 0;
		};
	})(), _el$5);
	insert(_el$, (() => {
		var _c$5 = memo(() => {
			return props.id === "any";
		});
		return () => {
			return _c$5() ? [_tmpl$9$2(), _tmpl$10$2()] : void 0;
		};
	})(), _el$6);
	return _el$;
}
// src/renderer/src/features/agent-access/AgentClientSetup.tsx
var _tmpl$$9 = /* @__PURE__ */ template(`<div class=space-y-4><div><p class="type-ui text-content-primary">Which AI do you use?</p><div class="mt-2 flex flex-wrap gap-2"aria-label="Choose your AI app">`);
var _tmpl$2$9 = /* @__PURE__ */ template(`<button type=button><!><!>`);
var _tmpl$3$9 = /* @__PURE__ */ template(`<p class="type-caption text-content-muted">Turn on AI access to build the setup for your AI app.`);
var _tmpl$4$8 = /* @__PURE__ */ template(`<div class=space-y-3><ol class=space-y-2></ol><!><!><!><!>`);
var _tmpl$5$7 = /* @__PURE__ */ template(`<li class="flex items-start gap-3"><span class="type-telemetry mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-default text-content-secondary"></span><span class="type-body text-content-secondary">`);
var _tmpl$6$4 = /* @__PURE__ */ template(`<div class=space-y-2><div class="flex flex-wrap items-center gap-2"><button type=button class="type-ui rounded-lg border border-line-strong bg-surface-elevated px-4 py-2 text-content-primary shadow-double-bezel-flat cursor-pointer disabled:opacity-50">`);
var _tmpl$7$4 = /* @__PURE__ */ template(`<button type=button class="type-ui rounded-lg border border-line-default px-4 py-2 text-content-secondary hover:bg-surface-hover cursor-pointer">`);
var _tmpl$8$2 = /* @__PURE__ */ template(`<p>`);
var _tmpl$9$1 = /* @__PURE__ */ template(`<p class="type-caption text-content-muted">`);
var _tmpl$10$1 = /* @__PURE__ */ template(`<details class="rounded-xl border border-line-subtle bg-surface-panel p-3"><summary class="type-caption cursor-pointer select-none text-content-secondary">Coding agent or manual setup</summary><div class="mt-3 space-y-3"><p class="type-caption text-content-muted">The connection token is hidden on screen and included only when you copy.`);
function AgentClientSetup(props) {
	const [busy, setBusy] = createSignal(false);
	const [result, setResult] = createSignal(null);
	const setup = () => {
		if (!props.connection) return null;
		return buildClientSetup(props.client, props.connection);
	};
	const selectClient = (id) => {
		setResult(null);
		props.onClientChange(id);
	};
	const runAutoSetup = async () => {
		setBusy(true);
		setResult(null);
		try {
			setResult(await props.onSetupClient(props.client));
		} finally {
			setBusy(false);
		}
	};
	const openLink = (href) => {
		if (typeof window.electron?.ipcRenderer?.send === "function") {
			window.electron.ipcRenderer.send("window.openExternal", href);
			return;
		}
		window.open(href, "_blank", "noopener");
	};
	var _el$ = _tmpl$$9();
	var _el$4 = _el$.firstChild.firstChild.nextSibling;
	insert(_el$4, createComponent(For, {
		each: AGENT_CLIENTS,
		children: (item) => (() => {
			var _el$5 = _tmpl$2$9();
			var _el$6 = _el$5.firstChild;
			var _el$7 = _el$6.nextSibling;
			_el$5._$$click = () => selectClient(item.id);
			insert(_el$5, createComponent(ProviderLogo, { get id() {
				return item.id;
			} }), _el$6);
			insert(_el$5, () => {
				return item.label;
			}, _el$7);
			effect(() => {
				return {
					e: props.client === item.id ? "true" : "false",
					t: `type-ui flex items-center gap-2 rounded-lg border px-3 py-1.5 cursor-pointer transition-colors ${props.client === item.id ? "border-line-strong bg-surface-elevated text-content-primary shadow-double-bezel-flat" : "border-line-subtle text-content-secondary hover:bg-surface-hover"}`
				};
			}, ({ e, t }, _p$) => {
				e !== _p$?.e && setAttribute(_el$5, "aria-pressed", e);
				className(_el$5, t, _p$?.t);
			});
			return _el$5;
		})()
	}));
	insert(_el$, createComponent(Show, {
		get when() {
			return setup();
		},
		get fallback() {
			return _tmpl$3$9();
		},
		children: (current) => (() => {
			var _el$9 = _tmpl$4$8();
			var _el$10 = _el$9.firstChild;
			var _el$11 = _el$10.nextSibling;
			var _el$12 = _el$11.nextSibling;
			var _el$13 = _el$12.nextSibling;
			var _el$14 = _el$13.nextSibling;
			insert(_el$10, createComponent(For, {
				get each() {
					return current().steps;
				},
				children: (step, index) => (() => {
					var _el$15 = _tmpl$5$7();
					var _el$16 = _el$15.firstChild;
					var _el$17 = _el$16.nextSibling;
					insert(_el$16, () => {
						return index() + 1;
					});
					insert(_el$17, step);
					return _el$15;
				})()
			}));
			insert(_el$9, (() => {
				var _c$ = memo(() => {
					return !!current().canAutoSetup;
				});
				return () => {
					return _c$() ? (() => {
						var _el$18 = _tmpl$6$4();
						var _el$19 = _el$18.firstChild;
						var _el$20 = _el$19.firstChild;
						_el$20._$$click = () => void runAutoSetup();
						insert(_el$20, (() => {
							var _c$3 = memo(() => {
								return !!busy();
							});
							return () => {
								return _c$3() ? "Adding Apposition…" : `Set up for ${current().label}`;
							};
						})());
						insert(_el$19, createComponent(For, {
							get each() {
								return current().links;
							},
							children: (link) => (() => {
								var _el$21 = _tmpl$7$4();
								_el$21._$$click = () => openLink(link.href);
								insert(_el$21, () => {
									return link.label;
								});
								effect(() => link.id, (_v$) => {
									setAttribute(_el$21, "data-setup-link", _v$);
								});
								return _el$21;
							})()
						}), null);
						insert(_el$18, (() => {
							var _c$4 = memo(() => {
								return !!result();
							});
							return () => {
								return _c$4() ? (() => {
									var _el$22 = _tmpl$8$2();
									insert(_el$22, () => {
										return result().message;
									});
									effect(() => {
										return {
											e: result().ok ? "status" : "alert",
											t: `type-body rounded-xl border px-3 py-2 ${result().ok ? "border-line-strong bg-surface-elevated text-content-primary" : "border-line-default bg-surface-panel text-content-secondary"}`
										};
									}, ({ e, t }, _p$) => {
										e !== _p$?.e && setAttribute(_el$22, "role", e);
										className(_el$22, t, _p$?.t);
									});
									return _el$22;
								})() : void 0;
							};
						})(), null);
						effect(() => busy(), (_v$) => {
							setAttribute(_el$20, "disabled", _v$);
						});
						return _el$18;
					})() : void 0;
				};
			})(), _el$11);
			insert(_el$9, createComponent(Show, {
				get when() {
					return current().supportNote;
				},
				children: (note) => (() => {
					var _el$23 = _tmpl$9$1();
					insert(_el$23, note);
					return _el$23;
				})()
			}), _el$12);
			insert(_el$9, createComponent(Show, {
				get when() {
					return current().connection;
				},
				children: (connection) => createComponent(AgentConnectionSetup, {
					get connection() {
						return connection();
					},
					get links() {
						return current().links;
					},
					get onCopy() {
						return props.onCopy;
					},
					onOpenLink: openLink
				})
			}), _el$13);
			insert(_el$9, (() => {
				var _c$2 = memo(() => {
					return !!current().canAutoSetup;
				});
				return () => {
					return _c$2() ? (() => {
						var _el$24 = _tmpl$10$1();
						var _el$26 = _el$24.firstChild.nextSibling;
						var _el$27 = _el$26.firstChild;
						insert(_el$26, createComponent(For, {
							get each() {
								return current().snippets;
							},
							children: (snippet) => createComponent(AgentPromptBlock, {
								get title() {
									return snippet.title;
								},
								get prompt() {
									return snippet.displayText;
								},
								get copyText() {
									return snippet.copyText;
								},
								get copyLabel() {
									return snippet.copyLabel;
								},
								get hint() {
									return snippet.hint;
								},
								get onCopy() {
									return props.onCopy;
								}
							})
						}), _el$27);
						return _el$24;
					})() : void 0;
				};
			})(), _el$14);
			return _el$9;
		})()
	}), null);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/AgentOnboardingCard.tsx
var _tmpl$$8 = /* @__PURE__ */ template(`<section class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><!><!><!>`);
var _tmpl$2$8 = /* @__PURE__ */ template(`<div class=space-y-4><div><h3 class="type-title text-content-primary">Use your own AI in Apposition</h3><p class="type-body mt-1 max-w-[68ch] text-content-secondary">Connect Claude Code, Codex, Cursor, or OpenCode. It uses your saved workspace logins and asks before sending, paying, deleting, or publishing.</p></div><div class="flex items-center gap-3"><button type=button class="type-ui rounded-lg border border-line-strong bg-surface-elevated px-4 py-2 text-content-primary shadow-double-bezel-flat cursor-pointer disabled:opacity-50"></button><span class="type-caption text-content-muted">Off by default.`);
var _tmpl$3$8 = /* @__PURE__ */ template(`<div class=space-y-5><div class="flex items-start justify-between gap-4"><div><h3 class="type-title text-content-primary"></h3></div><button type=button class="type-caption shrink-0 rounded-lg border border-line-default px-2.5 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer"></button></div><!><!>`);
var _tmpl$4$7 = /* @__PURE__ */ template(`<p class="type-body mt-1 max-w-[72ch] text-content-secondary">Apposition is listening. Pick your AI app and Apposition sets it up for you. If your app is not listed, choose Any AI.`);
var _tmpl$5$6 = /* @__PURE__ */ template(`<p class="type-body mt-1 max-w-[72ch] text-content-secondary">Keep this screen open. Apposition detects the connection automatically.`);
var _tmpl$6$3 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 rounded-lg border border-line-subtle bg-surface-elevated px-3 py-2"><span class="h-1.5 w-1.5 rounded-full bg-content-primary"></span><p class="type-caption text-content-secondary">Waiting for your AI to connect. This screen updates by itself.`);
var _tmpl$7$3 = /* @__PURE__ */ template(`<div class=space-y-4><div class="flex items-start justify-between gap-4"><div><h3 class="type-title text-content-primary"></h3><p class="type-body mt-1 text-content-secondary"></p></div><button type=button class="type-caption shrink-0 rounded-lg border border-line-default px-2.5 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer">Turn off</button></div><div class="flex items-center gap-2"><button type=button class="type-ui rounded-lg border border-line-default px-3 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer">Add another AI app`);
function AgentOnboardingCard(props) {
	const [client, setClient] = createSignal("claude-code");
	const [showAdd, setShowAdd] = createSignal(false);
	const enabled = () => Boolean(props.state?.enabled);
	const connected = () => Boolean(props.connected);
	const clients = () => connectedClients(props.state?.sessions);
	const connectionText = () => {
		const names = clients().map((client) => client.clientName);
		if (names.length === 0) return "Your AI is connected.";
		if (names.length === 1) return `${names[0]} is connected.`;
		return `${names.slice(0, 2).join(" and ")}${names.length > 2 ? ` and ${names.length - 2} more` : ""} are connected.`;
	};
	const accessLine = () => props.state?.policy.mode === "read" ? "It can look at pages and collect answers, but not click or type." : props.state?.policy.mode === "full" ? "It can act inside the access you allowed." : "It will ask before sending, paying, deleting, or publishing.";
	const showSetup = () => enabled() && (!connected() || showAdd());
	var _el$ = _tmpl$$8();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.nextSibling;
	var _el$4 = _el$3.nextSibling;
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return !enabled();
		});
		return () => {
			return _c$() ? (() => {
				var _el$5 = _tmpl$2$8();
				var _el$8 = _el$5.firstChild.nextSibling.firstChild;
				addEvent(_el$8, "click", props.onEnable, true);
				insert(_el$8, () => {
					return props.busy ? "Turning on…" : "Turn on AI access";
				});
				effect(() => props.busy, (_v$) => {
					setAttribute(_el$8, "disabled", _v$);
				});
				return _el$5;
			})() : void 0;
		};
	})(), _el$2);
	insert(_el$, (() => {
		var _c$2 = memo(() => {
			return !!showSetup();
		});
		return () => {
			return _c$2() ? (() => {
				var _el$9 = _tmpl$3$8();
				var _el$10 = _el$9.firstChild;
				var _el$11 = _el$10.firstChild;
				var _el$12 = _el$11.firstChild;
				var _el$13 = _el$11.nextSibling;
				var _el$14 = _el$10.nextSibling;
				var _el$15 = _el$14.nextSibling;
				insert(_el$12, () => {
					return connected() ? "Connect another AI" : "Connect your AI";
				});
				insert(_el$11, (() => {
					var _c$4 = memo(() => {
						return !connected();
					});
					return () => {
						return _c$4() ? _tmpl$4$7() : _tmpl$5$6();
					};
				})(), null);
				_el$13._$$click = () => {
					if (connected()) setShowAdd(false);
					else props.onDisable();
				};
				insert(_el$13, () => {
					return connected() ? "Back to connected" : "Turn off";
				});
				insert(_el$9, (() => {
					var _c$5 = memo(() => {
						return !connected();
					});
					return () => {
						return _c$5() ? _tmpl$6$3() : void 0;
					};
				})(), _el$14);
				insert(_el$9, createComponent(AgentClientSetup, {
					get connection() {
						return props.connection;
					},
					get client() {
						return client();
					},
					onClientChange: setClient,
					get onCopy() {
						return props.onCopy;
					},
					get onSetupClient() {
						return props.onSetupClient;
					}
				}), _el$15);
				return _el$9;
			})() : void 0;
		};
	})(), _el$3);
	insert(_el$, (() => {
		var _c$3 = memo(() => {
			return !!(enabled() && connected() && !showAdd());
		});
		return () => {
			return _c$3() ? (() => {
				var _el$19 = _tmpl$7$3();
				var _el$20 = _el$19.firstChild;
				var _el$21 = _el$20.firstChild;
				var _el$22 = _el$21.firstChild;
				var _el$23 = _el$22.nextSibling;
				var _el$24 = _el$21.nextSibling;
				var _el$26 = _el$20.nextSibling.firstChild;
				insert(_el$22, (() => {
					var _c$6 = memo(() => {
						return clients().length === 1;
					});
					return () => {
						return _c$6() ? `${clients()[0]?.clientName ?? "Your AI"} is connected` : "AI apps are connected";
					};
				})());
				insert(_el$23, (() => {
					var _c$7 = memo(() => {
						return clients().length === 1;
					});
					return () => {
						return _c$7() ? accessLine() : `${connectionText()} ${accessLine()}`;
					};
				})());
				addEvent(_el$24, "click", props.onDisable, true);
				_el$26._$$click = () => setShowAdd(true);
				return _el$19;
			})() : void 0;
		};
	})(), _el$4);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/AgentPolicyCard.tsx
var _tmpl$$7 = /* @__PURE__ */ template(`<section class=space-y-5><div><h3 class="type-ui text-content-primary">What your AI can do</h3><p class="type-caption mt-1 text-content-secondary">It can only use the workspaces you include below. Each workspace keeps its own logins.</p></div><div class=space-y-2 role=radiogroup aria-label="Agent policy"></div><div class="border-t border-line-subtle pt-4"><div class="flex items-center justify-between gap-4"><div><h4 class="type-ui text-content-primary">Which workspaces can your AI use?</h4><p class="type-caption mt-0.5 text-content-secondary">Your AI never sees another workspace unless you include it here.`);
var _tmpl$2$7 = /* @__PURE__ */ template(`<button type=button role=radio><span class="type-ui block text-content-primary"></span><span class="type-caption mt-1 block text-content-secondary">`);
var _tmpl$3$7 = /* @__PURE__ */ template(`<button type=button class="type-caption shrink-0 rounded-lg border border-line-default px-2.5 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer">Choose specific workspaces`);
var _tmpl$4$6 = /* @__PURE__ */ template(`<button type=button>`);
var _tmpl$5$5 = /* @__PURE__ */ template(`<div class="mt-3 flex flex-wrap gap-2"><!><!>`);
var _tmpl$6$2 = /* @__PURE__ */ template(`<p class="type-caption mt-3 text-content-secondary">All <!> workspaces are allowed. Each keeps its own separate login.`);
var _tmpl$7$2 = /* @__PURE__ */ template(`<button type=button role=checkbox><span>`);
var _tmpl$8$1 = /* @__PURE__ */ template(`<span class="type-caption text-content-muted">No workspaces loaded yet.`);
var MODES = [
	{
		id: "read",
		label: "Read only",
		detail: "Can look at pages and collect answers. No clicking, typing, opening, or layout changes."
	},
	{
		id: "ask",
		label: "Ask before sending or changing",
		detail: "Browsing and filling forms is allowed. Sending, paying, deleting, publishing, and site actions ask you first."
	},
	{
		id: "full",
		label: "Allow all actions",
		detail: "Your AI can act without asking in the workspaces and sites you allowed."
	}
];
function AgentPolicyCard(props) {
	const [editing, setEditing] = createSignal(false);
	const allIds = () => props.workspaces.map((workspace) => workspace.id);
	const isAll = () => props.policy.workspaceIds === "*";
	const isSelected = (id) => isAll() || props.policy.workspaceIds.includes(id);
	const showPicker = () => !isAll() || editing() || props.workspaces.length <= 6;
	var _el$ = _tmpl$$7();
	var _el$3 = _el$.firstChild.nextSibling;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$4.firstChild;
	insert(_el$3, createComponent(For, {
		each: MODES,
		children: (mode) => (() => {
			var _el$7 = _tmpl$2$7();
			var _el$8 = _el$7.firstChild;
			var _el$9 = _el$8.nextSibling;
			_el$7._$$click = () => props.onSetMode(mode.id);
			insert(_el$8, () => {
				return mode.label;
			});
			insert(_el$9, () => {
				return mode.detail;
			});
			effect(() => {
				return {
					e: props.policy.mode === mode.id ? "true" : "false",
					t: `w-full rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${props.policy.mode === mode.id ? "border-line-strong bg-surface-elevated text-content-primary shadow-double-bezel-flat" : "border-line-subtle bg-transparent text-content-secondary hover:bg-surface-hover"}`
				};
			}, ({ e, t }, _p$) => {
				e !== _p$?.e && setAttribute(_el$7, "aria-checked", e);
				className(_el$7, t, _p$?.t);
			});
			return _el$7;
		})()
	}));
	insert(_el$5, (() => {
		var _c$ = memo(() => {
			return !!showPicker();
		});
		return () => {
			return _c$() ? memo(() => {
				return memo(() => {
					return !!(!isAll() || editing());
				})() ? (() => {
					var _el$11 = _tmpl$4$6();
					_el$11._$$click = () => {
						props.onAllowAll();
						setEditing(false);
					};
					insert(_el$11, () => {
						return isAll() ? "Done" : "All workspaces";
					});
					effect(() => `type-caption shrink-0 rounded-lg border px-2.5 py-1.5 cursor-pointer ${isAll() ? "border-line-strong bg-surface-elevated text-content-primary" : "border-line-default text-content-secondary hover:bg-surface-hover"}`, (_v$, _$p) => {
						className(_el$11, _v$, _$p);
					});
					return _el$11;
				})() : void 0;
			}) : (() => {
				var _el$10 = _tmpl$3$7();
				_el$10._$$click = () => setEditing(true);
				return _el$10;
			})();
		};
	})(), null);
	insert(_el$4, (() => {
		var _c$2 = memo(() => {
			return !!showPicker();
		});
		return () => {
			return _c$2() ? (() => {
				var _el$12 = _tmpl$5$5();
				var _el$13 = _el$12.firstChild;
				var _el$14 = _el$13.nextSibling;
				insert(_el$12, createComponent(For, {
					get each() {
						return props.workspaces;
					},
					children: (workspace) => (() => {
						var _el$19 = _tmpl$7$2();
						var _el$20 = _el$19.firstChild;
						_el$19._$$click = () => props.onToggleWorkspace(workspace.id, allIds());
						insert(_el$19, () => {
							return workspace.name;
						}, null);
						effect(() => {
							return {
								e: isSelected(workspace.id) ? "true" : "false",
								t: `type-ui flex items-center gap-2 rounded-lg border px-3 py-1.5 cursor-pointer ${isSelected(workspace.id) ? "border-line-strong bg-surface-elevated text-content-primary" : "border-line-subtle text-content-muted hover:bg-surface-hover"}`,
								a: `h-2 w-2 rounded-full border ${isSelected(workspace.id) ? "border-content-primary bg-content-primary" : "border-line-strong"}`
							};
						}, ({ e, t, a }, _p$) => {
							e !== _p$?.e && setAttribute(_el$19, "aria-checked", e);
							className(_el$19, t, _p$?.t);
							className(_el$20, a, _p$?.a);
						});
						return _el$19;
					})()
				}), _el$13);
				insert(_el$12, (() => {
					var _c$3 = memo(() => {
						return props.workspaces.length === 0;
					});
					return () => {
						return _c$3() ? _tmpl$8$1() : void 0;
					};
				})(), _el$14);
				return _el$12;
			})() : (() => {
				var _el$15 = _tmpl$6$2();
				var _el$17 = _el$15.firstChild.nextSibling;
				insert(_el$15, () => {
					return props.workspaces.length;
				}, _el$17);
				return _el$15;
			})();
		};
	})(), null);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/AgentActivityList.tsx
var _tmpl$$6 = /* @__PURE__ */ template(`<section class="grid grid-cols-2 gap-4"><div class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><h3 class="type-title text-content-primary">Connected AI apps</h3></div><div class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><h3 class="type-title text-content-primary">Recent activity`);
var _tmpl$2$6 = /* @__PURE__ */ template(`<div class="mt-3 space-y-2">`);
var _tmpl$3$6 = /* @__PURE__ */ template(`<p class="type-caption mt-2 text-content-muted">No AI app is connected yet.`);
var _tmpl$4$5 = /* @__PURE__ */ template(`<div class="flex items-center justify-between gap-3 rounded-lg border border-line-subtle bg-surface-elevated px-3 py-2"><div class=min-w-0><p class="type-ui truncate text-content-primary"></p><p class="type-caption text-content-muted">Connected</p></div><span class="type-caption shrink-0 text-content-secondary">`);
var _tmpl$5$4 = /* @__PURE__ */ template(`<div class="mt-3 max-h-[220px] space-y-1.5 overflow-y-auto pr-1">`);
var _tmpl$6$1 = /* @__PURE__ */ template(`<p class="type-caption mt-2 text-content-muted">Nothing yet. Actions your AI takes will appear here.`);
var _tmpl$7$1 = /* @__PURE__ */ template(`<div class="flex items-start justify-between gap-3 rounded-lg px-2 py-1.5 hover:bg-surface-hover"><div class=min-w-0><p class="type-caption truncate text-content-primary"></p><p class="type-caption text-content-muted"></p></div><span class="type-caption shrink-0 text-content-muted">`);
function formatTime(ts) {
	try {
		return new Date(ts).toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function statusLabel(status) {
	if (status === "ok") return "Done";
	if (status === "denied") return "Blocked";
	if (status === "error") return "Failed";
	if (status === "pending") return "Waiting";
	return "Recorded";
}
function activityTitle(entry) {
	const summary = entry.summary?.trim();
	if (summary) return summary;
	return entry.tool.replace(/^apposition_/, "").replace(/_/g, " ");
}
function AgentActivityList(props) {
	const clients = () => connectedClients(props.state?.sessions);
	var _el$ = _tmpl$$6();
	var _el$2 = _el$.firstChild;
	var _el$4 = _el$2.nextSibling;
	insert(_el$2, (() => {
		var _c$ = memo(() => {
			return clients().length > 0;
		});
		return () => {
			return _c$() ? (() => {
				var _el$6 = _tmpl$2$6();
				insert(_el$6, createComponent(For, {
					get each() {
						return clients();
					},
					children: (client) => (() => {
						var _el$8 = _tmpl$4$5();
						var _el$9 = _el$8.firstChild;
						var _el$10 = _el$9.firstChild;
						var _el$11 = _el$9.nextSibling;
						insert(_el$10, () => {
							return client.clientName;
						});
						insert(_el$11, () => {
							return formatTime(client.lastSeenAt);
						});
						return _el$8;
					})()
				}));
				return _el$6;
			})() : _tmpl$3$6();
		};
	})(), null);
	insert(_el$4, (() => {
		var _c$2 = memo(() => {
			return (props.state?.activities.length ?? 0) > 0;
		});
		return () => {
			return _c$2() ? (() => {
				var _el$12 = _tmpl$5$4();
				insert(_el$12, createComponent(For, {
					get each() {
						return [...props.state?.activities ?? []].reverse().slice(0, 10);
					},
					children: (entry) => (() => {
						var _el$14 = _tmpl$7$1();
						var _el$15 = _el$14.firstChild;
						var _el$16 = _el$15.firstChild;
						var _el$17 = _el$16.nextSibling;
						var _el$18 = _el$15.nextSibling;
						insert(_el$16, () => {
							return activityTitle(entry);
						});
						insert(_el$17, () => {
							return statusLabel(entry.status);
						});
						insert(_el$18, () => {
							return formatTime(entry.at);
						});
						return _el$14;
					})()
				}));
				return _el$12;
			})() : _tmpl$6$1();
		};
	})(), null);
	return _el$;
}
// src/renderer/src/features/agent-access/AgentAdvancedDetails.tsx
var _tmpl$$5 = /* @__PURE__ */ template(`<details class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><summary class="type-ui cursor-pointer select-none text-content-secondary">Advanced setup for custom AI apps</summary><div class="mt-4 space-y-4"><p class="type-caption text-content-secondary">You normally do not need this. These details are for custom AI tools or support.`);
var _tmpl$2$5 = /* @__PURE__ */ template(`<div class="grid grid-cols-2 gap-2"><div class="rounded-xl border border-line-subtle bg-surface-elevated px-3 py-2"><p class="type-telemetry text-content-muted">Connection address</p><p class="type-caption mt-1 truncate text-content-primary"></p></div><div class="rounded-xl border border-line-subtle bg-surface-elevated px-3 py-2"><p class="type-telemetry text-content-muted">Access key</p><p class="type-caption mt-1 text-content-primary">`);
var _tmpl$3$5 = /* @__PURE__ */ template(`<div class="flex flex-wrap gap-2"><button type=button class="type-ui rounded-lg border border-line-default px-3 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer">Copy connection file</button><button type=button class="type-ui rounded-lg border border-line-default px-3 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer">Copy local command</button><button type=button class="type-ui rounded-lg border border-line-default px-3 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer disabled:opacity-50">Reset access key`);
var _tmpl$4$4 = /* @__PURE__ */ template(`<p class="type-caption text-content-muted">Local AI tools connect automatically. Reset the access key only if you need to disconnect all AI apps.`);
var _tmpl$5$3 = /* @__PURE__ */ template(`<p class="type-caption text-content-muted">Turn on AI access to see the local endpoint and fallback setup.`);
function AgentAdvancedDetails(props) {
	const running = () => Boolean(props.state?.running && props.connection);
	const info = () => props.connection;
	var _el$ = _tmpl$$5();
	var _el$3 = _el$.firstChild.nextSibling;
	insert(_el$3, (() => {
		var _c$ = memo(() => {
			return !!running();
		});
		return () => {
			return _c$() ? [
				(() => {
					var _el$5 = _tmpl$2$5();
					var _el$6 = _el$5.firstChild;
					var _el$8 = _el$6.firstChild.nextSibling;
					var _el$11 = _el$6.nextSibling.firstChild.nextSibling;
					insert(_el$8, () => {
						return props.state?.url;
					});
					insert(_el$11, () => {
						return props.state?.tokenPreview;
					});
					return _el$5;
				})(),
				(() => {
					var _el$12 = _tmpl$3$5();
					var _el$13 = _el$12.firstChild;
					var _el$14 = _el$13.nextSibling;
					var _el$15 = _el$14.nextSibling;
					_el$13._$$click = () => void props.onCopy(JSON.stringify(info()?.mcpConfig ?? {}, null, 2));
					_el$14._$$click = () => {
						const current = info();
						if (current) props.onCopy([current.stdioCommand, ...current.stdioArgs.map((arg) => `"${arg}"`)].join(" "));
					};
					addEvent(_el$15, "click", props.onRotate, true);
					effect(() => props.busy, (_v$) => {
						setAttribute(_el$15, "disabled", _v$);
					});
					return _el$12;
				})(),
				_tmpl$4$4()
			] : _tmpl$5$3();
		};
	})(), null);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/AgentConnectionDoctor.tsx
var _tmpl$$4 = /* @__PURE__ */ template(`<section class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><div class="flex items-start justify-between gap-4"><div><h3 class="type-title text-content-primary"></h3><p class="type-caption mt-1 text-content-secondary"></p></div></div><!><details class=mt-3><summary class="type-caption cursor-pointer select-none text-content-muted">Connection details for support</summary><p class="type-caption mt-2 text-content-secondary">`);
var _tmpl$2$4 = /* @__PURE__ */ template(`<button type=button class="type-caption shrink-0 rounded-lg border border-line-default px-2.5 py-1.5 text-content-secondary hover:bg-surface-hover cursor-pointer disabled:opacity-50">`);
var _tmpl$3$4 = /* @__PURE__ */ template(`<p class="type-caption mt-3 rounded-lg border border-line-subtle bg-surface-elevated px-3 py-2 text-content-secondary">Setup updated for <!>.`);
var _tmpl$4$3 = /* @__PURE__ */ template(`<p class="type-caption mt-2 rounded-lg border border-line-subtle bg-surface-elevated px-3 py-2 text-content-secondary">Could not update <!>. Choose Repair connection.`);
var _tmpl$5$2 = /* @__PURE__ */ template(`<p class="type-caption mt-2 text-content-secondary">Last issue: `);
function formatUptime(ms) {
	if (!ms || ms < 1e3) return "0s";
	const total = Math.floor(ms / 1e3);
	const minutes = Math.floor(total / 60);
	const seconds = total % 60;
	if (minutes < 60) return `${minutes}m ${seconds}s`;
	return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
function AgentConnectionDoctor(props) {
	const daemon = () => props.state?.daemon ?? null;
	const running = () => Boolean(props.state?.running);
	const lastIncident = () => daemon()?.incidents?.[daemon().incidents.length - 1] ?? null;
	const clientUpdates = () => (props.state?.clientConfigs?.entries ?? []).filter((entry) => entry.action === "updated");
	const clientFailures = () => (props.state?.clientConfigs?.entries ?? []).filter((entry) => entry.action === "failed");
	const updatedNames = () => clientUpdates().map((entry) => clientDisplayName(entry.client)).join(", ");
	const failedNames = () => clientFailures().map((entry) => clientDisplayName(entry.client)).join(", ");
	const show = () => Boolean(props.state?.enabled) && (!running() || clientFailures().length > 0);
	return memo(() => {
		return memo(() => {
			return !!show();
		})() ? (() => {
			var _el$ = _tmpl$$4();
			var _el$2 = _el$.firstChild;
			var _el$4 = _el$2.firstChild.firstChild;
			var _el$5 = _el$4.nextSibling;
			var _el$6 = _el$2.nextSibling;
			var _el$7 = _el$6.nextSibling;
			var _el$9 = _el$7.firstChild.nextSibling;
			insert(_el$4, () => {
				return running() ? "AI connection is ready" : "AI connection is reconnecting";
			});
			insert(_el$5, () => {
				return running() ? "Your AI app connects automatically. Nothing else to do." : "AI access is on. Apposition reconnects automatically when your AI asks.";
			});
			insert(_el$2, (() => {
				var _c$ = memo(() => {
					return !!(!running() || clientFailures().length > 0);
				});
				return () => {
					return _c$() ? (() => {
						var _el$10 = _tmpl$2$4();
						addEvent(_el$10, "click", props.onRepair, true);
						insert(_el$10, () => {
							return props.busy ? "Repairing." : "Repair connection";
						});
						effect(() => props.busy, (_v$) => {
							setAttribute(_el$10, "disabled", _v$);
						});
						return _el$10;
					})() : void 0;
				};
			})(), null);
			insert(_el$, (() => {
				var _c$2 = memo(() => {
					return clientUpdates().length > 0;
				});
				return () => {
					return _c$2() ? (() => {
						var _el$11 = _tmpl$3$4();
						var _el$13 = _el$11.firstChild.nextSibling;
						insert(_el$11, updatedNames, _el$13);
						return _el$11;
					})() : void 0;
				};
			})(), _el$6);
			insert(_el$, (() => {
				var _c$3 = memo(() => {
					return clientFailures().length > 0;
				});
				return () => {
					return _c$3() ? (() => {
						var _el$15 = _tmpl$4$3();
						var _el$17 = _el$15.firstChild.nextSibling;
						insert(_el$15, failedNames, _el$17);
						return _el$15;
					})() : void 0;
				};
			})(), _el$7);
			insert(_el$9, createComponent(Show, {
				get when() {
					return daemon();
				},
				get fallback() {
					return running() ? "Background helper is starting." : "Background helper is stopped.";
				},
				children: (info) => [
					memo(() => {
						return info().flavor;
					}),
					" · process ",
					memo(() => {
						return info().pid;
					}),
					" · up ",
					memo(() => {
						return formatUptime(info().uptimeMs);
					}),
					" · ",
					memo(() => {
						return info().buildId;
					})
				]
			}));
			insert(_el$7, createComponent(Show, {
				get when() {
					return lastIncident();
				},
				children: (incident) => (() => {
					var _el$19 = _tmpl$5$2();
					insert(_el$19, () => {
						return incident().message;
					}, null);
					return _el$19;
				})()
			}), null);
			return _el$;
		})() : void 0;
	});
}
delegateEvents(["click"]);
// src/renderer/src/features/agent-access/AgentSpacePanel.tsx
var _tmpl$$3 = /* @__PURE__ */ template(`<section class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><div class="flex items-start justify-between gap-3"><div><h3 class="type-title text-content-primary">Agent Space</h3><p class="type-caption mt-1 text-content-muted">Pages your AI has open in Agent Space, separate from your Browser pages and workspace.</p></div><span class="type-caption shrink-0 text-content-muted"> open`);
var _tmpl$2$3 = /* @__PURE__ */ template(`<div class="mt-3 grid grid-cols-2 gap-2">`);
var _tmpl$3$3 = /* @__PURE__ */ template(`<p class="type-caption mt-3 text-content-muted">No pages open. Pages your AI opens appear here.`);
var _tmpl$4$2 = /* @__PURE__ */ template(`<div class="min-w-0 rounded-xl border border-line-subtle bg-surface-elevated px-3 py-2"><p class="type-ui truncate text-content-primary"></p><p class="type-caption mt-0.5 truncate text-content-secondary">`);
function AgentSpacePanel(props) {
	const lanes = () => props.state?.lanes ?? [];
	var _el$ = _tmpl$$3();
	var _el$4 = _el$.firstChild.firstChild.nextSibling;
	var _el$5 = _el$4.firstChild;
	insert(_el$4, () => {
		return lanes().length;
	}, _el$5);
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return lanes().length > 0;
		});
		return () => {
			return _c$() ? (() => {
				var _el$6 = _tmpl$2$3();
				insert(_el$6, createComponent(For, {
					get each() {
						return lanes();
					},
					children: (lane) => (() => {
						var _el$8 = _tmpl$4$2();
						var _el$9 = _el$8.firstChild;
						var _el$10 = _el$9.nextSibling;
						insert(_el$9, () => {
							return lane.title || "Loading.";
						});
						insert(_el$10, () => {
							return lane.url;
						});
						return _el$8;
					})()
				}));
				return _el$6;
			})() : _tmpl$3$3();
		};
	})(), null);
	return _el$;
}
// src/renderer/src/features/agent-access/AIAccessTab.tsx
var _tmpl$$2 = /* @__PURE__ */ template(`<div class=space-y-4><!><!><!>`);
var _tmpl$2$2 = /* @__PURE__ */ template(`<div class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><p class="type-body text-content-secondary">Checking AI access.`);
var _tmpl$3$2 = /* @__PURE__ */ template(`<p role=alert class="type-caption rounded-xl border border-line-default bg-surface-panel px-4 py-3 text-content-secondary">`);
var _tmpl$4$1 = /* @__PURE__ */ template(`<details class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><summary class="type-ui cursor-pointer select-none text-content-secondary">Permissions and workspaces</summary><div class=mt-4>`);
var _tmpl$5$1 = /* @__PURE__ */ template(`<details class="rounded-2xl border border-line-subtle bg-surface-panel p-5"><summary class="type-ui cursor-pointer select-none text-content-secondary">Connected apps and recent activity</summary><div class=mt-4>`);
function AIAccessTab(props) {
	const access = useAgentAccess();
	const state = () => access.state();
	const enabled = () => Boolean(state()?.enabled);
	const connected = () => connectedClients(state()?.sessions).length > 0;
	const hasLanes = () => (state()?.lanes?.length ?? 0) > 0;
	const workspaces = () => {
		try {
			const list = props.ws?.workspaces?.();
			if (Array.isArray(list) && list.length > 0) return list;
		} catch {}
		return [];
	};
	const policy = () => state()?.policy ?? {
		mode: "ask",
		workspaceIds: "*",
		allowedOrigins: "*"
	};
	return memo(() => {
		return memo(() => {
			return !!access.loaded();
		})() ? (() => {
			var _el$ = _tmpl$$2();
			var _el$2 = _el$.firstChild;
			var _el$3 = _el$2.nextSibling;
			var _el$4 = _el$3.nextSibling;
			insert(_el$, (() => {
				var _c$ = memo(() => {
					return !!access.error();
				});
				return () => {
					return _c$() ? (() => {
						var _el$6 = _tmpl$3$2();
						insert(_el$6, () => {
							return access.error();
						});
						return _el$6;
					})() : void 0;
				};
			})(), _el$2);
			insert(_el$, createComponent(AgentOnboardingCard, {
				get state() {
					return state();
				},
				get connection() {
					return access.connection();
				},
				get busy() {
					return access.busy();
				},
				get connected() {
					return connected();
				},
				onEnable: () => void access.setEnabled(true),
				onDisable: () => void access.setEnabled(false),
				get onCopy() {
					return access.copy;
				},
				get onSetupClient() {
					return access.setupClient;
				}
			}), _el$3);
			insert(_el$, (() => {
				var _c$2 = memo(() => {
					return !!enabled();
				});
				return () => {
					return _c$2() ? [
						createComponent(Show, {
							get when() {
								return memo(() => {
									return !!connected();
								})() ? hasLanes() : connected();
							},
							get children() {
								return createComponent(AgentSpacePanel, { get state() {
									return state();
								} });
							}
						}),
						createComponent(AgentConnectionDoctor, {
							get state() {
								return state();
							},
							get busy() {
								return access.busy();
							},
							onRepair: () => void access.repairConnection()
						}),
						(() => {
							var _el$7 = _tmpl$4$1();
							var _el$9 = _el$7.firstChild.nextSibling;
							insert(_el$9, createComponent(AgentPolicyCard, {
								get policy() {
									return policy();
								},
								get workspaces() {
									return workspaces();
								},
								get onSetMode() {
									return access.setMode;
								},
								get onToggleWorkspace() {
									return access.toggleWorkspace;
								},
								get onAllowAll() {
									return access.allowAllWorkspaces;
								}
							}));
							return _el$7;
						})(),
						createComponent(Show, {
							get when() {
								return connected();
							},
							get children() {
								var _el$10 = _tmpl$5$1();
								var _el$12 = _el$10.firstChild.nextSibling;
								insert(_el$12, createComponent(AgentActivityList, { get state() {
									return state();
								} }));
								return _el$10;
							}
						}),
						createComponent(AgentAdvancedDetails, {
							get state() {
								return state();
							},
							get connection() {
								return access.connection();
							},
							get busy() {
								return access.busy();
							},
							get onCopy() {
								return access.copy;
							},
							onRotate: () => void access.rotateToken()
						})
					] : void 0;
				};
			})(), _el$4);
			return _el$;
		})() : _tmpl$2$2();
	});
}
// src/renderer/src/features/settings/settingsNav.ts
var SETTINGS_NAV = [
	{
		id: "ai",
		label: "Connect your AI",
		description: "Connect the AI app you already use inside Apposition.",
		icon: "ai",
		group: "AI"
	},
	{
		id: "profiles",
		label: "Client profiles",
		description: "One profile per client. Separate cookies, accounts, proxy and history.",
		icon: "profiles",
		group: "Workspace"
	},
	{
		id: "workspaces",
		label: "Workspaces",
		description: "Choose which profile opens by default in each workspace.",
		icon: "workspaces",
		group: "Workspace"
	},
	{
		id: "appearance",
		label: "Appearance",
		description: "Light, dark, or match this computer. Web panes follow the same choice.",
		icon: "appearance",
		group: "Application"
	},
	{
		id: "sleep",
		label: "Background tabs",
		description: "Choose how panes you are not using keep their place while freeing memory.",
		icon: "sleep",
		group: "Application"
	},
	{
		id: "account",
		label: "Account & plan",
		description: "Your license, devices and app updates on this computer.",
		icon: "account",
		group: "Application"
	},
	{
		id: "shortcuts",
		label: "Keyboard shortcuts",
		description: "Change the keys you use to move around the app.",
		icon: "shortcuts",
		group: "Application"
	},
	{
		id: "extensions",
		label: "Power-Ups",
		description: "Optional tools that extend how a page behaves.",
		icon: "extensions",
		group: "Application"
	}
];
var SETTINGS_GROUPS = [
	"AI",
	"Workspace",
	"Application"
];
function settingsPage(id) {
	return SETTINGS_NAV.find((item) => item.id === id) ?? SETTINGS_NAV[0];
}
function settingsPagesInGroup(group) {
	return SETTINGS_NAV.filter((item) => item.group === group);
}
function isSettingsTab(value) {
	return SETTINGS_NAV.some((item) => item.id === value);
}
// src/renderer/src/features/settings/components/SettingsNav.tsx
var _tmpl$$1 = /* @__PURE__ */ template(`<svg><!><!><!><!><!><!><!><!>`);
var _tmpl$2$1 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=8 r=3.5></svg>`, 2);
var _tmpl$3$1 = /* @__PURE__ */ template(`<svg><path d="M5 20a7 7 0 0 1 14 0"></svg>`, 2);
var _tmpl$4 = /* @__PURE__ */ template(`<svg><rect x=3 y=3 width=7.5 height=7.5 rx=1.5></svg>`, 2);
var _tmpl$5 = /* @__PURE__ */ template(`<svg><rect x=13.5 y=3 width=7.5 height=7.5 rx=1.5></svg>`, 2);
var _tmpl$6 = /* @__PURE__ */ template(`<svg><rect x=3 y=13.5 width=7.5 height=7.5 rx=1.5></svg>`, 2);
var _tmpl$7 = /* @__PURE__ */ template(`<svg><rect x=13.5 y=13.5 width=7.5 height=7.5 rx=1.5></svg>`, 2);
var _tmpl$8 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=12 r=4></svg>`, 2);
var _tmpl$9 = /* @__PURE__ */ template(`<svg><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"></svg>`, 2);
var _tmpl$10 = /* @__PURE__ */ template(`<svg><rect x=2.5 y=5 width=19 height=14 rx=2.5></svg>`, 2);
var _tmpl$11 = /* @__PURE__ */ template(`<svg><path d="M2.5 10h19"></svg>`, 2);
var _tmpl$12 = /* @__PURE__ */ template(`<svg><rect x=2.5 y=6 width=19 height=12 rx=2></svg>`, 2);
var _tmpl$13 = /* @__PURE__ */ template(`<svg><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7 14h10"></svg>`, 2);
var _tmpl$14 = /* @__PURE__ */ template(`<svg><path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8Z"></svg>`, 2);
var _tmpl$15 = /* @__PURE__ */ template(`<svg><rect x=4 y=7 width=16 height=12 rx=3></svg>`, 2);
var _tmpl$16 = /* @__PURE__ */ template(`<svg><path d="M9 12h.01M15 12h.01M12 4v3M8 19v2M16 19v2"></svg>`, 2);
var _tmpl$17 = /* @__PURE__ */ template(`<svg><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"></svg>`, 2);
var _tmpl$18 = /* @__PURE__ */ template(`<button type=button><span></span><span class="type-ui flex-1 truncate">`);
var _tmpl$19 = /* @__PURE__ */ template(`<span class="type-telemetry rounded-md border border-line-subtle bg-surface-panel px-1.5 py-0.5 text-content-secondary">`);
var _tmpl$20 = /* @__PURE__ */ template(`<nav aria-label="Settings sections"class="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-3">`);
var _tmpl$21 = /* @__PURE__ */ template(`<div class="mt-4 first:mt-1"><p class="type-telemetry mb-1.5 px-2.5 uppercase tracking-[0.14em] text-content-muted"></p><div class=space-y-0.5>`);
function NavIcon(props) {
	const common = {
		width: "15",
		height: "15",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": "1.75",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"aria-hidden": "true"
	};
	var _el$ = _tmpl$$1();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.nextSibling;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$4.nextSibling;
	var _el$6 = _el$5.nextSibling;
	var _el$7 = _el$6.nextSibling;
	var _el$8 = _el$7.nextSibling;
	var _el$9 = _el$8.nextSibling;
	spread(_el$, common, true);
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return props.name === "profiles";
		});
		return () => {
			return _c$() ? [_tmpl$2$1(), _tmpl$3$1()] : void 0;
		};
	})(), _el$2);
	insert(_el$, (() => {
		var _c$2 = memo(() => {
			return props.name === "workspaces";
		});
		return () => {
			return _c$2() ? [
				_tmpl$4(),
				_tmpl$5(),
				_tmpl$6(),
				_tmpl$7()
			] : void 0;
		};
	})(), _el$3);
	insert(_el$, (() => {
		var _c$3 = memo(() => {
			return props.name === "appearance";
		});
		return () => {
			return _c$3() ? [_tmpl$8(), _tmpl$9()] : void 0;
		};
	})(), _el$4);
	insert(_el$, (() => {
		var _c$4 = memo(() => {
			return props.name === "account";
		});
		return () => {
			return _c$4() ? [_tmpl$10(), _tmpl$11()] : void 0;
		};
	})(), _el$5);
	insert(_el$, (() => {
		var _c$5 = memo(() => {
			return props.name === "shortcuts";
		});
		return () => {
			return _c$5() ? [_tmpl$12(), _tmpl$13()] : void 0;
		};
	})(), _el$6);
	insert(_el$, (() => {
		var _c$6 = memo(() => {
			return props.name === "extensions";
		});
		return () => {
			return _c$6() ? _tmpl$14() : void 0;
		};
	})(), _el$7);
	insert(_el$, (() => {
		var _c$7 = memo(() => {
			return props.name === "ai";
		});
		return () => {
			return _c$7() ? [_tmpl$15(), _tmpl$16()] : void 0;
		};
	})(), _el$8);
	insert(_el$, (() => {
		var _c$8 = memo(() => {
			return props.name === "sleep";
		});
		return () => {
			return _c$8() ? _tmpl$17() : void 0;
		};
	})(), _el$9);
	return _el$;
}
function NavItem(props) {
	var _el$26 = _tmpl$18();
	var _el$27 = _el$26.firstChild;
	var _el$28 = _el$27.nextSibling;
	addEvent(_el$26, "click", props.onSelect, true);
	insert(_el$27, createComponent(NavIcon, { get name() {
		return props.item.icon;
	} }));
	insert(_el$28, () => {
		return props.item.label;
	});
	insert(_el$26, (() => {
		var _c$9 = memo(() => {
			return props.count !== void 0;
		});
		return () => {
			return _c$9() ? (() => {
				var _el$29 = _tmpl$19();
				insert(_el$29, createComponent(RollingDigits, { get value() {
					return String(props.count);
				} }));
				return _el$29;
			})() : void 0;
		};
	})(), null);
	effect(() => {
		return {
			e: props.active ? "page" : void 0,
			t: `group flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left transition-colors duration-150 cursor-pointer ${props.active ? "bg-surface-elevated text-content-primary shadow-double-bezel-flat font-medium" : "text-content-secondary hover:bg-surface-elevated/70 hover:text-content-primary"}`,
			a: `icon-live ${props.active ? "text-content-primary" : "text-content-muted group-hover:text-content-secondary"}`
		};
	}, ({ e, t, a }, _p$) => {
		e !== _p$?.e && setAttribute(_el$26, "aria-current", e);
		className(_el$26, t, _p$?.t);
		className(_el$27, a, _p$?.a);
	});
	return _el$26;
}
function SettingsNav(props) {
	var _el$30 = _tmpl$20();
	insert(_el$30, createComponent(For, {
		each: SETTINGS_GROUPS,
		children: (group) => (() => {
			var _el$31 = _tmpl$21();
			var _el$32 = _el$31.firstChild;
			var _el$33 = _el$32.nextSibling;
			insert(_el$32, group);
			insert(_el$33, createComponent(For, {
				get each() {
					return settingsPagesInGroup(group);
				},
				children: (item) => createComponent(NavItem, {
					item,
					get active() {
						return props.active === item.id;
					},
					get count() {
						return memo(() => {
							return item.id === "profiles";
						})() ? props.profileCount : void 0;
					},
					onSelect: () => props.onSelect(item.id)
				})
			}));
			return _el$31;
		})()
	}));
	return _el$30;
}
delegateEvents(["click"]);
var SETTINGS_GAP = 8;
/**
* The one layout invariant for the settings window: it is a fixed 960x660 box,
* shrunk only when the screen cannot hold it, and always fully on screen.
*/
function computeSettingsBox(anchor, viewport) {
	const width = Math.max(320, Math.min(960, viewport.width - 32));
	const height = Math.max(320, Math.min(660, viewport.height - 32));
	if (!anchor) return {
		left: Math.round((viewport.width - width) / 2),
		top: Math.round((viewport.height - height) / 2),
		width,
		height
	};
	const rightOfAnchor = anchor.left + anchor.width + SETTINGS_GAP;
	const leftOfAnchor = anchor.left - width - SETTINGS_GAP;
	const maxLeft = viewport.width - width - 16;
	const maxTop = viewport.height - height - 16;
	let left;
	if (rightOfAnchor + width <= viewport.width - 16) left = rightOfAnchor;
	else if (leftOfAnchor >= 16) left = leftOfAnchor;
	else left = Math.min(Math.max(16, anchor.left), maxLeft);
	const top = Math.min(Math.max(16, anchor.top), maxTop);
	return {
		left: Math.round(left),
		top: Math.round(top),
		width,
		height
	};
}
function computeSettingsPosition(anchor, portalRoot) {
	if (!portalRoot) return toStyle(computeSettingsBox(anchor, {
		width: typeof window !== "undefined" ? window.innerWidth : 1280,
		height: typeof window !== "undefined" ? window.innerHeight : 800
	}));
	const pRect = portalRoot.getBoundingClientRect();
	const pWidth = portalRoot.offsetWidth || portalRoot.clientWidth || 1280;
	const pHeight = portalRoot.offsetHeight || portalRoot.clientHeight || 800;
	const scaleX = pRect.width > 0 && pWidth > 0 ? pRect.width / pWidth : 1;
	const scaleY = pRect.height > 0 && pHeight > 0 ? pRect.height / pHeight : 1;
	return toStyle(computeSettingsBox(anchor ? {
		top: Math.round((anchor.top - pRect.top) / scaleY),
		left: Math.round((anchor.left - pRect.left) / scaleX),
		width: Math.round(anchor.width / scaleX),
		height: Math.round(anchor.height / scaleY)
	} : null, {
		width: pWidth,
		height: pHeight
	}));
}
function toStyle(box) {
	return {
		left: `${box.left}px`,
		top: `${box.top}px`,
		width: `${box.width}px`,
		height: `${box.height}px`,
		"max-width": `calc(100vw - 32px)`,
		"max-height": `calc(100vh - 32px)`
	};
}
// src/renderer/src/features/settings/SettingsPopover.tsx
var _tmpl$ = /* @__PURE__ */ template(`<div data-overlay-chrome class="absolute inset-0 z-[99998] bg-transparent pointer-events-auto">`);
var _tmpl$2 = /* @__PURE__ */ template(`<div data-overlay-chrome data-overlay-modal=true data-testid=settings-shell role=dialog aria-modal=true aria-labelledby=settings-page-title class="absolute z-[99999] flex min-w-0 overflow-hidden rounded-2xl border border-line-subtle bg-surface-elevated shadow-[0_32px_80px_-24px_rgba(0,0,0,0.28),0_0_0_1px_rgba(0,0,0,0.04)] pointer-events-auto select-none animate-in zoom-in-95 duration-200"><button type=button title="Close settings"aria-label="Close settings"class="absolute right-4 top-4 z-20 cursor-pointer rounded-lg p-1.5 text-content-muted transition-colors hover:bg-surface-hover hover:text-content-primary"><svg width=14 height=14 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18></line></svg></button><aside class="flex w-[216px] shrink-0 flex-col border-r border-line-subtle bg-surface-panel/60"><div class="flex items-center px-5 pb-2 pt-5"><h2 class="type-title text-content-primary">Settings</h2></div></aside><section class="flex min-w-0 flex-1 flex-col bg-surface-elevated"><header class="shrink-0 border-b border-line-subtle px-8 pb-5 pr-14 pt-7"><h1 id=settings-page-title class="type-display text-content-primary"></h1><p class="type-body mt-1.5 max-w-[62ch] text-content-secondary"></p></header><div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 py-6"><!><!><!><!><!><!><!><!>`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class=view-enter>`);
function SettingsPopover(props) {
	const initial = layoutStore.settingsActiveTab;
	const [activeTab, setActiveTab] = createSignal(isSettingsTab(initial) ? initial : "ai");
	const editor = useProfileEditor();
	const selectTab = (tab) => {
		editor.resetForm();
		setActiveTab(tab);
		((__value) => setLayoutStore((draft) => {
			if (__value === void 0) delete draft.settingsActiveTab;
			else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.settingsActiveTab && typeof draft.settingsActiveTab === "object" && !Array.isArray(draft.settingsActiveTab)) Object.assign(draft.settingsActiveTab, __value);
			else draft.settingsActiveTab = __value;
		}))(tab);
	};
	const page = () => settingsPage(activeTab());
	onSettled(() => {
		const __solidCleanups = [];
		syncOverlayFocus();
		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				props.onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		__solidCleanups.push(() => window.removeEventListener("keydown", handleKeyDown));
		if (__solidCleanups.length > 0) return () => {
			for (const __cleanup of __solidCleanups) __cleanup();
		};
	});
	const position = () => {
		const portalRoot = typeof document !== "undefined" ? document.getElementById("app-portal-root") : null;
		return computeSettingsPosition(layoutStore.settingsAnchor, portalRoot);
	};
	const portalTarget = () => typeof document !== "undefined" ? document.getElementById("app-portal-root") || void 0 : void 0;
	return createComponent(Portal, {
		get mount() {
			return portalTarget();
		},
		get children() {
			return [(() => {
				var _el$ = _tmpl$();
				_el$._$$mousedown = (event) => {
					event.preventDefault();
					event.stopPropagation();
					props.onClose();
				};
				return _el$;
			})(), (() => {
				var _el$2 = _tmpl$2();
				var _el$3 = _el$2.firstChild;
				var _el$4 = _el$3.nextSibling;
				var _el$7 = _el$4.nextSibling.firstChild;
				var _el$8 = _el$7.firstChild;
				var _el$9 = _el$8.nextSibling;
				var _el$10 = _el$7.nextSibling;
				var _el$11 = _el$10.firstChild;
				var _el$12 = _el$11.nextSibling;
				var _el$13 = _el$12.nextSibling;
				var _el$14 = _el$13.nextSibling;
				var _el$15 = _el$14.nextSibling;
				var _el$16 = _el$15.nextSibling;
				var _el$17 = _el$16.nextSibling;
				var _el$18 = _el$17.nextSibling;
				_el$2._$$mousedown = (event) => {
					syncOverlayFocus();
					event.stopPropagation();
				};
				addEvent(_el$3, "click", props.onClose, true);
				insert(_el$4, createComponent(SettingsNav, {
					get active() {
						return activeTab();
					},
					get profileCount() {
						return layoutStore.profiles.length;
					},
					onSelect: selectTab
				}), null);
				insert(_el$8, () => {
					return page().label;
				});
				insert(_el$9, () => {
					return page().description;
				});
				insert(_el$10, (() => {
					var _c$ = memo(() => {
						return activeTab() === "profiles";
					});
					return () => {
						return _c$() ? (() => {
							var _el$19 = _tmpl$3();
							insert(_el$19, createComponent(ProfilesTab, { editor }));
							return _el$19;
						})() : void 0;
					};
				})(), _el$11);
				insert(_el$10, (() => {
					var _c$2 = memo(() => {
						return activeTab() === "workspaces";
					});
					return () => {
						return _c$2() ? (() => {
							var _el$20 = _tmpl$3();
							insert(_el$20, createComponent(WorkspacesTab, { get ws() {
								return props.ws;
							} }));
							return _el$20;
						})() : void 0;
					};
				})(), _el$12);
				insert(_el$10, (() => {
					var _c$3 = memo(() => {
						return activeTab() === "appearance";
					});
					return () => {
						return _c$3() ? (() => {
							var _el$21 = _tmpl$3();
							insert(_el$21, createComponent(AppearanceTab, {}));
							return _el$21;
						})() : void 0;
					};
				})(), _el$13);
				insert(_el$10, (() => {
					var _c$4 = memo(() => {
						return activeTab() === "sleep";
					});
					return () => {
						return _c$4() ? (() => {
							var _el$22 = _tmpl$3();
							insert(_el$22, createComponent(SleepTab, {}));
							return _el$22;
						})() : void 0;
					};
				})(), _el$14);
				insert(_el$10, (() => {
					var _c$5 = memo(() => {
						return activeTab() === "account";
					});
					return () => {
						return _c$5() ? (() => {
							var _el$23 = _tmpl$3();
							insert(_el$23, createComponent(AccountTab, { get onClose() {
								return props.onClose;
							} }));
							return _el$23;
						})() : void 0;
					};
				})(), _el$15);
				insert(_el$10, (() => {
					var _c$6 = memo(() => {
						return activeTab() === "shortcuts";
					});
					return () => {
						return _c$6() ? (() => {
							var _el$24 = _tmpl$3();
							insert(_el$24, createComponent(ShortcutsTab, {}));
							return _el$24;
						})() : void 0;
					};
				})(), _el$16);
				insert(_el$10, (() => {
					var _c$7 = memo(() => {
						return activeTab() === "extensions";
					});
					return () => {
						return _c$7() ? (() => {
							var _el$25 = _tmpl$3();
							insert(_el$25, createComponent(ExtensionsTab, {}));
							return _el$25;
						})() : void 0;
					};
				})(), _el$17);
				insert(_el$10, (() => {
					var _c$8 = memo(() => {
						return activeTab() === "ai";
					});
					return () => {
						return _c$8() ? createComponent(AIAccessTab, { get ws() {
							return props.ws;
						} }) : void 0;
					};
				})(), _el$18);
				effect(() => readShallow(position()), (_v$, _$p) => {
					style(_el$2, _v$, _$p);
				});
				return _el$2;
			})()];
		}
	});
}
delegateEvents(["mousedown", "click"]);
export { SettingsPopover as default };
