import { R as spread, T as mergeProps, a as insert, t as template, m as memo, d as createRenderEffect, e as className, j as createSignal, n as createEffect, G as onCleanup, U as trpc, c as createComponent, b as Show, N as ModalShell, f as delegateEvents } from "./index-Bni-3Yt8.js";
var _tmpl$$2 = /* @__PURE__ */ template(`<button>`);
function Button(props) {
  const {
    variant = "primary",
    size = "md",
    class: className2,
    children,
    ...rest
  } = props;
  const baseClasses = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-180 active:scale-[0.98] select-none";
  const sizes = {
    sm: "px-3 py-1.5 type-caption",
    md: "px-4 py-2 type-ui"
  };
  const variants = {
    // Primary: Monochromatic Slate-black button with double bezel flat shadow
    primary: "bg-neutral-800 text-white hover:bg-neutral-700 shadow-double-bezel-flat active:shadow-double-bezel-active",
    // Secondary: Light grey flat button
    secondary: "bg-neutral-100 text-neutral-800 hover:bg-neutral-200 active:scale-[0.98]",
    // Outline: White button with prominent double-bezel border structure
    outline: "bg-white text-neutral-700 hover:text-neutral-900 shadow-double-bezel-flat hover:bg-neutral-50 active:shadow-double-bezel-active"
  };
  return (() => {
    var _el$ = _tmpl$$2();
    spread(_el$, mergeProps({
      get ["class"]() {
        return `${baseClasses} ${sizes[size]} ${variants[variant]} ${className2 || ""}`;
      }
    }, rest), false, true);
    insert(_el$, children);
    return _el$;
  })();
}
var _tmpl$$1 = /* @__PURE__ */ template(`<label><div class=relative><input type=checkbox class=sr-only><div></div><div>`), _tmpl$2$1 = /* @__PURE__ */ template(`<span class="type-ui text-neutral-700">`);
function Switch(props) {
  return (() => {
    var _el$ = _tmpl$$1(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$5 = _el$4.nextSibling;
    _el$3.addEventListener("change", (e) => props.onChange(e.currentTarget.checked));
    insert(_el$, (() => {
      var _c$ = memo(() => !!props.label);
      return () => _c$() && (() => {
        var _el$6 = _tmpl$2$1();
        insert(_el$6, () => props.label);
        return _el$6;
      })();
    })(), null);
    createRenderEffect((_p$) => {
      var _v$ = `inline-flex items-center gap-3 cursor-pointer select-none ${props.class || ""}`, _v$2 = `w-9 h-5 rounded-full transition-colors duration-200 shadow-inner ${props.checked ? "bg-neutral-800" : "bg-neutral-200"}`, _v$3 = `absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.25,1,0.5,1)] ${props.checked ? "translate-x-4" : "translate-x-0"}`;
      _v$ !== _p$.e && className(_el$, _p$.e = _v$);
      _v$2 !== _p$.t && className(_el$4, _p$.t = _v$2);
      _v$3 !== _p$.a && className(_el$5, _p$.a = _v$3);
      return _p$;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    });
    createRenderEffect(() => _el$3.checked = props.checked);
    return _el$;
  })();
}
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
  createEffect(() => {
    if (!isOpen()) return;
    void refresh();
    const timer = setInterval(() => {
      if (session()?.status === "RECORDING" || session()?.status === "EXPORTING") {
        void refresh();
      }
    }, 350);
    onCleanup(() => clearInterval(timer));
  });
  createEffect(() => {
    const current = session();
    if (current?.status !== "RECORDING") return;
    const onMove = (e) => {
      void trpc.director.recordAction({ type: "MOVE", x: e.clientX, y: e.clientY });
    };
    const onClick = (e) => {
      void trpc.director.recordAction({
        type: "CLICK",
        x: e.clientX,
        y: e.clientY,
        button: e.button === 2 ? "right" : "left"
      });
    };
    const onKey = (e) => {
      if (e.key.length === 1 || e.key === "Enter" || e.key === "Escape") {
        void trpc.director.recordAction({ type: "KEYSTROKE", label: e.key });
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onClick, { passive: true });
    window.addEventListener("keydown", onKey, { passive: true });
    onCleanup(() => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    });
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
var _tmpl$ = /* @__PURE__ */ template(`<div class="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 type-ui text-red-700">`), _tmpl$2 = /* @__PURE__ */ template(`<div class="px-3.5 py-2.5 rounded-xl bg-neutral-100 border border-neutral-300 flex flex-col gap-1"><span class="type-ui text-neutral-900">Export Complete</span><span class="type-caption text-neutral-700 break-all">`), _tmpl$3 = /* @__PURE__ */ template(`<div class="p-6 flex flex-col gap-5 text-neutral-900"><div class="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4"><div class="flex flex-col gap-1"><h2 class="type-title text-neutral-900">Proof Studio</h2><p class="type-body text-neutral-600">Capture deterministic product clips, Before/After diffs, and privacy-shielded proof bundles.</p></div><span class="type-telemetry px-2.5 py-1 rounded-lg bg-neutral-100 border border-neutral-300 text-neutral-800 uppercase"></span></div><div class="grid grid-cols-2 gap-3"><div class="p-3.5 rounded-xl bg-[#FAFAF9] border border-neutral-200 flex items-center justify-between"><div class="flex flex-col"><span class="type-ui text-neutral-900">Privacy Shield</span><span class="type-caption text-neutral-600">Blur passwords & tokens</span></div></div><div class="p-3.5 rounded-xl bg-[#FAFAF9] border border-neutral-200 flex items-center justify-between"><div class="flex flex-col"><span class="type-ui text-neutral-900">Mechanical Audio</span><span class="type-caption text-neutral-600">Frame-synced WAV cues</span></div></div></div><div class="flex items-center justify-between p-3.5 rounded-xl bg-[#FAFAF9] border border-neutral-200"><div class="flex flex-col"><span class="type-ui text-neutral-900">Output Aspect Ratio</span><span class="type-caption text-neutral-600">Landscape for Changelog/X or smart cursor-following 9:16 for Shorts</span></div><div class="flex items-center gap-1.5 bg-neutral-200/70 p-1 rounded-xl"><button type=button>16:9</button><button type=button>9:16</button></div></div><div class="p-4 rounded-xl bg-[#FAFAF9] border border-neutral-200 flex flex-col gap-3"><div class="flex items-center justify-between"><span class="type-ui text-neutral-900">Before / After Comparison</span><span class="type-telemetry text-neutral-600">WIPE <!>%</span></div><input type=range min=0 max=1 step=0.05 class="w-full accent-neutral-900 cursor-pointer"><div class="flex items-center gap-2"></div></div><div class="flex items-center justify-between pt-2 border-t border-neutral-200"><div class="flex items-center gap-2"></div><div class="flex items-center gap-2">`);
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
      var _el$ = _tmpl$3(), _el$2 = _el$.firstChild, _el$3 = _el$2.firstChild, _el$4 = _el$3.nextSibling, _el$6 = _el$2.nextSibling, _el$7 = _el$6.firstChild;
      _el$7.firstChild;
      var _el$9 = _el$7.nextSibling;
      _el$9.firstChild;
      var _el$1 = _el$6.nextSibling, _el$10 = _el$1.firstChild, _el$11 = _el$10.nextSibling, _el$12 = _el$11.firstChild, _el$13 = _el$12.nextSibling, _el$14 = _el$1.nextSibling, _el$15 = _el$14.firstChild, _el$16 = _el$15.firstChild, _el$17 = _el$16.nextSibling, _el$18 = _el$17.firstChild, _el$20 = _el$18.nextSibling;
      _el$20.nextSibling;
      var _el$21 = _el$15.nextSibling, _el$22 = _el$21.nextSibling, _el$26 = _el$14.nextSibling, _el$27 = _el$26.firstChild, _el$28 = _el$27.nextSibling;
      insert(_el$4, () => s()?.status || "IDLE");
      insert(_el$, createComponent(Show, {
        get when() {
          return studio.errorMsg();
        },
        get children() {
          var _el$5 = _tmpl$();
          insert(_el$5, () => studio.errorMsg());
          return _el$5;
        }
      }), _el$6);
      insert(_el$7, createComponent(Switch, {
        get checked() {
          return Boolean(s()?.config.privacyShieldEnabled ?? true);
        },
        onChange: (val) => void studio.togglePrivacyShield(val)
      }), null);
      insert(_el$9, createComponent(Switch, {
        get checked() {
          return Boolean(s()?.config.audioEnabled ?? true);
        },
        onChange: (val) => void studio.toggleAudio(val)
      }), null);
      _el$12.$$click = () => void studio.setAspectRatio("16:9");
      _el$13.$$click = () => void studio.setAspectRatio("9:16");
      insert(_el$17, () => Math.round((s()?.wipeRatio ?? 0.5) * 100), _el$20);
      _el$21.$$input = (e) => void studio.setWipeRatio(Number(e.currentTarget.value));
      insert(_el$22, createComponent(Button, {
        variant: "secondary",
        size: "sm",
        get disabled() {
          return studio.busy();
        },
        onClick: () => void studio.captureCompareSlot("before"),
        get children() {
          return s()?.beforeCaptured ? "Recapture Before" : "Capture Before";
        }
      }), null);
      insert(_el$22, createComponent(Button, {
        variant: "secondary",
        size: "sm",
        get disabled() {
          return studio.busy();
        },
        onClick: () => void studio.captureCompareSlot("after"),
        get children() {
          return s()?.afterCaptured ? "Recapture After" : "Capture After";
        }
      }), null);
      insert(_el$22, createComponent(Button, {
        variant: "primary",
        size: "sm",
        get disabled() {
          return studio.busy() || !s()?.beforeCaptured || !s()?.afterCaptured;
        },
        onClick: () => void studio.exportArtifact("comparison-png"),
        children: "Export Wipe PNG"
      }), null);
      insert(_el$, createComponent(Show, {
        get when() {
          return memo(() => s()?.status === "COMPLETED")() && s()?.artifact;
        },
        get children() {
          var _el$23 = _tmpl$2(), _el$24 = _el$23.firstChild, _el$25 = _el$24.nextSibling;
          insert(_el$25, () => s().artifact.filePath);
          return _el$23;
        }
      }), _el$26);
      insert(_el$27, createComponent(Show, {
        get when() {
          return s()?.status === "RECORDING";
        },
        get fallback() {
          return createComponent(Button, {
            variant: "primary",
            size: "sm",
            get disabled() {
              return studio.busy();
            },
            onClick: () => void studio.startRecording(),
            children: "Start Motion Capture"
          });
        },
        get children() {
          return createComponent(Button, {
            variant: "primary",
            size: "sm",
            get disabled() {
              return studio.busy();
            },
            onClick: () => void studio.exportArtifact("gif"),
            get children() {
              return ["Stop & Export GIF (", memo(() => s()?.frame ?? 0), "f)"];
            }
          });
        }
      }), null);
      insert(_el$27, createComponent(Show, {
        get when() {
          return s()?.status === "RECORDING";
        },
        get children() {
          return createComponent(Button, {
            variant: "secondary",
            size: "sm",
            get disabled() {
              return studio.busy();
            },
            onClick: () => void studio.exportArtifact("tape-json"),
            children: "Save Action Tape"
          });
        }
      }), null);
      insert(_el$28, createComponent(Button, {
        variant: "outline",
        size: "sm",
        onClick: () => void studio.reset(),
        children: "Reset"
      }), null);
      insert(_el$28, createComponent(Button, {
        variant: "secondary",
        size: "sm",
        get onClick() {
          return props.onClose;
        },
        children: "Close"
      }), null);
      createRenderEffect((_p$) => {
        var _v$ = `px-3 py-1 rounded-lg type-telemetry cursor-pointer transition-colors ${s()?.config.aspectRatio === "16:9" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-600 hover:text-neutral-900"}`, _v$2 = `px-3 py-1 rounded-lg type-telemetry cursor-pointer transition-colors ${s()?.config.aspectRatio === "9:16" ? "bg-white text-neutral-900 shadow-sm" : "text-neutral-600 hover:text-neutral-900"}`;
        _v$ !== _p$.e && className(_el$12, _p$.e = _v$);
        _v$2 !== _p$.t && className(_el$13, _p$.t = _v$2);
        return _p$;
      }, {
        e: void 0,
        t: void 0
      });
      createRenderEffect(() => _el$21.value = s()?.wipeRatio ?? 0.5);
      return _el$;
    }
  });
}
delegateEvents(["click", "input"]);
export {
  DirectorStudioModal as default
};
