import { $ as createSignal, D as syncOverlayFocus, F as insert, G as heldRead, I as memo, J as Show, M as className, N as delegateEvents, P as effect, R as ref, T as pluginStore, W as template, X as createComponent, et as onCleanup, j as addEvent, k as setLayoutStore, nt as untrack, z as setAttribute } from "./index-BGPjesaK.js";
// packages/core/src/licensing/invariants.ts
/**
* Strips wrapping quotes, BOM, zero-width spaces, and edge whitespace.
*/
function sanitizeLicenseKey(rawKey) {
	if (!rawKey) return "";
	return rawKey.replace(/^[\uFEFF\xA0\s"']+|[\uFEFF\xA0\s"']+$/g, "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
}
/**
* Normalizes email address and validates RFC-5322 structure.
*/
function sanitizeEmail(rawEmail) {
	if (!rawEmail) return "";
	return rawEmail.replace(/^[\uFEFF\xA0\s"']+|[\uFEFF\xA0\s"']+$/g, "").trim().toLowerCase();
}
function isValidEmailFormat(email) {
	if (!email || email.length < 5 || email.length > 254) return false;
	return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(email);
}
/**
* Mathematical invariants that MUST hold across state transitions:
* 1. An empty key is only valid in IDLE or ERROR states.
* 2. In AWAITING_EMAIL, clean key MUST NOT be empty.
* 3. In ACTIVATING or SUCCESS, clean key MUST NOT be empty.
*/
function validateActivationInvariants(state) {
	const cleanKey = sanitizeLicenseKey(state.key);
	switch (state.status) {
		case "IDLE": return true;
		case "ACTIVATING": return cleanKey.length > 0;
		case "AWAITING_EMAIL": return cleanKey.length > 0;
		case "SUCCESS": return cleanKey.length > 0;
		case "ERROR": return true;
		default: return false;
	}
}
// packages/core/src/licensing/activationReducer.ts
function createInitialActivationState(initialKey = "") {
	return {
		status: "IDLE",
		key: sanitizeLicenseKey(initialKey)
	};
}
function reduceActivationState(state, event) {
	if (state.status === "SUCCESS" && event.type !== "RESET") return [state, []];
	let result;
	switch (event.type) {
		case "RESET":
			result = [{
				status: "IDLE",
				key: ""
			}, []];
			break;
		case "KEY_INPUT": {
			const clean = sanitizeLicenseKey(event.key);
			if (clean === "") {
				result = [{
					status: "IDLE",
					key: ""
				}, []];
				break;
			}
			if (state.status === "AWAITING_EMAIL") {
				result = [{
					status: "AWAITING_EMAIL",
					key: clean,
					email: state.email,
					error: void 0
				}, []];
				break;
			}
			result = [{
				status: "IDLE",
				key: clean
			}, []];
			break;
		}
		case "EMAIL_INPUT": {
			const cleanEmail = sanitizeEmail(event.email);
			if (state.status === "AWAITING_EMAIL") {
				result = [{
					status: "AWAITING_EMAIL",
					key: state.key,
					email: cleanEmail,
					error: void 0
				}, []];
				break;
			}
			if (state.status === "ERROR" && state.isEmailPhase) {
				result = [{
					status: "AWAITING_EMAIL",
					key: state.key,
					email: cleanEmail,
					error: void 0
				}, []];
				break;
			}
			result = [state, []];
			break;
		}
		case "SUBMIT": {
			const cleanKey = sanitizeLicenseKey(state.key);
			if (!cleanKey) {
				result = [{
					status: "ERROR",
					key: "",
					error: "Please enter a license key.",
					isEmailPhase: false
				}, [{ type: "FOCUS_KEY_INPUT" }]];
				break;
			}
			if (state.status === "AWAITING_EMAIL" || state.status === "ERROR" && state.isEmailPhase) {
				const cleanEmail = sanitizeEmail("email" in state ? state.email || "" : "");
				if (!cleanEmail) {
					result = [{
						status: "AWAITING_EMAIL",
						key: cleanKey,
						email: "",
						error: "Please enter your email address."
					}, [{ type: "FOCUS_EMAIL_INPUT" }]];
					break;
				}
				if (!isValidEmailFormat(cleanEmail)) {
					result = [{
						status: "AWAITING_EMAIL",
						key: cleanKey,
						email: cleanEmail,
						error: "Please enter a valid email address."
					}, [{ type: "FOCUS_EMAIL_INPUT" }]];
					break;
				}
				result = [{
					status: "ACTIVATING",
					key: cleanKey,
					email: cleanEmail
				}, [{
					type: "EXECUTE_ACTIVATION",
					key: cleanKey,
					email: cleanEmail
				}]];
				break;
			}
			result = [{
				status: "ACTIVATING",
				key: cleanKey
			}, [{
				type: "EXECUTE_ACTIVATION",
				key: cleanKey
			}]];
			break;
		}
		case "NETWORK_CHALLENGE_EMAIL_REQUIRED":
			result = [{
				status: "AWAITING_EMAIL",
				key: sanitizeLicenseKey(state.key),
				email: "",
				error: void 0
			}, [{ type: "FOCUS_EMAIL_INPUT" }]];
			break;
		case "NETWORK_SUCCESS":
			result = [{
				status: "SUCCESS",
				key: sanitizeLicenseKey(state.key),
				planId: event.planId
			}, [{
				type: "SCHEDULE_CLOSE",
				delayMs: 1200
			}]];
			break;
		case "NETWORK_ERROR": {
			const isEmail = state.status === "AWAITING_EMAIL" || state.status === "ACTIVATING" && Boolean(state.email);
			result = [{
				status: "ERROR",
				key: state.key,
				email: "email" in state ? state.email : void 0,
				error: event.error,
				isEmailPhase: isEmail
			}, isEmail ? [{ type: "FOCUS_EMAIL_INPUT" }] : [{ type: "FOCUS_KEY_INPUT" }]];
			break;
		}
	}
	if (!validateActivationInvariants(result[0])) throw new Error(`Activation invariant violated: ${JSON.stringify(result[0])}`);
	return result;
}
// src/renderer/src/features/licensing/useLicenseActivationController.ts
function useLicenseActivationController(options = {}) {
	const [activationState, setActivationState] = createSignal(createInitialActivationState(options.initialKey || ""));
	let emailInputRef;
	let keyInputRef;
	let closeTimeout;
	const runEffects = (effects) => {
		for (const eff of effects) switch (eff.type) {
			case "FOCUS_EMAIL_INPUT":
				requestAnimationFrame(() => syncOverlayFocus(emailInputRef));
				break;
			case "FOCUS_KEY_INPUT":
				requestAnimationFrame(() => syncOverlayFocus(keyInputRef));
				break;
			case "SCHEDULE_CLOSE":
				closeTimeout = setTimeout(async () => {
					setLayoutStore((draft) => {
						draft.isPremium = true;
					});
					const caps = await window.api?.getCapabilities?.();
					if (caps) ((__value) => setLayoutStore((draft) => {
						if (__value === void 0) delete draft.capabilities;
						else if (__value !== null && typeof __value === "object" && !Array.isArray(__value) && draft.capabilities && typeof draft.capabilities === "object" && !Array.isArray(draft.capabilities)) Object.assign(draft.capabilities, __value);
						else draft.capabilities = __value;
					}))(caps);
					pluginStore.applyPlanLimits(caps ?? true);
					options.onSuccess?.();
					dispatch({ type: "RESET" });
				}, options.closeDelayMs ?? eff.delayMs);
				break;
			case "EXECUTE_ACTIVATION": executeActivation(eff.key, eff.email);
		}
	};
	const dispatch = (event) => {
		const [next, effects] = reduceActivationState(activationState(), event);
		setActivationState(next);
		runEffects(effects);
	};
	const executeActivation = async (cleanKey, cleanEmail) => {
		if (typeof navigator !== "undefined" && !navigator.onLine) {
			dispatch({
				type: "NETWORK_ERROR",
				error: "You are offline. Connect to the internet to activate your license."
			});
			return;
		}
		try {
			const res = await window.api?.activateLicenseKey(cleanKey, cleanEmail);
			if (res && res.success) {
				try {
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
					pluginStore.applyPlanLimits(caps ?? true);
					setLayoutStore((draft) => {
						draft.isPremium = true;
					});
				} catch {}
				dispatch({ type: "NETWORK_SUCCESS" });
			} else if (res && res.requiresEmail) dispatch({ type: "NETWORK_CHALLENGE_EMAIL_REQUIRED" });
			else dispatch({
				type: "NETWORK_ERROR",
				error: res?.error || "Invalid license key. Please check and try again."
			});
		} catch (err) {
			dispatch({
				type: "NETWORK_ERROR",
				error: err?.message || "An error occurred during activation."
			});
		}
	};
	onCleanup(() => {
		if (closeTimeout) clearTimeout(closeTimeout);
	});
	return {
		key: () => activationState().key,
		setKey: (key) => dispatch({
			type: "KEY_INPUT",
			key
		}),
		email: () => "email" in activationState() ? activationState().email || "" : "",
		setEmail: (email) => dispatch({
			type: "EMAIL_INPUT",
			email
		}),
		requiresEmail: () => activationState().status === "AWAITING_EMAIL" || activationState().status === "ERROR" && activationState().isEmailPhase,
		loading: () => activationState().status === "ACTIVATING",
		error: () => "error" in activationState() ? activationState().error || null : null,
		success: () => activationState().status === "SUCCESS",
		isSeatLimitError: () => {
			const err = ("error" in activationState() ? activationState().error : "") || "";
			const lower = String(err).toLowerCase();
			return lower.includes("seat") || lower.includes("limit") || lower.includes("deactivate") || lower.includes("utilized");
		},
		setEmailInputRef: (el) => {
			emailInputRef = el;
		},
		setKeyInputRef: (el) => {
			keyInputRef = el;
		},
		handleActivate: (e) => {
			e.preventDefault();
			dispatch({ type: "SUBMIT" });
		},
		reset: () => dispatch({ type: "RESET" })
	};
}
// src/renderer/src/features/licensing/UniversalActivationCard.tsx
var _tmpl$ = /* @__PURE__ */ template(`<svg class="animate-spin h-3.5 w-3.5 text-content-inverse"fill=none viewBox="0 0 24 24"><circle class=opacity-25 cx=12 cy=12 r=10 stroke=currentColor stroke-width=4></circle><path class=opacity-75 fill=currentColor d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">`);
var _tmpl$2 = /* @__PURE__ */ template(`<div class="space-y-2 text-left w-full select-none"data-overlay-chrome=true><form><div class="flex items-center gap-2"><input type=text placeholder="Paste your license key..."class="flex-1 px-3 py-1.5 select-text bg-surface-panel/80 hover:bg-surface-panel border border-line-default rounded-lg type-caption font-telemetry text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-1 focus:ring-line-strong focus:bg-surface-elevated focus:border-line-strong transition-all shadow-2xs"autocomplete=off></div><div><div class="overflow-hidden flex flex-col gap-1.5 pt-0.5"><div class="flex items-center justify-between"><span class="type-caption font-medium text-content-secondary">Email required to register and link your license:</span></div><div class="flex items-center gap-2"><input type=email placeholder=name@example.com class="flex-1 px-3 py-1.5 select-text bg-surface-panel/80 hover:bg-surface-panel border border-line-default rounded-lg type-caption font-telemetry text-content-primary placeholder:text-content-muted focus:outline-none focus:ring-1 focus:ring-line-strong focus:bg-surface-elevated focus:border-line-strong transition-all shadow-2xs"autocomplete=email><button type=submit class="px-3.5 py-1.5 bg-surface-elevated border border-line-strong hover:bg-surface-hover disabled:bg-surface-panel disabled:text-content-muted text-content-primary rounded-lg type-caption font-semibold transition-all shadow-2xs active:scale-[0.98] cursor-pointer shrink-0 flex items-center justify-center min-w-[72px]"></button></div></div></div><!>`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class="flex items-center justify-between"><label class="type-ui font-semibold text-content-primary">`);
var _tmpl$4 = /* @__PURE__ */ template(`<span class="type-telemetry px-2 py-0.5 rounded-full bg-surface-panel border border-line-subtle text-content-secondary font-semibold tracking-wide uppercase">`);
var _tmpl$5 = /* @__PURE__ */ template(`<button type=submit class="px-3.5 py-1.5 bg-surface-elevated border border-line-strong hover:bg-surface-hover disabled:bg-surface-panel disabled:text-content-muted text-content-primary rounded-lg type-caption font-semibold transition-all shadow-2xs active:scale-[0.98] cursor-pointer shrink-0 flex items-center justify-center min-w-[72px]">`);
var _tmpl$6 = /* @__PURE__ */ template(`<div class="space-y-1.5 pt-1"><p class="type-caption text-red-500 font-medium leading-tight">`);
var _tmpl$7 = /* @__PURE__ */ template(`<div class="p-2 bg-surface-panel border border-line-subtle rounded-lg flex items-center justify-between gap-2 shadow-2xs"><span class="type-caption text-content-secondary leading-tight">Computer limit reached. Deactivate an older device:</span><button type=button class="px-2.5 py-1 bg-surface-elevated hover:bg-surface-hover text-content-primary rounded-md type-telemetry font-semibold border border-line-subtle transition-colors shrink-0 cursor-pointer shadow-2xs">Manage Devices ↗`);
var _tmpl$8 = /* @__PURE__ */ template(`<div class="text-center pt-0.5"><button type=button class="type-caption text-content-muted hover:text-content-primary underline underline-offset-2 transition-colors cursor-pointer">`);
var UniversalActivationCard = (props) => {
	const ctrl = untrack(() => props.controller);
	const isInline = () => props.variant === "inline";
	const openPortal = () => {
		window.electron?.ipcRenderer.send("window.openExternal", "https://users.freemius.com/");
	};
	var _el$ = _tmpl$2();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.firstChild;
	var _el$4 = _el$3.firstChild;
	var _el$5 = _el$3.nextSibling;
	var _el$9 = _el$5.firstChild.firstChild.nextSibling.firstChild;
	var _el$10 = _el$9.nextSibling;
	var _el$12 = _el$5.nextSibling;
	addEvent(_el$2, "submit", ctrl.handleActivate);
	insert(_el$2, (() => {
		var _c$ = memo(() => {
			return !!(props.showTitle ?? !isInline());
		});
		return () => {
			return _c$() ? (() => {
				var _el$13 = _tmpl$3();
				var _el$14 = _el$13.firstChild;
				insert(_el$14, () => {
					return props.title || "Activate License Key";
				});
				insert(_el$13, createComponent(Show, {
					get when() {
						return memo(() => {
							return props.badge !== void 0;
						})() ? props.badge : "Lifetime / LTD";
					},
					children: (badgeText) => (() => {
						var _el$15 = _tmpl$4();
						insert(_el$15, badgeText);
						return _el$15;
					})()
				}), null);
				return _el$13;
			})() : void 0;
		};
	})(), _el$3);
	_el$4._$$mousedown = () => syncOverlayFocus();
	_el$4.addEventListener("focus", () => syncOverlayFocus());
	_el$4._$$input = (e) => ctrl.setKey(e.currentTarget.value);
	ref(() => {
		return (el) => ctrl.setKeyInputRef(el);
	}, _el$4);
	insert(_el$3, (() => {
		var _c$2 = memo(() => {
			return !ctrl.requiresEmail();
		});
		return () => {
			return _c$2() ? (() => {
				var _el$16 = _tmpl$5();
				insert(_el$16, createComponent(Show, {
					get when() {
						return ctrl.loading();
					},
					fallback: "Activate",
					get children() {
						return _tmpl$();
					}
				}));
				effect(() => ctrl.loading() || !ctrl.key().trim(), (_v$) => {
					setAttribute(_el$16, "disabled", _v$);
				});
				return _el$16;
			})() : void 0;
		};
	})(), null);
	_el$9._$$mousedown = () => syncOverlayFocus();
	_el$9.addEventListener("focus", () => syncOverlayFocus());
	_el$9._$$input = (e) => ctrl.setEmail(e.currentTarget.value);
	ref(() => {
		return (el) => ctrl.setEmailInputRef(el);
	}, _el$9);
	insert(_el$10, createComponent(Show, {
		get when() {
			return ctrl.loading();
		},
		fallback: "Complete",
		get children() {
			return _tmpl$();
		}
	}));
	insert(_el$2, (() => {
		var _c$3 = memo(() => {
			return !!ctrl.error();
		});
		return () => {
			return _c$3() ? (() => {
				var _el$18 = _tmpl$6();
				var _el$19 = _el$18.firstChild;
				insert(_el$19, () => {
					return ctrl.error();
				});
				insert(_el$18, (() => {
					var _c$5 = memo(() => {
						return !!ctrl.isSeatLimitError();
					});
					return () => {
						return _c$5() ? (() => {
							var _el$20 = _tmpl$7();
							var _el$22 = _el$20.firstChild.nextSibling;
							_el$22._$$click = openPortal;
							return _el$20;
						})() : void 0;
					};
				})(), null);
				return _el$18;
			})() : void 0;
		};
	})(), _el$12);
	insert(_el$, (() => {
		var _c$4 = memo(() => {
			return !!(props.showFooterLink && props.onFooterLinkClick);
		});
		return () => {
			return _c$4() ? (() => {
				var _el$23 = _tmpl$8();
				var _el$24 = _el$23.firstChild;
				addEvent(_el$24, "click", props.onFooterLinkClick, true);
				insert(_el$24, () => {
					return props.footerLinkLabel || "Don't have a license key yet? View pricing and upgrades →";
				});
				return _el$23;
			})() : void 0;
		};
	})(), null);
	effect(() => {
		return {
			e: `transition-all ${isInline() ? "space-y-2 w-full" : `bg-surface-elevated border border-line-default rounded-xl shadow-double-bezel-flat space-y-2.5 ${props.compact ? "p-3" : "p-4"}`}`,
			t: ctrl.key(),
			a: ctrl.loading(),
			o: `grid transition-all duration-200 ease-out ${ctrl.requiresEmail() ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0 pointer-events-none"}`,
			i: ctrl.email(),
			n: ctrl.loading(),
			s: ctrl.loading() || !ctrl.email().trim(),
			h: heldRead()
		};
	}, ({ e, t, a, o, i, n, s, h }, _p$) => {
		className(_el$2, e, _p$?.e);
		(t !== _p$?.t || !h) && (_el$4.value = t ?? "");
		a !== _p$?.a && setAttribute(_el$4, "disabled", a);
		className(_el$5, o, _p$?.o);
		(i !== _p$?.i || !h) && (_el$9.value = i ?? "");
		n !== _p$?.n && setAttribute(_el$9, "disabled", n);
		s !== _p$?.s && setAttribute(_el$10, "disabled", s);
	});
	return _el$;
};
delegateEvents([
	"input",
	"mousedown",
	"click"
]);
export { useLicenseActivationController as n, UniversalActivationCard as t };
