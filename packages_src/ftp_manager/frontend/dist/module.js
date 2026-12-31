var bt = Object.defineProperty;
var gt = (e, t, r) => t in e ? bt(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var O = (e, t, r) => gt(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as s, jsxs as u, Fragment as He } from "/assets/react-vendor.js";
import { createContext as Ve, useContext as Ke, useState as C, useEffect as ge, useRef as yt, useLayoutEffect as xt, useMemo as Re, useCallback as Oe } from "/assets/react-vendor.js";
import { useOutletContext as wt, Link as vt } from "/assets/router-vendor.js";
import * as v from "/assets/lucide-vendor.js";
import { createPortal as kt } from "/assets/react-dom-vendor.js";
const Nt = Ve(null);
function Ct() {
  return Ke(Nt);
}
const St = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Fe() {
  const e = Ct(), t = wt();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : St);
}
const Tt = Ve(null);
function _t() {
  return Ke(Tt);
}
function Ee() {
  return _t()?.isWindowed === !0;
}
function Xe(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = Xe(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function Pt() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = Xe(e)) && (n && (n += " "), n += t);
  return n;
}
const Ae = "-", Ft = (e) => {
  const t = At(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (c) => {
      const i = c.split(Ae);
      return i[0] === "" && i.length !== 1 && i.shift(), Je(i, t) || Et(c);
    },
    getConflictingClassGroupIds: (c, i) => {
      const p = r[c] || [];
      return i && n[c] ? [...p, ...n[c]] : p;
    }
  };
}, Je = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), o = n ? Je(e.slice(1), n) : void 0;
  if (o)
    return o;
  if (t.validators.length === 0)
    return;
  const l = e.join(Ae);
  return t.validators.find(({
    validator: c
  }) => c(l))?.classGroupId;
}, $e = /^\[(.+)\]$/, Et = (e) => {
  if ($e.test(e)) {
    const t = $e.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, At = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Mt(Object.entries(e.classGroups), r).forEach(([l, c]) => {
    Te(c, n, l, t);
  }), n;
}, Te = (e, t, r, n) => {
  e.forEach((o) => {
    if (typeof o == "string") {
      const l = o === "" ? t : De(t, o);
      l.classGroupId = r;
      return;
    }
    if (typeof o == "function") {
      if (zt(o)) {
        Te(o(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: r
      });
      return;
    }
    Object.entries(o).forEach(([l, c]) => {
      Te(c, De(t, l), r, n);
    });
  });
}, De = (e, t) => {
  let r = e;
  return t.split(Ae).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, zt = (e) => e.isThemeGetter, Mt = (e, t) => t ? e.map(([r, n]) => {
  const o = n.map((l) => typeof l == "string" ? t + l : typeof l == "object" ? Object.fromEntries(Object.entries(l).map(([c, i]) => [t + c, i])) : l);
  return [r, o];
}) : e, It = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const o = (l, c) => {
    r.set(l, c), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(l) {
      let c = r.get(l);
      if (c !== void 0)
        return c;
      if ((c = n.get(l)) !== void 0)
        return o(l, c), c;
    },
    set(l, c) {
      r.has(l) ? r.set(l, c) : o(l, c);
    }
  };
}, qe = "!", Lt = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, o = t[0], l = t.length, c = (i) => {
    const p = [];
    let w = 0, b = 0, S;
    for (let k = 0; k < i.length; k++) {
      let P = i[k];
      if (w === 0) {
        if (P === o && (n || i.slice(k, k + l) === t)) {
          p.push(i.slice(b, k)), b = k + l;
          continue;
        }
        if (P === "/") {
          S = k;
          continue;
        }
      }
      P === "[" ? w++ : P === "]" && w--;
    }
    const g = p.length === 0 ? i : i.substring(b), z = g.startsWith(qe), x = z ? g.substring(1) : g, T = S && S > b ? S - b : void 0;
    return {
      modifiers: p,
      hasImportantModifier: z,
      baseClassName: x,
      maybePostfixModifierPosition: T
    };
  };
  return r ? (i) => r({
    className: i,
    parseClassName: c
  }) : c;
}, jt = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
}, Rt = (e) => ({
  cache: It(e.cacheSize),
  parseClassName: Lt(e),
  ...Ft(e)
}), Ot = /\s+/, $t = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: o
  } = t, l = [], c = e.trim().split(Ot);
  let i = "";
  for (let p = c.length - 1; p >= 0; p -= 1) {
    const w = c[p], {
      modifiers: b,
      hasImportantModifier: S,
      baseClassName: g,
      maybePostfixModifierPosition: z
    } = r(w);
    let x = !!z, T = n(x ? g.substring(0, z) : g);
    if (!T) {
      if (!x) {
        i = w + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (T = n(g), !T) {
        i = w + (i.length > 0 ? " " + i : i);
        continue;
      }
      x = !1;
    }
    const k = jt(b).join(":"), P = S ? k + qe : k, M = P + T;
    if (l.includes(M))
      continue;
    l.push(M);
    const H = o(T, x);
    for (let I = 0; I < H.length; ++I) {
      const F = H[I];
      l.push(P + F);
    }
    i = w + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function Dt() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Ye(t)) && (n && (n += " "), n += r);
  return n;
}
const Ye = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = Ye(e[n])) && (r && (r += " "), r += t);
  return r;
};
function Gt(e, ...t) {
  let r, n, o, l = c;
  function c(p) {
    const w = t.reduce((b, S) => S(b), e());
    return r = Rt(w), n = r.cache.get, o = r.cache.set, l = i, i(p);
  }
  function i(p) {
    const w = n(p);
    if (w)
      return w;
    const b = $t(p, r);
    return o(p, b), b;
  }
  return function() {
    return l(Dt.apply(null, arguments));
  };
}
const N = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, Qe = /^\[(?:([a-z-]+):)?(.+)\]$/i, Ut = /^\d+\/\d+$/, Wt = /* @__PURE__ */ new Set(["px", "full", "screen"]), Bt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ht = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Vt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Kt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Xt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, B = (e) => oe(e) || Wt.has(e) || Ut.test(e), X = (e) => ne(e, "length", rr), oe = (e) => !!e && !Number.isNaN(Number(e)), Ne = (e) => ne(e, "number", oe), ue = (e) => !!e && Number.isInteger(Number(e)), Jt = (e) => e.endsWith("%") && oe(e.slice(0, -1)), f = (e) => Qe.test(e), J = (e) => Bt.test(e), qt = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Yt = (e) => ne(e, qt, Ze), Qt = (e) => ne(e, "position", Ze), Zt = /* @__PURE__ */ new Set(["image", "url"]), er = (e) => ne(e, Zt, nr), tr = (e) => ne(e, "", or), pe = () => !0, ne = (e, t, r) => {
  const n = Qe.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, rr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Ht.test(e) && !Vt.test(e)
), Ze = () => !1, or = (e) => Kt.test(e), nr = (e) => Xt.test(e), sr = () => {
  const e = N("colors"), t = N("spacing"), r = N("blur"), n = N("brightness"), o = N("borderColor"), l = N("borderRadius"), c = N("borderSpacing"), i = N("borderWidth"), p = N("contrast"), w = N("grayscale"), b = N("hueRotate"), S = N("invert"), g = N("gap"), z = N("gradientColorStops"), x = N("gradientColorStopPositions"), T = N("inset"), k = N("margin"), P = N("opacity"), M = N("padding"), H = N("saturate"), I = N("scale"), F = N("sepia"), Y = N("skew"), _ = N("space"), se = N("translate"), L = () => ["auto", "contain", "none"], ae = () => ["auto", "hidden", "clip", "visible", "scroll"], W = () => ["auto", f, t], y = () => [f, t], le = () => ["", B, X], d = () => ["auto", oe, f], A = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], Q = () => ["solid", "dashed", "dotted", "double", "none"], Z = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ie = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], G = () => ["", "0", f], ce = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], $ = () => [oe, f];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [pe],
      spacing: [B, X],
      blur: ["none", "", J, f],
      brightness: $(),
      borderColor: [e],
      borderRadius: ["none", "", "full", J, f],
      borderSpacing: y(),
      borderWidth: le(),
      contrast: $(),
      grayscale: G(),
      hueRotate: $(),
      invert: G(),
      gap: y(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Jt, X],
      inset: W(),
      margin: W(),
      opacity: $(),
      padding: y(),
      saturate: $(),
      scale: $(),
      sepia: G(),
      skew: $(),
      space: y(),
      translate: y()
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
        columns: [J]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": ce()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": ce()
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
        object: [...A(), f]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: ae()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": ae()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": ae()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: L()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": L()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": L()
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
        inset: [T]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [T]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [T]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [T]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [T]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [T]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [T]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [T]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [T]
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
        z: ["auto", ue, f]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: W()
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
        grow: G()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: G()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", ue, f]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [pe]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", ue, f]
        }, f]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": d()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": d()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [pe]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [ue, f]
        }, f]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": d()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": d()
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
        gap: [g]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [g]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [g]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...ie()]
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
        content: ["normal", ...ie(), "baseline"]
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
        "place-content": [...ie(), "baseline"]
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
        p: [M]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [M]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [M]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [M]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [M]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [M]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [M]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [M]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [M]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [k]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [k]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [k]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [k]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [k]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [k]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [k]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [k]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [k]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [_]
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
        "space-y": [_]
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
          screen: [J]
        }, J]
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
        text: ["base", J, X]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Ne]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [pe]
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
        "line-clamp": ["none", oe, Ne]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", B, f]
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
        decoration: [...Q(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", B, X]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", B, f]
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
        indent: y()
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
        bg: [...A(), Qt]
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
        bg: ["auto", "cover", "contain", Yt]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, er]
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
        from: [x]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [x]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [x]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [z]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [z]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [z]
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
        border: [i]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [i]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [i]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [i]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [i]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [i]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [i]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [i]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [i]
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
        border: [...Q(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [i]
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
        "divide-y": [i]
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
        divide: Q()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [o]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [o]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [o]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [o]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [o]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [o]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [o]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [o]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [o]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [o]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...Q()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [B, f]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [B, X]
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
        ring: le()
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
        "ring-offset": [B, X]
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
        shadow: ["", "inner", "none", J, tr]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [pe]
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
        "mix-blend": [...Z(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Z()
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
        "drop-shadow": ["", "none", J, f]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [w]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [b]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [S]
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
        sepia: [F]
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
        "backdrop-grayscale": [w]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [b]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [S]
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
        "backdrop-sepia": [F]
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
        "border-spacing": [c]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [c]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [c]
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
        duration: $()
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
        delay: $()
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
        scale: [I]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [I]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [I]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [ue, f]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [se]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [se]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [Y]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [Y]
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
        "scroll-m": y()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": y()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": y()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": y()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": y()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": y()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": y()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": y()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": y()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": y()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": y()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": y()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": y()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": y()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": y()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": y()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": y()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": y()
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
        stroke: [B, X, Ne]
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
}, ar = /* @__PURE__ */ Gt(sr);
function m(...e) {
  return ar(Pt(e));
}
const lr = "copanel_mobile_desktop_site";
function ir() {
  try {
    return localStorage.getItem(lr) === "1";
  } catch {
    return !1;
  }
}
function _e(e = window.innerWidth) {
  return ir() || e >= 1024;
}
function cr({ children: e, className: t, constrained: r = !1 }) {
  const { theme: n } = Fe(), o = Ee(), l = n === "dark", c = !o && !_e();
  return /* @__PURE__ */ s(
    "div",
    {
      className: m(
        "flex flex-col transition-colors duration-200",
        o ? "h-full min-h-0" : c ? "min-h-0" : "min-h-screen",
        l ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !o && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
function dr({
  isDark: e,
  sidebar: t,
  children: r,
  mobileTitle: n,
  className: o
}) {
  const l = Ee(), [c, i] = C(!1), [p, w] = C(() => _e());
  ge(() => {
    const g = () => w(_e());
    return window.addEventListener("resize", g), () => window.removeEventListener("resize", g);
  }, []);
  const b = !l && !p;
  ge(() => {
    p && i(!1);
  }, [p]);
  const S = () => i(!1);
  return b ? /* @__PURE__ */ u("div", { className: m("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", o), children: [
    /* @__PURE__ */ u(
      "div",
      {
        className: m(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => i(!0),
              className: m(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ s(v.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          n ? /* @__PURE__ */ s("span", { className: m("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: n }) : null
        ]
      }
    ),
    c ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: S
      }
    ) : null,
    /* @__PURE__ */ s(
      "div",
      {
        className: m(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          c ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: S,
        children: t
      }
    ),
    /* @__PURE__ */ s("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] }) : /* @__PURE__ */ u("div", { className: m("flex h-full min-h-0 flex-1 overflow-hidden", o), children: [
    t,
    /* @__PURE__ */ s("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] });
}
const ur = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function Ce({
  open: e,
  onClose: t,
  children: r,
  title: n,
  className: o,
  maxWidth: l = "lg",
  closeOnBackdropClick: c = !0
}) {
  const { theme: i } = Fe(), p = i === "dark", w = yt(null), [b, S] = C(null);
  xt(() => {
    const x = w.current?.closest(".module-window-viewport");
    S(x instanceof HTMLElement ? x : null);
  }, []);
  const g = !!b, z = e ? /* @__PURE__ */ s(
    "div",
    {
      className: m(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        g ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: c ? t : void 0,
      children: /* @__PURE__ */ u(
        "div",
        {
          className: m(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            ur[l],
            p ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            o
          ),
          onClick: (x) => x.stopPropagation(),
          children: [
            n && /* @__PURE__ */ u(
              "div",
              {
                className: m(
                  "flex items-center justify-between border-b px-4 py-3",
                  p ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ s("h3", { className: "text-sm font-bold", children: n }),
                  /* @__PURE__ */ s("button", { type: "button", onClick: t, className: "rounded-lg p-1 hover:bg-slate-800/50", "aria-label": "Close", children: /* @__PURE__ */ s(v.X, { className: "h-4 w-4" }) })
                ]
              }
            ),
            r
          ]
        }
      )
    }
  ) : null;
  return /* @__PURE__ */ u(He, { children: [
    /* @__PURE__ */ s("span", { ref: w, className: "hidden", "aria-hidden": "true" }),
    z ? kt(z, g && b ? b : document.body) : null
  ] });
}
class Se extends Error {
  constructor(r, n, o, l) {
    super(n);
    O(this, "code");
    O(this, "status");
    O(this, "details");
    this.code = r, this.status = o, this.details = l;
  }
}
async function U(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, n = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (n.Authorization = `Bearer ${r}`);
  const o = {
    method: t.method || "GET",
    headers: n,
    signal: t.signal
  };
  t.body !== void 0 && (o.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const l = await fetch(e, o), c = await l.text();
  let i = null;
  try {
    i = c ? JSON.parse(c) : null;
  } catch {
    i = null;
  }
  if (!t.raw && (/^\s*</.test(c) || c && i === null && c.trim() !== "null")) {
    const b = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${l.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${l.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new Se("INVALID_RESPONSE", b, l.status);
  }
  if (t.raw)
    return i;
  if (!l.ok) {
    const p = i && typeof i == "object" && i.error ? i.error : { code: `HTTP_${l.status}`, message: typeof i == "string" ? i : i?.detail || l.statusText };
    throw new Se(p.code || `HTTP_${l.status}`, p.message || "Request failed", l.status, p.details);
  }
  if (i && typeof i == "object" && "status" in i) {
    if (i.status === "success")
      return i.data !== void 0 ? i.data : i;
    if (i.status === "error" && i.error)
      throw new Se(i.error.code, i.error.message, l.status, i.error.details);
  }
  return i;
}
const et = "copanel-session-expired", pr = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function hr(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function mr(e) {
  if (!e) return !1;
  for (const t of pr)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function fr() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(et));
}
function q() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function br(e) {
  const t = {};
  e && new Headers(e).forEach((o, l) => {
    t[l] = o;
  });
  const r = q();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function tt(e, t = {}) {
  const r = br(t.headers);
  return fetch(e, { ...t, headers: r }).then((n) => (n.status === 401 && !mr(hr(e)) && fr(), n));
}
async function gr() {
  if (!q()) return null;
  try {
    const e = await tt("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const yr = "copanel-platform-sse-degraded", he = 2e3, xr = 6e4, wr = 3;
async function vr(e, t, r) {
  const n = e.getReader(), o = new TextDecoder();
  let l = "", c = "message", i = [];
  const p = () => {
    i.length && r(c, i.join(`
`)), c = "message", i = [];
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
      const { done: w, value: b } = await n.read();
      if (w) {
        if (l += o.decode(), l) {
          const g = l;
          l = "", g === "" ? p() : g.startsWith("event:") ? c = g.slice(6).trim() : g.startsWith("data:") && i.push(g.slice(5).replace(/^ /, ""));
        }
        p();
        return;
      }
      l += o.decode(b, { stream: !0 });
      const S = l.split(/\r?\n/);
      l = S.pop() ?? "";
      for (const g of S) {
        if (g === "") {
          p();
          continue;
        }
        if (!g.startsWith(":")) {
          if (g.startsWith("event:")) {
            c = g.slice(6).trim();
            continue;
          }
          g.startsWith("data:") && i.push(g.slice(5).replace(/^ /, ""));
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
class kr {
  constructor() {
    O(this, "abort", null);
    O(this, "handlers", /* @__PURE__ */ new Map());
    O(this, "retryDelay", he);
    O(this, "retryTimer", null);
    O(this, "failureCount", 0);
    O(this, "connecting", !1);
    O(this, "streamOpen", !1);
    O(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    O(this, "gaveUp", !1);
  }
  on(t, r) {
    let n = this.handlers.get(t);
    return n || (n = /* @__PURE__ */ new Set(), this.handlers.set(t, n)), n.add(r), this.ensureConnected(), () => {
      n.delete(r), n.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, r) {
    const n = this.handlers.get(t);
    n && n.forEach((o) => {
      try {
        o(r);
      } catch (l) {
        console.error("event handler failed", t, l);
      }
    });
  }
  async buildUrl() {
    if (!q()) return null;
    const t = await gr();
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
      if (this.failureCount = 0, this.retryDelay = he, await vr(n.body, r.signal, (o, l) => {
        this.onStreamMessage(), (o === "jobs" || o === "notifications") && this.parseAndEmit(o, l);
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
      if ((await tt("/api/auth/me")).status === 401 || !q()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= wr;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = he;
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), xr), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = he);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(yr));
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
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = he, this.handlers.size > 0 && q() && this.ensureConnected());
  }
}
const ye = new kr();
function Nr(e) {
  ye.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Nr();
});
typeof window < "u" && window.addEventListener(et, () => {
  ye.stop();
});
function rt(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (n) => {
      const o = typeof n == "function" ? n(t) : n;
      if (!o || Object.keys(o).length === 0) return;
      let l = !1;
      for (const c of Object.keys(o))
        if (t[c] !== o[c]) {
          l = !0;
          break;
        }
      l && (t = { ...t, ...o }, r.forEach((c) => c()));
    },
    subscribe: (n) => (r.add(n), () => r.delete(n))
  };
}
const ot = rt({ jobs: {}, order: [], lastFetch: 0 });
function Cr() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Ge(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function re(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = Ge(e[t], r);
  if (n) return n;
  const o = Ge(e[`${t}_i18n`], r);
  if (o) return o;
  const l = e[`${t}_${r}`];
  if (typeof l == "string" && l) return l;
  const c = e[`${t}_en`];
  if (typeof c == "string" && c) return c;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function Sr(e) {
  const t = Cr(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: re(e, "title", t) || re(r, "title", t) || e?.title || "",
    message: re(e, "message", t) || re(r, "message", t) || e?.message,
    error: re(e, "error", t) || re(r, "error", t) || e?.error || null
  };
}
function Ue(e) {
  const t = Sr(e);
  ot.setState((r) => {
    const n = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let o = r.order;
    return o.includes(t.id) || (o = [t.id, ...o].slice(0, 200)), { jobs: n, order: o };
  });
}
ye.on("jobs", (e) => {
  if (e?.job) {
    Ue(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = ot.getState().jobs[e.job_id];
    t && Ue({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const Pe = rt({ inbox: [], unread: 0, toasts: [] }), Tr = 6e3;
function _r() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function We(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function be(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = We(e[t], r);
  if (n) return n;
  const o = We(e[`${t}_i18n`], r);
  if (o) return o;
  const l = e[`${t}_${r}`];
  if (typeof l == "string" && l) return l;
  const c = e[`${t}_en`];
  if (typeof c == "string" && c) return c;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function Pr(e) {
  const t = _r(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, n = be(e, "title", t) || be(r, "title", t) || e?.title || "", o = be(e, "body", t) || be(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: n,
    body: o
  };
}
function Fr(e) {
  Pe.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    Pe.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, Tr);
}
ye.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = Pr(e.notification);
    Fr({ ...t, ephemeral: !0 }), Pe.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
const Er = {
  title: "FTP Manager",
  subtitle: "External FTP · FTPS · SFTP",
  connections: "Connections",
  add: "Add connection",
  addShort: "Add",
  edit: "Edit",
  delete: "Delete",
  test: "Test",
  save: "Save",
  cancel: "Cancel",
  label: "Name",
  protocol: "Protocol",
  host: "Host",
  port: "Port",
  username: "Username",
  password: "Password",
  authType: "Authentication",
  authPassword: "Password",
  authKeyPath: "SSH key path",
  authKeyBlob: "Paste private key",
  keyPath: "Private key path",
  keyBlob: "Private key (PEM)",
  remoteRoot: "Remote root",
  passive: "Passive mode (FTP)",
  timeout: "Timeout (seconds)",
  advanced: "Advanced",
  passwordKeep: "Leave blank to keep current password",
  keyKeep: "Leave blank to keep current key",
  emptyTitle: "No connections yet",
  emptyHint: "Add an FTP or SFTP server to browse and transfer files.",
  emptySidebar: "No connections",
  browse: "Remote files",
  refresh: "Refresh",
  mkdir: "New folder",
  rename: "Rename",
  deleteItem: "Delete",
  upload: "Upload",
  download: "Download",
  localPath: "Local path",
  remotePath: "Remote path",
  transferJob: "Start transfer",
  openFileManager: "Open File Manager",
  testing: "Testing…",
  saving: "Saving…",
  loading: "Loading…",
  testOk: "Connection OK",
  testFail: "Connection failed",
  confirmDelete: "Delete this connection?",
  confirmDeleteItem: "Delete this remote item?",
  namePrompt: "Folder name",
  renamePrompt: "New name",
  selectHint: "Select a connection from the list",
  path: "Path",
  size: "Size",
  modified: "Modified",
  name: "Name",
  type: "Type",
  folder: "Folder",
  file: "File",
  jobQueued: "Queued in Task Center",
  noItems: "This folder is empty",
  overwrite: "Overwrite if exists",
  saved: "Saved"
}, Ar = {
  title: "FTP Manager",
  subtitle: "FTP · FTPS · SFTP bên ngoài",
  connections: "Kết nối",
  add: "Thêm kết nối",
  addShort: "Thêm",
  edit: "Sửa",
  delete: "Xóa",
  test: "Kiểm tra",
  save: "Lưu",
  cancel: "Hủy",
  label: "Tên",
  protocol: "Giao thức",
  host: "Máy chủ",
  port: "Cổng",
  username: "Tài khoản",
  password: "Mật khẩu",
  authType: "Xác thực",
  authPassword: "Mật khẩu",
  authKeyPath: "Đường dẫn SSH key",
  authKeyBlob: "Dán private key",
  keyPath: "Đường dẫn private key",
  keyBlob: "Private key (PEM)",
  remoteRoot: "Thư mục gốc remote",
  passive: "Chế độ Passive (FTP)",
  timeout: "Timeout (giây)",
  advanced: "Nâng cao",
  passwordKeep: "Để trống để giữ mật khẩu hiện tại",
  keyKeep: "Để trống để giữ key hiện tại",
  emptyTitle: "Chưa có kết nối",
  emptyHint: "Thêm máy chủ FTP hoặc SFTP để duyệt và chuyển file.",
  emptySidebar: "Chưa có kết nối",
  browse: "File remote",
  refresh: "Tải lại",
  mkdir: "Thư mục mới",
  rename: "Đổi tên",
  deleteItem: "Xóa",
  upload: "Upload",
  download: "Download",
  localPath: "Đường dẫn local",
  remotePath: "Đường dẫn remote",
  transferJob: "Bắt đầu chuyển",
  openFileManager: "Mở File Manager",
  testing: "Đang kiểm tra…",
  saving: "Đang lưu…",
  loading: "Đang tải…",
  testOk: "Kết nối thành công",
  testFail: "Kết nối thất bại",
  confirmDelete: "Xóa kết nối này?",
  confirmDeleteItem: "Xóa mục remote này?",
  namePrompt: "Tên thư mục",
  renamePrompt: "Tên mới",
  selectHint: "Chọn một kết nối bên trái",
  path: "Đường dẫn",
  size: "Kích thước",
  modified: "Sửa đổi",
  name: "Tên",
  type: "Loại",
  folder: "Thư mục",
  file: "Tệp",
  jobQueued: "Đã đưa vào Task Center",
  noItems: "Thư mục trống",
  overwrite: "Ghi đè nếu tồn tại",
  saved: "Đã lưu"
}, zr = { en: Er, vi: Ar }, Be = () => ({
  label: "",
  protocol: "sftp",
  host: "",
  port: "22",
  username: "",
  auth_type: "password",
  password: "",
  key_path: "",
  key_blob: "",
  remote_root: "/",
  passive: !0,
  timeout: "30"
});
function Mr(e) {
  return {
    label: e.label,
    protocol: e.protocol,
    host: e.host,
    port: String(e.port),
    username: e.username,
    auth_type: e.auth_type || "password",
    password: "",
    key_path: "",
    key_blob: "",
    remote_root: e.remote_root || "/",
    passive: e.passive,
    timeout: String(e.timeout || 30)
  };
}
function Ir(e) {
  return e === "sftp" ? "22" : "21";
}
function Lr(e) {
  return e ? e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : e < 1024 * 1024 * 1024 ? `${(e / (1024 * 1024)).toFixed(1)} MB` : `${(e / (1024 * 1024 * 1024)).toFixed(2)} GB` : "—";
}
function jr(e) {
  if (!e) return "—";
  try {
    return new Date(e * 1e3).toLocaleString();
  } catch {
    return "—";
  }
}
function Ur() {
  const { theme: e, language: t } = Fe(), r = e === "dark", o = zr[t === "vi" ? "vi" : "en"], l = Ee(), [c, i] = C([]), [p, w] = C(null), [b, S] = C("/"), [g, z] = C([]), [x, T] = C(null), [k, P] = C(!0), [M, H] = C(!1), [I, F] = C(!1), [Y, _] = C(null), [se, L] = C(null), [ae, W] = C(!1), [y, le] = C(null), [d, A] = C(Be()), [Q, Z] = C(!1), [ie, G] = C(!1), [ce, $] = C("download"), [xe, we] = C("/tmp"), [ze, nt] = C(!0), [st, ee] = C(!1), [ve, Me] = C("connection"), D = Re(
    () => c.find((a) => a.id === p) || null,
    [c, p]
  ), me = Oe(async (a) => {
    P(!0), _(null);
    try {
      const h = await U("/api/ftp_manager/connections"), E = Array.isArray(h) ? h : [];
      i(E), w((te) => a != null && E.some((ke) => ke.id === a) ? a : te != null && E.some((ke) => ke.id === te) ? te : E.length > 0 ? E[0].id : null);
    } catch (h) {
      _(h?.message || String(h)), i([]);
    } finally {
      P(!1);
    }
  }, []), V = Oe(async (a, h) => {
    H(!0), _(null), T(null);
    try {
      const E = await U(
        `/api/ftp_manager/connections/${a}/list?path=${encodeURIComponent(h)}`
      );
      S(E.path || h || "/"), z(Array.isArray(E.items) ? E.items : []);
    } catch (E) {
      _(E?.message || String(E)), z([]);
    } finally {
      H(!1);
    }
  }, []);
  ge(() => {
    me();
  }, [me]), ge(() => {
    if (p != null) {
      const a = c.find((h) => h.id === p)?.remote_root || "/";
      V(p, a);
    } else
      z([]), S("/");
  }, [p]);
  const Ie = Re(() => {
    const a = b.split("/").filter(Boolean), h = [{ label: "/", path: "/" }];
    let E = "";
    for (const te of a)
      E += `/${te}`, h.push({ label: te, path: E });
    return h;
  }, [b]), Le = () => {
    le(null), A(Be()), Z(!1), W(!0), L(null), _(null);
  }, at = (a) => {
    le(a.id), A(Mr(a)), Z(!1), W(!0), L(null), _(null);
  }, lt = (a) => {
    A((h) => ({
      ...h,
      protocol: a,
      port: h.port === "21" || h.port === "22" || !h.port ? Ir(a) : h.port,
      auth_type: a === "sftp" ? h.auth_type : "password"
    }));
  }, it = async () => {
    F(!0), _(null), L(null);
    try {
      const a = {
        label: d.label.trim(),
        protocol: d.protocol,
        host: d.host.trim(),
        port: Number(d.port) || 0,
        username: d.username.trim(),
        auth_type: d.auth_type,
        remote_root: d.remote_root.trim() || "/",
        passive: d.passive,
        timeout: Number(d.timeout) || 30
      };
      d.password && (a.password = d.password), d.auth_type === "key_path" && d.key_path && (a.key_path = d.key_path), d.auth_type === "key_blob" && d.key_blob && (a.key_blob = d.key_blob);
      let h = y;
      y == null ? h = (await U("/api/ftp_manager/connections", {
        method: "POST",
        body: a
      })).id : await U(`/api/ftp_manager/connections/${y}`, {
        method: "PATCH",
        body: a
      }), W(!1), await me(h), L(o.saved);
    } catch (a) {
      _(a?.message || String(a));
    } finally {
      F(!1);
    }
  }, je = async (a) => {
    F(!0), _(null), L(null);
    try {
      a != null ? await U(`/api/ftp_manager/connections/${a}/test`, { method: "POST", body: {} }) : await U("/api/ftp_manager/connections/test", {
        method: "POST",
        body: {
          protocol: d.protocol,
          host: d.host.trim(),
          port: Number(d.port) || 0,
          username: d.username.trim(),
          auth_type: d.auth_type,
          password: d.password || void 0,
          key_path: d.key_path || void 0,
          key_blob: d.key_blob || void 0,
          remote_root: d.remote_root || "/",
          passive: d.passive,
          timeout: Number(d.timeout) || 30
        }
      }), L(o.testOk);
    } catch (h) {
      _(h?.message || o.testFail);
    } finally {
      F(!1);
    }
  }, ct = async () => {
    if (p != null) {
      F(!0);
      try {
        await U(`/api/ftp_manager/connections/${p}`, { method: "DELETE" }), w(null), ee(!1), await me(null);
      } catch (a) {
        _(a?.message || String(a));
      } finally {
        F(!1);
      }
    }
  }, dt = async () => {
    if (p == null) return;
    const a = window.prompt(o.namePrompt);
    if (!a || !a.trim()) return;
    const h = `${b.replace(/\/$/, "")}/${a.trim()}`;
    F(!0);
    try {
      await U(`/api/ftp_manager/connections/${p}/mkdir`, {
        method: "POST",
        body: { path: h }
      }), await V(p, b);
    } catch (E) {
      _(E?.message || String(E));
    } finally {
      F(!1);
    }
  }, ut = async () => {
    if (p == null || !x) return;
    const a = window.prompt(o.renamePrompt, x.name);
    if (!(!a || !a.trim() || a.trim() === x.name)) {
      F(!0);
      try {
        await U(`/api/ftp_manager/connections/${p}/rename`, {
          method: "POST",
          body: { path: x.path, new_name: a.trim() }
        }), await V(p, b);
      } catch (h) {
        _(h?.message || String(h));
      } finally {
        F(!1);
      }
    }
  }, pt = async () => {
    if (!(p == null || !x)) {
      F(!0);
      try {
        await U(`/api/ftp_manager/connections/${p}/delete`, {
          method: "POST",
          body: { path: x.path, recursive: x.is_dir }
        }), ee(!1), T(null), await V(p, b);
      } catch (a) {
        _(a?.message || String(a));
      } finally {
        F(!1);
      }
    }
  }, ht = async () => {
    if (p == null) return;
    const a = x?.path || b;
    F(!0), _(null), L(null);
    try {
      const h = await U("/api/ftp_manager/transfer_job", {
        method: "POST",
        body: {
          connection_id: p,
          direction: ce,
          remote_path: a,
          local_path: xe.trim(),
          overwrite: ze
        }
      });
      G(!1), L(`${o.jobQueued}: ${h.job_id}`);
    } catch (h) {
      _(h?.message || String(h));
    } finally {
      F(!1);
    }
  }, j = m(
    "w-full rounded-lg border px-3 py-2 text-sm outline-none transition",
    "focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500",
    r ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-300 bg-white text-slate-900"
  ), R = m("mb-1.5 block text-xs font-medium", r ? "text-slate-400" : "text-slate-500"), de = m(
    "inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-white",
    "bg-sky-600 hover:bg-sky-500 disabled:opacity-50"
  ), K = m(
    "inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium border",
    r ? "border-slate-700 text-slate-200 hover:bg-slate-800" : "border-slate-300 text-slate-700 hover:bg-slate-50"
  ), fe = m(
    "inline-flex h-8 w-8 items-center justify-center rounded-lg border",
    r ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-slate-300 text-slate-600 hover:bg-slate-50"
  ), mt = /* @__PURE__ */ u(
    "aside",
    {
      className: m(
        "flex h-full w-[220px] shrink-0 flex-col border-r",
        r ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-slate-50/95"
      ),
      children: [
        /* @__PURE__ */ u(
          "div",
          {
            className: m(
              "flex shrink-0 items-center justify-between gap-2 border-b px-3 py-3",
              r ? "border-slate-800" : "border-slate-200"
            ),
            children: [
              /* @__PURE__ */ u("div", { className: "min-w-0", children: [
                /* @__PURE__ */ s("div", { className: "truncate text-sm font-semibold", children: o.title }),
                /* @__PURE__ */ s("div", { className: m("truncate text-[11px]", r ? "text-slate-500" : "text-slate-400"), children: o.subtitle })
              ] }),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  title: o.add,
                  onClick: Le,
                  className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white hover:bg-sky-500",
                  children: /* @__PURE__ */ s(v.Plus, { className: "h-4 w-4" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ u("nav", { className: "min-h-0 flex-1 space-y-0.5 overflow-y-auto p-2", children: [
          k && /* @__PURE__ */ u("div", { className: m("flex items-center gap-2 px-2 py-3 text-xs", r ? "text-slate-500" : "text-slate-400"), children: [
            /* @__PURE__ */ s(v.Loader2, { className: "h-3.5 w-3.5 animate-spin" }),
            o.loading
          ] }),
          !k && c.length === 0 && /* @__PURE__ */ s("p", { className: m("px-2 py-6 text-center text-[11px] leading-relaxed", r ? "text-slate-500" : "text-slate-400"), children: o.emptySidebar }),
          !k && c.map((a) => {
            const h = a.id === p;
            return /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: () => w(a.id),
                className: m(
                  "flex w-full items-center gap-2 rounded-lg px-2.5 py-2.5 text-left text-xs transition",
                  h ? r ? "bg-slate-800 text-white" : "bg-white text-slate-900 shadow-sm" : r ? "text-slate-300 hover:bg-slate-900/70" : "text-slate-700 hover:bg-white/80"
                ),
                children: [
                  /* @__PURE__ */ s(
                    v.HardDrive,
                    {
                      className: m("h-4 w-4 shrink-0", h ? "text-sky-500" : "text-slate-400")
                    }
                  ),
                  /* @__PURE__ */ u("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ s("span", { className: "block truncate font-medium", children: a.label }),
                    /* @__PURE__ */ u("span", { className: m("block truncate", r ? "text-slate-500" : "text-slate-400"), children: [
                      a.protocol.toUpperCase(),
                      " · ",
                      a.host
                    ] })
                  ] })
                ]
              },
              a.id
            );
          })
        ] })
      ]
    }
  ), ft = Y || se ? /* @__PURE__ */ u(
    "div",
    {
      className: m(
        "mx-4 mt-3 flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-xs",
        Y ? "border-red-500/30 bg-red-500/10 text-red-500" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600"
      ),
      children: [
        Y ? /* @__PURE__ */ s(v.AlertTriangle, { className: "h-4 w-4 shrink-0" }) : /* @__PURE__ */ s(v.CheckCircle2, { className: "h-4 w-4 shrink-0" }),
        /* @__PURE__ */ s("span", { className: "min-w-0 flex-1", children: Y || se }),
        /* @__PURE__ */ s("button", { type: "button", className: "opacity-60 hover:opacity-100", onClick: () => {
          _(null), L(null);
        }, children: /* @__PURE__ */ s(v.X, { className: "h-3.5 w-3.5" }) })
      ]
    }
  ) : null;
  return /* @__PURE__ */ u(cr, { constrained: !0, className: "overflow-hidden", children: [
    /* @__PURE__ */ s(
      dr,
      {
        isDark: r,
        mobileTitle: o.title,
        className: m("min-h-0", r ? "text-slate-100" : "text-slate-900"),
        sidebar: mt,
        children: /* @__PURE__ */ u("div", { className: "flex h-full min-h-0 flex-col overflow-hidden", children: [
          ft,
          D ? /* @__PURE__ */ u(He, { children: [
            /* @__PURE__ */ u(
              "header",
              {
                className: m(
                  "flex shrink-0 flex-wrap items-center gap-2 border-b px-4 py-3",
                  r ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ u("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ s("h1", { className: "truncate text-base font-semibold", children: D.label }),
                    /* @__PURE__ */ u("p", { className: m("truncate text-xs", r ? "text-slate-500" : "text-slate-400"), children: [
                      D.protocol.toUpperCase(),
                      "://",
                      D.username,
                      "@",
                      D.host,
                      ":",
                      D.port
                    ] })
                  ] }),
                  /* @__PURE__ */ u("div", { className: "flex flex-wrap gap-1.5", children: [
                    /* @__PURE__ */ u("button", { type: "button", className: K, disabled: I, onClick: () => je(D.id), children: [
                      /* @__PURE__ */ s(v.ShieldCheck, { className: "h-4 w-4" }),
                      I ? o.testing : o.test
                    ] }),
                    /* @__PURE__ */ u("button", { type: "button", className: K, onClick: () => at(D), children: [
                      /* @__PURE__ */ s(v.Pencil, { className: "h-4 w-4" }),
                      o.edit
                    ] }),
                    /* @__PURE__ */ u(
                      "button",
                      {
                        type: "button",
                        className: K,
                        onClick: () => {
                          Me("connection"), ee(!0);
                        },
                        children: [
                          /* @__PURE__ */ s(v.Trash2, { className: "h-4 w-4" }),
                          o.delete
                        ]
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ u(
              "div",
              {
                className: m(
                  "flex shrink-0 flex-wrap items-center gap-1.5 border-b px-3 py-2",
                  r ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ s("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-0.5 text-sm", children: Ie.map((a, h) => /* @__PURE__ */ u("span", { className: "inline-flex items-center gap-0.5", children: [
                    h > 0 && /* @__PURE__ */ s(v.ChevronRight, { className: "h-3.5 w-3.5 opacity-40" }),
                    /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        className: m(
                          "rounded px-1.5 py-0.5 hover:text-sky-500",
                          h === Ie.length - 1 && "font-medium"
                        ),
                        onClick: () => V(D.id, a.path),
                        children: a.label
                      }
                    )
                  ] }, a.path)) }),
                  /* @__PURE__ */ s("button", { type: "button", className: fe, title: o.refresh, disabled: M, onClick: () => V(D.id, b), children: /* @__PURE__ */ s(v.RefreshCw, { className: m("h-4 w-4", M && "animate-spin") }) }),
                  /* @__PURE__ */ s("button", { type: "button", className: fe, title: o.mkdir, onClick: dt, children: /* @__PURE__ */ s(v.FolderPlus, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ s("button", { type: "button", className: fe, title: o.rename, disabled: !x, onClick: ut, children: /* @__PURE__ */ s(v.TextCursorInput, { className: "h-4 w-4" }) }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      className: fe,
                      title: o.deleteItem,
                      disabled: !x,
                      onClick: () => {
                        Me("item"), ee(!0);
                      },
                      children: /* @__PURE__ */ s(v.Trash2, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: K,
                      onClick: () => {
                        $("download"), we("/tmp"), G(!0);
                      },
                      children: [
                        /* @__PURE__ */ s(v.Download, { className: "h-4 w-4" }),
                        o.download
                      ]
                    }
                  ),
                  /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      className: de,
                      onClick: () => {
                        $("upload"), we("/tmp"), G(!0);
                      },
                      children: [
                        /* @__PURE__ */ s(v.Upload, { className: "h-4 w-4" }),
                        o.upload
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ s("div", { className: m("min-h-0 flex-1 overflow-y-auto overscroll-contain", ""), children: /* @__PURE__ */ u("table", { className: "w-full text-left text-sm", children: [
              /* @__PURE__ */ s(
                "thead",
                {
                  className: m(
                    "sticky top-0 z-10 border-b text-[11px] uppercase tracking-wide",
                    r ? "border-slate-800 bg-slate-950 text-slate-500" : "border-slate-200 bg-slate-50 text-slate-400"
                  ),
                  children: /* @__PURE__ */ u("tr", { children: [
                    /* @__PURE__ */ s("th", { className: "px-4 py-2.5 font-medium", children: o.name }),
                    /* @__PURE__ */ s("th", { className: "px-4 py-2.5 font-medium", children: o.type }),
                    /* @__PURE__ */ s("th", { className: "px-4 py-2.5 font-medium", children: o.size }),
                    /* @__PURE__ */ s("th", { className: "px-4 py-2.5 font-medium", children: o.modified })
                  ] })
                }
              ),
              /* @__PURE__ */ u("tbody", { children: [
                b !== "/" && /* @__PURE__ */ s(
                  "tr",
                  {
                    className: m(
                      "cursor-pointer border-b",
                      r ? "border-slate-800/80 hover:bg-slate-900" : "border-slate-100 hover:bg-slate-50"
                    ),
                    onDoubleClick: () => {
                      const a = b.replace(/\/+$/, "").split("/").slice(0, -1).join("/") || "/";
                      V(D.id, a);
                    },
                    children: /* @__PURE__ */ s("td", { className: "px-4 py-2.5", colSpan: 4, children: /* @__PURE__ */ u("span", { className: "inline-flex items-center gap-2 opacity-70", children: [
                      /* @__PURE__ */ s(v.CornerLeftUp, { className: "h-4 w-4" }),
                      ".."
                    ] }) })
                  }
                ),
                !M && g.length === 0 && /* @__PURE__ */ s("tr", { children: /* @__PURE__ */ s("td", { className: "px-4 py-10 text-center text-sm opacity-50", colSpan: 4, children: o.noItems }) }),
                g.map((a) => {
                  const h = x?.path === a.path;
                  return /* @__PURE__ */ u(
                    "tr",
                    {
                      className: m(
                        "cursor-pointer border-b",
                        r ? "border-slate-800/80" : "border-slate-100",
                        h ? "bg-sky-500/10" : r ? "hover:bg-slate-900" : "hover:bg-slate-50"
                      ),
                      onClick: () => T(a),
                      onDoubleClick: () => {
                        a.is_dir && V(D.id, a.path);
                      },
                      children: [
                        /* @__PURE__ */ s("td", { className: "px-4 py-2.5", children: /* @__PURE__ */ u("span", { className: "inline-flex items-center gap-2", children: [
                          a.is_dir ? /* @__PURE__ */ s(v.Folder, { className: "h-4 w-4 text-amber-500" }) : /* @__PURE__ */ s(v.File, { className: "h-4 w-4 opacity-50" }),
                          a.name
                        ] }) }),
                        /* @__PURE__ */ s("td", { className: "px-4 py-2.5 opacity-60", children: a.is_dir ? o.folder : o.file }),
                        /* @__PURE__ */ s("td", { className: "px-4 py-2.5 opacity-60", children: a.is_dir ? "—" : Lr(a.size) }),
                        /* @__PURE__ */ s("td", { className: "px-4 py-2.5 opacity-60", children: jr(a.modified) })
                      ]
                    },
                    a.path
                  );
                })
              ] })
            ] }) }),
            /* @__PURE__ */ u(
              "div",
              {
                className: m(
                  "flex shrink-0 items-center justify-between gap-2 border-t px-4 py-2 text-[11px]",
                  r ? "border-slate-800 text-slate-500" : "border-slate-200 text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ u("span", { className: "truncate", children: [
                    o.path,
                    ": ",
                    b,
                    x ? ` · ${x.name}` : ""
                  ] }),
                  /* @__PURE__ */ u(vt, { to: "/file-manager", className: "inline-flex items-center gap-1 text-sky-500 hover:underline", children: [
                    /* @__PURE__ */ s(v.FolderOpen, { className: "h-3.5 w-3.5" }),
                    o.openFileManager
                  ] })
                ]
              }
            )
          ] }) : /* @__PURE__ */ u("div", { className: "flex min-h-0 flex-1 flex-col items-center justify-center gap-4 px-6 text-center", children: [
            /* @__PURE__ */ s(
              "div",
              {
                className: m(
                  "flex h-14 w-14 items-center justify-center rounded-2xl",
                  r ? "bg-slate-800" : "bg-slate-100"
                ),
                children: /* @__PURE__ */ s(v.Server, { className: m("h-7 w-7", r ? "text-slate-400" : "text-slate-500") })
              }
            ),
            /* @__PURE__ */ u("div", { className: "max-w-sm space-y-1.5", children: [
              /* @__PURE__ */ s("h2", { className: "text-base font-semibold", children: o.emptyTitle }),
              /* @__PURE__ */ s("p", { className: m("text-sm", r ? "text-slate-400" : "text-slate-500"), children: o.emptyHint })
            ] }),
            /* @__PURE__ */ u("button", { type: "button", className: de, onClick: Le, children: [
              /* @__PURE__ */ s(v.Plus, { className: "h-4 w-4" }),
              o.add
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ s(
      Ce,
      {
        open: ae,
        onClose: () => W(!1),
        title: y == null ? o.add : o.edit,
        maxWidth: "lg",
        className: "max-h-[85vh]",
        children: /* @__PURE__ */ u("div", { className: "space-y-4 p-1", children: [
          /* @__PURE__ */ u("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ u("label", { className: "block sm:col-span-1", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.label }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  value: d.label,
                  onChange: (a) => A({ ...d, label: a.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ u("label", { className: "block sm:col-span-1", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.protocol }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: j,
                  value: d.protocol,
                  onChange: (a) => lt(a.target.value),
                  children: [
                    /* @__PURE__ */ s("option", { value: "sftp", children: "SFTP" }),
                    /* @__PURE__ */ s("option", { value: "ftp", children: "FTP" }),
                    /* @__PURE__ */ s("option", { value: "ftps", children: "FTPS" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ u("label", { className: "block sm:col-span-2", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.host }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  value: d.host,
                  onChange: (a) => A({ ...d, host: a.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ u("label", { className: "block", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.port }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  inputMode: "numeric",
                  value: d.port,
                  onChange: (a) => A({ ...d, port: a.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ u("label", { className: "block", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.username }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  name: "ftp-username",
                  value: d.username,
                  onChange: (a) => A({ ...d, username: a.target.value })
                }
              )
            ] }),
            d.protocol === "sftp" && /* @__PURE__ */ u("label", { className: "block sm:col-span-2", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.authType }),
              /* @__PURE__ */ u(
                "select",
                {
                  className: j,
                  value: d.auth_type,
                  onChange: (a) => A({ ...d, auth_type: a.target.value }),
                  children: [
                    /* @__PURE__ */ s("option", { value: "password", children: o.authPassword }),
                    /* @__PURE__ */ s("option", { value: "key_path", children: o.authKeyPath }),
                    /* @__PURE__ */ s("option", { value: "key_blob", children: o.authKeyBlob })
                  ]
                }
              )
            ] }),
            (d.auth_type === "password" || d.protocol !== "sftp") && /* @__PURE__ */ u("label", { className: "block sm:col-span-2", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.password }),
              /* @__PURE__ */ s(
                "input",
                {
                  type: "password",
                  className: j,
                  autoComplete: "new-password",
                  name: "ftp-password",
                  value: d.password,
                  placeholder: y != null ? o.passwordKeep : "",
                  onChange: (a) => A({ ...d, password: a.target.value })
                }
              )
            ] }),
            d.protocol === "sftp" && d.auth_type === "key_path" && /* @__PURE__ */ u("label", { className: "block sm:col-span-2", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.keyPath }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  value: d.key_path,
                  placeholder: y != null ? o.keyKeep : "~/.ssh/id_ed25519",
                  onChange: (a) => A({ ...d, key_path: a.target.value })
                }
              )
            ] }),
            d.protocol === "sftp" && d.auth_type === "key_blob" && /* @__PURE__ */ u("label", { className: "block sm:col-span-2", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.keyBlob }),
              /* @__PURE__ */ s(
                "textarea",
                {
                  className: m(j, "min-h-[100px] font-mono text-xs"),
                  autoComplete: "off",
                  value: d.key_blob,
                  placeholder: y != null ? o.keyKeep : "-----BEGIN OPENSSH PRIVATE KEY-----",
                  onChange: (a) => A({ ...d, key_blob: a.target.value })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              className: m(
                "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-medium",
                r ? "text-slate-400 hover:bg-slate-800" : "text-slate-500 hover:bg-slate-50"
              ),
              onClick: () => Z((a) => !a),
              children: [
                Q ? /* @__PURE__ */ s(v.ChevronDown, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ s(v.ChevronRight, { className: "h-3.5 w-3.5" }),
                o.advanced
              ]
            }
          ),
          Q && /* @__PURE__ */ u("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [
            /* @__PURE__ */ u("label", { className: "block", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.remoteRoot }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  value: d.remote_root,
                  onChange: (a) => A({ ...d, remote_root: a.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ u("label", { className: "block", children: [
              /* @__PURE__ */ s("span", { className: R, children: o.timeout }),
              /* @__PURE__ */ s(
                "input",
                {
                  className: j,
                  autoComplete: "off",
                  inputMode: "numeric",
                  value: d.timeout,
                  onChange: (a) => A({ ...d, timeout: a.target.value })
                }
              )
            ] }),
            d.protocol !== "sftp" && /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm sm:col-span-2", children: [
              /* @__PURE__ */ s(
                "input",
                {
                  type: "checkbox",
                  checked: d.passive,
                  onChange: (a) => A({ ...d, passive: a.target.checked })
                }
              ),
              o.passive
            ] })
          ] }),
          /* @__PURE__ */ u("div", { className: "flex flex-wrap justify-end gap-2 border-t pt-3", style: { borderColor: r ? "#1e293b" : "#e2e8f0" }, children: [
            /* @__PURE__ */ s("button", { type: "button", className: K, onClick: () => W(!1), children: o.cancel }),
            /* @__PURE__ */ s("button", { type: "button", className: K, disabled: I || !d.host.trim() || !d.username.trim(), onClick: () => je(), children: I ? o.testing : o.test }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: de,
                disabled: I || !d.label.trim() || !d.host.trim() || !d.username.trim(),
                onClick: it,
                children: I ? o.saving : o.save
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ s(
      Ce,
      {
        open: ie,
        onClose: () => G(!1),
        title: ce === "download" ? o.download : o.upload,
        maxWidth: "md",
        children: /* @__PURE__ */ u("div", { className: "space-y-3 p-1", children: [
          /* @__PURE__ */ u("label", { className: "block", children: [
            /* @__PURE__ */ s("span", { className: R, children: o.remotePath }),
            /* @__PURE__ */ s("input", { className: j, value: x?.path || b, readOnly: !0 })
          ] }),
          /* @__PURE__ */ u("label", { className: "block", children: [
            /* @__PURE__ */ s("span", { className: R, children: o.localPath }),
            /* @__PURE__ */ s(
              "input",
              {
                className: j,
                autoComplete: "off",
                value: xe,
                onChange: (a) => we(a.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ s("input", { type: "checkbox", checked: ze, onChange: (a) => nt(a.target.checked) }),
            o.overwrite
          ] }),
          /* @__PURE__ */ u("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ s("button", { type: "button", className: K, onClick: () => G(!1), children: o.cancel }),
            /* @__PURE__ */ u("button", { type: "button", className: de, disabled: I || !xe.trim(), onClick: ht, children: [
              /* @__PURE__ */ s(v.Play, { className: "h-4 w-4" }),
              o.transferJob
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ s(
      Ce,
      {
        open: st,
        onClose: () => ee(!1),
        title: ve === "connection" ? o.delete : o.deleteItem,
        maxWidth: "sm",
        children: /* @__PURE__ */ u("div", { className: "space-y-4 p-1", children: [
          /* @__PURE__ */ s("p", { className: m("text-sm", r ? "text-slate-300" : "text-slate-600"), children: ve === "connection" ? o.confirmDelete : o.confirmDeleteItem }),
          /* @__PURE__ */ u("div", { className: "flex justify-end gap-2", children: [
            /* @__PURE__ */ s("button", { type: "button", className: K, onClick: () => ee(!1), children: o.cancel }),
            /* @__PURE__ */ s(
              "button",
              {
                type: "button",
                className: m(de, "!bg-red-600 hover:!bg-red-500"),
                disabled: I,
                onClick: () => ve === "connection" ? ct() : pt(),
                children: o.delete
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  Ur as default
};
