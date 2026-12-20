import { $ as createSignal, A as Portal, B as setProperty, C as DEFAULT_SHORTCUTS, D as syncOverlayFocus, E as canSwitchProfile, F as insert, G as heldRead, H as spread, I as memo, J as Show, K as For, L as readShallow, M as className, N as delegateEvents, O as layoutStore, P as effect, R as ref, S as setActiveShortcuts, U as style, V as setStyleProperty, W as template, X as createComponent, Y as Switch, _ as profileSummary, b as activeShortcuts, d as ProfileForm, f as getProviderDomain, g as draftFromProfile, h as useProfileEditor, i as ThemeToggle, j as addEvent, k as setLayoutStore, l as initUpdateStore, m as scanProfileIdentities, n as toast, p as getSortedIdentities, q as Match, r as ExtensionsTab, tt as onSettled, u as updateStore, w as isMacPlatform, x as saveShortcut, y as WorkspaceIcon, z as setAttribute } from "./index-BGPjesaK.js";
import { n as useLicenseActivationController, t as UniversalActivationCard } from "./UniversalActivationCard-CArgEWn6.js";
// src/renderer/src/features/updater/components/UpdateCard.tsx
var _tmpl$$12 = /* @__PURE__ */ template(`<div><div class="flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-content-primary"></span><span class="font-medium text-content-primary">`);
var _tmpl$2$10 = /* @__PURE__ */ template(`<p class=text-content-secondary>Checking for a newer version…`);
var _tmpl$3$8 = /* @__PURE__ */ template(`<div class=space-y-1><p class="font-medium text-content-primary">Version <!> is downloading quietly in the background.</p><p class="text-content-secondary type-caption">You can keep working. The update installs itself when Apposition restarts.`);
var _tmpl$4$7 = /* @__PURE__ */ template(`<div class="space-y-2 pt-1"><div class="flex justify-between type-caption font-medium text-content-secondary"><span>Downloading update in the background…</span><span class=font-telemetry>%<!></span></div><div class="w-full bg-surface-elevated h-2 rounded-full overflow-hidden border border-line-default/50"><div class="bg-content-primary h-full rounded-full transition-all duration-300 ease-out">`);
var _tmpl$5$6 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 text-content-primary bg-surface-panel border border-line-default p-2.5 rounded-xl font-medium shadow-2xs"><span class="w-2 h-2 rounded-full bg-content-primary shrink-0"></span><span>Version <!> is ready. It installs itself on the next restart.`);
var _tmpl$6$5 = /* @__PURE__ */ template(`<p class="text-content-secondary font-medium type-caption">The update paused and retries on its own. Nothing is needed from you.`);
var _tmpl$7$3 = /* @__PURE__ */ template(`<div class="bg-surface-panel/60 border border-line-subtle rounded-xl p-4 space-y-3 shadow-2xs select-none"><div class="flex items-center justify-between"><div class="flex items-center gap-2"><span class="type-ui font-semibold text-content-primary">Application Updates</span><span class="type-telemetry font-medium text-content-secondary bg-surface-elevated border border-line-subtle px-2 py-0.5 rounded-md shadow-2xs font-telemetry">v</span></div><span class="type-caption font-medium text-content-secondary">Automatic</span></div><div class="type-caption text-content-secondary">`);
var _tmpl$8$3 = /* @__PURE__ */ template(`<p class="type-caption text-content-muted mt-1 pl-3 font-telemetry">`);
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
	var _el$ = _tmpl$7$3();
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
					var _el$8 = _tmpl$$12();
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
								var _el$33 = _tmpl$8$3();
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
					return _tmpl$2$10();
				}
			}),
			createComponent(Match, {
				get when() {
					return updateStore.status === "available";
				},
				get children() {
					var _el$13 = _tmpl$3$8();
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
					var _el$18 = _tmpl$4$7();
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
					var _el$26 = _tmpl$5$6();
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
					return _tmpl$6$5();
				}
			})
		];
	} }));
	return _el$;
}
// src/renderer/src/features/settings/tabs/AccountDevicesList.tsx
var _tmpl$$11 = /* @__PURE__ */ template(`<div class="space-y-2.5 pt-3.5 border-t border-line-subtle"><div class="flex items-center justify-between"><span class="type-telemetry font-bold text-content-muted uppercase tracking-wider">Assigned Computers</span><div class="flex items-center gap-2"><span class="type-telemetry font-mono font-semibold text-content-secondary bg-surface-panel border border-line-subtle px-2 py-0.5 rounded-md"> of <!> Devices Used</span><button type=button class="type-telemetry font-semibold text-content-secondary hover:text-content-primary bg-surface-panel hover:bg-surface-hover border border-line-default px-2 py-0.5 rounded-md transition-colors shadow-2xs cursor-pointer"title="Manage all connected computers online">Manage Online ↗</button></div></div><div class=space-y-1.5></div><div class="pt-1 flex items-center justify-between type-caption text-content-secondary"><span>Move license to a new computer anytime with 1 click</span><button type=button class="font-semibold text-content-primary hover:underline cursor-pointer">Instant Transfer`);
var _tmpl$2$9 = /* @__PURE__ */ template(`<div class="flex items-center justify-between bg-surface-elevated rounded-xl border border-line-default p-3 shadow-double-bezel-flat hover:border-line-strong transition-colors"><div class="flex items-center gap-3 min-w-0"><span></span><div class=min-w-0><div class="flex items-center gap-2"><span class="text-xs font-semibold text-content-primary truncate"></span></div><div class="type-caption text-content-muted font-mono">`);
var _tmpl$3$7 = /* @__PURE__ */ template(`<span class="type-telemetry font-mono font-bold uppercase px-1.5 py-0.2 rounded bg-surface-panel text-content-secondary border border-line-subtle">This Device`);
var _tmpl$4$6 = /* @__PURE__ */ template(`<button type=button class="type-caption font-semibold text-content-secondary hover:text-content-primary hover:bg-surface-hover px-2.5 py-1 rounded-lg border border-line-default transition-colors disabled:opacity-50 shrink-0 cursor-pointer">1-Click Move`);
var _tmpl$5$5 = /* @__PURE__ */ template(`<span class="type-telemetry font-mono font-medium text-content-muted px-2 py-1">Active`);
function AccountDevicesList(props) {
	const openPortal = () => {
		window.electron?.ipcRenderer.send("window.openExternal", "https://users.freemius.com/");
	};
	var _el$ = _tmpl$$11();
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
		return props.maxSeats ?? 2;
	}, _el$7);
	_el$9._$$click = openPortal;
	insert(_el$10, createComponent(For, {
		get each() {
			return props.devices;
		},
		children: (device) => (() => {
			var _el$14 = _tmpl$2$9();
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
					return _c$() ? _tmpl$3$7() : void 0;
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
						var _el$22 = _tmpl$4$6();
						_el$22._$$click = () => props.onDeactivate(device.id);
						effect(() => props.deactivating, (_v$) => {
							setAttribute(_el$22, "disabled", _v$);
						});
						return _el$22;
					})() : _tmpl$5$5();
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
// src/renderer/src/features/settings/tabs/AccountStackCodeBox.tsx
var _tmpl$$10 = /* @__PURE__ */ template(`<div class="pt-2 border-t border-line-subtle">`);
var _tmpl$2$8 = /* @__PURE__ */ template(`<form class="space-y-2 bg-surface-elevated rounded-xl border border-line-subtle p-3 shadow-2xs"><div class="flex items-center justify-between"><span class="type-caption font-semibold text-content-primary">Stack AppSumo Code</span><button type=button class="type-telemetry text-content-muted hover:text-content-primary">Cancel</button></div><p class="type-caption text-content-secondary">Paste your 2nd code for Tier 2 Pro (2 computers), or 3rd code for Tier 3 Agency (5 computers).</p><div class="flex items-center gap-2"><input type=text placeholder=APPO-XXXX-XXXX-XXXX class="flex-1 px-3 py-1.5 select-text bg-surface-panel border border-line-default rounded-lg type-caption font-telemetry uppercase text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-1 focus:ring-line-strong"><button type=submit class="px-3 py-1.5 bg-surface-elevated border border-line-strong hover:bg-surface-hover text-content-primary type-caption font-medium rounded-lg disabled:opacity-40 transition-colors cursor-pointer shadow-xs">`);
var _tmpl$3$6 = /* @__PURE__ */ template(`<button type=button class="type-caption font-semibold text-content-secondary hover:text-content-primary hover:underline cursor-pointer flex items-center gap-1"><span>+ Stack Additional AppSumo Code (Upgrade Tier)`);
var _tmpl$4$5 = /* @__PURE__ */ template(`<p class="type-caption text-red-500">`);
var AccountStackCodeBox = (props) => {
	const [isOpen, setIsOpen] = createSignal(false);
	const [code, setCode] = createSignal("");
	const [loading, setLoading] = createSignal(false);
	const [error, setError] = createSignal(null);
	const handleStack = async (e) => {
		e.preventDefault();
		const clean = code().trim();
		if (!clean) return;
		setLoading(true);
		setError(null);
		try {
			const res = await window.api?.activateLicenseKey(clean);
			if (res?.success) {
				const [state, caps] = await Promise.all([window.api?.getLicenseState?.(), window.api?.getCapabilities?.()]);
				if (state) ((__value) => setLayoutStore((draft) => {
					if (__value === void 0) delete draft.licenseState;
					else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.licenseState && typeof draft.licenseState === "object" && !Array.isArray(draft.licenseState)) Object.assign(draft.licenseState, __value);
					else draft.licenseState = __value;
				}))(state);
				if (caps) ((__value) => setLayoutStore((draft) => {
					if (__value === void 0) delete draft.capabilities;
					else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.capabilities && typeof draft.capabilities === "object" && !Array.isArray(draft.capabilities)) Object.assign(draft.capabilities, __value);
					else draft.capabilities = __value;
				}))(caps);
				setLayoutStore((draft) => {
					draft.isPremium = true;
				});
				toast.success("AppSumo code stacked — plan upgraded.");
				window.dispatchEvent(new CustomEvent("app:toast", { detail: {
					message: "AppSumo code stacked! Upgraded successfully.",
					type: "success"
				} }));
				setCode("");
				setIsOpen(false);
				props.onSuccess?.();
			} else setError(res?.error || "Failed to stack code. Please verify the code.");
		} catch (err) {
			setError(err?.message || "An unexpected error occurred.");
		} finally {
			setLoading(false);
		}
	};
	var _el$ = _tmpl$$10();
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return !!isOpen();
		});
		return () => {
			return _c$() ? (() => {
				var _el$2 = _tmpl$2$8();
				var _el$3 = _el$2.firstChild;
				var _el$5 = _el$3.firstChild.nextSibling;
				var _el$8 = _el$3.nextSibling.nextSibling.firstChild;
				var _el$9 = _el$8.nextSibling;
				_el$2.addEventListener("submit", handleStack);
				_el$5._$$click = () => {
					setIsOpen(false);
					setError(null);
				};
				_el$8._$$mousedown = () => syncOverlayFocus();
				_el$8.addEventListener("focus", () => syncOverlayFocus());
				_el$8._$$input = (e) => setCode(e.currentTarget.value);
				insert(_el$9, () => {
					return loading() ? "Applying..." : "Stack";
				});
				insert(_el$2, (() => {
					var _c$2 = memo(() => {
						return !!error();
					});
					return () => {
						return _c$2() ? (() => {
							var _el$11 = _tmpl$4$5();
							insert(_el$11, error);
							return _el$11;
						})() : void 0;
					};
				})(), null);
				effect(() => {
					return {
						e: code(),
						t: loading() || !code().trim(),
						a: heldRead()
					};
				}, ({ e, t, a }, _p$) => {
					(e !== _p$?.e || !a) && (_el$8.value = e ?? "");
					t !== _p$?.t && setAttribute(_el$9, "disabled", t);
				});
				return _el$2;
			})() : (() => {
				var _el$10 = _tmpl$3$6();
				_el$10._$$click = () => {
					setIsOpen(true);
					syncOverlayFocus();
				};
				return _el$10;
			})();
		};
	})());
	return _el$;
};
delegateEvents([
	"click",
	"input",
	"mousedown"
]);
// src/renderer/src/features/settings/tabs/AccountProfileHeader.tsx
var _tmpl$$9 = /* @__PURE__ */ template(`<div class="flex items-center gap-3.5 p-3.5 bg-surface-elevated border border-line-default rounded-xl shadow-double-bezel-flat"><div class="relative shrink-0"><!><!></div><div class="min-w-0 flex-1"><h3 class="type-ui font-semibold text-content-primary truncate"></h3><p class="type-caption text-content-secondary font-normal truncate"></p></div><div>`);
var _tmpl$2$7 = /* @__PURE__ */ template(`<img class="w-11 h-11 rounded-full border border-line-default object-cover shadow-2xs">`);
var _tmpl$3$5 = /* @__PURE__ */ template(`<div class="w-11 h-11 rounded-full bg-surface-panel border border-line-subtle flex items-center justify-center text-content-secondary shadow-2xs"><svg width=18 height=18 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=1.75><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx=12 cy=7 r=4>`);
var _tmpl$4$4 = /* @__PURE__ */ template(`<div class="absolute -bottom-1 -right-1 bg-content-primary text-surface-base type-telemetry font-bold tracking-wider px-1.5 py-0.2 rounded-full border border-line-strong shadow-2xs">PRO`);
var _tmpl$5$4 = /* @__PURE__ */ template(`<span class="type-caption font-semibold text-content-primary bg-surface-panel border border-line-default px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-2xs"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active`);
var _tmpl$6$4 = /* @__PURE__ */ template(`<span class="type-caption font-medium text-content-secondary bg-surface-panel border border-line-subtle px-2.5 py-1 rounded-lg shadow-2xs">Free Plan`);
var AccountProfileHeader = () => {
	var _el$ = _tmpl$$9();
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
				var _el$9 = _tmpl$2$7();
				effect(() => layoutStore.licenseState?.customer?.avatar_url, (_v$) => {
					setAttribute(_el$9, "src", _v$);
				});
				return _el$9;
			})() : _tmpl$3$5();
		};
	})(), _el$3);
	insert(_el$2, (() => {
		var _c$2 = memo(() => {
			return !!layoutStore.isPremium;
		});
		return () => {
			return _c$2() ? _tmpl$4$4() : void 0;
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
			return _c$3() ? _tmpl$5$4() : _tmpl$6$4();
		};
	})());
	return _el$;
};
// src/renderer/src/features/settings/tabs/AccountTab.tsx
var _tmpl$$8 = /* @__PURE__ */ template(`<div class="space-y-3.5 select-none"><div class="bg-surface-panel/60 border border-line-subtle rounded-xl p-4 shadow-2xs space-y-3.5"><div class="flex items-center justify-between pb-3 border-b border-line-subtle"><div><span class="type-telemetry font-bold text-content-muted uppercase tracking-wider block">Plan</span><div class="flex items-center gap-2 mt-0.5"><span class="type-ui font-bold text-content-primary"></span></div></div></div><!><!></div><div>`);
var _tmpl$2$6 = /* @__PURE__ */ template(`<span class="type-telemetry font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-surface-hover text-content-primary border border-line-default shadow-2xs">Active`);
var _tmpl$3$4 = /* @__PURE__ */ template(`<div class="flex items-center gap-1.5"><button class="type-telemetry font-semibold text-content-secondary hover:text-content-primary px-2 py-1 rounded-md hover:bg-surface-hover transition-colors cursor-pointer">Validate</button><span class=text-content-muted>·</span><button class="type-telemetry font-semibold text-content-secondary hover:text-content-primary px-2 py-1 rounded-md hover:bg-surface-hover transition-colors cursor-pointer">Manage ↗</button><span class=text-content-muted>·</span><button class="type-telemetry font-semibold text-red-500 hover:text-red-400 px-2 py-1 rounded-md hover:bg-red-500/10 transition-colors disabled:opacity-50 cursor-pointer">`);
var _tmpl$4$3 = /* @__PURE__ */ template(`<div class=space-y-1.5><span class="type-caption font-medium text-content-secondary">License Key</span><div class="flex items-center justify-between bg-surface-elevated rounded-xl border border-line-subtle p-2.5 shadow-2xs"><span class="font-telemetry type-caption font-semibold text-content-primary tracking-wide"></span><button class="type-caption font-medium text-content-secondary hover:text-content-primary hover:bg-surface-hover px-2.5 py-1 rounded-lg transition-colors cursor-pointer">Copy`);
var _tmpl$5$3 = /* @__PURE__ */ template(`<div class="p-2.5 bg-surface-panel border border-line-subtle rounded-xl text-content-primary type-caption flex items-center justify-between"><div class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-content-primary"></span><span>Offline Mode (7-Day Grace Lease)</span></div><span class="type-telemetry font-telemetry text-content-secondary">`);
var _tmpl$6$3 = /* @__PURE__ */ template(`<div class="pt-1 flex justify-between items-center type-caption"><span class=text-content-muted>Renewal Date</span><span class="text-content-primary font-medium">`);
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
		const t = layoutStore.capabilities?.tier;
		if (t === "tier3") return "Pro Tier 3";
		if (t === "tier2") return "Pro Tier 2";
		if (t === "tier1") return "Tier 1 (Personal)";
		if (layoutStore.licenseState?.planName) return layoutStore.licenseState.planName;
		return "Pro Lifetime";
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
	var _el$ = _tmpl$$8();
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
			return _c$() ? _tmpl$2$6() : void 0;
		};
	})(), null);
	insert(_el$3, (() => {
		var _c$2 = memo(() => {
			return !!(layoutStore.isPremium && layoutStore.licenseState?.key);
		});
		return () => {
			return _c$2() ? (() => {
				var _el$12 = _tmpl$3$4();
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
					var _el$18 = _tmpl$4$3();
					var _el$21 = _el$18.firstChild.nextSibling.firstChild;
					var _el$22 = _el$21.nextSibling;
					insert(_el$21, () => {
						return (layoutStore.licenseState?.key || "").replace(/^(.{8}).*(.{4})$/, "$1-****-****-$2");
					});
					_el$22._$$click = () => {
						if (layoutStore.licenseState?.key) navigator.clipboard.writeText(layoutStore.licenseState.key);
					};
					insert(_el$18, (() => {
						var _c$5 = memo(() => {
							return !!(layoutStore.isPremium && layoutStore.licenseState?.canStack);
						});
						return () => {
							return _c$5() ? createComponent(AccountStackCodeBox, {}) : void 0;
						};
					})(), null);
					return _el$18;
				})(),
				createComponent(Show, {
					get when() {
						return layoutStore.licenseState?.isGracePeriod;
					},
					get children() {
						var _el$23 = _tmpl$5$3();
						var _el$25 = _el$23.firstChild.nextSibling;
						insert(_el$25, (() => {
							var _c$6 = memo(() => {
								return !!layoutStore.licenseState?.graceExpiresAt;
							});
							return () => {
								return _c$6() ? `${Math.max(1, Math.ceil((layoutStore.licenseState.graceExpiresAt - Date.now()) / 864e5))}d left` : "Active";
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
						var _el$26 = _tmpl$6$3();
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
								return layoutStore.capabilities?.maxDeviceSeats ?? 2;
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
// node_modules/.pnpm/@paper-design+shaders@0.0.84/node_modules/@paper-design/shaders/dist/vertex-shader.js
var vertexShaderSource = `#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`;
// node_modules/.pnpm/@paper-design+shaders@0.0.84/node_modules/@paper-design/shaders/dist/shader-mount.js
var DEFAULT_MAX_PIXEL_COUNT = 8294400;
var ShaderMount = class {
	parentElement;
	canvasElement;
	gl;
	program = null;
	uniformLocations = {};
	/** The fragment shader that we are using */
	fragmentShader;
	/** Stores the RAF for the render loop */
	rafId = null;
	/** Time of the last rendered frame */
	lastRenderTime = 0;
	/** Total time that we have played any animation, passed as a uniform to the shader for time-based VFX */
	currentFrame = 0;
	/** The speed that we progress through animation time (multiplies by delta time every update). Allows negatives to play in reverse. If set to 0, rAF will stop entirely so static shaders have no recurring performance costs */
	speed = 0;
	/** Actual speed used that accounts for visibility: we pause the shader if the tab is hidden or the element out of the viewport */
	currentSpeed = 0;
	/** Uniforms that are provided by the user for the specific shader being mounted (not including uniforms that this Mount adds, like time and resolution) */
	providedUniforms;
	/** Names of the uniforms that should have mipmaps generated for them */
	mipmaps = [];
	/** Just a sanity check to make sure frames don't run after we're disposed */
	hasBeenDisposed = false;
	/** If the resolution of the canvas has changed since the last render */
	resolutionChanged = true;
	/** Store textures that are provided by the user */
	textures = /* @__PURE__ */ new Map();
	minPixelRatio;
	maxPixelCount;
	isSafari = isSafari();
	uniformCache = {};
	textureUnitMap = /* @__PURE__ */ new Map();
	ownerDocument;
	constructor(parentElement, fragmentShader, uniforms, webGlContextAttributes, speed = 0, frame = 0, minPixelRatio = 2, maxPixelCount = DEFAULT_MAX_PIXEL_COUNT, mipmaps = []) {
		if (parentElement?.nodeType === 1) this.parentElement = parentElement;
		else throw new Error("Paper Shaders: parent element must be an HTMLElement");
		this.ownerDocument = parentElement.ownerDocument;
		if (!this.ownerDocument.querySelector("style[data-paper-shader]")) {
			const styleElement = this.ownerDocument.createElement("style");
			styleElement.innerHTML = defaultStyle;
			styleElement.setAttribute("data-paper-shader", "");
			this.ownerDocument.head.prepend(styleElement);
		}
		const canvasElement = this.ownerDocument.createElement("canvas");
		this.canvasElement = canvasElement;
		this.parentElement.prepend(canvasElement);
		this.fragmentShader = fragmentShader;
		this.providedUniforms = uniforms;
		this.mipmaps = mipmaps;
		this.currentFrame = frame;
		this.minPixelRatio = minPixelRatio;
		this.maxPixelCount = maxPixelCount;
		const gl = canvasElement.getContext("webgl2", {
			antialias: false,
			depth: false,
			stencil: false,
			...webGlContextAttributes
		});
		if (!gl) throw new Error("Paper Shaders: WebGL is not supported in this browser");
		this.gl = gl;
		this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
		this.initProgram();
		this.setupPositionAttribute();
		this.setupUniforms();
		this.setUniformValues(this.providedUniforms);
		this.setupResizeObserver();
		visualViewport?.addEventListener("resize", this.handleVisualViewportChange);
		this.setupIntersectionObserver();
		this.setSpeed(speed);
		this.parentElement.setAttribute("data-paper-shader", "");
		this.parentElement.paperShaderMount = this;
		this.ownerDocument.addEventListener("visibilitychange", this.handleDocumentVisibilityChange);
	}
	initProgram = () => {
		const program = createProgram(this.gl, vertexShaderSource, this.fragmentShader);
		if (!program) return;
		this.program = program;
		this.gl.useProgram(program);
	};
	setupPositionAttribute = () => {
		const positionAttributeLocation = this.gl.getAttribLocation(this.program, "a_position");
		const positionBuffer = this.gl.createBuffer();
		this.gl.bindBuffer(this.gl.ARRAY_BUFFER, positionBuffer);
		this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			-1,
			1,
			1,
			-1,
			1,
			1
		]), this.gl.STATIC_DRAW);
		this.gl.enableVertexAttribArray(positionAttributeLocation);
		this.gl.vertexAttribPointer(positionAttributeLocation, 2, this.gl.FLOAT, false, 0, 0);
	};
	setupUniforms = () => {
		const uniformLocations = {
			u_time: this.gl.getUniformLocation(this.program, "u_time"),
			u_pixelRatio: this.gl.getUniformLocation(this.program, "u_pixelRatio"),
			u_resolution: this.gl.getUniformLocation(this.program, "u_resolution")
		};
		Object.entries(this.providedUniforms).forEach(([key, value]) => {
			uniformLocations[key] = this.gl.getUniformLocation(this.program, key);
			if (value instanceof HTMLImageElement) {
				const aspectRatioUniformName = `${key}AspectRatio`;
				uniformLocations[aspectRatioUniformName] = this.gl.getUniformLocation(this.program, aspectRatioUniformName);
			}
		});
		this.uniformLocations = uniformLocations;
	};
	/**
	* The scale that we should render at.
	* - Used to target 2x rendering even on 1x screens for better antialiasing
	* - Prevents the virtual resolution from going beyond the maximum resolution
	* - Accounts for the page zoom level so we render in physical device pixels rather than CSS pixels
	*/
	renderScale = 1;
	parentWidth = 0;
	parentHeight = 0;
	parentDevicePixelWidth = 0;
	parentDevicePixelHeight = 0;
	devicePixelsSupported = false;
	intersectionObserver = null;
	isInViewport = true;
	resizeObserver = null;
	setupResizeObserver = () => {
		this.resizeObserver = new ResizeObserver(([entry]) => {
			if (entry?.borderBoxSize[0]) {
				const physicalPixelSize = entry.devicePixelContentBoxSize?.[0];
				if (physicalPixelSize !== void 0) {
					this.devicePixelsSupported = true;
					this.parentDevicePixelWidth = physicalPixelSize.inlineSize;
					this.parentDevicePixelHeight = physicalPixelSize.blockSize;
				}
				this.parentWidth = entry.borderBoxSize[0].inlineSize;
				this.parentHeight = entry.borderBoxSize[0].blockSize;
			}
			this.handleResize();
		});
		this.resizeObserver.observe(this.canvasElement);
	};
	setupIntersectionObserver = () => {
		const view = this.ownerDocument.defaultView;
		if (!view?.IntersectionObserver) return;
		this.intersectionObserver = new view.IntersectionObserver(([entry]) => {
			this.isInViewport = entry?.isIntersecting ?? true;
			this.updateCurrentSpeed();
		});
		this.intersectionObserver.observe(this.parentElement);
	};
	handleVisualViewportChange = () => {
		this.resizeObserver?.disconnect();
		this.setupResizeObserver();
	};
	/** Resize handler for when the container div changes size or the max pixel count changes and we want to resize our canvas to match */
	handleResize = () => {
		let targetPixelWidth = 0;
		let targetPixelHeight = 0;
		const dpr = Math.max(1, window.devicePixelRatio);
		const pinchZoom = visualViewport?.scale ?? 1;
		if (this.devicePixelsSupported) {
			const scaleToMeetMinPixelRatio = Math.max(1, this.minPixelRatio / dpr);
			targetPixelWidth = this.parentDevicePixelWidth * scaleToMeetMinPixelRatio * pinchZoom;
			targetPixelHeight = this.parentDevicePixelHeight * scaleToMeetMinPixelRatio * pinchZoom;
		} else {
			let targetRenderScale = Math.max(dpr, this.minPixelRatio) * pinchZoom;
			if (this.isSafari) {
				const zoomLevel = bestGuessBrowserZoom(this.ownerDocument);
				targetRenderScale *= Math.max(1, zoomLevel);
			}
			targetPixelWidth = Math.round(this.parentWidth) * targetRenderScale;
			targetPixelHeight = Math.round(this.parentHeight) * targetRenderScale;
		}
		const maxPixelCountHeadroom = Math.sqrt(this.maxPixelCount) / Math.sqrt(targetPixelWidth * targetPixelHeight);
		const scaleToMeetMaxPixelCount = Math.min(1, maxPixelCountHeadroom);
		const newWidth = Math.round(targetPixelWidth * scaleToMeetMaxPixelCount);
		const newHeight = Math.round(targetPixelHeight * scaleToMeetMaxPixelCount);
		const newRenderScale = newWidth / Math.round(this.parentWidth);
		if (this.canvasElement.width !== newWidth || this.canvasElement.height !== newHeight || this.renderScale !== newRenderScale) {
			this.renderScale = newRenderScale;
			this.canvasElement.width = newWidth;
			this.canvasElement.height = newHeight;
			this.resolutionChanged = true;
			this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
			this.render(performance.now());
		}
	};
	render = (currentTime) => {
		if (this.hasBeenDisposed) return;
		if (this.program === null) {
			console.warn("Tried to render before program or gl was initialized");
			return;
		}
		const dt = currentTime - this.lastRenderTime;
		this.lastRenderTime = currentTime;
		if (this.currentSpeed !== 0) this.currentFrame += dt * this.currentSpeed;
		this.gl.clear(this.gl.COLOR_BUFFER_BIT);
		this.gl.uniform1f(this.uniformLocations.u_time, this.currentFrame * .001);
		if (this.resolutionChanged) {
			this.gl.uniform2f(this.uniformLocations.u_resolution, this.gl.canvas.width, this.gl.canvas.height);
			this.gl.uniform1f(this.uniformLocations.u_pixelRatio, this.renderScale);
			this.resolutionChanged = false;
		}
		this.gl.drawArrays(this.gl.TRIANGLES, 0, 6);
		if (this.currentSpeed !== 0) this.requestRender();
		else this.rafId = null;
	};
	requestRender = () => {
		if (this.rafId !== null) cancelAnimationFrame(this.rafId);
		this.rafId = requestAnimationFrame(this.render);
	};
	/** Creates a texture from an image and sets it into a uniform value */
	setTextureUniform = (uniformName, image) => {
		if (!image.complete || image.naturalWidth === 0) throw new Error(`Paper Shaders: image for uniform ${uniformName} must be fully loaded`);
		const { texture, textureUnit } = this.createTexture(uniformName);
		this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, image);
		if (this.mipmaps.includes(uniformName)) {
			this.gl.generateMipmap(this.gl.TEXTURE_2D);
			this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR_MIPMAP_LINEAR);
		}
		const error = this.gl.getError();
		if (error !== this.gl.NO_ERROR || texture === null) {
			console.error("Paper Shaders: WebGL error when uploading texture:", error);
			return;
		}
		this.textures.set(uniformName, texture);
		const location = this.uniformLocations[uniformName];
		if (location) {
			this.gl.uniform1i(location, textureUnit);
			const aspectRatioUniformName = `${uniformName}AspectRatio`;
			const aspectRatioLocation = this.uniformLocations[aspectRatioUniformName];
			if (aspectRatioLocation) {
				const aspectRatio = image.naturalWidth / image.naturalHeight;
				this.gl.uniform1f(aspectRatioLocation, aspectRatio);
			}
		}
	};
	createTexture = (uniformName) => {
		const existingTexture = this.textures.get(uniformName);
		if (existingTexture) this.gl.deleteTexture(existingTexture);
		if (!this.textureUnitMap.has(uniformName)) this.textureUnitMap.set(uniformName, this.textureUnitMap.size);
		const textureUnit = this.textureUnitMap.get(uniformName);
		this.gl.activeTexture(this.gl.TEXTURE0 + textureUnit);
		const texture = this.gl.createTexture();
		this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.gl.CLAMP_TO_EDGE);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.gl.CLAMP_TO_EDGE);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
		this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
		return {
			texture,
			textureUnit
		};
	};
	/** Utility: recursive equality test for all the uniforms */
	areUniformValuesEqual = (a, b) => {
		if (a === b) return true;
		if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.every((val, i) => this.areUniformValuesEqual(val, b[i]));
		return false;
	};
	/** Sets the provided uniform values into the WebGL program, can be a partial list of uniforms that have changed */
	setUniformValues = (updatedUniforms) => {
		Object.entries(updatedUniforms).forEach(([key, value]) => {
			let cacheValue = value;
			if (value instanceof HTMLImageElement) cacheValue = `${value.src.slice(0, 200)}|${value.naturalWidth}x${value.naturalHeight}`;
			if (this.areUniformValuesEqual(this.uniformCache[key], cacheValue)) return;
			this.uniformCache[key] = cacheValue;
			const location = this.uniformLocations[key];
			if (!location) {
				console.warn(`Uniform location for ${key} not found`);
				return;
			}
			if (value instanceof HTMLImageElement) this.setTextureUniform(key, value);
			else if (Array.isArray(value)) {
				let flatArray = null;
				let valueLength = null;
				if (value[0] !== void 0 && Array.isArray(value[0])) {
					const firstChildLength = value[0].length;
					if (value.every((arr) => arr.length === firstChildLength)) {
						flatArray = value.flat();
						valueLength = firstChildLength;
					} else {
						console.warn(`All child arrays must be the same length for ${key}`);
						return;
					}
				} else {
					flatArray = value;
					valueLength = flatArray.length;
				}
				switch (valueLength) {
					case 2:
						this.gl.uniform2fv(location, flatArray);
						break;
					case 3:
						this.gl.uniform3fv(location, flatArray);
						break;
					case 4:
						this.gl.uniform4fv(location, flatArray);
						break;
					case 9:
						this.gl.uniformMatrix3fv(location, false, flatArray);
						break;
					case 16:
						this.gl.uniformMatrix4fv(location, false, flatArray);
						break;
					default: console.warn(`Unsupported uniform array length: ${valueLength}`);
				}
			} else if (typeof value === "number") this.gl.uniform1f(location, value);
			else if (typeof value === "boolean") this.gl.uniform1i(location, value ? 1 : 0);
			else console.warn(`Unsupported uniform type for ${key}: ${typeof value}`);
		});
	};
	/** Gets the current total animation time from 0ms */
	getCurrentFrame = () => {
		return this.currentFrame;
	};
	/** Set a frame to get a deterministic result, frames are literally just milliseconds from zero since the animation started */
	setFrame = (newFrame) => {
		this.currentFrame = newFrame;
		this.lastRenderTime = performance.now();
		this.renderUnlessAnimating();
	};
	/** Set an animation speed (or 0 to stop animation) */
	setSpeed = (newSpeed = 1) => {
		this.speed = newSpeed;
		this.updateCurrentSpeed();
	};
	/** Apply the target speed, pausing (0) while the tab is hidden or the element is out of the viewport */
	updateCurrentSpeed = () => {
		this.setCurrentSpeed(this.ownerDocument.hidden || !this.isInViewport ? 0 : this.speed);
	};
	setCurrentSpeed = (newSpeed) => {
		this.currentSpeed = newSpeed;
		if (this.rafId === null && newSpeed !== 0) {
			this.lastRenderTime = performance.now();
			this.rafId = requestAnimationFrame(this.render);
		}
		if (this.rafId !== null && newSpeed === 0) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
	};
	/** Set the maximum pixel count for the shader, this will limit the number of pixels that will be rendered */
	setMaxPixelCount = (newMaxPixelCount = DEFAULT_MAX_PIXEL_COUNT) => {
		this.maxPixelCount = newMaxPixelCount;
		this.handleResize();
	};
	/** Set the minimum pixel ratio for the shader */
	setMinPixelRatio = (newMinPixelRatio = 2) => {
		this.minPixelRatio = newMinPixelRatio;
		this.handleResize();
	};
	/** Update the uniforms that are provided by the outside shader, can be a partial set with only the uniforms that have changed */
	setUniforms = (newUniforms) => {
		this.setUniformValues(newUniforms);
		this.providedUniforms = {
			...this.providedUniforms,
			...newUniforms
		};
		this.renderUnlessAnimating();
	};
	/** Render right away only when the rAF loop isn't running */
	renderUnlessAnimating = () => {
		if (this.rafId === null) this.render(performance.now());
	};
	handleDocumentVisibilityChange = () => {
		this.updateCurrentSpeed();
	};
	/** Dispose of the shader mount, cleaning up all of the WebGL resources */
	dispose = () => {
		this.hasBeenDisposed = true;
		if (this.rafId !== null) {
			cancelAnimationFrame(this.rafId);
			this.rafId = null;
		}
		if (this.gl && this.program) {
			this.textures.forEach((texture) => {
				this.gl.deleteTexture(texture);
			});
			this.textures.clear();
			this.gl.deleteProgram(this.program);
			this.program = null;
			this.gl.bindBuffer(this.gl.ARRAY_BUFFER, null);
			this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER, null);
			this.gl.bindRenderbuffer(this.gl.RENDERBUFFER, null);
			this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
			this.gl.getError();
		}
		this.gl.getExtension("WEBGL_lose_context")?.loseContext();
		if (this.resizeObserver) {
			this.resizeObserver.disconnect();
			this.resizeObserver = null;
		}
		if (this.intersectionObserver) {
			this.intersectionObserver.disconnect();
			this.intersectionObserver = null;
		}
		visualViewport?.removeEventListener("resize", this.handleVisualViewportChange);
		this.ownerDocument.removeEventListener("visibilitychange", this.handleDocumentVisibilityChange);
		this.uniformLocations = {};
		this.canvasElement.remove();
		delete this.parentElement.paperShaderMount;
	};
};
function createShader(gl, type, source) {
	const shader = gl.createShader(type);
	if (!shader) return null;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		console.error("An error occurred compiling the shaders: " + gl.getShaderInfoLog(shader));
		gl.deleteShader(shader);
		return null;
	}
	return shader;
}
function createProgram(gl, vertexShaderSource2, fragmentShaderSource) {
	const format = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.MEDIUM_FLOAT);
	const precision = format ? format.precision : null;
	if (precision && precision < 23) {
		vertexShaderSource2 = vertexShaderSource2.replace(/precision\s+(lowp|mediump)\s+float;/g, "precision highp float;");
		fragmentShaderSource = fragmentShaderSource.replace(/precision\s+(lowp|mediump)\s+float/g, "precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g, "$1 highp $3");
	}
	const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource2);
	const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
	if (!vertexShader || !fragmentShader) return null;
	const program = gl.createProgram();
	if (!program) return null;
	gl.attachShader(program, vertexShader);
	gl.attachShader(program, fragmentShader);
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		console.error("Unable to initialize the shader program: " + gl.getProgramInfoLog(program));
		gl.deleteProgram(program);
		gl.deleteShader(vertexShader);
		gl.deleteShader(fragmentShader);
		return null;
	}
	gl.detachShader(program, vertexShader);
	gl.detachShader(program, fragmentShader);
	gl.deleteShader(vertexShader);
	gl.deleteShader(fragmentShader);
	return program;
}
var defaultStyle = `@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & > canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;
function isSafari() {
	const ua = navigator.userAgent.toLowerCase();
	return ua.includes("safari") && !ua.includes("chrome") && !ua.includes("android");
}
function bestGuessBrowserZoom(doc) {
	const viewportScale = visualViewport?.scale ?? 1;
	const viewportWidth = visualViewport?.width ?? window.innerWidth;
	const scrollbarWidth = window.innerWidth - doc.documentElement.clientWidth;
	const innerWidth = viewportScale * viewportWidth + scrollbarWidth;
	const ratio = outerWidth / innerWidth;
	const zoomPercentageRounded = Math.round(100 * ratio);
	if (zoomPercentageRounded % 5 === 0) return zoomPercentageRounded / 100;
	if (zoomPercentageRounded === 33) return 1 / 3;
	if (zoomPercentageRounded === 67) return 2 / 3;
	if (zoomPercentageRounded === 133) return 4 / 3;
	return ratio;
}
// node_modules/.pnpm/@paper-design+shaders@0.0.84/node_modules/@paper-design/shaders/dist/shader-utils.js
var declarePI = `
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`;
var rotation2 = `
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`;
var proceduralHash21 = `
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`;
// node_modules/.pnpm/@paper-design+shaders@0.0.84/node_modules/@paper-design/shaders/dist/shaders/mesh-gradient.js
var meshGradientMeta = { maxColorCount: 10 };
var meshGradientFragmentShader = `#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colors[${meshGradientMeta.maxColorCount}];
uniform float u_colorsCount;

