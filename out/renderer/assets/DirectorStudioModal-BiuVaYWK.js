import { $ as createSignal, F as insert, G as heldRead, I as memo, M as className, N as delegateEvents, P as effect, W as template, X as createComponent, Z as createEffect, a as ModalShell, s as Button, v as trpc } from "./index-BGPjesaK.js";
// packages/ui/src/Switch.tsx
var _tmpl$$1 = /* @__PURE__ */ template(`<label><div class=relative><input type=checkbox class=sr-only><div></div><div>`);
var _tmpl$2$1 = /* @__PURE__ */ template(`<span class="type-ui text-content-secondary">`);
function Switch(props) {
	var _el$ = _tmpl$$1();
	var _el$3 = _el$.firstChild.firstChild;
	var _el$4 = _el$3.nextSibling;
	var _el$5 = _el$4.nextSibling;
	_el$3.addEventListener("change", (e) => props.onChange(e.currentTarget.checked));
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return !!props.label;
		});
		return () => {
			return _c$() ? (() => {
				var _el$6 = _tmpl$2$1();
				insert(_el$6, () => {
					return props.label;
				});
				return _el$6;
			})() : props.label;
		};
	})(), null);
	effect(() => {
		return {
			e: `inline-flex items-center gap-3 cursor-pointer select-none ${props.class || ""}`,
			t: props.checked,
			a: `w-9 h-5 rounded-full transition-colors duration-200 shadow-inner border ${props.checked ? "bg-content-primary border-content-primary" : "bg-surface-panel border-line-strong"}`,
			o: `absolute top-0.5 left-0.5 w-4 h-4 rounded-full shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.25,1,0.5,1)] ${props.checked ? "translate-x-4 bg-surface-canvas" : "translate-x-0 bg-content-muted"}`,
			i: heldRead()
		};
	}, ({ e, t, a, o, i }, _p$) => {
		className(_el$, e, _p$?.e);
		(t !== _p$?.t || !i) && (_el$3.checked = t);
		className(_el$4, a, _p$?.a);
		className(_el$5, o, _p$?.o);
	});
	return _el$;
}
// src/renderer/src/features/director/useDirectorStudio.ts
function useDirectorStudio(isOpen) {
	const [session, setSession] = createSignal(null);
	const [busy, setBusy] = createSignal(false);
	const [errorMsg, setErrorMsg] = createSignal(null);
	const refresh = async () => {
		try {
			const next = await trpc.director.getState();
			setSession(next);
			setErrorMsg(next?.status === "FAILED" ? next.reason : null);
		} catch (err) {
			setErrorMsg(err?.message || "Failed to load Proof Studio state");
		}
	};
	createEffect(() => isOpen(), (open) => {
		const __solidCleanups = [];
		if (!open) return;
		refresh();
		const timer = setInterval(() => {
			if (session()?.status === "RECORDING" || session()?.status === "EXPORTING") refresh();
		}, 350);
		__solidCleanups.push(() => clearInterval(timer));
		if (__solidCleanups.length > 0) return () => {
			for (const __cleanup of __solidCleanups) __cleanup();
		};
	});
	createEffect(() => session()?.status, (status) => {
		const __solidCleanups = [];
		if (status !== "RECORDING") return;
		const onMove = (e) => {
			trpc.director.recordAction({
				type: "MOVE",
				x: e.clientX,
				y: e.clientY
			});
		};
		const onClick = (e) => {
			trpc.director.recordAction({
				type: "CLICK",
				x: e.clientX,
				y: e.clientY,
				button: e.button === 2 ? "right" : "left"
			});
		};
		const onKey = (e) => {
			if (e.key.length === 1 || e.key === "Enter" || e.key === "Escape") trpc.director.recordAction({
				type: "KEYSTROKE",
				label: e.key
			});
		};
		window.addEventListener("mousemove", onMove, { passive: true });
		window.addEventListener("mousedown", onClick, { passive: true });
		window.addEventListener("keydown", onKey, { passive: true });
		__solidCleanups.push(() => {
			window.removeEventListener("mousemove", onMove);
			window.removeEventListener("mousedown", onClick);
			window.removeEventListener("keydown", onKey);
		});
		if (__solidCleanups.length > 0) return () => {
			for (const __cleanup of __solidCleanups) __cleanup();
		};
	});
	const runAction = async (fn) => {
		setBusy(true);
		setErrorMsg(null);
		try {
			const next = await fn();
			setSession(next);
			if (next?.status === "FAILED") setErrorMsg(next.reason);
		} catch (err) {
			setErrorMsg(err?.message || "Action failed");
		} finally {
			setBusy(false);
		}
	};
	return {
		session,
		busy,
		errorMsg,
		refresh,
		setAspectRatio: (aspectRatio) => runAction(() => trpc.director.configure({ aspectRatio })),
		toggleAudio: (audioEnabled) => runAction(() => trpc.director.configure({ audioEnabled })),
		togglePrivacyShield: (enabled) => runAction(() => trpc.director.togglePrivacyShield(enabled)),
		startRecording: () => runAction(() => trpc.director.startRecording()),
		captureCompareSlot: (slot) => runAction(() => trpc.director.captureCompareSlot(slot)),
		setWipeRatio: (ratio) => runAction(() => trpc.director.setWipeRatio(ratio)),
		exportArtifact: (format) => runAction(() => trpc.director.exportArtifact(format)),
		reset: () => runAction(() => trpc.director.reset())
	};
}
// src/renderer/src/features/director/DirectorStudioModal.tsx
var _tmpl$ = /* @__PURE__ */ template(`<div class="p-6 flex flex-col gap-5 text-content-primary"><div class="flex items-start justify-between gap-4 border-b border-line-subtle pb-4"><div class="flex flex-col gap-1"><h2 class="type-title text-content-primary">Proof Studio</h2><p class="type-body text-content-secondary">Capture deterministic product clips, Before/After diffs, and privacy-shielded proof bundles.</p></div><span class="type-telemetry px-2.5 py-1 rounded-lg bg-surface-panel border border-line-default text-content-primary uppercase"></span></div><div class="grid grid-cols-2 gap-3"><div class="p-3.5 rounded-xl bg-surface-canvas border border-line-subtle flex items-center justify-between"><div class="flex flex-col"><span class="type-ui text-content-primary">Privacy Shield</span><span class="type-caption text-content-secondary">Blur passwords & tokens</span></div></div><div class="p-3.5 rounded-xl bg-surface-canvas border border-line-subtle flex items-center justify-between"><div class="flex flex-col"><span class="type-ui text-content-primary">Mechanical Audio</span><span class="type-caption text-content-secondary">Frame-synced WAV cues</span></div></div></div><div class="flex items-center justify-between p-3.5 rounded-xl bg-surface-canvas border border-line-subtle"><div class="flex flex-col"><span class="type-ui text-content-primary">Output Aspect Ratio</span><span class="type-caption text-content-secondary">Landscape for Changelog/X or smart cursor-following 9:16 for Shorts</span></div><div class="flex items-center gap-1.5 bg-surface-elevated/70 p-1 rounded-xl"><button type=button>16:9</button><button type=button>9:16</button></div></div><div class="p-4 rounded-xl bg-surface-canvas border border-line-subtle flex flex-col gap-3"><div class="flex items-center justify-between"><span class="type-ui text-content-primary">Before / After Comparison</span><span class="type-telemetry text-content-secondary">WIPE <!>%</span></div><input type=range min=0 max=1 step=0.05 class="w-full accent-brand-primary cursor-pointer"><div class="flex items-center gap-2"><!><!><!></div></div><div class="flex items-center justify-between pt-2 border-t border-line-subtle"><div class="flex items-center gap-2"><!><!></div><div class="flex items-center gap-2"><!><!>`);
var _tmpl$2 = /* @__PURE__ */ template(`<div class="px-3.5 py-2.5 rounded-xl bg-red-500/10 border border-red-200 type-ui text-red-700">`);
var _tmpl$3 = /* @__PURE__ */ template(`<div class="px-3.5 py-2.5 rounded-xl bg-surface-panel border border-line-default flex flex-col gap-1"><span class="type-ui text-content-primary">Export Complete</span><span class="type-caption text-content-secondary break-all">`);
function DirectorStudioModal(props) {
	const studio = useDirectorStudio(() => props.isOpen);
	const s = () => studio.session();
	return createComponent(ModalShell, {
		get isOpen() {
			return props.isOpen;
		},
		get onClose() {
			return props.onClose;
		},
		maxWidthClass: "max-w-xl",
		get children() {
			var _el$ = _tmpl$();
			var _el$2 = _el$.firstChild;
			var _el$4 = _el$2.firstChild.nextSibling;
			var _el$5 = _el$2.nextSibling;
			var _el$6 = _el$5.firstChild;
			var _el$8 = _el$6.nextSibling;
			var _el$10 = _el$5.nextSibling;
			var _el$13 = _el$10.firstChild.nextSibling.firstChild;
			var _el$14 = _el$13.nextSibling;
			var _el$15 = _el$10.nextSibling;
			var _el$16 = _el$15.firstChild;
			var _el$18 = _el$16.firstChild.nextSibling;
			var _el$20 = _el$18.firstChild.nextSibling;
			var _el$22 = _el$16.nextSibling;
			var _el$23 = _el$22.nextSibling;
			var _el$24 = _el$23.firstChild;
			var _el$25 = _el$24.nextSibling;
			var _el$26 = _el$25.nextSibling;
			var _el$27 = _el$15.nextSibling;
			var _el$28 = _el$27.firstChild;
			var _el$29 = _el$28.firstChild;
			var _el$30 = _el$29.nextSibling;
			var _el$31 = _el$28.nextSibling;
			var _el$32 = _el$31.firstChild;
			var _el$33 = _el$32.nextSibling;
			insert(_el$4, () => {
				return s()?.status || "IDLE";
			});
			insert(_el$, (() => {
				var _c$ = memo(() => {
					return !!studio.errorMsg();
				});
				return () => {
					return _c$() ? (() => {
						var _el$34 = _tmpl$2();
						insert(_el$34, () => {
							return studio.errorMsg();
						});
						return _el$34;
					})() : void 0;
				};
			})(), _el$5);
			insert(_el$6, createComponent(Switch, {
				get checked() {
					return Boolean(s()?.config.privacyShieldEnabled ?? true);
				},
				onChange: (val) => void studio.togglePrivacyShield(val)
			}), null);
			insert(_el$8, createComponent(Switch, {
				get checked() {
					return Boolean(s()?.config.audioEnabled ?? true);
				},
				onChange: (val) => void studio.toggleAudio(val)
			}), null);
			_el$13._$$click = () => void studio.setAspectRatio("16:9");
			_el$14._$$click = () => void studio.setAspectRatio("9:16");
			insert(_el$18, () => {
				return Math.round((s()?.wipeRatio ?? .5) * 100);
			}, _el$20);
			_el$22._$$input = (e) => void studio.setWipeRatio(Number(e.currentTarget.value));
			insert(_el$23, createComponent(Button, {
				variant: "secondary",
				size: "sm",
				get disabled() {
					return studio.busy();
				},
				onClick: () => void studio.captureCompareSlot("before"),
				get children() {
					return s()?.beforeCaptured ? "Recapture Before" : "Capture Before";
				}
			}), _el$24);
			insert(_el$23, createComponent(Button, {
				variant: "secondary",
				size: "sm",
				get disabled() {
					return studio.busy();
				},
				onClick: () => void studio.captureCompareSlot("after"),
				get children() {
					return s()?.afterCaptured ? "Recapture After" : "Capture After";
				}
			}), _el$25);
			insert(_el$23, createComponent(Button, {
				variant: "primary",
				size: "sm",
				get disabled() {
					return studio.busy() || !s()?.beforeCaptured || !s()?.afterCaptured;
				},
				onClick: () => void studio.exportArtifact("comparison-png"),
				children: "Export Wipe PNG"
			}), _el$26);
			insert(_el$, (() => {
				var _c$2 = memo(() => {
					return !!(s()?.status === "COMPLETED" && s()?.artifact);
				});
				return () => {
					return _c$2() ? (() => {
						var _el$35 = _tmpl$3();
						var _el$37 = _el$35.firstChild.nextSibling;
						insert(_el$37, () => {
							return s().artifact.filePath;
						});
						return _el$35;
					})() : void 0;
				};
			})(), _el$27);
			insert(_el$28, (() => {
				var _c$3 = memo(() => {
					return s()?.status === "RECORDING";
				});
				return () => {
					return _c$3() ? createComponent(Button, {
						variant: "primary",
						size: "sm",
						get disabled() {
							return studio.busy();
						},
						onClick: () => void studio.exportArtifact("gif"),
						get children() {
							return [
								"Stop & Export GIF (",
								memo(() => {
									return s()?.frame ?? 0;
								}),
								"f)"
							];
						}
					}) : createComponent(Button, {
						variant: "primary",
						size: "sm",
						get disabled() {
							return studio.busy();
						},
						onClick: () => void studio.startRecording(),
						children: "Start Motion Capture"
					});
				};
			})(), _el$29);
			insert(_el$28, (() => {
				var _c$4 = memo(() => {
					return s()?.status === "RECORDING";
				});
				return () => {
					return _c$4() ? createComponent(Button, {
						variant: "secondary",
						size: "sm",
						get disabled() {
							return studio.busy();
						},
						onClick: () => void studio.exportArtifact("tape-json"),
						children: "Save Action Tape"
					}) : void 0;
				};
			})(), _el$30);
			insert(_el$31, createComponent(Button, {
				variant: "outline",
				size: "sm",
				onClick: () => void studio.reset(),
				children: "Reset"
			}), _el$32);
			insert(_el$31, createComponent(Button, {
				variant: "secondary",
				size: "sm",
				get onClick() {
					return props.onClose;
				},
				children: "Close"
			}), _el$33);
			effect(() => {
				return {
					e: `px-3 py-1 rounded-lg type-telemetry cursor-pointer transition-colors ${s()?.config.aspectRatio === "16:9" ? "bg-surface-elevated text-content-primary shadow-sm" : "text-content-secondary hover:text-content-primary"}`,
					t: `px-3 py-1 rounded-lg type-telemetry cursor-pointer transition-colors ${s()?.config.aspectRatio === "9:16" ? "bg-surface-elevated text-content-primary shadow-sm" : "text-content-secondary hover:text-content-primary"}`,
					a: s()?.wipeRatio ?? .5,
					o: heldRead()
				};
			}, ({ e, t, a, o }, _p$) => {
				className(_el$13, e, _p$?.e);
				className(_el$14, t, _p$?.t);
				(a !== _p$?.a || !o) && (_el$22.value = a ?? "");
			});
			return _el$;
		}
	});
}
delegateEvents(["click", "input"]);
export { DirectorStudioModal as default };
