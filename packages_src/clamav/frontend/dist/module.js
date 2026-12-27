var Qe = Object.defineProperty;
var Be = (e, t, r) => t in e ? Qe(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var R = (e, t, r) => Be(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as i, jsxs as u, Fragment as He } from "react/jsx-runtime";
import { createContext as ze, useContext as Ee, useState as T, useCallback as me, useEffect as le, useMemo as Je } from "react";
import { useOutletContext as Xe } from "react-router-dom";
import * as ne from "lucide-react";
const Ye = ze(null);
function Ze() {
  return Ee(Ye);
}
const Ke = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function $e() {
  const e = Ze(), t = Xe();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : Ke);
}
function qe(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var c = e.length;
    for (t = 0; t < c; t++) e[t] && (r = qe(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function et() {
  for (var e, t, r = 0, n = "", c = arguments.length; r < c; r++) (e = arguments[r]) && (t = qe(e)) && (n && (n += " "), n += t);
  return n;
}
const ve = "-", tt = (e) => {
  const t = nt(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (l) => {
      const o = l.split(ve);
      return o[0] === "" && o.length !== 1 && o.shift(), Me(o, t) || rt(l);
    },
    getConflictingClassGroupIds: (l, o) => {
      const h = r[l] || [];
      return o && n[l] ? [...h, ...n[l]] : h;
    }
  };
}, Me = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), c = n ? Me(e.slice(1), n) : void 0;
  if (c)
    return c;
  if (t.validators.length === 0)
    return;
  const a = e.join(ve);
  return t.validators.find(({
    validator: l
  }) => l(a))?.classGroupId;
}, Ce = /^\[(.+)\]$/, rt = (e) => {
  if (Ce.test(e)) {
    const t = Ce.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, nt = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return at(Object.entries(e.classGroups), r).forEach(([a, l]) => {
    ge(l, n, a, t);
  }), n;
}, ge = (e, t, r, n) => {
  e.forEach((c) => {
    if (typeof c == "string") {
      const a = c === "" ? t : _e(t, c);
      a.classGroupId = r;
      return;
    }
    if (typeof c == "function") {
      if (st(c)) {
        ge(c(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: c,
        classGroupId: r
      });
      return;
    }
    Object.entries(c).forEach(([a, l]) => {
      ge(l, _e(t, a), r, n);
    });
  });
}, _e = (e, t) => {
  let r = e;
  return t.split(ve).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, st = (e) => e.isThemeGetter, at = (e, t) => t ? e.map(([r, n]) => {
  const c = n.map((a) => typeof a == "string" ? t + a : typeof a == "object" ? Object.fromEntries(Object.entries(a).map(([l, o]) => [t + l, o])) : a);
  return [r, c];
}) : e, ot = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const c = (a, l) => {
    r.set(a, l), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(a) {
      let l = r.get(a);
      if (l !== void 0)
        return l;
      if ((l = n.get(a)) !== void 0)
        return c(a, l), l;
    },
    set(a, l) {
      r.has(a) ? r.set(a, l) : c(a, l);
    }
  };
}, Pe = "!", it = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, c = t[0], a = t.length, l = (o) => {
    const h = [];
    let v = 0, S = 0, k;
    for (let y = 0; y < o.length; y++) {
      let N = o[y];
      if (v === 0) {
        if (N === c && (n || o.slice(y, y + a) === t)) {
          h.push(o.slice(S, y)), S = y + a;
          continue;
        }
        if (N === "/") {
          k = y;
          continue;
        }
      }
      N === "[" ? v++ : N === "]" && v--;
    }
    const g = h.length === 0 ? o : o.substring(S), f = g.startsWith(Pe), j = f ? g.substring(1) : g, b = k && k > S ? k - S : void 0;
    return {
      modifiers: h,
      hasImportantModifier: f,
      baseClassName: j,
      maybePostfixModifierPosition: b
    };
  };
  return r ? (o) => r({
    className: o,
    parseClassName: l
  }) : l;
}, lt = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((n) => {
    n[0] === "[" ? (t.push(...r.sort(), n), r = []) : r.push(n);
  }), t.push(...r.sort()), t;
}, ct = (e) => ({
  cache: ot(e.cacheSize),
  parseClassName: it(e),
  ...tt(e)
}), dt = /\s+/, ut = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: c
  } = t, a = [], l = e.trim().split(dt);
  let o = "";
  for (let h = l.length - 1; h >= 0; h -= 1) {
    const v = l[h], {
      modifiers: S,
      hasImportantModifier: k,
      baseClassName: g,
      maybePostfixModifierPosition: f
    } = r(v);
    let j = !!f, b = n(j ? g.substring(0, f) : g);
    if (!b) {
      if (!j) {
        o = v + (o.length > 0 ? " " + o : o);
        continue;
      }
      if (b = n(g), !b) {
        o = v + (o.length > 0 ? " " + o : o);
        continue;
      }
      j = !1;
    }
    const y = lt(S).join(":"), N = k ? y + Pe : y, z = N + b;
    if (a.includes(z))
      continue;
    a.push(z);
    const O = c(b, j);
    for (let L = 0; L < O.length; ++L) {
      const W = O[L];
      a.push(N + W);
    }
    o = v + (o.length > 0 ? " " + o : o);
  }
  return o;
};
function pt() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Re(t)) && (n && (n += " "), n += r);
  return n;
}
const Re = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = Re(e[n])) && (r && (r += " "), r += t);
  return r;
};
function ht(e, ...t) {
  let r, n, c, a = l;
  function l(h) {
    const v = t.reduce((S, k) => k(S), e());
    return r = ct(v), n = r.cache.get, c = r.cache.set, a = o, o(h);
  }
  function o(h) {
    const v = n(h);
    if (v)
      return v;
    const S = ut(h, r);
    return c(h, S), S;
  }
  return function() {
    return a(pt.apply(null, arguments));
  };
}
const x = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, Le = /^\[(?:([a-z-]+):)?(.+)\]$/i, mt = /^\d+\/\d+$/, ft = /* @__PURE__ */ new Set(["px", "full", "screen"]), gt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, bt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, yt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, xt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, I = (e) => X(e) || ft.has(e) || mt.test(e), U = (e) => Y(e, "length", Tt), X = (e) => !!e && !Number.isNaN(Number(e)), fe = (e) => Y(e, "number", X), se = (e) => !!e && Number.isInteger(Number(e)), wt = (e) => e.endsWith("%") && X(e.slice(0, -1)), p = (e) => Le.test(e), D = (e) => gt.test(e), St = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Nt = (e) => Y(e, St, Fe), kt = (e) => Y(e, "position", Fe), Ct = /* @__PURE__ */ new Set(["image", "url"]), _t = (e) => Y(e, Ct, zt), At = (e) => Y(e, "", jt), ae = () => !0, Y = (e, t, r) => {
  const n = Le.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, Tt = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  bt.test(e) && !yt.test(e)
), Fe = () => !1, jt = (e) => xt.test(e), zt = (e) => vt.test(e), Et = () => {
  const e = x("colors"), t = x("spacing"), r = x("blur"), n = x("brightness"), c = x("borderColor"), a = x("borderRadius"), l = x("borderSpacing"), o = x("borderWidth"), h = x("contrast"), v = x("grayscale"), S = x("hueRotate"), k = x("invert"), g = x("gap"), f = x("gradientColorStops"), j = x("gradientColorStopPositions"), b = x("inset"), y = x("margin"), N = x("opacity"), z = x("padding"), O = x("saturate"), L = x("scale"), W = x("sepia"), Z = x("skew"), K = x("space"), ie = x("translate"), C = () => ["auto", "contain", "none"], B = () => ["auto", "hidden", "clip", "visible", "scroll"], H = () => ["auto", p, t], m = () => [p, t], ee = () => ["", I, U], F = () => ["auto", X, p], M = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], A = () => ["solid", "dashed", "dotted", "double", "none"], d = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], E = () => ["", "0", p], $ = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], _ = () => [X, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ae],
      spacing: [I, U],
      blur: ["none", "", D, p],
      brightness: _(),
      borderColor: [e],
      borderRadius: ["none", "", "full", D, p],
      borderSpacing: m(),
      borderWidth: ee(),
      contrast: _(),
      grayscale: E(),
      hueRotate: _(),
      invert: E(),
      gap: m(),
      gradientColorStops: [e],
      gradientColorStopPositions: [wt, U],
      inset: H(),
      margin: H(),
      opacity: _(),
      padding: m(),
      saturate: _(),
      scale: _(),
      sepia: E(),
      skew: _(),
      space: m(),
      translate: m()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", p]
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
        columns: [D]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": $()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": $()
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
        object: [...M(), p]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: B()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": B()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": B()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: C()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": C()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": C()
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
        inset: [b]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [b]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [b]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [b]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [b]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [b]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [b]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [b]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [b]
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
        z: ["auto", se, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: H()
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
        flex: ["1", "auto", "initial", "none", p]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: E()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: E()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", se, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [ae]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", se, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": F()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": F()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [ae]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [se, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": F()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": F()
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
        "auto-cols": ["auto", "min", "max", "fr", p]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", p]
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
        justify: ["normal", ...P()]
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
        content: ["normal", ...P(), "baseline"]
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
        "place-content": [...P(), "baseline"]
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
        p: [z]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [z]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [z]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [z]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [z]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [z]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [z]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [z]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [z]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [y]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [y]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [y]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [y]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [y]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [y]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [y]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [y]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [y]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [K]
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
        "space-y": [K]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", p, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [p, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [p, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [D]
        }, D]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [p, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [p, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [p, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [p, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", D, U]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", fe]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ae]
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
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", p]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", X, fe]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", I, p]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", p]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", p]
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
        "placeholder-opacity": [N]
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
        "text-opacity": [N]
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
        decoration: [...A(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", I, U]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", I, p]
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
        indent: m()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", p]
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
        content: ["none", p]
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
        "bg-opacity": [N]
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
        bg: [...M(), kt]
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
        bg: ["auto", "cover", "contain", Nt]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, _t]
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
        from: [j]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [j]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [j]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [f]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [f]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [f]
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
        border: [o]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [o]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [o]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [o]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [o]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [o]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [o]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [o]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [o]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [N]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...A(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [o]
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
        "divide-y": [o]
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
        "divide-opacity": [N]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: A()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [c]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [c]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [c]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [c]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [c]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [c]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [c]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [c]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [c]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [c]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...A()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [I, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [I, U]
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
        "ring-opacity": [N]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [I, U]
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
        shadow: ["", "inner", "none", D, At]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [ae]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [N]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...d(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": d()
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
        contrast: [h]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", D, p]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [v]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [S]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: [k]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [O]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [W]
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
        "backdrop-contrast": [h]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [v]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [S]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": [k]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [N]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [O]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [W]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", p]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: _()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", p]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: _()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", p]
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
        rotate: [se, p]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [ie]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [ie]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [Z]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [Z]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", p]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", p]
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
        "scroll-m": m()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": m()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": m()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": m()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": m()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": m()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": m()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": m()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": m()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": m()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": m()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": m()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": m()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": m()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": m()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": m()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": m()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": m()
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
        "will-change": ["auto", "scroll", "contents", "transform", p]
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
        stroke: [I, U, fe]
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
}, $t = /* @__PURE__ */ ht(Et);
function qt(...e) {
  return $t(et(e));
}
const Mt = "copanel_mobile_desktop_site";
function Pt() {
  try {
    return localStorage.getItem(Mt) === "1";
  } catch {
    return !1;
  }
}
function Rt(e = window.innerWidth) {
  return Pt() || e >= 1024;
}
const Lt = ze(null);
function Ft() {
  return Ee(Lt);
}
function It() {
  return Ft()?.isWindowed === !0;
}
function Ot({ children: e, className: t, constrained: r = !1 }) {
  const { theme: n } = $e(), c = It(), a = n === "dark", l = !c && !Rt();
  return /* @__PURE__ */ i(
    "div",
    {
      className: qt(
        "flex flex-col transition-colors duration-200",
        c ? "h-full min-h-0" : l ? "min-h-0" : "min-h-screen",
        a ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !c && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
class Ae extends Error {
  constructor(r, n, c, a) {
    super(n);
    R(this, "code");
    R(this, "status");
    R(this, "details");
    this.code = r, this.status = c, this.details = a;
  }
}
async function q(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, n = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (n.Authorization = `Bearer ${r}`);
  const c = {
    method: t.method || "GET",
    headers: n,
    signal: t.signal
  };
  t.body !== void 0 && (c.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const a = await fetch(e, c);
  let l = null;
  const o = await a.text();
  if (o)
    try {
      l = JSON.parse(o);
    } catch {
      l = o;
    }
  if (t.raw)
    return l;
  if (!a.ok) {
    const h = l && typeof l == "object" && l.error ? l.error : { code: `HTTP_${a.status}`, message: typeof l == "string" ? l : l?.detail || a.statusText };
    throw new Ae(h.code || `HTTP_${a.status}`, h.message || "Request failed", a.status, h.details);
  }
  if (l && typeof l == "object" && "status" in l) {
    if (l.status === "success")
      return l.data !== void 0 ? l.data : l;
    if (l.status === "error" && l.error)
      throw new Ae(l.error.code, l.error.message, a.status, l.error.details);
  }
  return l;
}
const Ie = "copanel-session-expired", Ut = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Dt(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function Gt(e) {
  if (!e) return !1;
  for (const t of Ut)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Wt() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Ie));
}
function G() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Vt(e) {
  const t = {};
  e && new Headers(e).forEach((c, a) => {
    t[a] = c;
  });
  const r = G();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function Oe(e, t = {}) {
  const r = Vt(t.headers);
  return fetch(e, { ...t, headers: r }).then((n) => (n.status === 401 && !Gt(Dt(e)) && Wt(), n));
}
async function Qt() {
  if (!G()) return null;
  try {
    const e = await Oe("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const Bt = "copanel-platform-sse-degraded", oe = 2e3, Ht = 6e4, Jt = 3;
async function Xt(e, t, r) {
  const n = e.getReader(), c = new TextDecoder();
  let a = "", l = "message", o = [];
  const h = () => {
    o.length && r(l, o.join(`
`)), l = "message", o = [];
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
      const { done: v, value: S } = await n.read();
      if (v) {
        if (a += c.decode(), a) {
          const g = a;
          a = "", g === "" ? h() : g.startsWith("event:") ? l = g.slice(6).trim() : g.startsWith("data:") && o.push(g.slice(5).replace(/^ /, ""));
        }
        h();
        return;
      }
      a += c.decode(S, { stream: !0 });
      const k = a.split(/\r?\n/);
      a = k.pop() ?? "";
      for (const g of k) {
        if (g === "") {
          h();
          continue;
        }
        if (!g.startsWith(":")) {
          if (g.startsWith("event:")) {
            l = g.slice(6).trim();
            continue;
          }
          g.startsWith("data:") && o.push(g.slice(5).replace(/^ /, ""));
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
class Yt {
  constructor() {
    R(this, "abort", null);
    R(this, "handlers", /* @__PURE__ */ new Map());
    R(this, "retryDelay", oe);
    R(this, "retryTimer", null);
    R(this, "failureCount", 0);
    R(this, "connecting", !1);
    R(this, "streamOpen", !1);
    R(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    R(this, "gaveUp", !1);
  }
  on(t, r) {
    let n = this.handlers.get(t);
    return n || (n = /* @__PURE__ */ new Set(), this.handlers.set(t, n)), n.add(r), this.ensureConnected(), () => {
      n.delete(r), n.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, r) {
    const n = this.handlers.get(t);
    n && n.forEach((c) => {
      try {
        c(r);
      } catch (a) {
        console.error("event handler failed", t, a);
      }
    });
  }
  async buildUrl() {
    if (!G()) return null;
    const t = await Qt();
    return t ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: t
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || G() && (this.connecting = !0, this.buildUrl().then((t) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!t) {
          if (!G()) {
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
      if (this.failureCount = 0, this.retryDelay = oe, await Xt(n.body, r.signal, (c, a) => {
        this.onStreamMessage(), (c === "jobs" || c === "notifications") && this.parseAndEmit(c, a);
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
    if (!G()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await Oe("/api/auth/me")).status === 401 || !G()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Jt;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = oe;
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Ht), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = oe);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Bt));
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
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = oe, this.handlers.size > 0 && G() && this.ensureConnected());
  }
}
const de = new Yt();
function Zt(e) {
  de.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Zt();
});
typeof window < "u" && window.addEventListener(Ie, () => {
  de.stop();
});
function Ue(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (n) => {
      const c = typeof n == "function" ? n(t) : n;
      if (!c || Object.keys(c).length === 0) return;
      let a = !1;
      for (const l of Object.keys(c))
        if (t[l] !== c[l]) {
          a = !0;
          break;
        }
      a && (t = { ...t, ...c }, r.forEach((l) => l()));
    },
    subscribe: (n) => (r.add(n), () => r.delete(n))
  };
}
const we = Ue({ jobs: {}, order: [], lastFetch: 0 });
function Kt() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Te(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function J(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = Te(e[t], r);
  if (n) return n;
  const c = Te(e[`${t}_i18n`], r);
  if (c) return c;
  const a = e[`${t}_${r}`];
  if (typeof a == "string" && a) return a;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const o = e[`${t}_vi`];
  if (typeof o == "string" && o) return o;
}
function be(e) {
  const t = Kt(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: J(e, "title", t) || J(r, "title", t) || e?.title || "",
    message: J(e, "message", t) || J(r, "message", t) || e?.message,
    error: J(e, "error", t) || J(r, "error", t) || e?.error || null
  };
}
function ye(e) {
  const t = be(e);
  we.setState((r) => {
    const n = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let c = r.order;
    return c.includes(t.id) || (c = [t.id, ...c].slice(0, 200)), { jobs: n, order: c };
  });
}
de.on("jobs", (e) => {
  if (e?.job) {
    ye(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = we.getState().jobs[e.job_id];
    t && ye({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const er = {
  async refresh(e = 50) {
    const t = await q(`/api/platform/jobs?limit=${e}`), r = Array.isArray(t) ? t : [];
    we.setState(() => {
      const n = {}, c = [];
      for (const a of r) {
        if (!a || typeof a != "object" || !a.id) continue;
        const l = be(a);
        n[l.id] = l, c.push(l.id);
      }
      return { jobs: n, order: c, lastFetch: Date.now() };
    });
  },
  async get(e) {
    const t = await q(`/api/platform/jobs/${e}`), r = be(t);
    return ye(r), r;
  },
  async cancel(e) {
    return q(`/api/platform/jobs/${e}/cancel`, { method: "POST" });
  }
}, xe = Ue({ inbox: [], unread: 0, toasts: [] }), tr = 6e3;
function rr() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function je(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function ce(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = je(e[t], r);
  if (n) return n;
  const c = je(e[`${t}_i18n`], r);
  if (c) return c;
  const a = e[`${t}_${r}`];
  if (typeof a == "string" && a) return a;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const o = e[`${t}_vi`];
  if (typeof o == "string" && o) return o;
}
function nr(e) {
  const t = rr(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, n = ce(e, "title", t) || ce(r, "title", t) || e?.title || "", c = ce(e, "body", t) || ce(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: n,
    body: c
  };
}
function sr(e) {
  xe.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    xe.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, tr);
}
de.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = nr(e.notification);
    sr({ ...t, ephemeral: !0 }), xe.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
function cr() {
  const { theme: e, language: t } = $e(), r = e === "dark", [n, c] = T("overview"), [a, l] = T(null), [o, h] = T(null), [v, S] = T([]), [k, g] = T([]), [f, j] = T(null), [b, y] = T("/home"), [N, z] = T(!0), [O, L] = T(!0), [W, Z] = T(100), [K, ie] = T(!1), [C, B] = T(null), [H, m] = T(null), [ee, F] = T(null), [M, A] = T(!1), d = {
    en: {
      title: "ClamAV",
      desc: "Antivirus signatures, malware scans, detections, and quarantine control.",
      overview: "Overview",
      scan: "Scan",
      detections: "Detections",
      quarantine: "Quarantine",
      settings: "Settings",
      notInstalled: "ClamAV binaries not detected yet. Install the AppStore package dependencies first.",
      installed: "Installed",
      selectedEngine: "Selected engine",
      signatures: "Signatures",
      services: "Services",
      quickScanHome: "Quick scan /home",
      quickScanWeb: "Quick scan /var/www",
      updateDb: "Update signatures",
      scanPath: "Scan path",
      recursive: "Recursive",
      includeArchives: "Include archives",
      maxFileSize: "Max file size (MB)",
      autoQuarantine: "Auto quarantine infected files",
      startScan: "Start scan",
      stopScan: "Stop scan",
      stopUpdate: "Stop update",
      currentScan: "Current scan",
      recentScans: "Recent scans",
      infected: "Infected",
      scanned: "Scanned",
      errors: "Errors",
      scanLogs: "Scan logs",
      path: "Path",
      signature: "Signature",
      status: "Status",
      actions: "Actions",
      quarantineNow: "Quarantine",
      restore: "Restore",
      deleteForever: "Delete forever",
      emptyDetections: "No detections yet.",
      emptyQuarantine: "Quarantine is empty.",
      quarantineDir: "Quarantine directory",
      defaultTargets: "Default scan targets (one per line)",
      excludePaths: "Exclude paths (one per line)",
      retentionDays: "Retention days",
      preferredEngine: "Preferred engine",
      auto: "Auto",
      saveSettings: "Save settings",
      refresh: "Refresh",
      lastUpdateJob: "Signature update job",
      ready: "Ready",
      active: "Active",
      inactive: "Inactive",
      queued: "Queued",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      quarantinedState: "Quarantined",
      restoredState: "Restored",
      deletedState: "Deleted",
      detectedState: "Detected",
      browserHint: "Use custom path for targeted scans (example: /home/site/public_html).",
      saveOk: "Saved.",
      started: "Started.",
      actionOk: "Action completed."
    },
    vi: {
      title: "ClamAV",
      desc: "Quản lý chữ ký antivirus, quét malware, danh sách phát hiện và khu cách ly.",
      overview: "Tổng quan",
      scan: "Quét",
      detections: "Phát hiện",
      quarantine: "Cách ly",
      settings: "Cài đặt",
      notInstalled: "Chưa thấy binary ClamAV. Hãy cài dependency của gói AppStore trước.",
      installed: "Đã cài",
      selectedEngine: "Engine đang dùng",
      signatures: "Chữ ký",
      services: "Dịch vụ",
      quickScanHome: "Quét nhanh /home",
      quickScanWeb: "Quét nhanh /var/www",
      updateDb: "Cập nhật chữ ký",
      scanPath: "Đường dẫn quét",
      recursive: "Đệ quy",
      includeArchives: "Quét file nén",
      maxFileSize: "Cỡ file tối đa (MB)",
      autoQuarantine: "Tự cách ly file nhiễm",
      startScan: "Bắt đầu quét",
      stopScan: "Dừng quét",
      stopUpdate: "Dừng cập nhật",
      currentScan: "Lần quét hiện tại",
      recentScans: "Lần quét gần đây",
      infected: "Nhiễm",
      scanned: "Đã quét",
      errors: "Lỗi",
      scanLogs: "Log quét",
      path: "Đường dẫn",
      signature: "Chữ ký",
      status: "Trạng thái",
      actions: "Thao tác",
      quarantineNow: "Cách ly",
      restore: "Khôi phục",
      deleteForever: "Xóa vĩnh viễn",
      emptyDetections: "Chưa có phát hiện nào.",
      emptyQuarantine: "Khu cách ly đang trống.",
      quarantineDir: "Thư mục cách ly",
      defaultTargets: "Mục tiêu quét mặc định (mỗi dòng một path)",
      excludePaths: "Đường dẫn loại trừ (mỗi dòng một path)",
      retentionDays: "Số ngày giữ",
      preferredEngine: "Engine ưu tiên",
      auto: "Tự động",
      saveSettings: "Lưu cài đặt",
      refresh: "Làm mới",
      lastUpdateJob: "Job cập nhật chữ ký",
      ready: "Sẵn sàng",
      active: "Đang chạy",
      inactive: "Không chạy",
      queued: "Đang chờ",
      running: "Đang chạy",
      completed: "Hoàn tất",
      failed: "Thất bại",
      cancelled: "Đã hủy",
      quarantinedState: "Đã cách ly",
      restoredState: "Đã khôi phục",
      deletedState: "Đã xóa",
      detectedState: "Mới phát hiện",
      browserHint: "Có thể nhập path riêng để quét mục tiêu cụ thể (ví dụ: /home/site/public_html).",
      saveOk: "Đã lưu.",
      started: "Đã bắt đầu.",
      actionOk: "Đã thực hiện xong."
    }
  }[t], P = `${r ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"} border rounded-xl p-5`, E = `w-full px-3 py-2 rounded-lg border text-sm ${r ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-300"}`, $ = `block text-xs font-medium mb-1 ${r ? "text-slate-400" : "text-slate-500"}`, _ = me(async () => {
    const s = await q("/api/clamav/overview");
    l(s), h(s.settings), !b && s.settings.default_scan_targets[0] && y(s.settings.default_scan_targets[0]);
  }, [b]), ue = me(async () => {
    const s = await q("/api/clamav/detections");
    S(s.items || []), g(s.quarantine || []);
  }, []), te = me(async () => {
    await Promise.all([_(), ue()]);
  }, [ue, _]);
  le(() => {
    te().catch((s) => m(s.message));
  }, [te]), le(() => {
    o && (L(o.include_archives), Z(o.max_file_size_mb), !b.trim() && o.default_scan_targets[0] && y(o.default_scan_targets[0]));
  }, [o, b]), le(() => {
    if (!f?.id || !f.job || !["queued", "running"].includes(f.job.status)) return;
    const s = window.setInterval(() => {
      q(`/api/clamav/scan/${f.id}`).then((w) => {
        j(w), (!w.job || !["queued", "running"].includes(w.job.status)) && te().catch(() => {
        });
      }).catch(() => {
      });
    }, 2e3);
    return () => window.clearInterval(s);
  }, [f?.id, f?.job?.status, te]), le(() => {
    if (!C?.id || !["queued", "running"].includes(C.status)) return;
    const s = window.setInterval(() => {
      q(`/api/platform/jobs/${C.id}`).then((w) => {
        B(w), ["queued", "running"].includes(w.status) || _().catch(() => {
        });
      }).catch(() => {
      });
    }, 2e3);
    return () => window.clearInterval(s);
  }, [C?.id, C?.status, _]);
  const V = (s) => s === "active" || s === "success" || s === "completed" || s === "restored" ? "text-emerald-500" : s === "running" || s === "queued" || s === "quarantined" ? "text-blue-500" : s === "failed" || s === "deleted" || s === "quarantine_failed" || s === "restore_failed" ? "text-red-500" : s === "cancelled" ? "text-slate-500" : s === "detected" ? "text-amber-500" : r ? "text-slate-300" : "text-slate-600", Q = (s) => {
    switch (s) {
      case "active":
        return d.active;
      case "inactive":
        return d.inactive;
      case "queued":
        return d.queued;
      case "running":
        return d.running;
      case "completed":
      case "success":
        return d.completed;
      case "failed":
        return d.failed;
      case "cancelled":
        return d.cancelled;
      case "quarantined":
        return d.quarantinedState;
      case "restored":
        return d.restoredState;
      case "deleted":
        return d.deletedState;
      case "detected":
        return d.detectedState;
      default:
        return s || "—";
    }
  }, De = async () => {
    if (o) {
      A(!0), m(null);
      try {
        const s = await q("/api/clamav/settings", {
          method: "PUT",
          body: o
        });
        h(s), F(d.saveOk), await _();
      } catch (s) {
        m(s.message);
      } finally {
        A(!1);
      }
    }
  }, pe = async (s) => {
    A(!0), m(null);
    try {
      const w = await q("/api/clamav/scan", {
        method: "POST",
        body: {
          path: s || b,
          recursive: N,
          include_archives: O,
          max_file_size_mb: W,
          auto_quarantine: K
        }
      }), re = await q(`/api/clamav/scan/${w.scan_id}`);
      j(re), c("scan"), F(d.started);
    } catch (w) {
      m(w.message);
    } finally {
      A(!1);
    }
  }, Ge = async () => {
    A(!0), m(null);
    try {
      const s = await q("/api/clamav/update-signatures", {
        method: "POST",
        body: { force: !1 }
      }), w = await q(`/api/platform/jobs/${s.job_id}`);
      B(w), F(d.started);
    } catch (s) {
      m(s.message);
    } finally {
      A(!1);
    }
  }, Se = async (s) => {
    if (s) {
      A(!0), m(null);
      try {
        await er.cancel(s), F(d.cancelled);
      } catch (w) {
        m(w.message);
      } finally {
        A(!1);
      }
    }
  }, he = async (s, w) => {
    A(!0), m(null);
    try {
      if (await q(s, {
        method: "POST",
        body: { detection_id: w }
      }), F(d.actionOk), await ue(), await _(), f?.id) {
        const re = await q(`/api/clamav/scan/${f.id}`);
        j(re);
      }
    } catch (re) {
      m(re.message);
    } finally {
      A(!1);
    }
  }, We = ["overview", "scan", "detections", "quarantine", "settings"], Ne = !!(f?.job && ["queued", "running"].includes(f.job.status)), ke = !!(C && ["queued", "running"].includes(C.status)), Ve = Je(() => f?.job?.logs || [], [f?.job?.logs]);
  return /* @__PURE__ */ i(Ot, { constrained: !0, children: /* @__PURE__ */ u("div", { className: `p-4 md:p-6 space-y-6 ${r ? "text-slate-100" : "text-slate-900"}`, children: [
    /* @__PURE__ */ u("div", { className: "flex flex-wrap items-start justify-between gap-4", children: [
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ u("h1", { className: "text-2xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ i(ne.ShieldAlert, { className: "w-7 h-7 text-emerald-500" }),
          d.title
        ] }),
        /* @__PURE__ */ i("p", { className: `mt-1 text-sm ${r ? "text-slate-400" : "text-slate-500"}`, children: d.desc })
      ] }),
      /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: `px-3 py-2 rounded-lg border text-sm ${r ? "border-slate-700 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-100"}`,
            onClick: () => te().catch((s) => m(s.message)),
            children: d.refresh
          }
        ),
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            className: "px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50",
            onClick: Ge,
            disabled: M || ke,
            children: d.updateDb
          }
        )
      ] })
    ] }),
    H && /* @__PURE__ */ i("div", { className: "rounded-lg border border-red-300 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300", children: H }),
    ee && /* @__PURE__ */ i("div", { className: "rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300", children: ee }),
    /* @__PURE__ */ i("div", { className: "flex flex-wrap gap-2", children: We.map((s) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        onClick: () => c(s),
        className: `px-3 py-2 rounded-lg text-sm font-medium ${n === s ? "bg-blue-600 text-white" : r ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`,
        children: d[s]
      },
      s
    )) }),
    n === "overview" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
      !a?.installed && /* @__PURE__ */ i("div", { className: "rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300", children: d.notInstalled }),
      /* @__PURE__ */ i("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4", children: [
        { label: d.installed, value: a?.installed ? d.ready : "No", icon: ne.ShieldCheck },
        { label: d.selectedEngine, value: a?.engine?.selected || "—", icon: ne.Cpu },
        { label: d.signatures, value: a?.signatures?.version || "—", icon: ne.Database },
        { label: d.detections, value: String(a?.stats?.total_detections || 0), icon: ne.Bug }
      ].map((s) => /* @__PURE__ */ u("div", { className: P, children: [
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ i(s.icon, { className: "w-4 h-4 text-blue-500" }),
          /* @__PURE__ */ i("span", { className: `text-xs font-medium uppercase ${r ? "text-slate-400" : "text-slate-500"}`, children: s.label })
        ] }),
        /* @__PURE__ */ i("p", { className: "text-lg font-semibold break-all", children: s.value })
      ] }, s.label)) }),
      /* @__PURE__ */ u("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ u("div", { className: P, children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold mb-3", children: d.services }),
          /* @__PURE__ */ u("div", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ u("p", { children: [
              /* @__PURE__ */ i("span", { className: $, children: "clamd" }),
              /* @__PURE__ */ i("span", { className: V(a?.services?.clamd?.status), children: Q(a?.services?.clamd?.status) })
            ] }),
            /* @__PURE__ */ u("p", { children: [
              /* @__PURE__ */ i("span", { className: $, children: "freshclam" }),
              /* @__PURE__ */ i("span", { className: V(a?.services?.freshclam?.status), children: Q(a?.services?.freshclam?.status) })
            ] }),
            /* @__PURE__ */ u("p", { children: [
              /* @__PURE__ */ i("span", { className: $, children: d.signatures }),
              /* @__PURE__ */ i("span", { children: a?.signatures?.updated_at || "—" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: P, children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold mb-3", children: d.recentScans }),
          /* @__PURE__ */ u("div", { className: "space-y-3", children: [
            (a?.recent_scans || []).length === 0 && /* @__PURE__ */ i("p", { className: `text-sm ${r ? "text-slate-400" : "text-slate-500"}`, children: "—" }),
            (a?.recent_scans || []).map((s) => /* @__PURE__ */ u("div", { className: `rounded-lg border p-3 ${r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50"}`, children: [
              /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-3", children: [
                /* @__PURE__ */ u("div", { children: [
                  /* @__PURE__ */ i("p", { className: "font-medium break-all", children: s.path }),
                  /* @__PURE__ */ i("p", { className: "text-xs text-slate-500", children: s.engine || "—" })
                ] }),
                /* @__PURE__ */ i("span", { className: `text-sm font-medium ${V(s.status)}`, children: Q(s.status) })
              ] }),
              /* @__PURE__ */ u("p", { className: `mt-2 text-xs ${r ? "text-slate-400" : "text-slate-500"}`, children: [
                d.infected,
                ": ",
                s.infected_count
              ] })
            ] }, s.id))
          ] })
        ] })
      ] })
    ] }),
    n === "scan" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
      /* @__PURE__ */ u("div", { className: P, children: [
        /* @__PURE__ */ u("div", { className: "flex flex-wrap gap-2 mb-4", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-2 rounded-lg bg-slate-700 text-white text-sm", onClick: () => pe("/home"), disabled: M, children: d.quickScanHome }),
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-2 rounded-lg bg-slate-700 text-white text-sm", onClick: () => pe("/var/www"), disabled: M, children: d.quickScanWeb })
        ] }),
        /* @__PURE__ */ i("label", { className: $, children: d.scanPath }),
        /* @__PURE__ */ i("input", { className: E, value: b, onChange: (s) => y(s.target.value), placeholder: "/home/site/public_html" }),
        /* @__PURE__ */ i("p", { className: "mt-1 text-xs text-slate-500", children: d.browserHint }),
        /* @__PURE__ */ u("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mt-4", children: [
          /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ i("input", { type: "checkbox", checked: N, onChange: (s) => z(s.target.checked) }),
            d.recursive
          ] }),
          /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ i("input", { type: "checkbox", checked: O, onChange: (s) => L(s.target.checked) }),
            d.includeArchives
          ] }),
          /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
            /* @__PURE__ */ i("input", { type: "checkbox", checked: K, onChange: (s) => ie(s.target.checked) }),
            d.autoQuarantine
          ] }),
          /* @__PURE__ */ u("div", { children: [
            /* @__PURE__ */ i("label", { className: $, children: d.maxFileSize }),
            /* @__PURE__ */ i("input", { className: E, type: "number", min: 1, max: 2048, value: W, onChange: (s) => Z(Number(s.target.value)) })
          ] })
        ] }),
        /* @__PURE__ */ i("button", { type: "button", className: "mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50", disabled: M || Ne || !b.trim(), onClick: () => pe(), children: d.startScan })
      ] }),
      f && /* @__PURE__ */ u("div", { className: P, children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold", children: d.currentScan }),
          /* @__PURE__ */ u("div", { className: "flex items-center gap-2", children: [
            Ne && /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50",
                disabled: M,
                onClick: () => Se(f.job?.id),
                children: d.stopScan
              }
            ),
            /* @__PURE__ */ i("span", { className: `text-sm font-medium ${V(f.job?.status || f.status)}`, children: Q(f.job?.status || f.status) })
          ] })
        ] }),
        /* @__PURE__ */ i("p", { className: "text-sm break-all", children: f.path }),
        /* @__PURE__ */ u("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3 mt-4 text-sm", children: [
          /* @__PURE__ */ u("div", { children: [
            d.infected,
            ": ",
            /* @__PURE__ */ i("strong", { children: f.summary?.infected_count || 0 })
          ] }),
          /* @__PURE__ */ u("div", { children: [
            d.scanned,
            ": ",
            /* @__PURE__ */ i("strong", { children: f.summary?.scanned_count || 0 })
          ] }),
          /* @__PURE__ */ u("div", { children: [
            d.errors,
            ": ",
            /* @__PURE__ */ i("strong", { children: f.summary?.error_count || 0 })
          ] })
        ] }),
        /* @__PURE__ */ i("div", { className: `mt-4 h-2 w-full overflow-hidden rounded-full ${r ? "bg-slate-800" : "bg-slate-200"}`, children: /* @__PURE__ */ i("div", { className: "h-full bg-blue-600 rounded-full transition-all", style: { width: `${f.job?.progress || 0}%` } }) }),
        /* @__PURE__ */ u("div", { className: "mt-4", children: [
          /* @__PURE__ */ i("div", { className: `mb-2 text-xs font-medium uppercase ${r ? "text-slate-400" : "text-slate-500"}`, children: d.scanLogs }),
          /* @__PURE__ */ i("pre", { className: `max-h-80 overflow-auto rounded-lg border p-3 text-[11px] whitespace-pre-wrap ${r ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-700"}`, children: Ve.map((s) => s.line).join(`
`) || "—" })
        ] })
      ] }),
      C && /* @__PURE__ */ u("div", { className: P, children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold", children: d.lastUpdateJob }),
          ke && /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50",
              disabled: M,
              onClick: () => Se(C.id),
              children: d.stopUpdate
            }
          )
        ] }),
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-3 text-sm", children: [
          /* @__PURE__ */ i("span", { children: Q(C.status) }),
          /* @__PURE__ */ u("span", { children: [
            C.progress || 0,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ i("pre", { className: `mt-3 max-h-52 overflow-auto rounded-lg border p-3 text-[11px] whitespace-pre-wrap ${r ? "bg-slate-950 border-slate-800 text-slate-300" : "bg-slate-50 border-slate-200 text-slate-700"}`, children: (C.logs || []).map((s) => s.line).join(`
`) || C.message || "—" })
      ] })
    ] }),
    n === "detections" && /* @__PURE__ */ u("div", { className: P, children: [
      (v || []).length === 0 && /* @__PURE__ */ i("p", { className: `text-sm ${r ? "text-slate-400" : "text-slate-500"}`, children: d.emptyDetections }),
      /* @__PURE__ */ i("div", { className: "space-y-3", children: v.filter((s) => s.status !== "quarantined").map((s) => /* @__PURE__ */ u("div", { className: `rounded-lg border p-3 ${r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ u("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
          /* @__PURE__ */ u("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ i("p", { className: "font-medium break-all", children: s.path }),
            /* @__PURE__ */ i("p", { className: `text-sm ${V(s.status)}`, children: s.signature }),
            s.action_error && /* @__PURE__ */ i("p", { className: "text-xs text-red-500 mt-1", children: s.action_error })
          ] }),
          /* @__PURE__ */ i("span", { className: `text-sm font-medium ${V(s.status)}`, children: Q(s.status) })
        ] }),
        /* @__PURE__ */ i("div", { className: "mt-3 flex flex-wrap gap-2", children: s.status === "detected" && /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-medium disabled:opacity-50", disabled: M, onClick: () => he("/api/clamav/detections/quarantine", s.id), children: d.quarantineNow }) })
      ] }, s.id)) })
    ] }),
    n === "quarantine" && /* @__PURE__ */ u("div", { className: P, children: [
      k.length === 0 && /* @__PURE__ */ i("p", { className: `text-sm ${r ? "text-slate-400" : "text-slate-500"}`, children: d.emptyQuarantine }),
      /* @__PURE__ */ i("div", { className: "space-y-3", children: k.map((s) => /* @__PURE__ */ u("div", { className: `rounded-lg border p-3 ${r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50"}`, children: [
        /* @__PURE__ */ u("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
          /* @__PURE__ */ u("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ i("p", { className: "font-medium break-all", children: s.original_path || s.path }),
            /* @__PURE__ */ i("p", { className: "text-sm text-amber-500", children: s.signature }),
            /* @__PURE__ */ i("p", { className: "text-xs mt-1 text-slate-500", children: s.quarantine_path || "—" }),
            s.action_error && /* @__PURE__ */ i("p", { className: "text-xs text-red-500 mt-1", children: s.action_error })
          ] }),
          /* @__PURE__ */ i("span", { className: `text-sm font-medium ${V(s.status)}`, children: Q(s.status) })
        ] }),
        /* @__PURE__ */ i("div", { className: "mt-3 flex flex-wrap gap-2", children: s.status === "quarantined" && /* @__PURE__ */ u(He, { children: [
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium disabled:opacity-50", disabled: M, onClick: () => he("/api/clamav/quarantine/restore", s.id), children: d.restore }),
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50", disabled: M, onClick: () => he("/api/clamav/quarantine/delete", s.id), children: d.deleteForever })
        ] }) })
      ] }, s.id)) })
    ] }),
    n === "settings" && o && /* @__PURE__ */ i("div", { className: P, children: /* @__PURE__ */ u("div", { className: "space-y-4", children: [
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ i("label", { className: $, children: d.quarantineDir }),
        /* @__PURE__ */ i("input", { className: E, value: o.quarantine_dir, onChange: (s) => h({ ...o, quarantine_dir: s.target.value }) })
      ] }),
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ i("label", { className: $, children: d.defaultTargets }),
        /* @__PURE__ */ i("textarea", { className: `${E} min-h-28`, value: o.default_scan_targets.join(`
`), onChange: (s) => h({ ...o, default_scan_targets: s.target.value.split(`
`).map((w) => w.trim()).filter(Boolean) }) })
      ] }),
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ i("label", { className: $, children: d.excludePaths }),
        /* @__PURE__ */ i("textarea", { className: `${E} min-h-28`, value: o.exclude_paths.join(`
`), onChange: (s) => h({ ...o, exclude_paths: s.target.value.split(`
`).map((w) => w.trim()).filter(Boolean) }) })
      ] }),
      /* @__PURE__ */ u("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ i("label", { className: $, children: d.retentionDays }),
          /* @__PURE__ */ i("input", { className: E, type: "number", min: 1, max: 365, value: o.retention_days, onChange: (s) => h({ ...o, retention_days: Number(s.target.value) }) })
        ] }),
        /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ i("label", { className: $, children: d.maxFileSize }),
          /* @__PURE__ */ i("input", { className: E, type: "number", min: 1, max: 2048, value: o.max_file_size_mb, onChange: (s) => h({ ...o, max_file_size_mb: Number(s.target.value) }) })
        ] }),
        /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ i("label", { className: $, children: d.preferredEngine }),
          /* @__PURE__ */ u("select", { className: E, value: o.preferred_engine, onChange: (s) => h({ ...o, preferred_engine: s.target.value }), children: [
            /* @__PURE__ */ i("option", { value: "auto", children: d.auto }),
            /* @__PURE__ */ i("option", { value: "clamscan", children: "clamscan" }),
            /* @__PURE__ */ i("option", { value: "clamdscan", children: "clamdscan" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ i("input", { type: "checkbox", checked: o.include_archives, onChange: (s) => h({ ...o, include_archives: s.target.checked }) }),
        d.includeArchives
      ] }),
      /* @__PURE__ */ i("button", { type: "button", className: "px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50", disabled: M, onClick: De, children: d.saveSettings })
    ] }) })
  ] }) });
}
export {
  cr as default
};
