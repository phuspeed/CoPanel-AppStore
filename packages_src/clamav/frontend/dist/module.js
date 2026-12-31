var Qe = Object.defineProperty;
var He = (e, t, r) => t in e ? Qe(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var R = (e, t, r) => He(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as i, jsxs as u, Fragment as Be } from "/assets/react-vendor.js";
import { createContext as ze, useContext as Ee, useState as A, useCallback as me, useEffect as le, useMemo as Je } from "/assets/react-vendor.js";
import { useOutletContext as Xe } from "/assets/router-vendor.js";
import * as ne from "/assets/lucide-vendor.js";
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
    var l = e.length;
    for (t = 0; t < l; t++) e[t] && (r = qe(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function et() {
  for (var e, t, r = 0, n = "", l = arguments.length; r < l; r++) (e = arguments[r]) && (t = qe(e)) && (n && (n += " "), n += t);
  return n;
}
const we = "-", tt = (e) => {
  const t = nt(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (c) => {
      const a = c.split(we);
      return a[0] === "" && a.length !== 1 && a.shift(), Pe(a, t) || rt(c);
    },
    getConflictingClassGroupIds: (c, a) => {
      const h = r[c] || [];
      return a && n[c] ? [...h, ...n[c]] : h;
    }
  };
}, Pe = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), l = n ? Pe(e.slice(1), n) : void 0;
  if (l)
    return l;
  if (t.validators.length === 0)
    return;
  const o = e.join(we);
  return t.validators.find(({
    validator: c
  }) => c(o))?.classGroupId;
}, _e = /^\[(.+)\]$/, rt = (e) => {
  if (_e.test(e)) {
    const t = _e.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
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
  return at(Object.entries(e.classGroups), r).forEach(([o, c]) => {
    be(c, n, o, t);
  }), n;
}, be = (e, t, r, n) => {
  e.forEach((l) => {
    if (typeof l == "string") {
      const o = l === "" ? t : Te(t, l);
      o.classGroupId = r;
      return;
    }
    if (typeof l == "function") {
      if (st(l)) {
        be(l(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: l,
        classGroupId: r
      });
      return;
    }
    Object.entries(l).forEach(([o, c]) => {
      be(c, Te(t, o), r, n);
    });
  });
}, Te = (e, t) => {
  let r = e;
  return t.split(we).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, st = (e) => e.isThemeGetter, at = (e, t) => t ? e.map(([r, n]) => {
  const l = n.map((o) => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([c, a]) => [t + c, a])) : o);
  return [r, l];
}) : e, ot = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const l = (o, c) => {
    r.set(o, c), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let c = r.get(o);
      if (c !== void 0)
        return c;
      if ((c = n.get(o)) !== void 0)
        return l(o, c), c;
    },
    set(o, c) {
      r.has(o) ? r.set(o, c) : l(o, c);
    }
  };
}, Me = "!", it = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, n = t.length === 1, l = t[0], o = t.length, c = (a) => {
    const h = [];
    let v = 0, w = 0, k;
    for (let y = 0; y < a.length; y++) {
      let N = a[y];
      if (v === 0) {
        if (N === l && (n || a.slice(y, y + o) === t)) {
          h.push(a.slice(w, y)), w = y + o;
          continue;
        }
        if (N === "/") {
          k = y;
          continue;
        }
      }
      N === "[" ? v++ : N === "]" && v--;
    }
    const g = h.length === 0 ? a : a.substring(w), f = g.startsWith(Me), j = f ? g.substring(1) : g, b = k && k > w ? k - w : void 0;
    return {
      modifiers: h,
      hasImportantModifier: f,
      baseClassName: j,
      maybePostfixModifierPosition: b
    };
  };
  return r ? (a) => r({
    className: a,
    parseClassName: c
  }) : c;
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
    getConflictingClassGroupIds: l
  } = t, o = [], c = e.trim().split(dt);
  let a = "";
  for (let h = c.length - 1; h >= 0; h -= 1) {
    const v = c[h], {
      modifiers: w,
      hasImportantModifier: k,
      baseClassName: g,
      maybePostfixModifierPosition: f
    } = r(v);
    let j = !!f, b = n(j ? g.substring(0, f) : g);
    if (!b) {
      if (!j) {
        a = v + (a.length > 0 ? " " + a : a);
        continue;
      }
      if (b = n(g), !b) {
        a = v + (a.length > 0 ? " " + a : a);
        continue;
      }
      j = !1;
    }
    const y = lt(w).join(":"), N = k ? y + Me : y, z = N + b;
    if (o.includes(z))
      continue;
    o.push(z);
    const O = l(b, j);
    for (let I = 0; I < O.length; ++I) {
      const W = O[I];
      o.push(N + W);
    }
    a = v + (a.length > 0 ? " " + a : a);
  }
  return a;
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
  let r, n, l, o = c;
  function c(h) {
    const v = t.reduce((w, k) => k(w), e());
    return r = ct(v), n = r.cache.get, l = r.cache.set, o = a, a(h);
  }
  function a(h) {
    const v = n(h);
    if (v)
      return v;
    const w = ut(h, r);
    return l(h, w), w;
  }
  return function() {
    return o(pt.apply(null, arguments));
  };
}
const x = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, Ie = /^\[(?:([a-z-]+):)?(.+)\]$/i, mt = /^\d+\/\d+$/, ft = /* @__PURE__ */ new Set(["px", "full", "screen"]), gt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, bt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, yt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, xt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, F = (e) => X(e) || ft.has(e) || mt.test(e), D = (e) => Y(e, "length", At), X = (e) => !!e && !Number.isNaN(Number(e)), fe = (e) => Y(e, "number", X), se = (e) => !!e && Number.isInteger(Number(e)), wt = (e) => e.endsWith("%") && X(e.slice(0, -1)), p = (e) => Ie.test(e), U = (e) => gt.test(e), St = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Nt = (e) => Y(e, St, Le), kt = (e) => Y(e, "position", Le), Ct = /* @__PURE__ */ new Set(["image", "url"]), _t = (e) => Y(e, Ct, zt), Tt = (e) => Y(e, "", jt), ae = () => !0, Y = (e, t, r) => {
  const n = Ie.exec(e);
  return n ? n[1] ? typeof t == "string" ? n[1] === t : t.has(n[1]) : r(n[2]) : !1;
}, At = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  bt.test(e) && !yt.test(e)
), Le = () => !1, jt = (e) => xt.test(e), zt = (e) => vt.test(e), Et = () => {
  const e = x("colors"), t = x("spacing"), r = x("blur"), n = x("brightness"), l = x("borderColor"), o = x("borderRadius"), c = x("borderSpacing"), a = x("borderWidth"), h = x("contrast"), v = x("grayscale"), w = x("hueRotate"), k = x("invert"), g = x("gap"), f = x("gradientColorStops"), j = x("gradientColorStopPositions"), b = x("inset"), y = x("margin"), N = x("opacity"), z = x("padding"), O = x("saturate"), I = x("scale"), W = x("sepia"), Z = x("skew"), K = x("space"), ie = x("translate"), C = () => ["auto", "contain", "none"], H = () => ["auto", "hidden", "clip", "visible", "scroll"], B = () => ["auto", p, t], m = () => [p, t], ee = () => ["", F, D], L = () => ["auto", X, p], P = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], T = () => ["solid", "dashed", "dotted", "double", "none"], d = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], M = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], E = () => ["", "0", p], $ = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], _ = () => [X, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ae],
      spacing: [F, D],
      blur: ["none", "", U, p],
      brightness: _(),
      borderColor: [e],
      borderRadius: ["none", "", "full", U, p],
      borderSpacing: m(),
      borderWidth: ee(),
      contrast: _(),
      grayscale: E(),
      hueRotate: _(),
      invert: E(),
      gap: m(),
      gradientColorStops: [e],
      gradientColorStopPositions: [wt, D],
      inset: B(),
      margin: B(),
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
        columns: [U]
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
        object: [...P(), p]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: H()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": H()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": H()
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
        basis: B()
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
        "col-start": L()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": L()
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
        "row-start": L()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": L()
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
        justify: ["normal", ...M()]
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
        content: ["normal", ...M(), "baseline"]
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
        "place-content": [...M(), "baseline"]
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
          screen: [U]
        }, U]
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
        text: ["base", U, D]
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
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", F, p]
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
        decoration: [...T(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", F, D]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", F, p]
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
        bg: [...P(), kt]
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
        rounded: [o]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [o]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [o]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [o]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [o]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [o]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [o]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [o]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [o]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [o]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [o]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [o]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [o]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [o]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [o]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [a]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [a]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [a]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [a]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [a]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [a]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [a]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [a]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [a]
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
        border: [...T(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [a]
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
        "divide-y": [a]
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
        divide: T()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [l]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [l]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [l]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [l]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [l]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [l]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [l]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [l]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [l]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [l]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...T()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [F, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [F, D]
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
        "ring-offset": [F, D]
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
        shadow: ["", "inner", "none", U, Tt]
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
        "drop-shadow": ["", "none", U, p]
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
        "hue-rotate": [w]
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
        "backdrop-hue-rotate": [w]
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
        stroke: [F, D, fe]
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
const Pt = "copanel_mobile_desktop_site";
function Mt() {
  try {
    return localStorage.getItem(Pt) === "1";
  } catch {
    return !1;
  }
}
function Rt(e = window.innerWidth) {
  return Mt() || e >= 1024;
}
const It = ze(null);
function Lt() {
  return Ee(It);
}
function Ft() {
  return Lt()?.isWindowed === !0;
}
function Ot({ children: e, className: t, constrained: r = !1 }) {
  const { theme: n } = $e(), l = Ft(), o = n === "dark", c = !l && !Rt();
  return /* @__PURE__ */ i(
    "div",
    {
      className: qt(
        "flex flex-col transition-colors duration-200",
        l ? "h-full min-h-0" : c ? "min-h-0" : "min-h-screen",
        o ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !l && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
class ge extends Error {
  constructor(r, n, l, o) {
    super(n);
    R(this, "code");
    R(this, "status");
    R(this, "details");
    this.code = r, this.status = l, this.details = o;
  }
}
async function q(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, n = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (n.Authorization = `Bearer ${r}`);
  const l = {
    method: t.method || "GET",
    headers: n,
    signal: t.signal
  };
  t.body !== void 0 && (l.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const o = await fetch(e, l), c = await o.text();
  let a = null;
  try {
    a = c ? JSON.parse(c) : null;
  } catch {
    a = null;
  }
  if (!t.raw && (/^\s*</.test(c) || c && a === null && c.trim() !== "null")) {
    const w = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${o.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${o.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new ge("INVALID_RESPONSE", w, o.status);
  }
  if (t.raw)
    return a;
  if (!o.ok) {
    const h = a && typeof a == "object" && a.error ? a.error : { code: `HTTP_${o.status}`, message: typeof a == "string" ? a : a?.detail || o.statusText };
    throw new ge(h.code || `HTTP_${o.status}`, h.message || "Request failed", o.status, h.details);
  }
  if (a && typeof a == "object" && "status" in a) {
    if (a.status === "success")
      return a.data !== void 0 ? a.data : a;
    if (a.status === "error" && a.error)
      throw new ge(a.error.code, a.error.message, o.status, a.error.details);
  }
  return a;
}
const Fe = "copanel-session-expired", Dt = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Ut(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function Gt(e) {
  if (!e) return !1;
  for (const t of Dt)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Wt() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Fe));
}
function G() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Vt(e) {
  const t = {};
  e && new Headers(e).forEach((l, o) => {
    t[o] = l;
  });
  const r = G();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function Oe(e, t = {}) {
  const r = Vt(t.headers);
  return fetch(e, { ...t, headers: r }).then((n) => (n.status === 401 && !Gt(Ut(e)) && Wt(), n));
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
const Ht = "copanel-platform-sse-degraded", oe = 2e3, Bt = 6e4, Jt = 3;
async function Xt(e, t, r) {
  const n = e.getReader(), l = new TextDecoder();
  let o = "", c = "message", a = [];
  const h = () => {
    a.length && r(c, a.join(`
`)), c = "message", a = [];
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
      const { done: v, value: w } = await n.read();
      if (v) {
        if (o += l.decode(), o) {
          const g = o;
          o = "", g === "" ? h() : g.startsWith("event:") ? c = g.slice(6).trim() : g.startsWith("data:") && a.push(g.slice(5).replace(/^ /, ""));
        }
        h();
        return;
      }
      o += l.decode(w, { stream: !0 });
      const k = o.split(/\r?\n/);
      o = k.pop() ?? "";
      for (const g of k) {
        if (g === "") {
          h();
          continue;
        }
        if (!g.startsWith(":")) {
          if (g.startsWith("event:")) {
            c = g.slice(6).trim();
            continue;
          }
          g.startsWith("data:") && a.push(g.slice(5).replace(/^ /, ""));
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
    n && n.forEach((l) => {
      try {
        l(r);
      } catch (o) {
        console.error("event handler failed", t, o);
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
      if (this.failureCount = 0, this.retryDelay = oe, await Xt(n.body, r.signal, (l, o) => {
        this.onStreamMessage(), (l === "jobs" || l === "notifications") && this.parseAndEmit(l, o);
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Bt), this.retryTimer = setTimeout(() => {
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
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Ht));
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
typeof window < "u" && window.addEventListener(Fe, () => {
  de.stop();
});
function De(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (n) => {
      const l = typeof n == "function" ? n(t) : n;
      if (!l || Object.keys(l).length === 0) return;
      let o = !1;
      for (const c of Object.keys(l))
        if (t[c] !== l[c]) {
          o = !0;
          break;
        }
      o && (t = { ...t, ...l }, r.forEach((c) => c()));
    },
    subscribe: (n) => (r.add(n), () => r.delete(n))
  };
}
const Se = De({ jobs: {}, order: [], lastFetch: 0 });
function Kt() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Ae(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function J(e, t, r) {
  if (!e || typeof e != "object") return;
  const n = Ae(e[t], r);
  if (n) return n;
  const l = Ae(e[`${t}_i18n`], r);
  if (l) return l;
  const o = e[`${t}_${r}`];
  if (typeof o == "string" && o) return o;
  const c = e[`${t}_en`];
  if (typeof c == "string" && c) return c;
  const a = e[`${t}_vi`];
  if (typeof a == "string" && a) return a;
}
function ye(e) {
  const t = Kt(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: J(e, "title", t) || J(r, "title", t) || e?.title || "",
    message: J(e, "message", t) || J(r, "message", t) || e?.message,
    error: J(e, "error", t) || J(r, "error", t) || e?.error || null
  };
}
function xe(e) {
  const t = ye(e);
  Se.setState((r) => {
    const n = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let l = r.order;
    return l.includes(t.id) || (l = [t.id, ...l].slice(0, 200)), { jobs: n, order: l };
  });
}
de.on("jobs", (e) => {
  if (e?.job) {
    xe(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = Se.getState().jobs[e.job_id];
    t && xe({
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
    Se.setState(() => {
      const n = {}, l = [];
      for (const o of r) {
        if (!o || typeof o != "object" || !o.id) continue;
        const c = ye(o);
        n[c.id] = c, l.push(c.id);
      }
      return { jobs: n, order: l, lastFetch: Date.now() };
    });
  },
  async get(e) {
    const t = await q(`/api/platform/jobs/${e}`), r = ye(t);
    return xe(r), r;
  },
  async cancel(e) {
    return q(`/api/platform/jobs/${e}/cancel`, { method: "POST" });
  }
}, ve = De({ inbox: [], unread: 0, toasts: [] }), tr = 6e3;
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
  const l = je(e[`${t}_i18n`], r);
  if (l) return l;
  const o = e[`${t}_${r}`];
  if (typeof o == "string" && o) return o;
  const c = e[`${t}_en`];
  if (typeof c == "string" && c) return c;
  const a = e[`${t}_vi`];
  if (typeof a == "string" && a) return a;
}
function nr(e) {
  const t = rr(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, n = ce(e, "title", t) || ce(r, "title", t) || e?.title || "", l = ce(e, "body", t) || ce(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: n,
    body: l
  };
}
function sr(e) {
  ve.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    ve.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, tr);
}
de.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = nr(e.notification);
    sr({ ...t, ephemeral: !0 }), ve.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
function cr() {
  const { theme: e, language: t } = $e(), r = e === "dark", [n, l] = A("overview"), [o, c] = A(null), [a, h] = A(null), [v, w] = A([]), [k, g] = A([]), [f, j] = A(null), [b, y] = A("/home"), [N, z] = A(!0), [O, I] = A(!0), [W, Z] = A(100), [K, ie] = A(!1), [C, H] = A(null), [B, m] = A(null), [ee, L] = A(null), [P, T] = A(!1), d = {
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
  }[t], M = `${r ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"} border rounded-xl p-5`, E = `w-full px-3 py-2 rounded-lg border text-sm ${r ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-300"}`, $ = `block text-xs font-medium mb-1 ${r ? "text-slate-400" : "text-slate-500"}`, _ = me(async () => {
    const s = await q("/api/clamav/overview");
    c(s), h(s.settings), !b && s.settings.default_scan_targets[0] && y(s.settings.default_scan_targets[0]);
  }, [b]), ue = me(async () => {
    const s = await q("/api/clamav/detections");
    w(s.items || []), g(s.quarantine || []);
  }, []), te = me(async () => {
    await Promise.all([_(), ue()]);
  }, [ue, _]);
  le(() => {
    te().catch((s) => m(s.message));
  }, [te]), le(() => {
    a && (I(a.include_archives), Z(a.max_file_size_mb), !b.trim() && a.default_scan_targets[0] && y(a.default_scan_targets[0]));
  }, [a, b]), le(() => {
    if (!f?.id || !f.job || !["queued", "running"].includes(f.job.status)) return;
    const s = window.setInterval(() => {
      q(`/api/clamav/scan/${f.id}`).then((S) => {
        j(S), (!S.job || !["queued", "running"].includes(S.job.status)) && te().catch(() => {
        });
      }).catch(() => {
      });
    }, 2e3);
    return () => window.clearInterval(s);
  }, [f?.id, f?.job?.status, te]), le(() => {
    if (!C?.id || !["queued", "running"].includes(C.status)) return;
    const s = window.setInterval(() => {
      q(`/api/platform/jobs/${C.id}`).then((S) => {
        H(S), ["queued", "running"].includes(S.status) || _().catch(() => {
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
  }, Ue = async () => {
    if (a) {
      T(!0), m(null);
      try {
        const s = await q("/api/clamav/settings", {
          method: "PUT",
          body: a
        });
        h(s), L(d.saveOk), await _();
      } catch (s) {
        m(s.message);
      } finally {
        T(!1);
      }
    }
  }, pe = async (s) => {
    T(!0), m(null);
    try {
      const S = await q("/api/clamav/scan", {
        method: "POST",
        body: {
          path: s || b,
          recursive: N,
          include_archives: O,
          max_file_size_mb: W,
          auto_quarantine: K
        }
      }), re = await q(`/api/clamav/scan/${S.scan_id}`);
      j(re), l("scan"), L(d.started);
    } catch (S) {
      m(S.message);
    } finally {
      T(!1);
    }
  }, Ge = async () => {
    T(!0), m(null);
    try {
      const s = await q("/api/clamav/update-signatures", {
        method: "POST",
        body: { force: !1 }
      }), S = await q(`/api/platform/jobs/${s.job_id}`);
      H(S), L(d.started);
    } catch (s) {
      m(s.message);
    } finally {
      T(!1);
    }
  }, Ne = async (s) => {
    if (s) {
      T(!0), m(null);
      try {
        await er.cancel(s), L(d.cancelled);
      } catch (S) {
        m(S.message);
      } finally {
        T(!1);
      }
    }
  }, he = async (s, S) => {
    T(!0), m(null);
    try {
      if (await q(s, {
        method: "POST",
        body: { detection_id: S }
      }), L(d.actionOk), await ue(), await _(), f?.id) {
        const re = await q(`/api/clamav/scan/${f.id}`);
        j(re);
      }
    } catch (re) {
      m(re.message);
    } finally {
      T(!1);
    }
  }, We = ["overview", "scan", "detections", "quarantine", "settings"], ke = !!(f?.job && ["queued", "running"].includes(f.job.status)), Ce = !!(C && ["queued", "running"].includes(C.status)), Ve = Je(() => f?.job?.logs || [], [f?.job?.logs]);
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
            disabled: P || Ce,
            children: d.updateDb
          }
        )
      ] })
    ] }),
    B && /* @__PURE__ */ i("div", { className: "rounded-lg border border-red-300 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300", children: B }),
    ee && /* @__PURE__ */ i("div", { className: "rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300", children: ee }),
    /* @__PURE__ */ i("div", { className: "flex flex-wrap gap-2", children: We.map((s) => /* @__PURE__ */ i(
      "button",
      {
        type: "button",
        onClick: () => l(s),
        className: `px-3 py-2 rounded-lg text-sm font-medium ${n === s ? "bg-blue-600 text-white" : r ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`,
        children: d[s]
      },
      s
    )) }),
    n === "overview" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
      !o?.installed && /* @__PURE__ */ i("div", { className: "rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300", children: d.notInstalled }),
      /* @__PURE__ */ i("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4", children: [
        { label: d.installed, value: o?.installed ? d.ready : "No", icon: ne.ShieldCheck },
        { label: d.selectedEngine, value: o?.engine?.selected || "—", icon: ne.Cpu },
        { label: d.signatures, value: o?.signatures?.version || "—", icon: ne.Database },
        { label: d.detections, value: String(o?.stats?.total_detections || 0), icon: ne.Bug }
      ].map((s) => /* @__PURE__ */ u("div", { className: M, children: [
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ i(s.icon, { className: "w-4 h-4 text-blue-500" }),
          /* @__PURE__ */ i("span", { className: `text-xs font-medium uppercase ${r ? "text-slate-400" : "text-slate-500"}`, children: s.label })
        ] }),
        /* @__PURE__ */ i("p", { className: "text-lg font-semibold break-all", children: s.value })
      ] }, s.label)) }),
      /* @__PURE__ */ u("div", { className: "grid grid-cols-1 xl:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ u("div", { className: M, children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold mb-3", children: d.services }),
          /* @__PURE__ */ u("div", { className: "space-y-2 text-sm", children: [
            /* @__PURE__ */ u("p", { children: [
              /* @__PURE__ */ i("span", { className: $, children: "clamd" }),
              /* @__PURE__ */ i("span", { className: V(o?.services?.clamd?.status), children: Q(o?.services?.clamd?.status) })
            ] }),
            /* @__PURE__ */ u("p", { children: [
              /* @__PURE__ */ i("span", { className: $, children: "freshclam" }),
              /* @__PURE__ */ i("span", { className: V(o?.services?.freshclam?.status), children: Q(o?.services?.freshclam?.status) })
            ] }),
            /* @__PURE__ */ u("p", { children: [
              /* @__PURE__ */ i("span", { className: $, children: d.signatures }),
              /* @__PURE__ */ i("span", { children: o?.signatures?.updated_at || "—" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: M, children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold mb-3", children: d.recentScans }),
          /* @__PURE__ */ u("div", { className: "space-y-3", children: [
            (o?.recent_scans || []).length === 0 && /* @__PURE__ */ i("p", { className: `text-sm ${r ? "text-slate-400" : "text-slate-500"}`, children: "—" }),
            (o?.recent_scans || []).map((s) => /* @__PURE__ */ u("div", { className: `rounded-lg border p-3 ${r ? "border-slate-800 bg-slate-950/50" : "border-slate-200 bg-slate-50"}`, children: [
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
      /* @__PURE__ */ u("div", { className: M, children: [
        /* @__PURE__ */ u("div", { className: "flex flex-wrap gap-2 mb-4", children: [
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-2 rounded-lg bg-slate-700 text-white text-sm", onClick: () => pe("/home"), disabled: P, children: d.quickScanHome }),
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-2 rounded-lg bg-slate-700 text-white text-sm", onClick: () => pe("/var/www"), disabled: P, children: d.quickScanWeb })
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
            /* @__PURE__ */ i("input", { type: "checkbox", checked: O, onChange: (s) => I(s.target.checked) }),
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
        /* @__PURE__ */ i("button", { type: "button", className: "mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50", disabled: P || ke || !b.trim(), onClick: () => pe(), children: d.startScan })
      ] }),
      f && /* @__PURE__ */ u("div", { className: M, children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold", children: d.currentScan }),
          /* @__PURE__ */ u("div", { className: "flex items-center gap-2", children: [
            ke && /* @__PURE__ */ i(
              "button",
              {
                type: "button",
                className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50",
                disabled: P,
                onClick: () => Ne(f.job?.id),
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
      C && /* @__PURE__ */ u("div", { className: M, children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ i("h2", { className: "font-semibold", children: d.lastUpdateJob }),
          Ce && /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50",
              disabled: P,
              onClick: () => Ne(C.id),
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
    n === "detections" && /* @__PURE__ */ u("div", { className: M, children: [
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
        /* @__PURE__ */ i("div", { className: "mt-3 flex flex-wrap gap-2", children: s.status === "detected" && /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-medium disabled:opacity-50", disabled: P, onClick: () => he("/api/clamav/detections/quarantine", s.id), children: d.quarantineNow }) })
      ] }, s.id)) })
    ] }),
    n === "quarantine" && /* @__PURE__ */ u("div", { className: M, children: [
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
        /* @__PURE__ */ i("div", { className: "mt-3 flex flex-wrap gap-2", children: s.status === "quarantined" && /* @__PURE__ */ u(Be, { children: [
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-medium disabled:opacity-50", disabled: P, onClick: () => he("/api/clamav/quarantine/restore", s.id), children: d.restore }),
          /* @__PURE__ */ i("button", { type: "button", className: "px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-medium disabled:opacity-50", disabled: P, onClick: () => he("/api/clamav/quarantine/delete", s.id), children: d.deleteForever })
        ] }) })
      ] }, s.id)) })
    ] }),
    n === "settings" && a && /* @__PURE__ */ i("div", { className: M, children: /* @__PURE__ */ u("div", { className: "space-y-4", children: [
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ i("label", { className: $, children: d.quarantineDir }),
        /* @__PURE__ */ i("input", { className: E, value: a.quarantine_dir, onChange: (s) => h({ ...a, quarantine_dir: s.target.value }) })
      ] }),
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ i("label", { className: $, children: d.defaultTargets }),
        /* @__PURE__ */ i("textarea", { className: `${E} min-h-28`, value: a.default_scan_targets.join(`
`), onChange: (s) => h({ ...a, default_scan_targets: s.target.value.split(`
`).map((S) => S.trim()).filter(Boolean) }) })
      ] }),
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ i("label", { className: $, children: d.excludePaths }),
        /* @__PURE__ */ i("textarea", { className: `${E} min-h-28`, value: a.exclude_paths.join(`
`), onChange: (s) => h({ ...a, exclude_paths: s.target.value.split(`
`).map((S) => S.trim()).filter(Boolean) }) })
      ] }),
      /* @__PURE__ */ u("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ i("label", { className: $, children: d.retentionDays }),
          /* @__PURE__ */ i("input", { className: E, type: "number", min: 1, max: 365, value: a.retention_days, onChange: (s) => h({ ...a, retention_days: Number(s.target.value) }) })
        ] }),
        /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ i("label", { className: $, children: d.maxFileSize }),
          /* @__PURE__ */ i("input", { className: E, type: "number", min: 1, max: 2048, value: a.max_file_size_mb, onChange: (s) => h({ ...a, max_file_size_mb: Number(s.target.value) }) })
        ] }),
        /* @__PURE__ */ u("div", { children: [
          /* @__PURE__ */ i("label", { className: $, children: d.preferredEngine }),
          /* @__PURE__ */ u("select", { className: E, value: a.preferred_engine, onChange: (s) => h({ ...a, preferred_engine: s.target.value }), children: [
            /* @__PURE__ */ i("option", { value: "auto", children: d.auto }),
            /* @__PURE__ */ i("option", { value: "clamscan", children: "clamscan" }),
            /* @__PURE__ */ i("option", { value: "clamdscan", children: "clamdscan" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ i("input", { type: "checkbox", checked: a.include_archives, onChange: (s) => h({ ...a, include_archives: s.target.checked }) }),
        d.includeArchives
      ] }),
      /* @__PURE__ */ i("button", { type: "button", className: "px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50", disabled: P, onClick: Ue, children: d.saveSettings })
    ] }) })
  ] }) });
}
export {
  cr as default
};
