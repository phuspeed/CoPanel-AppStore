var Ot = Object.defineProperty;
var Ft = (e, t, r) => t in e ? Ot(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var D = (e, t, r) => Ft(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as o, jsxs as h, Fragment as Bt } from "react/jsx-runtime";
import { createContext as ct, useContext as dt, useState as x, useEffect as J, useRef as Ht, useLayoutEffect as Wt, useMemo as Gt, useCallback as $t } from "react";
import { useOutletContext as Ut, useSearchParams as Vt } from "react-router-dom";
import * as _ from "lucide-react";
import { createPortal as qt } from "react-dom";
const Jt = ct(null);
function Xt() {
  return dt(Jt);
}
const Qt = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Le() {
  const e = Xt(), t = Ut();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : Qt);
}
const Kt = ct(null);
function ut() {
  return dt(Kt);
}
function Ie() {
  return ut()?.isWindowed === !0;
}
function ht(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (r = ht(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Yt() {
  for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = ht(e)) && (n && (n += " "), n += t);
  return n;
}
const je = "-", Zt = (e) => {
  const t = tr(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (l) => {
      const c = l.split(je);
      return c[0] === "" && c.length !== 1 && c.shift(), pt(c, t) || er(l);
    },
    getConflictingClassGroupIds: (l, c) => {
      const p = r[l] || [];
      return c && n[l] ? [...p, ...n[l]] : p;
    }
  };
}, pt = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), i = n ? pt(e.slice(1), n) : void 0;
  if (i)
    return i;
  if (t.validators.length === 0)
    return;
  const a = e.join(je);
  return t.validators.find(({
    validator: l
  }) => l(a))?.classGroupId;
}, nt = /^\[(.+)\]$/, er = (e) => {
  if (nt.test(e)) {
    const t = nt.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, tr = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return nr(Object.entries(e.classGroups), r).forEach(([a, l]) => {
    Ee(l, n, a, t);
  }), n;
}, Ee = (e, t, r, n) => {
  e.forEach((i) => {
    if (typeof i == "string") {
      const a = i === "" ? t : ot(t, i);
      a.classGroupId = r;
      return;
    }
    if (typeof i == "function") {
      if (rr(i)) {
        Ee(i(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: i,
        classGroupId: r
      });
      return;
    }
    Object.entries(i).forEach(([a, l]) => {
      Ee(l, ot(t, a), r, n);
    });
  });
}, ot = (e, t) => {
  let r = e;
  return t.split(je).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, rr = (e) => e.isThemeGetter, nr = (e, t) => t ? e.map(([r, n]) => {
  const i = n.map((a) => typeof a == "string" ? t + a : typeof a == "object" ? Object.fromEntries(Object.entries(a).map(([l, c]) => [t + l, c])) : a);
  return [r, i];
}) : e, or = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const i = (a, l) => {
    r.set(a, l), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(a) {
      let l = r.get(a);
      if (l !== void 0)
        return l;
      if ((l = n.get(a)) !== void 0)
        return i(a, l), l;
    },
    set(a, l) {
      r.has(a) ? r.set(a, l) : i(a, l);
    }
  };
}, mt = "!", sr = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, i = t[0], a = t.length, l = (c) => {
    const p = [];
    let f = 0, w = 0, v;
    for (let C = 0; C < c.length; C++) {
      let P = c[C];
      if (f === 0) {
        if (P === i && (n || c.slice(C, C + a) === t)) {
          p.push(c.slice(w, C)), w = C + a;
          continue;
        }
        if (P === "/") {
          v = C;
          continue;
        }
      }
      P === "[" ? f++ : P === "]" && f--;
    }
    const b = p.length === 0 ? c : c.substring(w), E = b.startsWith(mt), M = E ? b.substring(1) : b, N = v && v > w ? v - w : void 0;
    return {
      modifiers: p,
      hasImportantModifier: E,
      baseClassName: M,
      maybePostfixModifierPosition: N
    };
  };
  return r ? (c) => r({
    className: c,
    parseClassName: l
  }) : l;
}, ar = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
}, lr = (e) => ({
  cache: or(e.cacheSize),
  parseClassName: sr(e),
  ...Zt(e)
}), ir = /\s+/, cr = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: i
  } = t, a = [], l = e.trim().split(ir);
  let c = "";
  for (let p = l.length - 1; p >= 0; p -= 1) {
    const f = l[p], {
      modifiers: w,
      hasImportantModifier: v,
      baseClassName: b,
      maybePostfixModifierPosition: E
    } = r(f);
    let M = !!E, N = n(M ? b.substring(0, E) : b);
    if (!N) {
      if (!M) {
        c = f + (c.length > 0 ? " " + c : c);
        continue;
      }
      if (N = n(b), !N) {
        c = f + (c.length > 0 ? " " + c : c);
        continue;
      }
      M = !1;
    }
    const C = ar(w).join(":"), P = v ? C + mt : C, R = P + N;
    if (a.includes(R))
      continue;
    a.push(R);
    const H = i(N, M);
    for (let L = 0; L < H.length; ++L) {
      const X = H[L];
      a.push(P + X);
    }
    c = f + (c.length > 0 ? " " + c : c);
  }
  return c;
};
function dr() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = ft(t)) && (n && (n += " "), n += r);
  return n;
}
const ft = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = ft(e[n])) && (r && (r += " "), r += t);
  return r;
};
function ur(e, ...t) {
  let r, n, i, a = l;
  function l(p) {
    const f = t.reduce((w, v) => v(w), e());
    return r = lr(f), n = r.cache.get, i = r.cache.set, a = c, c(p);
  }
  function c(p) {
    const f = n(p);
    if (f)
      return f;
    const w = cr(p, r);
    return i(p, w), w;
  }
  return function() {
    return a(dr.apply(null, arguments));
  };
}
const S = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, bt = /^\[(?:([a-z-]+):)?(.+)\]$/i, hr = /^\d+\/\d+$/, pr = /* @__PURE__ */ new Set(["px", "full", "screen"]), mr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, fr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, br = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, gr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, yr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, B = (e) => se(e) || pr.has(e) || hr.test(e), U = (e) => ae(e, "length", Tr), se = (e) => !!e && !Number.isNaN(Number(e)), _e = (e) => ae(e, "number", se), ce = (e) => !!e && Number.isInteger(Number(e)), xr = (e) => e.endsWith("%") && se(e.slice(0, -1)), m = (e) => bt.test(e), V = (e) => mr.test(e), vr = /* @__PURE__ */ new Set(["length", "size", "percentage"]), wr = (e) => ae(e, vr, gt), kr = (e) => ae(e, "position", gt), Nr = /* @__PURE__ */ new Set(["image", "url"]), Cr = (e) => ae(e, Nr, _r), Sr = (e) => ae(e, "", Pr), de = () => !0, ae = (e, t, r) => {
  const n = bt.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, Tr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  fr.test(e) && !br.test(e)
), gt = () => !1, Pr = (e) => gr.test(e), _r = (e) => yr.test(e), Rr = () => {
  const e = S("colors"), t = S("spacing"), r = S("blur"), n = S("brightness"), i = S("borderColor"), a = S("borderRadius"), l = S("borderSpacing"), c = S("borderWidth"), p = S("contrast"), f = S("grayscale"), w = S("hueRotate"), v = S("invert"), b = S("gap"), E = S("gradientColorStops"), M = S("gradientColorStopPositions"), N = S("inset"), C = S("margin"), P = S("opacity"), R = S("padding"), H = S("saturate"), L = S("scale"), X = S("sepia"), he = S("skew"), pe = S("space"), me = S("translate"), j = () => ["auto", "contain", "none"], Z = () => ["auto", "hidden", "clip", "visible", "scroll"], O = () => ["auto", m, t], k = () => [m, t], ee = () => ["", B, U], te = () => ["auto", se, m], re = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], W = () => ["solid", "dashed", "dotted", "double", "none"], Q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], K = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], F = () => ["", "0", m], le = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], g = () => [se, m];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [de],
      spacing: [B, U],
      blur: ["none", "", V, m],
      brightness: g(),
      borderColor: [e],
      borderRadius: ["none", "", "full", V, m],
      borderSpacing: k(),
      borderWidth: ee(),
      contrast: g(),
      grayscale: F(),
      hueRotate: g(),
      invert: F(),
      gap: k(),
      gradientColorStops: [e],
      gradientColorStopPositions: [xr, U],
      inset: O(),
      margin: O(),
      opacity: g(),
      padding: k(),
      saturate: g(),
      scale: g(),
      sepia: F(),
      skew: g(),
      space: k(),
      translate: k()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", m]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [V]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": le()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": le()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: [...re(), m]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: Z()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": Z()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": Z()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: j()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": j()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": j()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: [N]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [N]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [N]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [N]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [N]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [N]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [N]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [N]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [N]
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: ["auto", ce, m]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: O()
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["wrap", "wrap-reverse", "nowrap"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: ["1", "auto", "initial", "none", m]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: F()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: F()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", ce, m]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [de]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", ce, m]
        }, m]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": te()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": te()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [de]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [ce, m]
        }, m]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": te()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": te()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": ["auto", "min", "max", "fr", m]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", m]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [b]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [b]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [b]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...K()]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": ["start", "end", "center", "stretch"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", "start", "end", "center", "stretch"]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...K(), "baseline"]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", "start", "end", "center", "stretch", "baseline"]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": [...K(), "baseline"]
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": ["start", "end", "center", "baseline", "stretch"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", "start", "end", "center", "stretch"]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: [R]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [R]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [R]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [R]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [R]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [R]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [R]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [R]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [R]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [C]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [C]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [C]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [C]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [C]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [C]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [C]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [C]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [C]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [pe]
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/space
       */
      "space-y": [{
        "space-y": [pe]
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/space
       */
      "space-y-reverse": ["space-y-reverse"],
      // Sizing
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", m, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [m, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [m, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [V]
        }, V]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [m, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [m, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [m, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [m, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", V, U]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", _e]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [de]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", m]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", se, _e]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", B, m]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", m]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", m]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: [e]
      }],
      /**
       * Placeholder Opacity
       * @see https://tailwindcss.com/docs/placeholder-opacity
       */
      "placeholder-opacity": [{
        "placeholder-opacity": [P]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: [e]
      }],
      /**
       * Text Opacity
       * @see https://tailwindcss.com/docs/text-opacity
       */
      "text-opacity": [{
        "text-opacity": [P]
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...W(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", B, U]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", B, m]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: [e]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: k()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", m]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", m]
      }],
      // Backgrounds
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Opacity
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/background-opacity
       */
      "bg-opacity": [{
        "bg-opacity": [P]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: [...re(), kr]
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ["no-repeat", {
          repeat: ["", "x", "y", "round", "space"]
        }]
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: ["auto", "cover", "contain", wr]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Cr]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: [e]
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: [M]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [M]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [M]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [E]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [E]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [E]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [a]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [a]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [a]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [a]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [a]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [a]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [a]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [a]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [a]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [a]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [a]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [a]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [a]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [a]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [a]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [c]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [c]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [c]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [c]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [c]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [c]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [c]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [c]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [c]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [P]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...W(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [c]
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y": [{
        "divide-y": [c]
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Divide Opacity
       * @see https://tailwindcss.com/docs/divide-opacity
       */
      "divide-opacity": [{
        "divide-opacity": [P]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: W()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [i]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [i]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [i]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [i]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [i]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [i]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [i]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [i]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [i]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [i]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...W()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [B, m]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [B, U]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: [e]
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w": [{
        ring: ee()
      }],
      /**
       * Ring Width Inset
       * @see https://tailwindcss.com/docs/ring-width
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/ring-color
       */
      "ring-color": [{
        ring: [e]
      }],
      /**
       * Ring Opacity
       * @see https://tailwindcss.com/docs/ring-opacity
       */
      "ring-opacity": [{
        "ring-opacity": [P]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [B, U]
      }],
      /**
       * Ring Offset Color
       * @see https://tailwindcss.com/docs/ring-offset-color
       */
      "ring-offset-color": [{
        "ring-offset": [e]
      }],
      // Effects
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: ["", "inner", "none", V, Sr]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [de]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [P]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...Q(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Q()
      }],
      // Filters
      /**
       * Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: ["", "none"]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: [r]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [n]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [p]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", V, m]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [f]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [w]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [v]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [H]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [X]
      }],
      /**
       * Backdrop Filter
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": ["", "none"]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": [r]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [n]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [p]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [f]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [w]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [v]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [P]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [H]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [X]
      }],
      // Tables
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": [l]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [l]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [l]
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // Transitions and Animation
      /**
       * Tranisition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", m]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: g()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", m]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: g()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", m]
      }],
      // Transforms
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: ["", "gpu", "none"]
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: [L]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [L]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [L]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [ce, m]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [me]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [me]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [he]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [he]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", m]
      }],
      // Interactivity
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: ["auto", e]
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", m]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: [e]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["none", "auto"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "y", "x", ""]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": k()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": k()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": k()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": k()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": k()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": k()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": k()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": k()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": k()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": k()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": k()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": k()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": k()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": k()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": k()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": k()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": k()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": k()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", m]
      }],
      // SVG
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: [e, "none"]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [B, U, _e]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: [e, "none"]
      }],
      // Accessibility
      /**
       * Screen Readers
       * @see https://tailwindcss.com/docs/screen-readers
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    }
  };
}, Er = /* @__PURE__ */ ur(Rr);
function u(...e) {
  return Er(Yt(e));
}
const Mr = "copanel_mobile_desktop_site";
function Dr() {
  try {
    return localStorage.getItem(Mr) === "1";
  } catch {
    return !1;
  }
}
function Me(e = window.innerWidth) {
  return Dr() || e >= 1024;
}
function Ar({ children: e, className: t, constrained: r = !1 }) {
  const { theme: n } = Le(), i = Ie(), a = n === "dark", l = !i && !Me();
  return /* @__PURE__ */ o(
    "div",
    {
      className: u(
        "flex flex-col transition-colors duration-200",
        i ? "h-full min-h-0" : l ? "min-h-0" : "min-h-screen",
        a ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !i && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
function zr({
  isDark: e,
  sidebar: t,
  children: r,
  mobileTitle: n,
  className: i
}) {
  const a = Ie(), [l, c] = x(!1), [p, f] = x(() => Me());
  J(() => {
    const b = () => f(Me());
    return window.addEventListener("resize", b), () => window.removeEventListener("resize", b);
  }, []);
  const w = !a && !p;
  J(() => {
    p && c(!1);
  }, [p]);
  const v = () => c(!1);
  return w ? /* @__PURE__ */ h("div", { className: u("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", i), children: [
    /* @__PURE__ */ h(
      "div",
      {
        className: u(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              onClick: () => c(!0),
              className: u(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ o(_.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          n ? /* @__PURE__ */ o("span", { className: u("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: n }) : null
        ]
      }
    ),
    l ? /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: v
      }
    ) : null,
    /* @__PURE__ */ o(
      "div",
      {
        className: u(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          l ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: v,
        children: t
      }
    ),
    /* @__PURE__ */ o("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] }) : /* @__PURE__ */ h("div", { className: u("flex h-full min-h-0 flex-1 overflow-hidden", i), children: [
    t,
    /* @__PURE__ */ o("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] });
}
const Lr = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function Ir({
  open: e,
  onClose: t,
  children: r,
  title: n,
  className: i,
  maxWidth: a = "lg",
  closeOnBackdropClick: l = !0
}) {
  const { theme: c } = Le(), p = c === "dark", f = ut(), w = Ht(null), [v, b] = x(null);
  Wt(() => {
    if (f?.isWindowed) return;
    const R = w.current?.closest(".module-window-viewport");
    b(R instanceof HTMLElement ? R : null);
  }, [f?.isWindowed, e]);
  const E = /* @__PURE__ */ o("span", { ref: w, hidden: !0, "aria-hidden": "true" });
  if (!e) return E;
  const M = !!(f?.isWindowed || v), N = /* @__PURE__ */ o(
    "div",
    {
      className: u(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        M ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: l ? t : void 0,
      children: /* @__PURE__ */ h(
        "div",
        {
          className: u(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            Lr[a],
            p ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            i
          ),
          onClick: (R) => R.stopPropagation(),
          children: [
            n && /* @__PURE__ */ h(
              "div",
              {
                className: u(
                  "flex items-center justify-between border-b px-4 py-3",
                  p ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ o("h3", { className: "text-sm font-bold", children: n }),
                  /* @__PURE__ */ o("button", { type: "button", onClick: t, className: "rounded-lg p-1 hover:bg-slate-800/50", "aria-label": "Close", children: /* @__PURE__ */ o(_.X, { className: "h-4 w-4" }) })
                ]
              }
            ),
            r
          ]
        }
      )
    }
  ), C = (f?.isWindowed ? f.viewportRef.current : null) || v || document.body, P = qt(N, C);
  return /* @__PURE__ */ h(Bt, { children: [
    E,
    P
  ] });
}
const yt = {
  blue: {
    border: { dark: "border-blue-500", light: "border-blue-600" },
    icon: "text-blue-500",
    badgeActive: {
      dark: "bg-blue-500/25 text-blue-200",
      light: "bg-blue-100 text-blue-700"
    },
    softBg: {
      dark: "bg-blue-500/15",
      light: "bg-blue-50"
    }
  },
  cyan: {
    border: { dark: "border-cyan-500", light: "border-cyan-600" },
    icon: "text-cyan-500",
    badgeActive: {
      dark: "bg-cyan-500/25 text-cyan-200",
      light: "bg-cyan-100 text-cyan-700"
    },
    softBg: {
      dark: "bg-cyan-500/15",
      light: "bg-cyan-50"
    }
  },
  teal: {
    border: { dark: "border-teal-500", light: "border-teal-600" },
    icon: "text-teal-500",
    badgeActive: {
      dark: "bg-teal-500/25 text-teal-200",
      light: "bg-teal-100 text-teal-700"
    },
    softBg: {
      dark: "bg-teal-500/15",
      light: "bg-teal-50"
    }
  },
  sky: {
    border: { dark: "border-sky-500", light: "border-sky-600" },
    icon: "text-sky-500",
    badgeActive: {
      dark: "bg-sky-500/25 text-sky-200",
      light: "bg-sky-100 text-sky-700"
    },
    softBg: {
      dark: "bg-sky-500/15",
      light: "bg-sky-50"
    }
  }
};
function jr(e, t = "md") {
  return u(
    "flex h-full shrink-0 flex-col border-r",
    t === "sm" ? "w-[200px]" : "w-[220px]",
    e ? "border-slate-800 bg-slate-950/95" : "border-slate-200 bg-[#f4f6f8]"
  );
}
function Or(e) {
  return u("border-b px-4 py-3.5", e ? "border-slate-800" : "border-slate-200");
}
function Fr(e) {
  return u(
    "flex h-9 w-9 items-center justify-center rounded-lg",
    e ? "bg-slate-800" : "border border-slate-200 bg-white shadow-sm"
  );
}
function Br(e) {
  return u("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900");
}
function Hr(e) {
  return u("line-clamp-2 text-[0.6875rem] leading-snug", "text-slate-500");
}
function Wr() {
  return "flex-1 space-y-0.5 overflow-y-auto p-2";
}
function Gr(e, t, r = "blue") {
  const n = yt[r];
  return u(
    "flex w-full items-center gap-2.5 rounded-md border-l-2 py-2.5 pl-[10px] pr-3 text-left text-sm transition-colors",
    t ? e ? u(n.border.dark, "bg-slate-800/90 text-white") : u(n.border.light, "bg-white text-slate-900 shadow-sm") : e ? "border-transparent text-slate-300 hover:bg-slate-900/70" : "border-transparent text-slate-700 hover:bg-white/90"
  );
}
function $r(e, t, r = "blue") {
  return u("h-4 w-4 shrink-0", t ? yt[r].icon : e ? "text-slate-500" : "text-slate-400");
}
class st extends Error {
  constructor(r, n, i, a) {
    super(n);
    D(this, "code");
    D(this, "status");
    D(this, "details");
    this.code = r, this.status = i, this.details = a;
  }
}
async function z(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, n = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (n.Authorization = `Bearer ${r}`);
  const i = {
    method: t.method || "GET",
    headers: n,
    signal: t.signal
  };
  t.body !== void 0 && (i.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const a = await fetch(e, i);
  let l = null;
  const c = await a.text();
  if (c)
    try {
      l = JSON.parse(c);
    } catch {
      l = c;
    }
  if (t.raw)
    return l;
  if (!a.ok) {
    const p = l && typeof l == "object" && l.error ? l.error : { code: `HTTP_${a.status}`, message: typeof l == "string" ? l : l?.detail || a.statusText };
    throw new st(p.code || `HTTP_${a.status}`, p.message || "Request failed", a.status, p.details);
  }
  if (l && typeof l == "object" && "status" in l) {
    if (l.status === "success")
      return l.data !== void 0 ? l.data : l;
    if (l.status === "error" && l.error)
      throw new st(l.error.code, l.error.message, a.status, l.error.details);
  }
  return l;
}
const xt = "copanel-session-expired", Ur = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Vr(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function qr(e) {
  if (!e) return !1;
  for (const t of Ur)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Jr() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(xt));
}
function q() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Xr(e) {
  const t = {};
  e && new Headers(e).forEach((i, a) => {
    t[a] = i;
  });
  const r = q();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function vt(e, t = {}) {
  const r = Xr(t.headers);
  return fetch(e, { ...t, headers: r }).then((n) => (n.status === 401 && !qr(Vr(e)) && Jr(), n));
}
async function Qr() {
  if (!q()) return null;
  try {
    const e = await vt("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const Kr = "copanel-platform-sse-degraded", ue = 2e3, Yr = 6e4, Zr = 3;
async function en(e, t, r) {
  const n = e.getReader(), i = new TextDecoder();
  let a = "", l = "message", c = [];
  const p = () => {
    c.length && r(l, c.join(`
`)), l = "message", c = [];
  };
  try {
    for (; ; ) {
      if (t.aborted) {
        try {
          await n.cancel();
        } catch {
        }
        return;
      }
      const { done: f, value: w } = await n.read();
      if (f) {
        if (a += i.decode(), a) {
          const b = a;
          a = "", b === "" ? p() : b.startsWith("event:") ? l = b.slice(6).trim() : b.startsWith("data:") && c.push(b.slice(5).replace(/^ /, ""));
        }
        p();
        return;
      }
      a += i.decode(w, { stream: !0 });
      const v = a.split(/\r?\n/);
      a = v.pop() ?? "";
      for (const b of v) {
        if (b === "") {
          p();
          continue;
        }
        if (!b.startsWith(":")) {
          if (b.startsWith("event:")) {
            l = b.slice(6).trim();
            continue;
          }
          b.startsWith("data:") && c.push(b.slice(5).replace(/^ /, ""));
        }
      }
    }
  } finally {
    try {
      n.releaseLock();
    } catch {
    }
  }
}
class tn {
  constructor() {
    D(this, "abort", null);
    D(this, "handlers", /* @__PURE__ */ new Map());
    D(this, "retryDelay", ue);
    D(this, "retryTimer", null);
    D(this, "failureCount", 0);
    D(this, "connecting", !1);
    D(this, "streamOpen", !1);
    D(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    D(this, "gaveUp", !1);
  }
  on(t, r) {
    let n = this.handlers.get(t);
    return n || (n = /* @__PURE__ */ new Set(), this.handlers.set(t, n)), n.add(r), this.ensureConnected(), () => {
      n.delete(r), n.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, r) {
    const n = this.handlers.get(t);
    n && n.forEach((i) => {
      try {
        i(r);
      } catch (a) {
        console.error("event handler failed", t, a);
      }
    });
  }
  async buildUrl() {
    if (!q()) return null;
    const t = await Qr();
    return t ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: t
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || q() && (this.connecting = !0, this.buildUrl().then((t) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!t) {
          if (!q()) {
            this.stopForAuthFailure();
            return;
          }
          if (this.failureCount += 1, this.shouldGiveUp()) {
            this.stopForDegraded();
            return;
          }
          this.scheduleRetry();
          return;
        }
        this.openSource(t);
      }
    }).catch(() => {
      this.connecting = !1, this.scheduleRetry();
    }));
  }
  async openSource(t) {
    if (this.authFailed || this.gaveUp || this.streamOpen) return;
    const r = new AbortController();
    this.abort = r, this.streamOpen = !0;
    try {
      const n = await fetch(t, {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        credentials: "include",
        cache: "no-store",
        signal: r.signal
      });
      if (n.status === 401) {
        this.streamOpen = !1, this.abort = null, await this.handleStreamUnauthorized();
        return;
      }
      if (!n.ok || !n.body) {
        if (this.streamOpen = !1, this.abort = null, this.failureCount += 1, this.shouldGiveUp()) {
          this.stopForDegraded();
          return;
        }
        this.scheduleRetry();
        return;
      }
      if (this.failureCount = 0, this.retryDelay = ue, await en(n.body, r.signal, (i, a) => {
        this.onStreamMessage(), (i === "jobs" || i === "notifications") && this.parseAndEmit(i, a);
      }), this.streamOpen = !1, this.abort = null, r.signal.aborted || this.authFailed || this.gaveUp || this.handlers.size === 0) return;
      this.scheduleRetry();
    } catch {
      if (this.streamOpen = !1, this.abort = null, r.signal.aborted || this.authFailed || this.gaveUp) return;
      if (this.failureCount += 1, this.shouldGiveUp()) {
        this.stopForDegraded();
        return;
      }
      this.scheduleRetry();
    }
  }
  async handleStreamUnauthorized() {
    if (!q()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await vt("/api/auth/me")).status === 401 || !q()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Zr;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = ue;
  }
  parseAndEmit(t, r) {
    try {
      const n = JSON.parse(r);
      this.emit(t, n.payload || n);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const t = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Yr), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = ue);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Kr));
  }
  /** Close the stream and do not retry until reconnect() (called after login). */
  stop() {
    this.stopForAuthFailure();
  }
  /**
   * Drop the SSE connection and open a new one if handlers exist and a token
   * is present. Pass ``force`` after a fresh login so a previous give-up or
   * auth failure does not stick. Visibility changes do not force a retry
   * once the stream has been given up (polling stays in charge).
   */
  reconnect(t) {
    const r = t?.force === !0;
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = ue, this.handlers.size > 0 && q() && this.ensureConnected());
  }
}
const xe = new tn();
function rn(e) {
  xe.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || rn();
});
typeof window < "u" && window.addEventListener(xt, () => {
  xe.stop();
});
function wt(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (n) => {
      const i = typeof n == "function" ? n(t) : n;
      if (!i || Object.keys(i).length === 0) return;
      let a = !1;
      for (const l of Object.keys(i))
        if (t[l] !== i[l]) {
          a = !0;
          break;
        }
      a && (t = { ...t, ...i }, r.forEach((l) => l()));
    },
    subscribe: (n) => (r.add(n), () => r.delete(n))
  };
}
function nn(e, t) {
  const [r, n] = x(() => e.getState());
  return J(() => e.subscribe(() => n(e.getState())), [e]), t(r);
}
const ve = wt({ jobs: {}, order: [], lastFetch: 0 });
function on() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function at(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function ne(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = at(e[t], r);
  if (n) return n;
  const i = at(e[`${t}_i18n`], r);
  if (i) return i;
  const a = e[`${t}_${r}`];
  if (typeof a == "string" && a) return a;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const c = e[`${t}_vi`];
  if (typeof c == "string" && c) return c;
}
function De(e) {
  const t = on(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: ne(e, "title", t) || ne(r, "title", t) || e?.title || "",
    message: ne(e, "message", t) || ne(r, "message", t) || e?.message,
    error: ne(e, "error", t) || ne(r, "error", t) || e?.error || null
  };
}
function Ae(e) {
  const t = De(e);
  ve.setState((r) => {
    const n = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let i = r.order;
    return i.includes(t.id) || (i = [t.id, ...i].slice(0, 200)), { jobs: n, order: i };
  });
}
xe.on("jobs", (e) => {
  if (e?.job) {
    Ae(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = ve.getState().jobs[e.job_id];
    t && Ae({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const Re = {
  async refresh(e = 50) {
    const t = await z(`/api/platform/jobs?limit=${e}`), r = Array.isArray(t) ? t : [];
    ve.setState(() => {
      const n = {}, i = [];
      for (const a of r) {
        if (!a || typeof a != "object" || !a.id) continue;
        const l = De(a);
        n[l.id] = l, i.push(l.id);
      }
      return { jobs: n, order: i, lastFetch: Date.now() };
    });
  },
  async get(e) {
    const t = await z(`/api/platform/jobs/${e}`), r = De(t);
    return Ae(r), r;
  },
  async cancel(e) {
    return z(`/api/platform/jobs/${e}/cancel`, { method: "POST" });
  }
};
function sn(e) {
  return nn(ve, (t) => e ? t.jobs[e] : void 0);
}
const ze = wt({ inbox: [], unread: 0, toasts: [] }), an = 6e3;
function ln() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function lt(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function ye(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = lt(e[t], r);
  if (n) return n;
  const i = lt(e[`${t}_i18n`], r);
  if (i) return i;
  const a = e[`${t}_${r}`];
  if (typeof a == "string" && a) return a;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const c = e[`${t}_vi`];
  if (typeof c == "string" && c) return c;
}
function cn(e) {
  const t = ln(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, n = ye(e, "title", t) || ye(r, "title", t) || e?.title || "", i = ye(e, "body", t) || ye(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: n,
    body: i
  };
}
function dn(e) {
  ze.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    ze.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, an);
}
xe.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = cn(e.notification);
    dn({ ...t, ephemeral: !0 }), ze.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
const oe = ["mode", "target", "detect", "scope", "review", "done"], un = {
  mode: _.Layers,
  target: _.Server,
  detect: _.ShieldCheck,
  scope: _.FolderSync,
  review: _.ClipboardCheck,
  done: _.Flag
};
function kn() {
  const { theme: e, language: t } = Le(), r = e === "dark", n = t === "vi" ? "vi" : "en", i = Ie(), [a, l] = Vt(), [c, p] = x("mode"), [f, w] = x("clone"), [v, b] = x(""), [E, M] = x("22"), [N, C] = x("root"), [P, R] = x(""), [H, L] = x([]), [X, he] = x({}), [pe, me] = x("copanel"), [j, Z] = x("/opt/copanel"), [O, k] = x("/opt/copanel"), [ee, te] = x(!1), [re, W] = x(""), [Q, K] = x(!1), [F, le] = x(""), [g, we] = x(null), [ke, Oe] = x(!1), [Fe, Be] = x(!1), [He, We] = x(!1), [Ne, Ge] = x(!1), [$e, G] = x(null), [kt, ie] = x(!1), [fe, Ue] = x(!0), [Y, Ce] = x(a.get("job")), be = sn(Y), [Se, Ve] = x([]), [qe, Je] = x({}), d = Gt(() => bn[n], [n]), Nt = {
    mode: d.stepMode,
    target: d.stepTarget,
    detect: d.stepDetect,
    scope: d.stepScope,
    review: d.stepReview,
    done: d.stepDone
  }, Xe = {
    mode: { title: d.modeTitle, desc: d.modeDesc },
    target: { title: d.targetTitle, desc: d.targetDesc },
    detect: { title: d.detectTitle, desc: d.detectDesc },
    scope: { title: d.scopeTitle, desc: d.scopeDesc },
    review: { title: d.reviewTitle, desc: d.reviewDesc },
    done: { title: d.doneTitle, desc: d.doneDesc }
  }, Qe = $t(() => {
    z("/api/rsync_manager/presets").then((s) => {
      he(s || {});
      const y = s?.copanel;
      y?.excludes && W((y.excludes || []).join(`
`));
    }).catch(() => {
    }), z("/api/rsync_manager/ssh_hints").then((s) => L(s?.keys || [])).catch(() => L([]));
  }, []);
  J(() => {
    Qe();
  }, [Qe]), J(() => {
    const s = a.get("job");
    s && (Ce(s), p("review"));
  }, [a]), J(() => {
    if (!Y) return;
    const s = setInterval(() => {
      Re.get(Y).catch(() => {
      });
    }, 1500);
    return () => clearInterval(s);
  }, [Y]), J(() => {
    be?.status === "success" && (p("done"), Ze());
  }, [be?.status]);
  const Ct = (s) => {
    me(s);
    const y = X[s];
    y && (y.local_path && Z(y.local_path), y.remote_path && k(y.remote_path), W((y.excludes || []).join(`
`)), K(!!y.delete_default && f !== "clone"));
  }, Ke = () => {
    const s = [{ local_path: j.trim(), remote_path: O.trim() }];
    return ee && s.push({ local_path: "/var/www", remote_path: "/var/www" }), s;
  }, Te = () => ({
    host: v.trim(),
    port: parseInt(E, 10) || 22,
    user: N.trim(),
    identity_file: P.trim() || null
  }), Pe = async () => {
    G(null), Oe(!0), we(null);
    try {
      const s = parseFloat(F.replace(",", ".")) || 0, y = Math.max(0, Math.floor(s * 1024 ** 3)), A = await z("/api/rsync_manager/compatibility", {
        method: "POST",
        body: {
          ...Te(),
          estimated_bytes: y,
          remote_path: O.trim() || "/opt/copanel"
        }
      });
      we(A);
    } catch (s) {
      G(s instanceof Error ? s.message : "Error");
    } finally {
      Oe(!1);
    }
  }, St = async () => {
    G(null), Be(!0);
    try {
      const s = await z("/api/rsync_manager/install_rsync", {
        method: "POST",
        body: Te()
      });
      s.ok || G(s.stderr_tail || d.installFail), await Pe();
    } catch (s) {
      G(s instanceof Error ? s.message : "Error");
    } finally {
      Be(!1);
    }
  }, Ye = async () => {
    We(!0);
    try {
      const s = await z("/api/rsync_manager/estimate", {
        method: "POST",
        body: {
          local_path: j.trim(),
          excludes: re.split(`
`).map((y) => y.trim()).filter(Boolean)
        }
      });
      if (s.bytes > 0) {
        const y = s.bytes / 1073741824;
        le(y >= 10 ? y.toFixed(1) : y.toFixed(2));
      }
    } catch {
    } finally {
      We(!1);
    }
  }, Ze = async () => {
    try {
      const s = await z("/api/rsync_manager/checklist", {
        method: "POST",
        body: { mode: f, scenario: g?.scenario || "target_rsync" }
      });
      Ve(n === "vi" ? s.vi || s.en : s.en || []);
    } catch {
      Ve([]);
    }
  }, Tt = async (s) => {
    G(null), Ge(!0), ie(!1);
    try {
      if (!s && g?.can_proceed !== !0)
        throw new Error(d.cannotProceed);
      const y = await z("/api/rsync_manager/sync_job", {
        method: "POST",
        body: {
          ...Te(),
          paths: Ke(),
          excludes: re.split(`
`).map((A) => A.trim()).filter(Boolean),
          dry_run: s,
          delete: Q && f !== "clone",
          mode: f
        }
      });
      Ce(y.job_id), l({ job: y.job_id }), p("review"), Re.refresh().catch(() => {
      }), Re.get(y.job_id).catch(() => {
      });
    } catch (y) {
      G(y instanceof Error ? y.message : "Error");
    } finally {
      Ge(!1);
    }
  }, et = () => {
    Ce(null), l({}), p("mode"), we(null), Je({}), G(null);
  }, ge = oe.indexOf(c), Pt = () => c === "mode" ? !0 : c === "target" ? !!v.trim() && !!N.trim() : c === "detect" ? g?.can_proceed === !0 : c === "scope" ? !!j.trim() && !!O.trim() : !0, _t = async () => {
    if (c === "detect" && !g) {
      await Pe();
      return;
    }
    c === "scope" && !F && Ye();
    const s = oe[Math.min(oe.length - 1, ge + 1)];
    p(s), s === "done" && Ze();
  }, tt = () => {
    const s = g?.scenario;
    return s ? {
      both_copanel: d.scenarioBoth,
      target_rsync: d.scenarioRsync,
      need_rsync: d.scenarioNeed,
      blocked: d.scenarioBlocked
    }[s] || s : null;
  }, Rt = u(
    "rounded-2xl border p-4 md:p-5 space-y-4",
    r ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
  ), T = r ? "text-slate-400" : "text-slate-500", $ = u(
    "w-full rounded-xl border px-3 py-2 text-sm font-mono",
    r ? "bg-slate-950 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
  ), Et = () => /* @__PURE__ */ o("div", { className: "grid gap-3 md:grid-cols-3", children: [
    { id: "clone", icon: _.Copy, title: d.cloneTitle, desc: d.cloneDesc },
    { id: "sync", icon: _.RefreshCw, title: d.syncTitle, desc: d.syncDesc },
    { id: "move", icon: _.ArrowRightLeft, title: d.moveTitle, desc: d.moveDesc }
  ].map((s) => {
    const y = f === s.id, A = s.icon;
    return /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        onClick: () => {
          w(s.id), s.id === "clone" && K(!1);
        },
        className: u(
          "text-left rounded-2xl border p-4 transition-colors",
          y ? r ? "border-sky-500/60 bg-sky-500/10" : "border-sky-400 bg-sky-50" : r ? "border-slate-800 hover:border-slate-700" : "border-slate-200 hover:border-slate-300"
        ),
        children: [
          /* @__PURE__ */ o(A, { className: u("w-6 h-6 mb-2", y ? "text-sky-500" : T) }),
          /* @__PURE__ */ o("div", { className: "font-bold text-sm", children: s.title }),
          /* @__PURE__ */ o("p", { className: u("text-xs mt-1 leading-relaxed", T), children: s.desc })
        ]
      },
      s.id
    );
  }) }), Mt = () => /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ h("label", { className: "space-y-1", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.host }),
        /* @__PURE__ */ o("input", { value: v, onChange: (s) => b(s.target.value), className: $, placeholder: "203.0.113.10" })
      ] }),
      /* @__PURE__ */ h("label", { className: "space-y-1", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.port }),
        /* @__PURE__ */ o("input", { value: E, onChange: (s) => M(s.target.value), className: $ })
      ] }),
      /* @__PURE__ */ h("label", { className: "space-y-1 md:col-span-2", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.user }),
        /* @__PURE__ */ o("input", { value: N, onChange: (s) => C(s.target.value), className: $ })
      ] }),
      /* @__PURE__ */ h("label", { className: "space-y-1 md:col-span-2", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.identity }),
        /* @__PURE__ */ o(
          "input",
          {
            value: P,
            onChange: (s) => R(s.target.value),
            className: $,
            placeholder: "/root/.ssh/id_ed25519"
          }
        ),
        /* @__PURE__ */ o("span", { className: u("text-[10px]", T), children: d.identityHint })
      ] })
    ] }),
    H.length > 0 && /* @__PURE__ */ h("div", { className: u("rounded-xl border p-3 space-y-2", r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50"), children: [
      /* @__PURE__ */ o("p", { className: u("text-xs font-bold", T), children: d.keyHints }),
      H.slice(0, 3).map((s) => /* @__PURE__ */ h("div", { className: "space-y-1", children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: u("text-xs font-mono underline", r ? "text-sky-400" : "text-sky-700"),
            onClick: () => R(s.identity_file),
            children: s.identity_file
          }
        ),
        s.public_key && /* @__PURE__ */ o("pre", { className: u("text-[10px] font-mono overflow-x-auto whitespace-pre-wrap break-all", T), children: s.public_key })
      ] }, s.identity_file)),
      /* @__PURE__ */ o("p", { className: u("text-[10px]", T), children: d.keyAuthHint })
    ] })
  ] }), Dt = () => /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => void Pe(),
          disabled: ke || !v.trim(),
          className: "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-50",
          children: [
            ke ? /* @__PURE__ */ o(_.Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ o(_.ShieldCheck, { className: "w-4 h-4" }),
            ke ? d.checking : d.check
          ]
        }
      ),
      g?.scenario === "need_rsync" && /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => void St(),
          disabled: Fe,
          className: "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 disabled:opacity-50",
          children: [
            Fe ? /* @__PURE__ */ o(_.Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ o(_.Download, { className: "w-4 h-4" }),
            d.installRsync
          ]
        }
      ),
      g && /* @__PURE__ */ h(
        "span",
        {
          className: u(
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold",
            g.can_proceed ? r ? "bg-emerald-950/50 text-emerald-300" : "bg-emerald-100 text-emerald-800" : r ? "bg-red-950/50 text-red-300" : "bg-red-100 text-red-800"
          ),
          children: [
            g.can_proceed ? /* @__PURE__ */ o(_.Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ o(_.X, { className: "w-3.5 h-3.5" }),
            g.can_proceed ? d.canProceed : d.cannotProceed
          ]
        }
      ),
      g?.scenario && /* @__PURE__ */ o("span", { className: u("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border", r ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-700"), children: tt() })
    ] }),
    g && /* @__PURE__ */ h("div", { className: "grid gap-2 md:grid-cols-2", children: [
      /* @__PURE__ */ o(
        it,
        {
          isDark: r,
          label: d.sourcePanel,
          value: g.local_copanel?.present ? `CoPanel ${g.local_copanel.version || ""}`.trim() : d.noCopanel,
          ok: !!g.local_copanel?.present
        }
      ),
      /* @__PURE__ */ o(
        it,
        {
          isDark: r,
          label: d.targetPanel,
          value: g.remote_copanel?.present ? `CoPanel ${g.remote_copanel.version || ""}`.trim() : g.remote_rsync ? d.rsyncOnly : d.noRsync,
          ok: !!g.remote_copanel?.present || !!g.remote_rsync
        }
      )
    ] }),
    g?.items?.length ? /* @__PURE__ */ o("div", { className: "overflow-x-auto rounded-xl border border-slate-700/30", children: /* @__PURE__ */ h("table", { className: "w-full text-xs", children: [
      /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ h("tr", { className: r ? "bg-slate-950/80" : "bg-slate-100", children: [
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: d.tableItem }),
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: d.source }),
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: d.target }),
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: "Status" })
      ] }) }),
      /* @__PURE__ */ o("tbody", { children: g.items.map((s) => /* @__PURE__ */ h("tr", { className: "border-t border-slate-700/20", children: [
        /* @__PURE__ */ h("td", { className: "p-2 align-top", children: [
          /* @__PURE__ */ o("span", { className: "font-mono font-bold", children: s.id }),
          /* @__PURE__ */ o("div", { className: u("mt-1", T), children: s.message })
        ] }),
        /* @__PURE__ */ o("td", { className: "p-2 font-mono align-top break-all", children: s.source || "—" }),
        /* @__PURE__ */ o("td", { className: "p-2 font-mono align-top break-all", children: s.target || "—" }),
        /* @__PURE__ */ o("td", { className: u("p-2 font-bold align-top", hn(s.severity, r)), children: s.severity })
      ] }, s.id)) })
    ] }) }) : /* @__PURE__ */ o("p", { className: u("text-sm", T), children: d.detectHint })
  ] }), At = () => /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ o("div", { className: "flex flex-wrap gap-2", children: Object.values(X).map((s) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        onClick: () => Ct(s.id),
        className: u(
          "rounded-xl border px-3 py-1.5 text-xs font-bold",
          pe === s.id ? "border-sky-500 text-sky-600 bg-sky-500/10" : r ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600"
        ),
        children: n === "vi" ? s.label_vi : s.label_en
      },
      s.id
    )) }),
    /* @__PURE__ */ h("label", { className: "space-y-1 block", children: [
      /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.localPath }),
      /* @__PURE__ */ o("input", { value: j, onChange: (s) => Z(s.target.value), className: $ })
    ] }),
    /* @__PURE__ */ h("label", { className: "space-y-1 block", children: [
      /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.remotePath }),
      /* @__PURE__ */ o("input", { value: O, onChange: (s) => k(s.target.value), className: $ })
    ] }),
    /* @__PURE__ */ h("label", { className: "inline-flex items-center gap-2 text-sm cursor-pointer", children: [
      /* @__PURE__ */ o("input", { type: "checkbox", checked: ee, onChange: (s) => te(s.target.checked), className: "rounded" }),
      d.alsoWeb
    ] }),
    /* @__PURE__ */ h("label", { className: "space-y-1 block", children: [
      /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.excludes }),
      /* @__PURE__ */ o(
        "textarea",
        {
          value: re,
          onChange: (s) => W(s.target.value),
          rows: 6,
          spellCheck: !1,
          className: u($, "text-xs")
        }
      ),
      /* @__PURE__ */ o("span", { className: u("text-[10px]", T), children: d.excludesHint })
    ] }),
    f !== "clone" && /* @__PURE__ */ h("label", { className: "inline-flex items-start gap-2 text-sm cursor-pointer", children: [
      /* @__PURE__ */ o(
        "input",
        {
          type: "checkbox",
          checked: Q,
          onChange: (s) => K(s.target.checked),
          className: "rounded mt-1"
        }
      ),
      /* @__PURE__ */ h("span", { children: [
        /* @__PURE__ */ o("span", { className: "font-bold", children: d.deleteOpt }),
        /* @__PURE__ */ o("span", { className: u("block text-xs", T), children: d.deleteHint })
      ] })
    ] }),
    /* @__PURE__ */ h("div", { className: "flex flex-wrap items-end gap-3", children: [
      /* @__PURE__ */ h("label", { className: "space-y-1 block max-w-xs", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: d.estimateGb }),
        /* @__PURE__ */ o("input", { value: F, onChange: (s) => le(s.target.value), className: $, placeholder: "20" })
      ] }),
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: () => void Ye(),
          disabled: He,
          className: u("rounded-xl border px-3 py-2 text-xs font-bold", r ? "border-slate-700" : "border-slate-200"),
          children: He ? d.estimating : d.autoEstimate
        }
      )
    ] })
  ] }), zt = () => Y ? /* @__PURE__ */ o(pn, { job: be, isDark: r, onReset: et, tr: d }) : /* @__PURE__ */ h("div", { className: "space-y-3 text-sm", children: [
    /* @__PURE__ */ o(I, { k: d.modeLabel, v: f, isDark: r }),
    /* @__PURE__ */ o(I, { k: "SSH", v: `${N}@${v}:${E}`, isDark: r, mono: !0 }),
    /* @__PURE__ */ o(I, { k: d.localPath, v: j, isDark: r, mono: !0 }),
    /* @__PURE__ */ o(I, { k: d.remotePath, v: O, isDark: r, mono: !0 }),
    ee && /* @__PURE__ */ o(I, { k: "Extra", v: "/var/www → /var/www", isDark: r, mono: !0 }),
    /* @__PURE__ */ o(I, { k: "--delete", v: Q && f !== "clone" ? "yes" : "no", isDark: r }),
    /* @__PURE__ */ o(I, { k: d.scenario, v: tt() || "—", isDark: r }),
    /* @__PURE__ */ o("p", { className: u("text-xs", T), children: d.warnDocker }),
    /* @__PURE__ */ o("p", { className: u("text-xs", T), children: d.sqlNote })
  ] }), Lt = () => /* @__PURE__ */ h("div", { className: "space-y-3", children: [
    be?.status === "success" && /* @__PURE__ */ o("p", { className: u("text-sm font-semibold", r ? "text-emerald-400" : "text-emerald-700"), children: d.jobSuccess }),
    (Se.length ? Se : []).map((s) => /* @__PURE__ */ h(
      "label",
      {
        className: u(
          "flex gap-3 rounded-xl border p-3 cursor-pointer",
          r ? "border-slate-800" : "border-slate-200",
          qe[s.id] && (r ? "bg-emerald-950/20" : "bg-emerald-50")
        ),
        children: [
          /* @__PURE__ */ o(
            "input",
            {
              type: "checkbox",
              checked: !!qe[s.id],
              onChange: (y) => Je((A) => ({ ...A, [s.id]: y.target.checked })),
              className: "mt-1 rounded"
            }
          ),
          /* @__PURE__ */ h("span", { children: [
            /* @__PURE__ */ o("span", { className: "text-sm font-bold block", children: s.title }),
            /* @__PURE__ */ o("span", { className: u("text-xs", T), children: s.detail })
          ] })
        ]
      },
      s.id
    )),
    !Se.length && /* @__PURE__ */ o("p", { className: u("text-sm", T), children: d.doneHint }),
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        onClick: et,
        className: "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold border border-slate-300 dark:border-slate-700",
        children: [
          /* @__PURE__ */ o(_.RotateCcw, { className: "w-4 h-4" }),
          d.startOver
        ]
      }
    )
  ] }), It = () => {
    switch (c) {
      case "mode":
        return Et();
      case "target":
        return Mt();
      case "detect":
        return Dt();
      case "scope":
        return At();
      case "review":
        return zt();
      case "done":
        return Lt();
      default:
        return null;
    }
  }, jt = /* @__PURE__ */ h("aside", { className: jr(r), children: [
    /* @__PURE__ */ o("div", { className: Or(r), children: /* @__PURE__ */ h("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ o("div", { className: Fr(r), children: /* @__PURE__ */ o(_.RefreshCw, { className: "h-5 w-5 text-sky-500" }) }),
      /* @__PURE__ */ h("div", { className: "min-w-0", children: [
        /* @__PURE__ */ o("h1", { className: Br(r), children: d.title }),
        /* @__PURE__ */ o("p", { className: Hr(r), children: d.subtitle })
      ] })
    ] }) }),
    /* @__PURE__ */ o("nav", { className: Wr(), "aria-label": "Rsync wizard steps", children: oe.map((s) => {
      const y = un[s], A = c === s, rt = oe.indexOf(s) < ge;
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          disabled: !!Y && s !== "review" && s !== "done",
          onClick: () => p(s),
          className: u(Gr(r, A, "sky"), "disabled:opacity-50"),
          children: [
            /* @__PURE__ */ o(y, { className: u($r(r, A, "sky"), !A && rt && "text-emerald-500") }),
            /* @__PURE__ */ o("span", { className: "flex-1 truncate font-medium", children: Nt[s] }),
            rt && !A && /* @__PURE__ */ o(_.Check, { className: "h-3.5 w-3.5 shrink-0 text-emerald-500" })
          ]
        },
        s
      );
    }) })
  ] });
  return /* @__PURE__ */ h(Ar, { className: "flex min-h-0 flex-col overflow-hidden", children: [
    /* @__PURE__ */ o(
      zr,
      {
        isDark: r,
        mobileTitle: d.title,
        className: r ? "text-slate-100" : "text-slate-900",
        sidebar: jt,
        children: /* @__PURE__ */ h("div", { className: "flex min-w-0 flex-1 flex-col overflow-hidden", children: [
          /* @__PURE__ */ h("main", { className: u("min-h-0 flex-1 overflow-y-auto", i ? "p-5" : "p-5 md:p-8"), children: [
            /* @__PURE__ */ h("header", { className: "mb-6 space-y-1.5", children: [
              /* @__PURE__ */ o("h2", { className: u("text-lg font-bold", r ? "text-slate-100" : "text-slate-900"), children: Xe[c].title }),
              /* @__PURE__ */ o("p", { className: u("text-xs max-w-2xl", T), children: Xe[c].desc })
            ] }),
            /* @__PURE__ */ o("div", { className: Rt, children: It() }),
            $e && /* @__PURE__ */ h("p", { className: "mt-3 text-sm text-red-500 flex items-center gap-2", children: [
              /* @__PURE__ */ o(_.AlertCircle, { className: "w-4 h-4" }),
              " ",
              $e
            ] })
          ] }),
          !Y && c !== "done" && /* @__PURE__ */ h(
            "footer",
            {
              className: u(
                "shrink-0 flex items-center justify-between gap-3 border-t px-5 py-4",
                r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-white/80"
              ),
              children: [
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    onClick: () => p(oe[Math.max(0, ge - 1)]),
                    disabled: ge === 0,
                    className: u(
                      "px-4 py-2 rounded-xl border text-sm font-bold disabled:opacity-40",
                      r ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600"
                    ),
                    children: d.back
                  }
                ),
                c === "review" ? /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-2", children: [
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      disabled: Ne,
                      onClick: () => {
                        Ue(!0), ie(!0);
                      },
                      className: "px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold disabled:opacity-50",
                      children: d.dryRun
                    }
                  ),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      disabled: Ne || g?.can_proceed !== !0,
                      onClick: () => {
                        Ue(!1), ie(!0);
                      },
                      className: "px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold disabled:opacity-50",
                      children: d.runSync
                    }
                  )
                ] }) : /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    onClick: () => void _t(),
                    disabled: !Pt() && c !== "detect",
                    className: "px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold disabled:opacity-50",
                    children: c === "detect" && !g ? d.check : d.next
                  }
                )
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ o(
      Ir,
      {
        open: kt,
        onClose: () => ie(!1),
        title: fe ? d.confirmDryTitle : d.confirmRealTitle,
        maxWidth: "md",
        children: /* @__PURE__ */ h("div", { className: "space-y-4 p-4", children: [
          /* @__PURE__ */ o("p", { className: u("text-sm", T), children: fe ? d.confirmDryBody : d.confirmRealBody }),
          /* @__PURE__ */ h("div", { className: u("rounded-xl border p-3 text-xs space-y-1", r ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"), children: [
            /* @__PURE__ */ o(I, { k: "Mode", v: f, isDark: r }),
            /* @__PURE__ */ o(I, { k: "Target", v: `${N}@${v}`, isDark: r, mono: !0 }),
            /* @__PURE__ */ o(I, { k: "Paths", v: String(Ke().length), isDark: r }),
            !fe && Q && f !== "clone" && /* @__PURE__ */ o("p", { className: "text-amber-600 font-bold", children: "--delete enabled" })
          ] }),
          /* @__PURE__ */ h("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                onClick: () => ie(!1),
                className: u("px-4 py-2 rounded-xl text-sm font-bold border", r ? "border-slate-700" : "border-slate-200"),
                children: d.cancel
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                onClick: () => void Tt(fe),
                disabled: Ne,
                className: "px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-bold",
                children: d.confirm
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function hn(e, t) {
  return e === "block" ? t ? "text-red-400" : "text-red-600" : e === "warn" ? t ? "text-amber-400" : "text-amber-700" : t ? "text-emerald-400" : "text-emerald-700";
}
function it({
  label: e,
  value: t,
  ok: r,
  isDark: n
}) {
  return /* @__PURE__ */ h(
    "div",
    {
      className: u(
        "rounded-xl border px-3 py-2 text-xs",
        r ? n ? "border-emerald-500/30 bg-emerald-500/10" : "border-emerald-200 bg-emerald-50" : n ? "border-slate-700 bg-slate-950/40" : "border-slate-200 bg-slate-50"
      ),
      children: [
        /* @__PURE__ */ o("div", { className: u("font-bold uppercase tracking-wide", n ? "text-slate-400" : "text-slate-500"), children: e }),
        /* @__PURE__ */ o("div", { className: "mt-0.5 font-semibold", children: t })
      ]
    }
  );
}
function I({ k: e, v: t, isDark: r, mono: n }) {
  return /* @__PURE__ */ h("div", { className: "flex gap-3 text-xs", children: [
    /* @__PURE__ */ o("span", { className: u("w-28 shrink-0 font-bold", r ? "text-slate-400" : "text-slate-500"), children: e }),
    /* @__PURE__ */ o("span", { className: u("min-w-0 break-all", n && "font-mono"), children: t })
  ] });
}
function pn({
  job: e,
  isDark: t,
  onReset: r,
  tr: n
}) {
  const [i, a] = x("");
  if (J(() => {
    if (!e?.id) return;
    let f = !1;
    const w = () => {
      z(
        `/api/platform/jobs/${e.id}`
      ).then((b) => {
        f || Array.isArray(b.logs) && b.logs.length && a(
          b.logs.slice(-100).map((E) => E.line || "").filter(Boolean).join(`
`)
        );
      }).catch(() => {
      });
    };
    w();
    const v = setInterval(w, 2e3);
    return () => {
      f = !0, clearInterval(v);
    };
  }, [e?.id, e?.status, e?.progress]), !e)
    return /* @__PURE__ */ o("p", { className: u("text-sm", t ? "text-slate-400" : "text-slate-500"), children: n.submitting });
  const l = e.status === "failed", c = e.status === "success", p = e.status === "running" || e.status === "queued";
  return /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ o("h3", { className: "text-base font-bold", children: e.title }),
      /* @__PURE__ */ o("span", { className: "text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-500", children: e.status })
    ] }),
    p && /* @__PURE__ */ o("div", { className: u("h-2 rounded-full overflow-hidden", t ? "bg-slate-800" : "bg-slate-200"), children: /* @__PURE__ */ o("div", { className: "h-full bg-sky-500 transition-all", style: { width: `${e.progress || 0}%` } }) }),
    e.message && /* @__PURE__ */ o("p", { className: u("text-xs", t ? "text-slate-400" : "text-slate-500"), children: e.message }),
    l && /* @__PURE__ */ o("p", { className: "text-sm text-red-500", children: e.error }),
    c && e.result?.summary && /* @__PURE__ */ o("p", { className: u("text-sm", t ? "text-emerald-400" : "text-emerald-700"), children: String(e.result.summary) }),
    i && /* @__PURE__ */ o(
      "pre",
      {
        className: u(
          "rounded-xl border p-3 text-[11px] font-mono overflow-auto max-h-64 whitespace-pre-wrap",
          t ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-800"
        ),
        children: i
      }
    ),
    (c || l) && /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        onClick: r,
        className: u("rounded-xl border px-3 py-2 text-xs font-bold", t ? "border-slate-700" : "border-slate-200"),
        children: n.startOver
      }
    )
  ] });
}
const mn = {
  title: "Rsync Manager",
  subtitle: "Move · Clone · Sync VPS",
  stepMode: "Mode",
  stepTarget: "Target",
  stepDetect: "Detect",
  stepScope: "Scope",
  stepReview: "Run",
  stepDone: "Checklist",
  modeTitle: "Choose migration mode",
  modeDesc: "Works when both servers have CoPanel, or the target already has rsync.",
  targetTitle: "Target SSH",
  targetDesc: "Key-based SSH from this panel to VPS 2 (BatchMode).",
  detectTitle: "Compatibility & CoPanel detect",
  detectDesc: "Detects remote CoPanel, rsync, arch, OS, and free disk.",
  scopeTitle: "Paths & excludes",
  scopeDesc: "Pick CoPanel / web presets or custom trees. Safer excludes skip config & data by default.",
  reviewTitle: "Review & run",
  reviewDesc: "Dry-run first, then real sync as a Task Center job with progress.",
  doneTitle: "Post-migrate checklist",
  doneDesc: "SQL, Docker, DNS/SSL, and cutover are manual — tick off as you finish.",
  modeLabel: "Mode",
  cloneTitle: "Clone",
  cloneDesc: "Copy trees to VPS 2 without deleting remote extras. Source stays online.",
  syncTitle: "Sync",
  syncDesc: "Incremental update. Optional --delete for a mirror.",
  moveTitle: "Move",
  moveDesc: "Full cutover workflow: sync files, then checklist for DNS/SQL/Docker.",
  host: "Host / IP",
  port: "Port",
  user: "User",
  identity: "Identity file (on this server)",
  identityHint: "Private key readable by the panel user.",
  keyHints: "Detected keys on this host",
  keyAuthHint: "Paste the public key into target ~/.ssh/authorized_keys, then select the identity path.",
  check: "Run detection",
  checking: "Checking…",
  installRsync: "Install rsync on target",
  installFail: "Could not install rsync on target (need root or passwordless sudo).",
  canProceed: "Ready",
  cannotProceed: "Blocked — fix red items",
  scenarioBoth: "Both sides: CoPanel",
  scenarioRsync: "Target: rsync ready",
  scenarioNeed: "Target: needs rsync",
  scenarioBlocked: "Blocked",
  sourcePanel: "Source",
  targetPanel: "Target",
  noCopanel: "No CoPanel tree",
  rsyncOnly: "rsync only (no CoPanel yet)",
  noRsync: "rsync missing",
  detectHint: "Run detection to see architecture, OS, CoPanel, and rsync status.",
  tableItem: "Check",
  source: "Source",
  target: "Target",
  localPath: "Local source path",
  remotePath: "Remote absolute path",
  alsoWeb: "Also sync /var/www",
  excludes: "Exclude patterns (one per line)",
  excludesHint: "Default CoPanel preset skips config/, backend/data/, venv, node_modules.",
  deleteOpt: "Mirror deletions (--delete)",
  deleteHint: "Removes files on target that are gone on source. Dangerous — confirm carefully.",
  estimateGb: "Estimated size (GB)",
  autoEstimate: "Auto du",
  estimating: "Estimating…",
  dryRun: "Dry run",
  runSync: "Run real sync",
  scenario: "Scenario",
  warnDocker: "Docker is not migrated; rebuild stacks on the new VPS.",
  sqlNote: "Databases: dump/restore separately (Database Manager).",
  jobSuccess: "Transfer job finished successfully.",
  doneHint: "Load checklist after a successful job, or continue manually.",
  startOver: "Start over",
  back: "Back",
  next: "Next",
  cancel: "Cancel",
  confirm: "Start",
  confirmDryTitle: "Start dry-run?",
  confirmDryBody: "No files will be written. Progress appears in Task Center.",
  confirmRealTitle: "Start real sync?",
  confirmRealBody: "Files will be copied over SSH. Ensure detection passed and excludes look correct.",
  submitting: "Submitting job…"
}, fn = {
  title: "Rsync Manager",
  subtitle: "Move · Clone · Sync VPS",
  stepMode: "Chế độ",
  stepTarget: "Máy đích",
  stepDetect: "Phát hiện",
  stepScope: "Phạm vi",
  stepReview: "Chạy",
  stepDone: "Checklist",
  modeTitle: "Chọn chế độ chuyển máy",
  modeDesc: "Dùng khi cả hai máy có CoPanel, hoặc máy đích đã có rsync.",
  targetTitle: "SSH máy đích",
  targetDesc: "SSH bằng khóa từ panel này sang VPS 2 (BatchMode).",
  detectTitle: "Tương thích & phát hiện CoPanel",
  detectDesc: "Phát hiện CoPanel remote, rsync, arch, OS và dung lượng trống.",
  scopeTitle: "Đường dẫn & loại trừ",
  scopeDesc: "Preset CoPanel / web hoặc tùy chỉnh. Mặc định bỏ config & data để an toàn.",
  reviewTitle: "Xem lại & chạy",
  reviewDesc: "Dry-run trước, rồi sync thật qua Task Center có tiến trình.",
  doneTitle: "Checklist sau migrate",
  doneDesc: "SQL, Docker, DNS/SSL và cutover làm thủ công — đánh dấu khi xong.",
  modeLabel: "Chế độ",
  cloneTitle: "Clone",
  cloneDesc: "Sao chép sang VPS 2, không xoá file thừa trên đích. Nguồn vẫn chạy.",
  syncTitle: "Sync",
  syncDesc: "Cập nhật tăng dần. Tuỳ chọn --delete để mirror.",
  moveTitle: "Move",
  moveDesc: "Quy trình cutover: sync file rồi checklist DNS/SQL/Docker.",
  host: "Host / IP",
  port: "Cổng",
  user: "User",
  identity: "File khóa (trên máy panel)",
  identityHint: "Private key user panel đọc được.",
  keyHints: "Khóa phát hiện trên máy này",
  keyAuthHint: "Dán public key vào ~/.ssh/authorized_keys trên đích, rồi chọn identity.",
  check: "Chạy phát hiện",
  checking: "Đang kiểm tra…",
  installRsync: "Cài rsync trên đích",
  installFail: "Không cài được rsync trên đích (cần root hoặc sudo không mật khẩu).",
  canProceed: "Sẵn sàng",
  cannotProceed: "Bị chặn — sửa mục đỏ",
  scenarioBoth: "Hai phía: có CoPanel",
  scenarioRsync: "Đích: đã có rsync",
  scenarioNeed: "Đích: thiếu rsync",
  scenarioBlocked: "Bị chặn",
  sourcePanel: "Nguồn",
  targetPanel: "Đích",
  noCopanel: "Không có cây CoPanel",
  rsyncOnly: "Chỉ rsync (chưa CoPanel)",
  noRsync: "Thiếu rsync",
  detectHint: "Chạy phát hiện để xem arch, OS, CoPanel và rsync.",
  tableItem: "Mục",
  source: "Nguồn",
  target: "Đích",
  localPath: "Đường dẫn nguồn",
  remotePath: "Đường dẫn đích (tuyệt đối)",
  alsoWeb: "Đồng bộ thêm /var/www",
  excludes: "Mẫu loại trừ (mỗi dòng một mẫu)",
  excludesHint: "Preset CoPanel mặc định bỏ config/, backend/data/, venv, node_modules.",
  deleteOpt: "Mirror xoá (--delete)",
  deleteHint: "Xoá file trên đích đã mất ở nguồn. Nguy hiểm — xác nhận kỹ.",
  estimateGb: "Dung lượng ước tính (GB)",
  autoEstimate: "Tự du",
  estimating: "Đang ước tính…",
  dryRun: "Chạy thử",
  runSync: "Đồng bộ thật",
  scenario: "Kịch bản",
  warnDocker: "Docker không được chuyển; dựng lại trên VPS mới.",
  sqlNote: "Database: dump/restore riêng (Database Manager).",
  jobSuccess: "Job chuyển file đã hoàn tất.",
  doneHint: "Checklist tải sau job thành công, hoặc làm thủ công.",
  startOver: "Bắt đầu lại",
  back: "Quay lại",
  next: "Tiếp",
  cancel: "Hủy",
  confirm: "Bắt đầu",
  confirmDryTitle: "Chạy dry-run?",
  confirmDryBody: "Không ghi file. Tiến trình hiện ở Task Center.",
  confirmRealTitle: "Chạy sync thật?",
  confirmRealBody: "File sẽ được copy qua SSH. Đảm bảo đã detect OK và excludes đúng.",
  submitting: "Đang gửi job…"
}, bn = { en: mn, vi: fn };
export {
  kn as default
};
