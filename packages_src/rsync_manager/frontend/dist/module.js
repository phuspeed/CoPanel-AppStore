var Ot = Object.defineProperty;
var Ft = (e, t, r) => t in e ? Ot(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var D = (e, t, r) => Ft(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as o, jsxs as h, Fragment as Ht } from "/assets/react-vendor.js";
import { createContext as ct, useContext as dt, useState as x, useEffect as J, useRef as Bt, useLayoutEffect as Wt, useMemo as $t, useCallback as Gt } from "/assets/react-vendor.js";
import { useOutletContext as Ut, useSearchParams as Vt } from "/assets/router-vendor.js";
import * as _ from "/assets/lucide-vendor.js";
import { createPortal as qt } from "/assets/react-dom-vendor.js";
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
const Yt = ct(null);
function ut() {
  return dt(Yt);
}
function je() {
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
function Kt() {
  for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = ht(e)) && (n && (n += " "), n += t);
  return n;
}
const Oe = "-", Zt = (e) => {
  const t = tr(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (d) => {
      const s = d.split(Oe);
      return s[0] === "" && s.length !== 1 && s.shift(), pt(s, t) || er(d);
    },
    getConflictingClassGroupIds: (d, s) => {
      const p = r[d] || [];
      return s && n[d] ? [...p, ...n[d]] : p;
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
  const l = e.join(Oe);
  return t.validators.find(({
    validator: d
  }) => d(l))?.classGroupId;
}, ot = /^\[(.+)\]$/, er = (e) => {
  if (ot.test(e)) {
    const t = ot.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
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
  return nr(Object.entries(e.classGroups), r).forEach(([l, d]) => {
    Me(d, n, l, t);
  }), n;
}, Me = (e, t, r, n) => {
  e.forEach((i) => {
    if (typeof i == "string") {
      const l = i === "" ? t : st(t, i);
      l.classGroupId = r;
      return;
    }
    if (typeof i == "function") {
      if (rr(i)) {
        Me(i(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: i,
        classGroupId: r
      });
      return;
    }
    Object.entries(i).forEach(([l, d]) => {
      Me(d, st(t, l), r, n);
    });
  });
}, st = (e, t) => {
  let r = e;
  return t.split(Oe).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, rr = (e) => e.isThemeGetter, nr = (e, t) => t ? e.map(([r, n]) => {
  const i = n.map((l) => typeof l == "string" ? t + l : typeof l == "object" ? Object.fromEntries(Object.entries(l).map(([d, s]) => [t + d, s])) : l);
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
  const i = (l, d) => {
    r.set(l, d), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(l) {
      let d = r.get(l);
      if (d !== void 0)
        return d;
      if ((d = n.get(l)) !== void 0)
        return i(l, d), d;
    },
    set(l, d) {
      r.has(l) ? r.set(l, d) : i(l, d);
    }
  };
}, mt = "!", sr = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, i = t[0], l = t.length, d = (s) => {
    const p = [];
    let m = 0, v = 0, w;
    for (let S = 0; S < s.length; S++) {
      let P = s[S];
      if (m === 0) {
        if (P === i && (n || s.slice(S, S + l) === t)) {
          p.push(s.slice(v, S)), v = S + l;
          continue;
        }
        if (P === "/") {
          w = S;
          continue;
        }
      }
      P === "[" ? m++ : P === "]" && m--;
    }
    const b = p.length === 0 ? s : s.substring(v), E = b.startsWith(mt), M = E ? b.substring(1) : b, N = w && w > v ? w - v : void 0;
    return {
      modifiers: p,
      hasImportantModifier: E,
      baseClassName: M,
      maybePostfixModifierPosition: N
    };
  };
  return r ? (s) => r({
    className: s,
    parseClassName: d
  }) : d;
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
  } = t, l = [], d = e.trim().split(ir);
  let s = "";
  for (let p = d.length - 1; p >= 0; p -= 1) {
    const m = d[p], {
      modifiers: v,
      hasImportantModifier: w,
      baseClassName: b,
      maybePostfixModifierPosition: E
    } = r(m);
    let M = !!E, N = n(M ? b.substring(0, E) : b);
    if (!N) {
      if (!M) {
        s = m + (s.length > 0 ? " " + s : s);
        continue;
      }
      if (N = n(b), !N) {
        s = m + (s.length > 0 ? " " + s : s);
        continue;
      }
      M = !1;
    }
    const S = ar(v).join(":"), P = w ? S + mt : S, R = P + N;
    if (l.includes(R))
      continue;
    l.push(R);
    const B = i(N, M);
    for (let z = 0; z < B.length; ++z) {
      const X = B[z];
      l.push(P + X);
    }
    s = m + (s.length > 0 ? " " + s : s);
  }
  return s;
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
  let r, n, i, l = d;
  function d(p) {
    const m = t.reduce((v, w) => w(v), e());
    return r = lr(m), n = r.cache.get, i = r.cache.set, l = s, s(p);
  }
  function s(p) {
    const m = n(p);
    if (m)
      return m;
    const v = cr(p, r);
    return i(p, v), v;
  }
  return function() {
    return l(dr.apply(null, arguments));
  };
}
const C = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, bt = /^\[(?:([a-z-]+):)?(.+)\]$/i, hr = /^\d+\/\d+$/, pr = /* @__PURE__ */ new Set(["px", "full", "screen"]), mr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, fr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, br = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, gr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, yr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, H = (e) => se(e) || pr.has(e) || hr.test(e), U = (e) => ae(e, "length", Tr), se = (e) => !!e && !Number.isNaN(Number(e)), _e = (e) => ae(e, "number", se), ce = (e) => !!e && Number.isInteger(Number(e)), xr = (e) => e.endsWith("%") && se(e.slice(0, -1)), f = (e) => bt.test(e), V = (e) => mr.test(e), vr = /* @__PURE__ */ new Set(["length", "size", "percentage"]), wr = (e) => ae(e, vr, gt), kr = (e) => ae(e, "position", gt), Nr = /* @__PURE__ */ new Set(["image", "url"]), Sr = (e) => ae(e, Nr, _r), Cr = (e) => ae(e, "", Pr), de = () => !0, ae = (e, t, r) => {
  const n = bt.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, Tr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  fr.test(e) && !br.test(e)
), gt = () => !1, Pr = (e) => gr.test(e), _r = (e) => yr.test(e), Rr = () => {
  const e = C("colors"), t = C("spacing"), r = C("blur"), n = C("brightness"), i = C("borderColor"), l = C("borderRadius"), d = C("borderSpacing"), s = C("borderWidth"), p = C("contrast"), m = C("grayscale"), v = C("hueRotate"), w = C("invert"), b = C("gap"), E = C("gradientColorStops"), M = C("gradientColorStopPositions"), N = C("inset"), S = C("margin"), P = C("opacity"), R = C("padding"), B = C("saturate"), z = C("scale"), X = C("sepia"), he = C("skew"), pe = C("space"), me = C("translate"), j = () => ["auto", "contain", "none"], Z = () => ["auto", "hidden", "clip", "visible", "scroll"], O = () => ["auto", f, t], k = () => [f, t], ee = () => ["", H, U], te = () => ["auto", se, f], re = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], W = () => ["solid", "dashed", "dotted", "double", "none"], Q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], Y = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], F = () => ["", "0", f], le = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], g = () => [se, f];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [de],
      spacing: [H, U],
      blur: ["none", "", V, f],
      brightness: g(),
      borderColor: [e],
      borderRadius: ["none", "", "full", V, f],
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
        aspect: ["auto", "square", "video", f]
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
        object: [...re(), f]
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
        z: ["auto", ce, f]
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
        flex: ["1", "auto", "initial", "none", f]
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
        order: ["first", "last", "none", ce, f]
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
          span: ["full", ce, f]
        }, f]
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
          span: [ce, f]
        }, f]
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
        "auto-cols": ["auto", "min", "max", "fr", f]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", f]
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
        justify: ["normal", ...Y()]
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
        content: ["normal", ...Y(), "baseline"]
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
        "place-content": [...Y(), "baseline"]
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
        m: [S]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [S]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [S]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [S]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [S]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [S]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [S]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [S]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [S]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", f, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [f, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [f, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [V]
        }, V]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [f, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [f, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [f, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [f, t, "auto", "min", "max", "fit"]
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
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", f]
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
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", H, f]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", f]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", f]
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
        decoration: ["auto", "from-font", H, U]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", H, f]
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
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", f]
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
        content: ["none", f]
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
        }, Sr]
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
        rounded: [l]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [l]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [l]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [l]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [l]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [l]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [l]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [l]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [l]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [l]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [l]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [l]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [l]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [l]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [l]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [s]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [s]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [s]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [s]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [s]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [s]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [s]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [s]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [s]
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
        "divide-x": [s]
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
        "divide-y": [s]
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
        "outline-offset": [H, f]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [H, U]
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
        "ring-offset": [H, U]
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
        shadow: ["", "inner", "none", V, Cr]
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
        "drop-shadow": ["", "none", V, f]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [m]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [v]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [w]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [B]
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
        "backdrop-grayscale": [m]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [v]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [w]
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
        "backdrop-saturate": [B]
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
        "border-spacing": [d]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [d]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [d]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", f]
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
        ease: ["linear", "in", "out", "in-out", f]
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
        animate: ["none", "spin", "ping", "pulse", "bounce", f]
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
        scale: [z]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [z]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [z]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [ce, f]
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
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", f]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", f]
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
        "will-change": ["auto", "scroll", "contents", "transform", f]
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
        stroke: [H, U, _e]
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
  return Er(Kt(e));
}
const Mr = "copanel_mobile_desktop_site";
function Dr() {
  try {
    return localStorage.getItem(Mr) === "1";
  } catch {
    return !1;
  }
}
function De(e = window.innerWidth) {
  return Dr() || e >= 1024;
}
function Ar({ children: e, className: t, constrained: r = !1 }) {
  const { theme: n } = Le(), i = je(), l = n === "dark", d = !i && !De();
  return /* @__PURE__ */ o(
    "div",
    {
      className: u(
        "flex flex-col transition-colors duration-200",
        i ? "h-full min-h-0" : d ? "min-h-0" : "min-h-screen",
        l ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !i && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
function Ir({
  isDark: e,
  sidebar: t,
  children: r,
  mobileTitle: n,
  className: i
}) {
  const l = je(), [d, s] = x(!1), [p, m] = x(() => De());
  J(() => {
    const b = () => m(De());
    return window.addEventListener("resize", b), () => window.removeEventListener("resize", b);
  }, []);
  const v = !l && !p;
  J(() => {
    p && s(!1);
  }, [p]);
  const w = () => s(!1);
  return v ? /* @__PURE__ */ h("div", { className: u("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", i), children: [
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
              onClick: () => s(!0),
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
    d ? /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: w
      }
    ) : null,
    /* @__PURE__ */ o(
      "div",
      {
        className: u(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          d ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: w,
        children: t
      }
    ),
    /* @__PURE__ */ o("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] }) : /* @__PURE__ */ h("div", { className: u("flex h-full min-h-0 flex-1 overflow-hidden", i), children: [
    t,
    /* @__PURE__ */ o("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] });
}
const zr = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function Lr({
  open: e,
  onClose: t,
  children: r,
  title: n,
  className: i,
  maxWidth: l = "lg",
  closeOnBackdropClick: d = !0
}) {
  const { theme: s } = Le(), p = s === "dark", m = ut(), v = Bt(null), [w, b] = x(null);
  Wt(() => {
    if (m?.isWindowed) return;
    const R = v.current?.closest(".module-window-viewport");
    b(R instanceof HTMLElement ? R : null);
  }, [m?.isWindowed, e]);
  const E = /* @__PURE__ */ o("span", { ref: v, hidden: !0, "aria-hidden": "true" });
  if (!e) return E;
  const M = !!(m?.isWindowed || w), N = /* @__PURE__ */ o(
    "div",
    {
      className: u(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        M ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: d ? t : void 0,
      children: /* @__PURE__ */ h(
        "div",
        {
          className: u(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            zr[l],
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
  ), S = (m?.isWindowed ? m.viewportRef.current : null) || w || document.body, P = qt(N, S);
  return /* @__PURE__ */ h(Ht, { children: [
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
function Hr(e) {
  return u("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900");
}
function Br(e) {
  return u("line-clamp-2 text-[0.6875rem] leading-snug", "text-slate-500");
}
function Wr() {
  return "flex-1 space-y-0.5 overflow-y-auto p-2";
}
function $r(e, t, r = "blue") {
  const n = yt[r];
  return u(
    "flex w-full items-center gap-2.5 rounded-md border-l-2 py-2.5 pl-[10px] pr-3 text-left text-sm transition-colors",
    t ? e ? u(n.border.dark, "bg-slate-800/90 text-white") : u(n.border.light, "bg-white text-slate-900 shadow-sm") : e ? "border-transparent text-slate-300 hover:bg-slate-900/70" : "border-transparent text-slate-700 hover:bg-white/90"
  );
}
function Gr(e, t, r = "blue") {
  return u("h-4 w-4 shrink-0", t ? yt[r].icon : e ? "text-slate-500" : "text-slate-400");
}
class Re extends Error {
  constructor(r, n, i, l) {
    super(n);
    D(this, "code");
    D(this, "status");
    D(this, "details");
    this.code = r, this.status = i, this.details = l;
  }
}
async function I(e, t = {}) {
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
  const l = await fetch(e, i), d = await l.text();
  let s = null;
  try {
    s = d ? JSON.parse(d) : null;
  } catch {
    s = null;
  }
  if (!t.raw && (/^\s*</.test(d) || d && s === null && d.trim() !== "null")) {
    const v = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${l.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${l.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new Re("INVALID_RESPONSE", v, l.status);
  }
  if (t.raw)
    return s;
  if (!l.ok) {
    const p = s && typeof s == "object" && s.error ? s.error : { code: `HTTP_${l.status}`, message: typeof s == "string" ? s : s?.detail || l.statusText };
    throw new Re(p.code || `HTTP_${l.status}`, p.message || "Request failed", l.status, p.details);
  }
  if (s && typeof s == "object" && "status" in s) {
    if (s.status === "success")
      return s.data !== void 0 ? s.data : s;
    if (s.status === "error" && s.error)
      throw new Re(s.error.code, s.error.message, l.status, s.error.details);
  }
  return s;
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
  e && new Headers(e).forEach((i, l) => {
    t[l] = i;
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
const Yr = "copanel-platform-sse-degraded", ue = 2e3, Kr = 6e4, Zr = 3;
async function en(e, t, r) {
  const n = e.getReader(), i = new TextDecoder();
  let l = "", d = "message", s = [];
  const p = () => {
    s.length && r(d, s.join(`
`)), d = "message", s = [];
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
      const { done: m, value: v } = await n.read();
      if (m) {
        if (l += i.decode(), l) {
          const b = l;
          l = "", b === "" ? p() : b.startsWith("event:") ? d = b.slice(6).trim() : b.startsWith("data:") && s.push(b.slice(5).replace(/^ /, ""));
        }
        p();
        return;
      }
      l += i.decode(v, { stream: !0 });
      const w = l.split(/\r?\n/);
      l = w.pop() ?? "";
      for (const b of w) {
        if (b === "") {
          p();
          continue;
        }
        if (!b.startsWith(":")) {
          if (b.startsWith("event:")) {
            d = b.slice(6).trim();
            continue;
          }
          b.startsWith("data:") && s.push(b.slice(5).replace(/^ /, ""));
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
      } catch (l) {
        console.error("event handler failed", t, l);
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
      if (this.failureCount = 0, this.retryDelay = ue, await en(n.body, r.signal, (i, l) => {
        this.onStreamMessage(), (i === "jobs" || i === "notifications") && this.parseAndEmit(i, l);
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Kr), this.retryTimer = setTimeout(() => {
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
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Yr));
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
      let l = !1;
      for (const d of Object.keys(i))
        if (t[d] !== i[d]) {
          l = !0;
          break;
        }
      l && (t = { ...t, ...i }, r.forEach((d) => d()));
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
  const l = e[`${t}_${r}`];
  if (typeof l == "string" && l) return l;
  const d = e[`${t}_en`];
  if (typeof d == "string" && d) return d;
  const s = e[`${t}_vi`];
  if (typeof s == "string" && s) return s;
}
function Ae(e) {
  const t = on(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: ne(e, "title", t) || ne(r, "title", t) || e?.title || "",
    message: ne(e, "message", t) || ne(r, "message", t) || e?.message,
    error: ne(e, "error", t) || ne(r, "error", t) || e?.error || null
  };
}
function Ie(e) {
  const t = Ae(e);
  ve.setState((r) => {
    const n = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let i = r.order;
    return i.includes(t.id) || (i = [t.id, ...i].slice(0, 200)), { jobs: n, order: i };
  });
}
xe.on("jobs", (e) => {
  if (e?.job) {
    Ie(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = ve.getState().jobs[e.job_id];
    t && Ie({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const Ee = {
  async refresh(e = 50) {
    const t = await I(`/api/platform/jobs?limit=${e}`), r = Array.isArray(t) ? t : [];
    ve.setState(() => {
      const n = {}, i = [];
      for (const l of r) {
        if (!l || typeof l != "object" || !l.id) continue;
        const d = Ae(l);
        n[d.id] = d, i.push(d.id);
      }
      return { jobs: n, order: i, lastFetch: Date.now() };
    });
  },
  async get(e) {
    const t = await I(`/api/platform/jobs/${e}`), r = Ae(t);
    return Ie(r), r;
  },
  async cancel(e) {
    return I(`/api/platform/jobs/${e}/cancel`, { method: "POST" });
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
  const l = e[`${t}_${r}`];
  if (typeof l == "string" && l) return l;
  const d = e[`${t}_en`];
  if (typeof d == "string" && d) return d;
  const s = e[`${t}_vi`];
  if (typeof s == "string" && s) return s;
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
  const { theme: e, language: t } = Le(), r = e === "dark", n = t === "vi" ? "vi" : "en", i = je(), [l, d] = Vt(), [s, p] = x("mode"), [m, v] = x("clone"), [w, b] = x(""), [E, M] = x("22"), [N, S] = x("root"), [P, R] = x(""), [B, z] = x([]), [X, he] = x({}), [pe, me] = x("copanel"), [j, Z] = x("/opt/copanel"), [O, k] = x("/opt/copanel"), [ee, te] = x(!1), [re, W] = x(""), [Q, Y] = x(!1), [F, le] = x(""), [g, we] = x(null), [ke, Fe] = x(!1), [He, Be] = x(!1), [We, $e] = x(!1), [Ne, Ge] = x(!1), [Ue, $] = x(null), [kt, ie] = x(!1), [fe, Ve] = x(!0), [K, Se] = x(l.get("job")), be = sn(K), [Ce, qe] = x([]), [Je, Xe] = x({}), c = $t(() => bn[n], [n]), Nt = {
    mode: c.stepMode,
    target: c.stepTarget,
    detect: c.stepDetect,
    scope: c.stepScope,
    review: c.stepReview,
    done: c.stepDone
  }, Qe = {
    mode: { title: c.modeTitle, desc: c.modeDesc },
    target: { title: c.targetTitle, desc: c.targetDesc },
    detect: { title: c.detectTitle, desc: c.detectDesc },
    scope: { title: c.scopeTitle, desc: c.scopeDesc },
    review: { title: c.reviewTitle, desc: c.reviewDesc },
    done: { title: c.doneTitle, desc: c.doneDesc }
  }, Ye = Gt(() => {
    I("/api/rsync_manager/presets").then((a) => {
      he(a || {});
      const y = a?.copanel;
      y?.excludes && W((y.excludes || []).join(`
`));
    }).catch(() => {
    }), I("/api/rsync_manager/ssh_hints").then((a) => z(a?.keys || [])).catch(() => z([]));
  }, []);
  J(() => {
    Ye();
  }, [Ye]), J(() => {
    const a = l.get("job");
    a && (Se(a), p("review"));
  }, [l]), J(() => {
    if (!K) return;
    const a = setInterval(() => {
      Ee.get(K).catch(() => {
      });
    }, 1500);
    return () => clearInterval(a);
  }, [K]), J(() => {
    be?.status === "success" && (p("done"), et());
  }, [be?.status]);
  const St = (a) => {
    me(a);
    const y = X[a];
    y && (y.local_path && Z(y.local_path), y.remote_path && k(y.remote_path), W((y.excludes || []).join(`
`)), Y(!!y.delete_default && m !== "clone"));
  }, Ke = () => {
    const a = [{ local_path: j.trim(), remote_path: O.trim() }];
    return ee && a.push({ local_path: "/var/www", remote_path: "/var/www" }), a;
  }, Te = () => ({
    host: w.trim(),
    port: parseInt(E, 10) || 22,
    user: N.trim(),
    identity_file: P.trim() || null
  }), Pe = async () => {
    $(null), Fe(!0), we(null);
    try {
      const a = parseFloat(F.replace(",", ".")) || 0, y = Math.max(0, Math.floor(a * 1024 ** 3)), A = await I("/api/rsync_manager/compatibility", {
        method: "POST",
        body: {
          ...Te(),
          estimated_bytes: y,
          remote_path: O.trim() || "/opt/copanel"
        }
      });
      we(A);
    } catch (a) {
      $(a instanceof Error ? a.message : "Error");
    } finally {
      Fe(!1);
    }
  }, Ct = async () => {
    $(null), Be(!0);
    try {
      const a = await I("/api/rsync_manager/install_rsync", {
        method: "POST",
        body: Te()
      });
      a.ok || $(a.stderr_tail || c.installFail), await Pe();
    } catch (a) {
      $(a instanceof Error ? a.message : "Error");
    } finally {
      Be(!1);
    }
  }, Ze = async () => {
    $e(!0);
    try {
      const a = await I("/api/rsync_manager/estimate", {
        method: "POST",
        body: {
          local_path: j.trim(),
          excludes: re.split(`
`).map((y) => y.trim()).filter(Boolean)
        }
      });
      if (a.bytes > 0) {
        const y = a.bytes / 1073741824;
        le(y >= 10 ? y.toFixed(1) : y.toFixed(2));
      }
    } catch {
    } finally {
      $e(!1);
    }
  }, et = async () => {
    try {
      const a = await I("/api/rsync_manager/checklist", {
        method: "POST",
        body: { mode: m, scenario: g?.scenario || "target_rsync" }
      });
      qe(n === "vi" ? a.vi || a.en : a.en || []);
    } catch {
      qe([]);
    }
  }, Tt = async (a) => {
    $(null), Ge(!0), ie(!1);
    try {
      if (!a && g?.can_proceed !== !0)
        throw new Error(c.cannotProceed);
      const y = await I("/api/rsync_manager/sync_job", {
        method: "POST",
        body: {
          ...Te(),
          paths: Ke(),
          excludes: re.split(`
`).map((A) => A.trim()).filter(Boolean),
          dry_run: a,
          delete: Q && m !== "clone",
          mode: m
        }
      });
      Se(y.job_id), d({ job: y.job_id }), p("review"), Ee.refresh().catch(() => {
      }), Ee.get(y.job_id).catch(() => {
      });
    } catch (y) {
      $(y instanceof Error ? y.message : "Error");
    } finally {
      Ge(!1);
    }
  }, tt = () => {
    Se(null), d({}), p("mode"), we(null), Xe({}), $(null);
  }, ge = oe.indexOf(s), Pt = () => s === "mode" ? !0 : s === "target" ? !!w.trim() && !!N.trim() : s === "detect" ? g?.can_proceed === !0 : s === "scope" ? !!j.trim() && !!O.trim() : !0, _t = async () => {
    if (s === "detect" && !g) {
      await Pe();
      return;
    }
    s === "scope" && !F && Ze();
    const a = oe[Math.min(oe.length - 1, ge + 1)];
    p(a), a === "done" && et();
  }, rt = () => {
    const a = g?.scenario;
    return a ? {
      both_copanel: c.scenarioBoth,
      target_rsync: c.scenarioRsync,
      need_rsync: c.scenarioNeed,
      blocked: c.scenarioBlocked
    }[a] || a : null;
  }, Rt = u(
    "rounded-2xl border p-4 md:p-5 space-y-4",
    r ? "bg-slate-900/60 border-slate-800" : "bg-white border-slate-200"
  ), T = r ? "text-slate-400" : "text-slate-500", G = u(
    "w-full rounded-xl border px-3 py-2 text-sm font-mono",
    r ? "bg-slate-950 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-900"
  ), Et = () => /* @__PURE__ */ o("div", { className: "grid gap-3 md:grid-cols-3", children: [
    { id: "clone", icon: _.Copy, title: c.cloneTitle, desc: c.cloneDesc },
    { id: "sync", icon: _.RefreshCw, title: c.syncTitle, desc: c.syncDesc },
    { id: "move", icon: _.ArrowRightLeft, title: c.moveTitle, desc: c.moveDesc }
  ].map((a) => {
    const y = m === a.id, A = a.icon;
    return /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        onClick: () => {
          v(a.id), a.id === "clone" && Y(!1);
        },
        className: u(
          "text-left rounded-2xl border p-4 transition-colors",
          y ? r ? "border-sky-500/60 bg-sky-500/10" : "border-sky-400 bg-sky-50" : r ? "border-slate-800 hover:border-slate-700" : "border-slate-200 hover:border-slate-300"
        ),
        children: [
          /* @__PURE__ */ o(A, { className: u("w-6 h-6 mb-2", y ? "text-sky-500" : T) }),
          /* @__PURE__ */ o("div", { className: "font-bold text-sm", children: a.title }),
          /* @__PURE__ */ o("p", { className: u("text-xs mt-1 leading-relaxed", T), children: a.desc })
        ]
      },
      a.id
    );
  }) }), Mt = () => /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ h("label", { className: "space-y-1", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.host }),
        /* @__PURE__ */ o("input", { value: w, onChange: (a) => b(a.target.value), className: G, placeholder: "203.0.113.10" })
      ] }),
      /* @__PURE__ */ h("label", { className: "space-y-1", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.port }),
        /* @__PURE__ */ o("input", { value: E, onChange: (a) => M(a.target.value), className: G })
      ] }),
      /* @__PURE__ */ h("label", { className: "space-y-1 md:col-span-2", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.user }),
        /* @__PURE__ */ o("input", { value: N, onChange: (a) => S(a.target.value), className: G })
      ] }),
      /* @__PURE__ */ h("label", { className: "space-y-1 md:col-span-2", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.identity }),
        /* @__PURE__ */ o(
          "input",
          {
            value: P,
            onChange: (a) => R(a.target.value),
            className: G,
            placeholder: "/root/.ssh/id_ed25519"
          }
        ),
        /* @__PURE__ */ o("span", { className: u("text-[10px]", T), children: c.identityHint })
      ] })
    ] }),
    B.length > 0 && /* @__PURE__ */ h("div", { className: u("rounded-xl border p-3 space-y-2", r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50"), children: [
      /* @__PURE__ */ o("p", { className: u("text-xs font-bold", T), children: c.keyHints }),
      B.slice(0, 3).map((a) => /* @__PURE__ */ h("div", { className: "space-y-1", children: [
        /* @__PURE__ */ o(
          "button",
          {
            type: "button",
            className: u("text-xs font-mono underline", r ? "text-sky-400" : "text-sky-700"),
            onClick: () => R(a.identity_file),
            children: a.identity_file
          }
        ),
        a.public_key && /* @__PURE__ */ o("pre", { className: u("text-[10px] font-mono overflow-x-auto whitespace-pre-wrap break-all", T), children: a.public_key })
      ] }, a.identity_file)),
      /* @__PURE__ */ o("p", { className: u("text-[10px]", T), children: c.keyAuthHint })
    ] })
  ] }), Dt = () => /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-2", children: [
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => void Pe(),
          disabled: ke || !w.trim(),
          className: "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 disabled:opacity-50",
          children: [
            ke ? /* @__PURE__ */ o(_.Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ o(_.ShieldCheck, { className: "w-4 h-4" }),
            ke ? c.checking : c.check
          ]
        }
      ),
      g?.scenario === "need_rsync" && /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          onClick: () => void Ct(),
          disabled: He,
          className: "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white bg-amber-600 hover:bg-amber-500 disabled:opacity-50",
          children: [
            He ? /* @__PURE__ */ o(_.Loader, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ o(_.Download, { className: "w-4 h-4" }),
            c.installRsync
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
            g.can_proceed ? c.canProceed : c.cannotProceed
          ]
        }
      ),
      g?.scenario && /* @__PURE__ */ o("span", { className: u("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border", r ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-700"), children: rt() })
    ] }),
    g && /* @__PURE__ */ h("div", { className: "grid gap-2 md:grid-cols-2", children: [
      /* @__PURE__ */ o(
        it,
        {
          isDark: r,
          label: c.sourcePanel,
          value: g.local_copanel?.present ? `CoPanel ${g.local_copanel.version || ""}`.trim() : c.noCopanel,
          ok: !!g.local_copanel?.present
        }
      ),
      /* @__PURE__ */ o(
        it,
        {
          isDark: r,
          label: c.targetPanel,
          value: g.remote_copanel?.present ? `CoPanel ${g.remote_copanel.version || ""}`.trim() : g.remote_rsync ? c.rsyncOnly : c.noRsync,
          ok: !!g.remote_copanel?.present || !!g.remote_rsync
        }
      )
    ] }),
    g?.items?.length ? /* @__PURE__ */ o("div", { className: "overflow-x-auto rounded-xl border border-slate-700/30", children: /* @__PURE__ */ h("table", { className: "w-full text-xs", children: [
      /* @__PURE__ */ o("thead", { children: /* @__PURE__ */ h("tr", { className: r ? "bg-slate-950/80" : "bg-slate-100", children: [
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: c.tableItem }),
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: c.source }),
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: c.target }),
        /* @__PURE__ */ o("th", { className: "text-left p-2", children: "Status" })
      ] }) }),
      /* @__PURE__ */ o("tbody", { children: g.items.map((a) => /* @__PURE__ */ h("tr", { className: "border-t border-slate-700/20", children: [
        /* @__PURE__ */ h("td", { className: "p-2 align-top", children: [
          /* @__PURE__ */ o("span", { className: "font-mono font-bold", children: a.id }),
          /* @__PURE__ */ o("div", { className: u("mt-1", T), children: a.message })
        ] }),
        /* @__PURE__ */ o("td", { className: "p-2 font-mono align-top break-all", children: a.source || "—" }),
        /* @__PURE__ */ o("td", { className: "p-2 font-mono align-top break-all", children: a.target || "—" }),
        /* @__PURE__ */ o("td", { className: u("p-2 font-bold align-top", hn(a.severity, r)), children: a.severity })
      ] }, a.id)) })
    ] }) }) : /* @__PURE__ */ o("p", { className: u("text-sm", T), children: c.detectHint })
  ] }), At = () => /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ o("div", { className: "flex flex-wrap gap-2", children: Object.values(X).map((a) => /* @__PURE__ */ o(
      "button",
      {
        type: "button",
        onClick: () => St(a.id),
        className: u(
          "rounded-xl border px-3 py-1.5 text-xs font-bold",
          pe === a.id ? "border-sky-500 text-sky-600 bg-sky-500/10" : r ? "border-slate-700 text-slate-300" : "border-slate-200 text-slate-600"
        ),
        children: n === "vi" ? a.label_vi : a.label_en
      },
      a.id
    )) }),
    /* @__PURE__ */ h("label", { className: "space-y-1 block", children: [
      /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.localPath }),
      /* @__PURE__ */ o("input", { value: j, onChange: (a) => Z(a.target.value), className: G })
    ] }),
    /* @__PURE__ */ h("label", { className: "space-y-1 block", children: [
      /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.remotePath }),
      /* @__PURE__ */ o("input", { value: O, onChange: (a) => k(a.target.value), className: G })
    ] }),
    /* @__PURE__ */ h("label", { className: "inline-flex items-center gap-2 text-sm cursor-pointer", children: [
      /* @__PURE__ */ o("input", { type: "checkbox", checked: ee, onChange: (a) => te(a.target.checked), className: "rounded" }),
      c.alsoWeb
    ] }),
    /* @__PURE__ */ h("label", { className: "space-y-1 block", children: [
      /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.excludes }),
      /* @__PURE__ */ o(
        "textarea",
        {
          value: re,
          onChange: (a) => W(a.target.value),
          rows: 6,
          spellCheck: !1,
          className: u(G, "text-xs")
        }
      ),
      /* @__PURE__ */ o("span", { className: u("text-[10px]", T), children: c.excludesHint })
    ] }),
    m !== "clone" && /* @__PURE__ */ h("label", { className: "inline-flex items-start gap-2 text-sm cursor-pointer", children: [
      /* @__PURE__ */ o(
        "input",
        {
          type: "checkbox",
          checked: Q,
          onChange: (a) => Y(a.target.checked),
          className: "rounded mt-1"
        }
      ),
      /* @__PURE__ */ h("span", { children: [
        /* @__PURE__ */ o("span", { className: "font-bold", children: c.deleteOpt }),
        /* @__PURE__ */ o("span", { className: u("block text-xs", T), children: c.deleteHint })
      ] })
    ] }),
    /* @__PURE__ */ h("div", { className: "flex flex-wrap items-end gap-3", children: [
      /* @__PURE__ */ h("label", { className: "space-y-1 block max-w-xs", children: [
        /* @__PURE__ */ o("span", { className: u("text-xs font-bold", T), children: c.estimateGb }),
        /* @__PURE__ */ o("input", { value: F, onChange: (a) => le(a.target.value), className: G, placeholder: "20" })
      ] }),
      /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: () => void Ze(),
          disabled: We,
          className: u("rounded-xl border px-3 py-2 text-xs font-bold", r ? "border-slate-700" : "border-slate-200"),
          children: We ? c.estimating : c.autoEstimate
        }
      )
    ] })
  ] }), It = () => K ? /* @__PURE__ */ o(pn, { job: be, isDark: r, onReset: tt, tr: c }) : /* @__PURE__ */ h("div", { className: "space-y-3 text-sm", children: [
    /* @__PURE__ */ o(L, { k: c.modeLabel, v: m, isDark: r }),
    /* @__PURE__ */ o(L, { k: "SSH", v: `${N}@${w}:${E}`, isDark: r, mono: !0 }),
    /* @__PURE__ */ o(L, { k: c.localPath, v: j, isDark: r, mono: !0 }),
    /* @__PURE__ */ o(L, { k: c.remotePath, v: O, isDark: r, mono: !0 }),
    ee && /* @__PURE__ */ o(L, { k: "Extra", v: "/var/www → /var/www", isDark: r, mono: !0 }),
    /* @__PURE__ */ o(L, { k: "--delete", v: Q && m !== "clone" ? "yes" : "no", isDark: r }),
    /* @__PURE__ */ o(L, { k: c.scenario, v: rt() || "—", isDark: r }),
    /* @__PURE__ */ o("p", { className: u("text-xs", T), children: c.warnDocker }),
    /* @__PURE__ */ o("p", { className: u("text-xs", T), children: c.sqlNote })
  ] }), zt = () => /* @__PURE__ */ h("div", { className: "space-y-3", children: [
    be?.status === "success" && /* @__PURE__ */ o("p", { className: u("text-sm font-semibold", r ? "text-emerald-400" : "text-emerald-700"), children: c.jobSuccess }),
    (Ce.length ? Ce : []).map((a) => /* @__PURE__ */ h(
      "label",
      {
        className: u(
          "flex gap-3 rounded-xl border p-3 cursor-pointer",
          r ? "border-slate-800" : "border-slate-200",
          Je[a.id] && (r ? "bg-emerald-950/20" : "bg-emerald-50")
        ),
        children: [
          /* @__PURE__ */ o(
            "input",
            {
              type: "checkbox",
              checked: !!Je[a.id],
              onChange: (y) => Xe((A) => ({ ...A, [a.id]: y.target.checked })),
              className: "mt-1 rounded"
            }
          ),
          /* @__PURE__ */ h("span", { children: [
            /* @__PURE__ */ o("span", { className: "text-sm font-bold block", children: a.title }),
            /* @__PURE__ */ o("span", { className: u("text-xs", T), children: a.detail })
          ] })
        ]
      },
      a.id
    )),
    !Ce.length && /* @__PURE__ */ o("p", { className: u("text-sm", T), children: c.doneHint }),
    /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        onClick: tt,
        className: "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold border border-slate-300 dark:border-slate-700",
        children: [
          /* @__PURE__ */ o(_.RotateCcw, { className: "w-4 h-4" }),
          c.startOver
        ]
      }
    )
  ] }), Lt = () => {
    switch (s) {
      case "mode":
        return Et();
      case "target":
        return Mt();
      case "detect":
        return Dt();
      case "scope":
        return At();
      case "review":
        return It();
      case "done":
        return zt();
      default:
        return null;
    }
  }, jt = /* @__PURE__ */ h("aside", { className: jr(r), children: [
    /* @__PURE__ */ o("div", { className: Or(r), children: /* @__PURE__ */ h("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ o("div", { className: Fr(r), children: /* @__PURE__ */ o(_.RefreshCw, { className: "h-5 w-5 text-sky-500" }) }),
      /* @__PURE__ */ h("div", { className: "min-w-0", children: [
        /* @__PURE__ */ o("h1", { className: Hr(r), children: c.title }),
        /* @__PURE__ */ o("p", { className: Br(r), children: c.subtitle })
      ] })
    ] }) }),
    /* @__PURE__ */ o("nav", { className: Wr(), "aria-label": "Rsync wizard steps", children: oe.map((a) => {
      const y = un[a], A = s === a, nt = oe.indexOf(a) < ge;
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          disabled: !!K && a !== "review" && a !== "done",
          onClick: () => p(a),
          className: u($r(r, A, "sky"), "disabled:opacity-50"),
          children: [
            /* @__PURE__ */ o(y, { className: u(Gr(r, A, "sky"), !A && nt && "text-emerald-500") }),
            /* @__PURE__ */ o("span", { className: "flex-1 truncate font-medium", children: Nt[a] }),
            nt && !A && /* @__PURE__ */ o(_.Check, { className: "h-3.5 w-3.5 shrink-0 text-emerald-500" })
          ]
        },
        a
      );
    }) })
  ] });
  return /* @__PURE__ */ h(Ar, { className: "flex min-h-0 flex-col overflow-hidden", children: [
    /* @__PURE__ */ o(
      Ir,
      {
        isDark: r,
        mobileTitle: c.title,
        className: r ? "text-slate-100" : "text-slate-900",
        sidebar: jt,
        children: /* @__PURE__ */ h("div", { className: "flex min-w-0 flex-1 flex-col overflow-hidden", children: [
          /* @__PURE__ */ h("main", { className: u("min-h-0 flex-1 overflow-y-auto", i ? "p-5" : "p-5 md:p-8"), children: [
            /* @__PURE__ */ h("header", { className: "mb-6 space-y-1.5", children: [
              /* @__PURE__ */ o("h2", { className: u("text-lg font-bold", r ? "text-slate-100" : "text-slate-900"), children: Qe[s].title }),
              /* @__PURE__ */ o("p", { className: u("text-xs max-w-2xl", T), children: Qe[s].desc })
            ] }),
            /* @__PURE__ */ o("div", { className: Rt, children: Lt() }),
            Ue && /* @__PURE__ */ h("p", { className: "mt-3 text-sm text-red-500 flex items-center gap-2", children: [
              /* @__PURE__ */ o(_.AlertCircle, { className: "w-4 h-4" }),
              " ",
              Ue
            ] })
          ] }),
          !K && s !== "done" && /* @__PURE__ */ h(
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
                    children: c.back
                  }
                ),
                s === "review" ? /* @__PURE__ */ h("div", { className: "flex flex-wrap gap-2", children: [
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      disabled: Ne,
                      onClick: () => {
                        Ve(!0), ie(!0);
                      },
                      className: "px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold disabled:opacity-50",
                      children: c.dryRun
                    }
                  ),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      disabled: Ne || g?.can_proceed !== !0,
                      onClick: () => {
                        Ve(!1), ie(!0);
                      },
                      className: "px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold disabled:opacity-50",
                      children: c.runSync
                    }
                  )
                ] }) : /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    onClick: () => void _t(),
                    disabled: !Pt() && s !== "detect",
                    className: "px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold disabled:opacity-50",
                    children: s === "detect" && !g ? c.check : c.next
                  }
                )
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ o(
      Lr,
      {
        open: kt,
        onClose: () => ie(!1),
        title: fe ? c.confirmDryTitle : c.confirmRealTitle,
        maxWidth: "md",
        children: /* @__PURE__ */ h("div", { className: "space-y-4 p-4", children: [
          /* @__PURE__ */ o("p", { className: u("text-sm", T), children: fe ? c.confirmDryBody : c.confirmRealBody }),
          /* @__PURE__ */ h("div", { className: u("rounded-xl border p-3 text-xs space-y-1", r ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"), children: [
            /* @__PURE__ */ o(L, { k: "Mode", v: m, isDark: r }),
            /* @__PURE__ */ o(L, { k: "Target", v: `${N}@${w}`, isDark: r, mono: !0 }),
            /* @__PURE__ */ o(L, { k: "Paths", v: String(Ke().length), isDark: r }),
            !fe && Q && m !== "clone" && /* @__PURE__ */ o("p", { className: "text-amber-600 font-bold", children: "--delete enabled" })
          ] }),
          /* @__PURE__ */ h("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                onClick: () => ie(!1),
                className: u("px-4 py-2 rounded-xl text-sm font-bold border", r ? "border-slate-700" : "border-slate-200"),
                children: c.cancel
              }
            ),
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                onClick: () => void Tt(fe),
                disabled: Ne,
                className: "px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-bold",
                children: c.confirm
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
function L({ k: e, v: t, isDark: r, mono: n }) {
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
  const [i, l] = x("");
  if (J(() => {
    if (!e?.id) return;
    let m = !1;
    const v = () => {
      I(
        `/api/platform/jobs/${e.id}`
      ).then((b) => {
        m || Array.isArray(b.logs) && b.logs.length && l(
          b.logs.slice(-100).map((E) => E.line || "").filter(Boolean).join(`
`)
        );
      }).catch(() => {
      });
    };
    v();
    const w = setInterval(v, 2e3);
    return () => {
      m = !0, clearInterval(w);
    };
  }, [e?.id, e?.status, e?.progress]), !e)
    return /* @__PURE__ */ o("p", { className: u("text-sm", t ? "text-slate-400" : "text-slate-500"), children: n.submitting });
  const d = e.status === "failed", s = e.status === "success", p = e.status === "running" || e.status === "queued";
  return /* @__PURE__ */ h("div", { className: "space-y-4", children: [
    /* @__PURE__ */ h("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ o("h3", { className: "text-base font-bold", children: e.title }),
      /* @__PURE__ */ o("span", { className: "text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-500", children: e.status })
    ] }),
    p && /* @__PURE__ */ o("div", { className: u("h-2 rounded-full overflow-hidden", t ? "bg-slate-800" : "bg-slate-200"), children: /* @__PURE__ */ o("div", { className: "h-full bg-sky-500 transition-all", style: { width: `${e.progress || 0}%` } }) }),
    e.message && /* @__PURE__ */ o("p", { className: u("text-xs", t ? "text-slate-400" : "text-slate-500"), children: e.message }),
    d && /* @__PURE__ */ o("p", { className: "text-sm text-red-500", children: e.error }),
    s && e.result?.summary && /* @__PURE__ */ o("p", { className: u("text-sm", t ? "text-emerald-400" : "text-emerald-700"), children: String(e.result.summary) }),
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
    (s || d) && /* @__PURE__ */ o(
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