uniform float u_distortion;
uniform float u_swirl;
uniform float u_grainMixer;
uniform float u_grainOverlay;

in vec2 v_objectUV;
out vec4 fragColor;

${declarePI}
${rotation2}
${proceduralHash21}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float noise(vec2 n, vec2 seedOffset) {
  return valueNoise(n + seedOffset);
}

vec2 getPosition(int i, float t) {
  float a = float(i) * .37;
  float b = .6 + fract(float(i) / 3.) * .9;
  float c = .8 + fract(float(i + 1) / 4.);

  float x = sin(t * b + a);
  float y = cos(t * c + a * 1.5);

  return .5 + .5 * vec2(x, y);
}

void main() {
  vec2 uv = v_objectUV;
  uv += .5;
  vec2 grainUV = uv * 1000.;

  float mixerGrain = 0.;
  if (u_grainMixer > 0.) {
    mixerGrain = .4 * u_grainMixer * (noise(grainUV, vec2(0.)) - .5);
  }

  const float firstFrameOffset = 41.5;
  float t = .5 * (u_time + firstFrameOffset);

  float radius = smoothstep(0., 1., length(uv - .5));
  float center = 1. - radius;
  for (float i = 1.; i <= 2.; i++) {
    uv.x += u_distortion * center / i * sin(t + i * .4 * smoothstep(.0, 1., uv.y)) * cos(.2 * t + i * 2.4 * smoothstep(.0, 1., uv.y));
    uv.y += u_distortion * center / i * cos(t + i * 2. * smoothstep(.0, 1., uv.x));
  }

  vec2 uvRotated = uv;
  uvRotated -= vec2(.5);
  float angle = 3. * u_swirl * radius;
  uvRotated = rotate(uvRotated, -angle);
  uvRotated += vec2(.5);

  vec3 color = vec3(0.);
  float opacity = 0.;
  float totalWeight = 0.;

  for (int i = 0; i < ${meshGradientMeta.maxColorCount}; i++) {
    if (i >= int(u_colorsCount)) break;

    vec2 pos = getPosition(i, t) + mixerGrain;
    vec3 colorFraction = u_colors[i].rgb * u_colors[i].a;
    float opacityFraction = u_colors[i].a;

    float dist = length(uvRotated - pos);

    dist = pow(dist, 3.5);
    float weight = 1. / (dist + 1e-3);
    color += colorFraction * weight;
    opacity += opacityFraction * weight;
    totalWeight += weight;
  }

  color /= max(1e-4, totalWeight);
  opacity /= max(1e-4, totalWeight);

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = (u_grainOverlay <= 1. ? u_grainOverlay : sqrt(u_grainOverlay)) * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, min(1., .35 * grainOverlayStrength));

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;
// node_modules/.pnpm/@paper-design+shaders@0.0.84/node_modules/@paper-design/shaders/dist/get-shader-color-from-string.js
function getShaderColorFromString(colorString) {
	if (Array.isArray(colorString)) {
		if (colorString.length === 4) return colorString;
		if (colorString.length === 3) return [...colorString, 1];
		return fallbackColor;
	}
	if (typeof colorString !== "string") return fallbackColor;
	let r, g, b, a = 1;
	if (colorString.startsWith("#")) [r, g, b, a] = hexToRgba(colorString);
	else if (colorString.startsWith("rgb")) {
		const rgba = parseRgba(colorString);
		if (rgba === null) return fallbackColor;
		[r, g, b, a] = rgba;
	} else if (colorString.startsWith("hsl")) {
		const hsla = parseHsla(colorString);
		if (hsla === null) return fallbackColor;
		[r, g, b, a] = hslaToRgba(hsla);
	} else {
		console.error("Unsupported color format", colorString);
		return fallbackColor;
	}
	return [
		clamp(r, 0, 1),
		clamp(g, 0, 1),
		clamp(b, 0, 1),
		clamp(a, 0, 1)
	];
}
function hexToRgba(hex) {
	hex = hex.replace(/^#/, "");
	if (hex.length === 3 || hex.length === 4) hex = hex.split("").map((char) => char + char).join("");
	if (hex.length === 6) hex = hex + "ff";
	if (!/^[0-9a-f]{8}$/i.test(hex)) {
		console.warn("Invalid hex color");
		return fallbackColor;
	}
	return [
		parseInt(hex.slice(0, 2), 16) / 255,
		parseInt(hex.slice(2, 4), 16) / 255,
		parseInt(hex.slice(4, 6), 16) / 255,
		parseInt(hex.slice(6, 8), 16) / 255
	];
}
function parseRgba(rgba) {
	const match = rgba.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i);
	if (!match) return null;
	return [
		parseInt(match[1] ?? "0") / 255,
		parseInt(match[2] ?? "0") / 255,
		parseInt(match[3] ?? "0") / 255,
		match[4] === void 0 ? 1 : parseFloat(match[4])
	];
}
function parseHsla(hsla) {
	const match = hsla.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i);
	if (!match) return null;
	return [
		parseInt(match[1] ?? "0"),
		parseInt(match[2] ?? "0"),
		parseInt(match[3] ?? "0"),
		match[4] === void 0 ? 1 : parseFloat(match[4])
	];
}
function hslaToRgba(hsla) {
	const [h, s, l, a] = hsla;
	const hDecimal = h / 360;
	const sDecimal = s / 100;
	const lDecimal = l / 100;
	let r, g, b;
	if (s === 0) r = g = b = lDecimal;
	else {
		const hue2rgb = (p2, q2, t) => {
			if (t < 0) t += 1;
			if (t > 1) t -= 1;
			if (t < 1 / 6) return p2 + (q2 - p2) * 6 * t;
			if (t < .5) return q2;
			if (t < 2 / 3) return p2 + (q2 - p2) * (2 / 3 - t) * 6;
			return p2;
		};
		const q = lDecimal < .5 ? lDecimal * (1 + sDecimal) : lDecimal + sDecimal - lDecimal * sDecimal;
		const p = 2 * lDecimal - q;
		r = hue2rgb(p, q, hDecimal + 1 / 3);
		g = hue2rgb(p, q, hDecimal);
		b = hue2rgb(p, q, hDecimal - 1 / 3);
	}
	return [
		r,
		g,
		b,
		a
	];
}
var clamp = (n, min, max) => Math.min(Math.max(n, min), max);
var fallbackColor = [
	.5,
	.5,
	.5,
	1
];
// src/renderer/src/features/settings/components/ShaderVeil.tsx
var _tmpl$$7 = /* @__PURE__ */ template(`<div aria-hidden=true>`);
function ShaderVeil(props) {
	let host;
	onSettled(() => {
		const __solidCleanups = [];
		const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
		let mount;
		try {
			mount = new ShaderMount(host, meshGradientFragmentShader, {
				u_colors: [
					getShaderColorFromString("#e2e4e9"),
					getShaderColorFromString("#3a3d44"),
					getShaderColorFromString("#111214"),
					getShaderColorFromString("#8a8f98")
				],
				u_colorsCount: 4,
				u_distortion: .55,
				u_swirl: .35,
				u_grainMixer: .12,
				u_grainOverlay: 0,
				u_fit: 0,
				u_scale: 1,
				u_rotation: 0,
				u_originX: .5,
				u_originY: .4,
				u_offsetX: 0,
				u_offsetY: 0,
				u_worldWidth: 0,
				u_worldHeight: 0
			}, { preserveDrawingBuffer: true }, reduce ? 0 : .35, 0);
		} catch {
			mount = void 0;
		}
		__solidCleanups.push(() => mount?.dispose());
		if (__solidCleanups.length > 0) return () => {
			for (const __cleanup of __solidCleanups) __cleanup();
		};
	});
	var _el$ = _tmpl$$7();
	var _ref$ = host;
	typeof _ref$ === "function" || Array.isArray(_ref$) ? ref(() => {
		return _ref$;
	}, _el$) : host = _el$;
	effect(() => readShallow(props.class), (_v$, _$p) => {
		className(_el$, _v$, _$p);
	});
	return _el$;
}
// src/renderer/src/features/settings/tabs/AppearanceTab.tsx
var _tmpl$$6 = /* @__PURE__ */ template(`<div class="max-w-[560px] space-y-3 select-none"><section class="relative overflow-hidden rounded-xl border border-line-subtle bg-surface-panel p-4"><div class="relative z-10 flex flex-wrap items-start justify-between gap-6"><div class=min-w-0><h3 class="type-title text-content-primary">Theme</h3><p class="type-body mt-1 max-w-[42ch] text-content-secondary">Pick Light or Dark, or let Auto follow this computer. Your choice is remembered on this device.</p></div></div></section><section class="rounded-xl border border-line-subtle bg-surface-panel p-4"><h3 class="type-title text-content-primary">Web pages</h3><p class="type-body mt-1 max-w-[56ch] text-content-secondary">Pages you open in the app follow your theme when the site supports dark mode. Sites that only offer a light page are darkened automatically while Dark is on.`);
function AppearanceTab() {
	var _el$ = _tmpl$$6();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	insert(_el$2, createComponent(ShaderVeil, { class: "pointer-events-none absolute inset-0 opacity-25" }), _el$3);
	insert(_el$3, createComponent(ThemeToggle, { variant: "segmented" }), null);
	return _el$;
}
// src/renderer/src/features/settings/components/ProfileCard.tsx
var _tmpl$$5 = /* @__PURE__ */ template(`<div class="flex flex-col gap-2.5 p-3.5 bg-surface-elevated rounded-xl border border-line-subtle shadow-2xs hover:border-line-specular transition-all group select-none"><div class="flex items-center justify-between"><div class="flex items-center gap-2.5 min-w-0"><div class="flex items-center justify-center w-7 h-7 rounded-lg text-white type-caption font-bold shadow-2xs shrink-0"></div><div class=min-w-0><div class="flex items-center gap-1.5 min-w-0 flex-wrap"><span class="type-ui font-semibold text-content-primary truncate"></span><!><!><!></div><p class="type-caption mt-0.5 truncate text-content-secondary"></p></div></div><div class="flex items-center gap-1 shrink-0"><button class="px-2.5 py-1 type-caption font-medium text-content-secondary hover:text-content-primary bg-surface-elevated hover:bg-surface-hover rounded-lg transition-all shrink-0 cursor-pointer border border-line-subtle shadow-2xs active:scale-[0.98]">Edit</button></div></div><div class="flex items-center justify-between pt-2 border-t border-line-subtle min-h-[30px]"><div class="flex items-center gap-1.5 overflow-hidden min-w-0">`);
var _tmpl$2$5 = /* @__PURE__ */ template(`<span class="type-caption font-normal text-content-muted">(Default)`);
var _tmpl$3$3 = /* @__PURE__ */ template(`<span class="type-telemetry font-medium text-content-secondary bg-surface-panel border border-line-subtle px-1.5 py-0.2 rounded-md">Incognito`);
var _tmpl$4$2 = /* @__PURE__ */ template(`<span class="type-telemetry font-semibold text-content-secondary bg-surface-panel border border-line-subtle px-1.5 py-0.2 rounded-md tracking-wider">PRO (Inactive)`);
var _tmpl$5$2 = /* @__PURE__ */ template(`<button title="Delete Profile"class="p-1 text-content-muted hover:text-red-500 hover:bg-red-500/100/10 rounded-md transition-colors cursor-pointer"><svg width=13 height=13 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2">`);
var _tmpl$6$2 = /* @__PURE__ */ template(`<div class="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-surface-panel/80 hover:bg-surface-elevated border border-line-subtle shadow-2xs transition-all cursor-pointer min-w-0"><div class="w-3.5 h-3.5 rounded-full bg-surface-elevated border border-line-subtle flex items-center justify-center p-0.5 shrink-0 overflow-hidden"><img class="w-3 h-3 object-contain"></div><span class="type-ui font-normal text-content-primary truncate max-w-[190px]">`);
var _tmpl$7$2 = /* @__PURE__ */ template(`<button type=button class="flex items-center gap-1 px-2 py-0.5 rounded-md border border-line-subtle bg-surface-panel/60 hover:bg-surface-hover/80 type-caption font-medium text-content-secondary hover:text-content-primary transition-all cursor-pointer shadow-2xs"><span>+</span><span>Connect account`);
var _tmpl$8$2 = /* @__PURE__ */ template(`<div class="w-6 h-6 rounded-md bg-surface-panel border border-line-subtle flex items-center justify-center shrink-0 shadow-2xs"><img class="w-3 h-3 object-contain">`);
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
	var _el$ = _tmpl$$5();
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
			return _c$() ? _tmpl$2$5() : void 0;
		};
	})(), _el$8);
	insert(_el$6, (() => {
		var _c$2 = memo(() => {
			return !!props.profile.is_ephemeral;
		});
		return () => {
			return _c$2() ? _tmpl$3$3() : void 0;
		};
	})(), _el$9);
	insert(_el$6, (() => {
		var _c$3 = memo(() => {
			return !!isInactive();
		});
		return () => {
			return _c$3() ? _tmpl$4$2() : void 0;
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
				var _el$19 = _tmpl$5$2();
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
				var _el$20 = _tmpl$6$2();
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
					var _el$25 = _tmpl$8$2();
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
				var _el$24 = _tmpl$7$2();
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
var _tmpl$$4 = /* @__PURE__ */ template(`<div class=space-y-4><div class="flex items-center justify-between"><p class="type-caption text-content-secondary"></p><button type=button class="flex cursor-pointer items-center gap-1.5 rounded-lg bg-surface-elevated border border-line-strong px-3 py-1.5 type-ui font-semibold text-content-primary shadow-double-bezel-flat transition-all hover:bg-surface-hover active:scale-[0.98]"><span aria-hidden=true>+</span> New profile</button></div><div class=profile-card-grid>`);
var _tmpl$2$4 = /* @__PURE__ */ template(`<div class=space-y-4><button type=button class="flex cursor-pointer items-center gap-1.5 type-ui text-content-secondary transition-colors hover:text-content-primary"><span aria-hidden=true>←</span> All client profiles`);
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
			var _el$ = _tmpl$$4();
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
			var _el$6 = _tmpl$2$4();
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
var _tmpl$$3 = /* @__PURE__ */ template(`<div class="flex items-center"><kbd class="px-2 py-0.5 rounded-md bg-surface-elevated border border-line-subtle shadow-2xs type-caption font-telemetry font-semibold text-content-primary tracking-wide">`);
var _tmpl$2$3 = /* @__PURE__ */ template(`<span class="text-content-muted mx-1 type-telemetry font-medium">+`);
var _tmpl$3$2 = /* @__PURE__ */ template(`<div data-shortcut-recorder=true tabindex=0>`);
var _tmpl$4$1 = /* @__PURE__ */ template(`<div class="flex items-center">`);
var _tmpl$5$1 = /* @__PURE__ */ template(`<span class="type-caption font-medium text-content-primary animate-pulse">Press keys...`);
var _tmpl$6$1 = /* @__PURE__ */ template(`<div class="space-y-4 select-none"><div class="flex items-center justify-end px-0.5"><button class="type-caption font-medium text-content-secondary hover:text-red-500 transition-colors px-2 py-1 rounded-md hover:bg-red-500/100/100/10 cursor-pointer">Reset Defaults</button></div><div class="space-y-4 pb-2">`);
var _tmpl$7$1 = /* @__PURE__ */ template(`<div class=space-y-2><span class="type-telemetry font-semibold text-content-muted uppercase tracking-wider block px-1"></span><div class="bg-surface-elevated border border-line-subtle rounded-xl overflow-hidden divide-y divide-line-subtle shadow-2xs">`);
var _tmpl$8$1 = /* @__PURE__ */ template(`<div class="flex items-center justify-between p-3 hover:bg-surface-hover/70 transition-colors"><span class="type-ui font-medium text-content-primary">`);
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
			var _el$ = _tmpl$$3();
			var _el$2 = _el$.firstChild;
			insert(_el$2, p);
			insert(_el$, (() => {
				var _c$ = memo(() => {
					return i < parts.length - 1;
				});
				return () => {
					return _c$() ? _tmpl$2$3() : void 0;
				};
			})(), null);
			return _el$;
		})());
	};
	var _el$4 = _tmpl$3$2();
	_el$4.addEventListener("blur", () => setIsRecording(false));
	addEvent(_el$4, "keydown", isRecording() ? handleKeyDown : void 0, true);
	_el$4._$$click = () => setIsRecording(true);
	insert(_el$4, (() => {
		var _c$2 = memo(() => {
			return !isRecording();
		});
		return () => {
			return _c$2() ? (() => {
				var _el$5 = _tmpl$4$1();
				insert(_el$5, () => {
					return displayKey(props.shortcut);
				});
				return _el$5;
			})() : _tmpl$5$1();
		};
	})());
	effect(() => `flex items-center justify-end min-w-[120px] h-8 px-2 rounded-lg transition-all cursor-pointer ${isRecording() ? "bg-surface-panel ring-1 ring-brand-primary shadow-2xs" : "hover:bg-surface-hover border border-transparent hover:border-line-default/60"}`, (_v$, _$p) => {
		className(_el$4, _v$, _$p);
	});
	return _el$4;
}
function ShortcutsTab() {
	var _el$7 = _tmpl$6$1();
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
			var _el$11 = _tmpl$7$1();
			var _el$12 = _el$11.firstChild;
			var _el$13 = _el$12.nextSibling;
			insert(_el$12, category);
			insert(_el$13, createComponent(For, {
				get each() {
					return activeShortcuts().filter((s) => s.category === category);
				},
				children: (shortcut) => (() => {
					var _el$14 = _tmpl$8$1();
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
var _tmpl$$2 = /* @__PURE__ */ template(`<div class="space-y-3.5 select-none"><div class="flex items-center justify-between px-0.5"><p class="type-caption text-content-secondary">Each workspace can open with its own profile.</p></div><div class="bg-surface-elevated border border-line-subtle rounded-xl shadow-2xs overflow-hidden divide-y divide-line-subtle">`);
var _tmpl$2$2 = /* @__PURE__ */ template(`<div class="flex items-center justify-between p-3.5 hover:bg-surface-hover/70 transition-colors"><div class="flex items-center gap-3 min-w-0"><div class="w-8 h-8 rounded-lg bg-surface-panel border border-line-subtle flex items-center justify-center text-content-secondary shrink-0"></div><div class=min-w-0><div class="type-ui font-semibold text-content-primary truncate"></div><div class="type-telemetry text-content-muted font-telemetry"></div></div></div><div class="relative shrink-0"><select class="appearance-none type-caption font-medium bg-surface-panel hover:bg-surface-hover/80 border border-line-subtle rounded-lg py-1.5 pl-3 pr-7 text-content-primary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:bg-surface-elevated transition-all shadow-2xs cursor-pointer"><option value=main>Main (Default)</option></select><div class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-content-muted flex items-center"><svg width=11 height=11 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2.5 stroke-linecap=round stroke-linejoin=round><polyline points="6 9 12 15 18 9">`);
var _tmpl$3$1 = /* @__PURE__ */ template(`<option>`);
function WorkspacesTab(props) {
	var _el$ = _tmpl$$2();
	var _el$3 = _el$.firstChild.nextSibling;
	insert(_el$3, createComponent(For, {
		get each() {
			return props.ws.workspaces();
		},
		children: (workspace) => (() => {
			var _el$4 = _tmpl$2$2();
			var _el$5 = _el$4.firstChild;
			var _el$6 = _el$5.firstChild;
			var _el$8 = _el$6.nextSibling.firstChild;
			var _el$9 = _el$8.nextSibling;
			var _el$11 = _el$5.nextSibling.firstChild;
			insert(_el$6, createComponent(WorkspaceIcon, {
				get icon() {
					return workspace.icon;
				},
				get name() {
					return workspace.name;
				},
				size: 15,
				strokeWidth: 1.75
			}));
			insert(_el$8, () => {
				return workspace.name;
			});
			insert(_el$9, () => {
				return workspace.id;
			});
			_el$11.addEventListener("change", async (e) => {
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
			insert(_el$11, createComponent(For, {
				get each() {
					return layoutStore.profiles.filter((p) => p.id !== "main");
				},
				children: (profile) => (() => {
					var _el$13 = _tmpl$3$1();
					insert(_el$13, () => {
						return profile.name;
					});
					effect(() => profile.id, (_v$) => {
						_el$13.value = _v$;
					});
					return _el$13;
				})()
			}), null);
			effect(() => workspace.default_profile_id || "main", (_v$) => {
				setProperty(_el$11, "value", _v$);
			});
			return _el$4;
		})()
	}));
	return _el$;
}
// src/renderer/src/features/settings/settingsNav.ts
var SETTINGS_NAV = [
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
var SETTINGS_GROUPS = ["Workspace", "Application"];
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
var _tmpl$$1 = /* @__PURE__ */ template(`<svg><!><!><!><!><!><!>`);
var _tmpl$2$1 = /* @__PURE__ */ template(`<svg><circle cx=12 cy=8 r=3.5></svg>`, 2);
var _tmpl$3 = /* @__PURE__ */ template(`<svg><path d="M5 20a7 7 0 0 1 14 0"></svg>`, 2);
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
var _tmpl$15 = /* @__PURE__ */ template(`<button type=button><span></span><span class="type-ui flex-1 truncate">`);
var _tmpl$16 = /* @__PURE__ */ template(`<span class="type-telemetry rounded-md border border-line-subtle bg-surface-panel px-1.5 py-0.5 text-content-secondary">`);
var _tmpl$17 = /* @__PURE__ */ template(`<nav aria-label="Settings sections"class="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-3">`);
var _tmpl$18 = /* @__PURE__ */ template(`<div class="mt-4 first:mt-1"><p class="type-telemetry mb-1.5 px-2.5 uppercase tracking-[0.14em] text-content-muted"></p><div class=space-y-0.5>`);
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
	spread(_el$, common, true);
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return props.name === "profiles";
		});
		return () => {
			return _c$() ? [_tmpl$2$1(), _tmpl$3()] : void 0;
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
	return _el$;
}
function NavItem(props) {
	var _el$21 = _tmpl$15();
	var _el$22 = _el$21.firstChild;
	var _el$23 = _el$22.nextSibling;
	addEvent(_el$21, "click", props.onSelect, true);
	insert(_el$22, createComponent(NavIcon, { get name() {
		return props.item.icon;
	} }));
	insert(_el$23, () => {
		return props.item.label;
	});
	insert(_el$21, (() => {
		var _c$7 = memo(() => {
			return props.count !== void 0;
		});
		return () => {
			return _c$7() ? (() => {
				var _el$24 = _tmpl$16();
				insert(_el$24, () => {
					return props.count;
				});
				return _el$24;
			})() : void 0;
		};
	})(), null);
	effect(() => {
		return {
			e: props.active ? "page" : void 0,
			t: `group flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left transition-colors duration-150 cursor-pointer ${props.active ? "bg-surface-elevated text-content-primary shadow-double-bezel-flat font-medium" : "text-content-secondary hover:bg-surface-elevated/70 hover:text-content-primary"}`,
			a: readShallow(props.active ? "text-content-primary" : "text-content-muted group-hover:text-content-secondary")
		};
	}, ({ e, t, a }, _p$) => {
		e !== _p$?.e && setAttribute(_el$21, "aria-current", e);
		className(_el$21, t, _p$?.t);
		className(_el$22, a, _p$?.a);
	});
	return _el$21;
}
function SettingsNav(props) {
	var _el$25 = _tmpl$17();
	insert(_el$25, createComponent(For, {
		each: SETTINGS_GROUPS,
		children: (group) => (() => {
			var _el$26 = _tmpl$18();
			var _el$27 = _el$26.firstChild;
			var _el$28 = _el$27.nextSibling;
			insert(_el$27, group);
			insert(_el$28, createComponent(For, {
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
			return _el$26;
		})()
	}));
	return _el$25;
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
var _tmpl$2 = /* @__PURE__ */ template(`<div data-overlay-chrome data-overlay-modal=true data-testid=settings-shell role=dialog aria-modal=true aria-labelledby=settings-page-title class="absolute z-[99999] flex min-w-0 overflow-hidden rounded-2xl border border-line-subtle bg-surface-elevated shadow-[0_32px_80px_-24px_rgba(0,0,0,0.28),0_0_0_1px_rgba(0,0,0,0.04)] pointer-events-auto select-none animate-in zoom-in-95 duration-200"><button type=button title="Close settings"aria-label="Close settings"class="absolute right-4 top-4 z-10 cursor-pointer rounded-lg p-1.5 text-content-muted transition-colors hover:bg-surface-hover hover:text-content-primary"><svg width=14 height=14 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 stroke-linecap=round><line x1=18 y1=6 x2=6 y2=18></line><line x1=6 y1=6 x2=18 y2=18></line></svg></button><aside class="flex w-[216px] shrink-0 flex-col border-r border-line-subtle bg-surface-panel/60"><div class="flex items-center px-5 pb-2 pt-5"><h2 class="type-title text-content-primary">Settings</h2></div></aside><section class="flex min-w-0 flex-1 flex-col bg-surface-elevated"><header class="shrink-0 border-b border-line-subtle px-8 pb-5 pr-14 pt-7"><h1 id=settings-page-title class="type-display text-content-primary"></h1><p class="type-body mt-1.5 max-w-[62ch] text-content-secondary"></p></header><div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 py-6"><!><!><!><!><!><!>`);
function SettingsPopover(props) {
	const initial = layoutStore.settingsActiveTab;
	const [activeTab, setActiveTab] = createSignal(isSettingsTab(initial) ? initial : "profiles");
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
						return _c$() ? createComponent(ProfilesTab, { editor }) : void 0;
					};
				})(), _el$11);
				insert(_el$10, (() => {
					var _c$2 = memo(() => {
						return activeTab() === "workspaces";
					});
					return () => {
						return _c$2() ? createComponent(WorkspacesTab, { get ws() {
							return props.ws;
						} }) : void 0;
					};
				})(), _el$12);
				insert(_el$10, (() => {
					var _c$3 = memo(() => {
						return activeTab() === "appearance";
					});
					return () => {
						return _c$3() ? createComponent(AppearanceTab, {}) : void 0;
					};
				})(), _el$13);
				insert(_el$10, (() => {
					var _c$4 = memo(() => {
						return activeTab() === "account";
					});
					return () => {
						return _c$4() ? createComponent(AccountTab, { get onClose() {
							return props.onClose;
						} }) : void 0;
					};
				})(), _el$14);
				insert(_el$10, (() => {
					var _c$5 = memo(() => {
						return activeTab() === "shortcuts";
					});
					return () => {
						return _c$5() ? createComponent(ShortcutsTab, {}) : void 0;
					};
				})(), _el$15);
				insert(_el$10, (() => {
					var _c$6 = memo(() => {
						return activeTab() === "extensions";
					});
					return () => {
						return _c$6() ? createComponent(ExtensionsTab, {}) : void 0;
					};
				})(), _el$16);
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
