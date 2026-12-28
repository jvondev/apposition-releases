import { G as effect, H as addEvent, K as insert, L as layoutStore, U as className, W as delegateEvents, X as setAttribute, Y as ref, ft as onSettled, n as ModalShell, nt as heldRead, q as memo, st as createComponent, t as sendUserFeedback, tt as template, ut as createSignal } from "./index-BSpGJaQW.js";
// src/renderer/src/utils/compressScreenshot.ts
async function compressScreenshot(fileOrBlob, maxDimension = 1280, targetMaxBytes = 102400, initialQuality = .82) {
	const objectUrl = URL.createObjectURL(fileOrBlob);
	try {
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("Failed to load image for compression"));
			el.src = objectUrl;
		});
		let { width, height } = img;
		if (width > maxDimension || height > maxDimension) {
			if (width >= height) {
				height = Math.round(height * maxDimension / width);
				width = maxDimension;
			} else {
				width = Math.round(width * maxDimension / height);
				height = maxDimension;
			}
		}
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Could not acquire canvas 2D context");
		ctx.drawImage(img, 0, 0, width, height);
		let format = "image/webp";
		let quality = initialQuality;
		let dataUrl = canvas.toDataURL(format, quality);
		if (!dataUrl.startsWith("data:image/webp")) {
			format = "image/jpeg";
			dataUrl = canvas.toDataURL(format, quality);
		}
		let approxBytes = Math.round((dataUrl.length - 22) * .75);
		while (approxBytes > targetMaxBytes && quality > .3) {
			quality -= .15;
			dataUrl = canvas.toDataURL(format, quality);
			approxBytes = Math.round((dataUrl.length - 22) * .75);
		}
		return {
			dataUrl,
			sizeBytes: approxBytes,
			width,
			height,
			format
		};
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
// src/renderer/src/features/modals/feedback/FeedbackCategoryPicker.tsx
var _tmpl$$2 = /* @__PURE__ */ template(`<div class="flex gap-2">`);
var _tmpl$2$2 = /* @__PURE__ */ template(`<button type=button>`);
var CATEGORIES = [
	{
		id: "bug",
		label: "Bug Report"
	},
	{
		id: "feature",
		label: "Feature Idea"
	},
	{
		id: "general",
		label: "General"
	}
];
function FeedbackCategoryPicker(props) {
	var _el$ = _tmpl$$2();
	insert(_el$, () => {
		return CATEGORIES.map((cat) => (() => {
			var _el$2 = _tmpl$2$2();
			_el$2._$$click = () => props.onSelect(cat.id);
			insert(_el$2, () => {
				return cat.label;
			});
			effect(() => `type-caption px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${props.selected === cat.id ? "bg-surface-elevated text-content-primary border-line-strong font-semibold shadow-double-bezel-flat" : "bg-surface-panel text-content-secondary border-line-subtle hover:bg-surface-hover hover:text-content-primary"}`, (_v$, _$p) => {
				className(_el$2, _v$, _$p);
			});
			return _el$2;
		})());
	});
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/modals/feedback/FeedbackAttachmentPill.tsx
var _tmpl$$1 = /* @__PURE__ */ template(`<div class="flex items-center justify-between"><!><!>`);
var _tmpl$2$1 = /* @__PURE__ */ template(`<button type=button class="type-caption flex items-center gap-1.5 text-content-muted hover:text-content-primary transition-colors cursor-pointer"><svg width=14 height=14 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2><rect x=3 y=3 width=18 height=18 rx=2 ry=2></rect><circle cx=8.5 cy=8.5 r=1.5></circle><polyline points="21 15 16 10 5 21"></polyline></svg>Attach screenshot (WebP auto-compressed)`);
var _tmpl$3$1 = /* @__PURE__ */ template(`<div class="flex items-center gap-2 bg-surface-panel border border-line-default rounded-lg px-2.5 py-1"><span class="type-telemetry text-content-secondary">Screenshot (<!> KB)</span><button type=button class="text-content-muted hover:text-content-primary cursor-pointer"aria-label="Remove screenshot"><svg width=12 height=12 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2><path d="M18 6L6 18M6 6l12 12">`);
function FeedbackAttachmentPill(props) {
	var _el$ = _tmpl$$1();
	var _el$2 = _el$.firstChild;
	var _el$3 = _el$2.nextSibling;
	insert(_el$, (() => {
		var _c$ = memo(() => {
			return !props.screenshot;
		});
		return () => {
			return _c$() ? (() => {
				var _el$4 = _tmpl$2$1();
				addEvent(_el$4, "click", props.onAttachClick, true);
				return _el$4;
			})() : void 0;
		};
	})(), _el$2);
	insert(_el$, (() => {
		var _c$2 = memo(() => {
			return !!props.screenshot;
		});
		return () => {
			return _c$2() ? (() => {
				var _el$5 = _tmpl$3$1();
				var _el$6 = _el$5.firstChild;
				var _el$8 = _el$6.firstChild.nextSibling;
				var _el$10 = _el$6.nextSibling;
				insert(_el$6, () => {
					return (props.screenshot.sizeBytes / 1024).toFixed(1);
				}, _el$8);
				addEvent(_el$10, "click", props.onRemove, true);
				return _el$5;
			})() : void 0;
		};
	})(), _el$3);
	return _el$;
}
delegateEvents(["click"]);
// src/renderer/src/features/modals/FeedbackModal.tsx
var _tmpl$ = /* @__PURE__ */ template(`<div class="p-6 flex flex-col gap-4"><div class="flex items-start justify-between"><div><h2 class="type-title text-content-primary">Share Feedback</h2><p class="type-caption text-content-secondary mt-0.5">Send a bug report or suggest an improvement directly to our team.</p></div><button class="text-content-muted hover:text-content-primary p-1 rounded-lg transition-colors cursor-pointer"aria-label=Close><svg width=16 height=16 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2><path d="M18 6L6 18M6 6l12 12"></path></svg></button></div><!><!>`);
var _tmpl$2 = /* @__PURE__ */ template(`<div class="py-8 flex flex-col items-center justify-center text-center gap-3 animate-in fade-in duration-200"><div class="w-10 h-10 rounded-full bg-surface-panel border border-line-default flex items-center justify-center text-content-primary"><svg width=20 height=20 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2.5><polyline points="20 6 9 17 4 12"></polyline></svg></div><div class="type-title text-content-primary">Feedback Sent</div><p class="type-caption text-content-secondary max-w-xs">Thank you for helping us polish Apposition. We receive your note directly.`);
var _tmpl$3 = /* @__PURE__ */ template(`<form class="flex flex-col gap-3.5"><textarea rows=4 placeholder="What happened or what would you like to see?"required class="w-full type-body p-3 bg-surface-panel border border-line-default rounded-xl focus:bg-surface-elevated focus:border-line-strong focus:outline-none transition-colors resize-none placeholder:text-content-muted text-content-primary"></textarea><input type=email placeholder="Your email (optional, for follow-up)"class="w-full type-ui px-3 py-2 bg-surface-panel border border-line-default rounded-xl focus:bg-surface-elevated focus:border-line-strong focus:outline-none transition-colors placeholder:text-content-muted text-content-primary"><input type=file accept=image/* class=hidden><!><div class="flex items-center justify-end gap-2 pt-2 border-t border-line-subtle"><button type=button class="type-ui px-4 py-2 text-content-secondary hover:text-content-primary transition-colors cursor-pointer">Cancel</button><button type=submit class="type-ui px-4 py-2 bg-surface-panel hover:bg-surface-hover text-content-primary rounded-xl border border-line-default disabled:opacity-50 transition-all shadow-double-bezel-flat active:scale-[0.98] cursor-pointer font-medium">`);
var _tmpl$4 = /* @__PURE__ */ template(`<div class="type-caption text-content-secondary bg-surface-panel border border-line-default rounded-lg p-2.5">`);
function FeedbackModal(props) {
	const [category, setCategory] = createSignal("bug");
	const [message, setMessage] = createSignal("");
	const [email, setEmail] = createSignal("");
	const [screenshot, setScreenshot] = createSignal(null);
	const [isSubmitting, setIsSubmitting] = createSignal(false);
	const [isSuccess, setIsSuccess] = createSignal(false);
	const [errorMessage, setErrorMessage] = createSignal(null);
	let fileInputRef;
	onSettled(() => {
		const customerEmail = layoutStore.licenseState?.customer?.email;
		if (customerEmail) setEmail(customerEmail);
	});
	const handleFileChange = async (e) => {
		const target = e.target;
		const file = target.files?.[0];
		if (!file) return;
		try {
			setErrorMessage(null);
			const compressed = await compressScreenshot(file);
			setScreenshot(compressed);
		} catch {
			setErrorMessage("Could not process screenshot. Please choose an image file.");
		} finally {
			target.value = "";
		}
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		const msg = message().trim();
		if (!msg) {
			setErrorMessage("Please enter a message before sending.");
			return;
		}
		setIsSubmitting(true);
		setErrorMessage(null);
		const res = await sendUserFeedback({
			message: msg,
			email: email().trim() || void 0,
			category: category(),
			screenshotDataUrl: screenshot()?.dataUrl,
			metadata: {
				platform: navigator.platform || "desktop",
				userAgent: navigator.userAgent,
				screenWidth: window.innerWidth,
				screenHeight: window.innerHeight
			}
		});
		setIsSubmitting(false);
		if (res.success) {
			setIsSuccess(true);
			setTimeout(() => {
				props.onClose();
				setIsSuccess(false);
				setMessage("");
				setScreenshot(null);
			}, 2e3);
		} else setErrorMessage(res.error || "Failed to send feedback. Please try again.");
	};
	return createComponent(ModalShell, {
		get isOpen() {
			return props.isOpen;
		},
		get onClose() {
			return props.onClose;
		},
		maxWidthClass: "max-w-lg",
		get children() {
			var _el$ = _tmpl$();
			var _el$2 = _el$.firstChild;
			var _el$4 = _el$2.firstChild.nextSibling;
			var _el$5 = _el$2.nextSibling;
			var _el$6 = _el$5.nextSibling;
			addEvent(_el$4, "click", props.onClose, true);
			insert(_el$, (() => {
				var _c$ = memo(() => {
					return !!isSuccess();
				});
				return () => {
					return _c$() ? _tmpl$2() : void 0;
				};
			})(), _el$5);
			insert(_el$, (() => {
				var _c$2 = memo(() => {
					return !isSuccess();
				});
				return () => {
					return _c$2() ? (() => {
						var _el$8 = _tmpl$3();
						var _el$9 = _el$8.firstChild;
						var _el$10 = _el$9.nextSibling;
						var _el$11 = _el$10.nextSibling;
						var _el$12 = _el$11.nextSibling;
						var _el$13 = _el$12.nextSibling;
						var _el$14 = _el$13.firstChild;
						var _el$15 = _el$14.nextSibling;
						_el$8.addEventListener("submit", handleSubmit);
						insert(_el$8, createComponent(FeedbackCategoryPicker, {
							get selected() {
								return category();
							},
							onSelect: setCategory
						}), _el$9);
						_el$9._$$input = (e) => setMessage(e.currentTarget.value);
						_el$10._$$input = (e) => setEmail(e.currentTarget.value);
						_el$11.addEventListener("change", handleFileChange);
						var _ref$ = fileInputRef;
						typeof _ref$ === "function" || Array.isArray(_ref$) ? ref(() => {
							return _ref$;
						}, _el$11) : fileInputRef = _el$11;
						insert(_el$8, createComponent(FeedbackAttachmentPill, {
							get screenshot() {
								return screenshot();
							},
							onAttachClick: () => fileInputRef?.click(),
							onRemove: () => setScreenshot(null)
						}), _el$12);
						insert(_el$8, (() => {
							var _c$3 = memo(() => {
								return !!errorMessage();
							});
							return () => {
								return _c$3() ? (() => {
									var _el$16 = _tmpl$4();
									insert(_el$16, errorMessage);
									return _el$16;
								})() : void 0;
							};
						})(), _el$13);
						addEvent(_el$14, "click", props.onClose, true);
						insert(_el$15, () => {
							return isSubmitting() ? "Sending..." : "Send Feedback";
						});
						effect(() => {
							return {
								e: message(),
								t: email(),
								a: isSubmitting(),
								o: heldRead()
							};
						}, ({ e, t, a, o }, _p$) => {
							(e !== _p$?.e || !o) && (_el$9.value = e ?? "");
							(t !== _p$?.t || !o) && (_el$10.value = t ?? "");
							a !== _p$?.a && setAttribute(_el$15, "disabled", a);
						});
						return _el$8;
					})() : void 0;
				};
			})(), _el$6);
			return _el$;
		}
	});
}
delegateEvents(["click", "input"]);
export { FeedbackModal as default };
