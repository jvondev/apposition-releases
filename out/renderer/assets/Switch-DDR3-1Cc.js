import { G as effect, K as insert, U as className, nt as heldRead, q as memo, tt as template } from "./index-BSpGJaQW.js";
// packages/ui/src/Switch.tsx
var _tmpl$ = /* @__PURE__ */ template(`<label><div class=relative><input type=checkbox class=sr-only><div></div><div>`);
var _tmpl$2 = /* @__PURE__ */ template(`<span class="type-ui text-content-secondary">`);
function Switch(props) {
	var _el$ = _tmpl$();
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
				var _el$6 = _tmpl$2();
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
export { Switch as t };
