var je = Object.defineProperty;
var Re = (e, t, r) => t in e ? je(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var N = (e, t, r) => Re(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as u, jsxs as x } from "/assets/react-vendor.js";
import { createContext as we, useContext as ve, useState as D, useRef as Ie, useCallback as fe, useEffect as he, useMemo as te } from "/assets/react-vendor.js";
import { useOutletContext as Le } from "/assets/router-vendor.js";
const Fe = we(null);
function Ue() {
  return ve(Fe);
}
const Ge = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Se() {
  const e = Ue(), t = Le();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : Ge);
}
function ke(e) {
  var t, r, o = "";
  if (typeof e == "string" || typeof e == "number") o += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = ke(e[t])) && (o && (o += " "), o += r);
  } else for (r in e) e[r] && (o && (o += " "), o += r);
  return o;
}
function Oe() {
  for (var e, t, r = 0, o = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = ke(e)) && (o && (o += " "), o += t);
  return o;
}
const ie = "-", $e = (e) => {
  const t = Ve(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: o
  } = e;
  return {
    getClassGroupId: (a) => {
      const i = a.split(ie);
      return i[0] === "" && i.length !== 1 && i.shift(), Ce(i, t) || We(a);
    },
    getConflictingClassGroupIds: (a, i) => {
      const d = r[a] || [];
      return i && o[a] ? [...d, ...o[a]] : d;
    }
  };
}, Ce = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], o = t.nextPart.get(r), s = o ? Ce(e.slice(1), o) : void 0;
  if (s)
    return s;
  if (t.validators.length === 0)
    return;
  const n = e.join(ie);
  return t.validators.find(({
    validator: a
  }) => a(n))?.classGroupId;
}, ge = /^\[(.+)\]$/, We = (e) => {
  if (ge.test(e)) {
    const t = ge.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, Ve = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, o = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return De(Object.entries(e.classGroups), r).forEach(([n, a]) => {
    ne(a, o, n, t);
  }), o;
}, ne = (e, t, r, o) => {
  e.forEach((s) => {
    if (typeof s == "string") {
      const n = s === "" ? t : me(t, s);
      n.classGroupId = r;
      return;
    }
    if (typeof s == "function") {
      if (He(s)) {
        ne(s(o), t, r, o);
        return;
      }
      t.validators.push({
        validator: s,
        classGroupId: r
      });
      return;
    }
    Object.entries(s).forEach(([n, a]) => {
      ne(a, me(t, n), r, o);
    });
  });
}, me = (e, t) => {
  let r = e;
  return t.split(ie).forEach((o) => {
    r.nextPart.has(o) || r.nextPart.set(o, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(o);
  }), r;
}, He = (e) => e.isThemeGetter, De = (e, t) => t ? e.map(([r, o]) => {
  const s = o.map((n) => typeof n == "string" ? t + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([a, i]) => [t + a, i])) : n);
  return [r, s];
}) : e, Be = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  const s = (n, a) => {
    r.set(n, a), t++, t > e && (t = 0, o = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(n) {
      let a = r.get(n);
      if (a !== void 0)
        return a;
      if ((a = o.get(n)) !== void 0)
        return s(n, a), a;
    },
    set(n, a) {
      r.has(n) ? r.set(n, a) : s(n, a);
    }
  };
}, Te = "!", qe = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, o = t.length === 1, s = t[0], n = t.length, a = (i) => {
    const d = [];
    let m = 0, h = 0, v;
    for (let f = 0; f < i.length; f++) {
      let S = i[f];
      if (m === 0) {
        if (S === s && (o || i.slice(f, f + n) === t)) {
          d.push(i.slice(h, f)), h = f + n;
          continue;
        }
        if (S === "/") {
          v = f;
          continue;
        }
      }
      S === "[" ? m++ : S === "]" && m--;
    }
    const p = d.length === 0 ? i : i.substring(h), C = p.startsWith(Te), k = C ? p.substring(1) : p, y = v && v > h ? v - h : void 0;
    return {
      modifiers: d,
      hasImportantModifier: C,
      baseClassName: k,
      maybePostfixModifierPosition: y
    };
  };
  return r ? (i) => r({
    className: i,
    parseClassName: a
  }) : a;
}, Je = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((o) => {
    o[0] === "[" ? (t.push(...r.sort(), o), r = []) : r.push(o);
  }), t.push(...r.sort()), t;
}, Ye = (e) => ({
  cache: Be(e.cacheSize),
  parseClassName: qe(e),
  ...$e(e)
}), Xe = /\s+/, Ze = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: o,
    getConflictingClassGroupIds: s
  } = t, n = [], a = e.trim().split(Xe);
  let i = "";
  for (let d = a.length - 1; d >= 0; d -= 1) {
    const m = a[d], {
      modifiers: h,
      hasImportantModifier: v,
      baseClassName: p,
      maybePostfixModifierPosition: C
    } = r(m);
    let k = !!C, y = o(k ? p.substring(0, C) : p);
    if (!y) {
      if (!k) {
        i = m + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (y = o(p), !y) {
        i = m + (i.length > 0 ? " " + i : i);
        continue;
      }
      k = !1;
    }
    const f = Je(h).join(":"), S = v ? f + Te : f, T = S + y;
    if (n.includes(T))
      continue;
    n.push(T);
    const j = s(y, k);
    for (let _ = 0; _ < j.length; ++_) {
      const c = j[_];
      n.push(S + c);
    }
    i = m + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function Ke() {
  let e = 0, t, r, o = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Ne(t)) && (o && (o += " "), o += r);
  return o;
}
const Ne = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let o = 0; o < e.length; o++)
    e[o] && (t = Ne(e[o])) && (r && (r += " "), r += t);
  return r;
};
function Qe(e, ...t) {
  let r, o, s, n = a;
  function a(d) {
    const m = t.reduce((h, v) => v(h), e());
    return r = Ye(m), o = r.cache.get, s = r.cache.set, n = i, i(d);
  }
  function i(d) {
    const m = o(d);
    if (m)
      return m;
    const h = Ze(d, r);
    return s(d, h), h;
  }
  return function() {
    return n(Ke.apply(null, arguments));
  };
}
const g = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, _e = /^\[(?:([a-z-]+):)?(.+)\]$/i, et = /^\d+\/\d+$/, tt = /* @__PURE__ */ new Set(["px", "full", "screen"]), rt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, ot = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, nt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, st = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, it = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, E = (e) => L(e) || tt.has(e) || et.test(e), z = (e) => F(e, "length", ht), L = (e) => !!e && !Number.isNaN(Number(e)), re = (e) => F(e, "number", L), G = (e) => !!e && Number.isInteger(Number(e)), at = (e) => e.endsWith("%") && L(e.slice(0, -1)), l = (e) => _e.test(e), M = (e) => rt.test(e), lt = /* @__PURE__ */ new Set(["length", "size", "percentage"]), ct = (e) => F(e, lt, Ae), dt = (e) => F(e, "position", Ae), ut = /* @__PURE__ */ new Set(["image", "url"]), pt = (e) => F(e, ut, mt), ft = (e) => F(e, "", gt), O = () => !0, F = (e, t, r) => {
  const o = _e.exec(e);
  return o ? o[1] ? typeof t == "string" ? o[1] === t : t.has(o[1]) : r(o[2]) : !1;
}, ht = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  ot.test(e) && !nt.test(e)
), Ae = () => !1, gt = (e) => st.test(e), mt = (e) => it.test(e), bt = () => {
  const e = g("colors"), t = g("spacing"), r = g("blur"), o = g("brightness"), s = g("borderColor"), n = g("borderRadius"), a = g("borderSpacing"), i = g("borderWidth"), d = g("contrast"), m = g("grayscale"), h = g("hueRotate"), v = g("invert"), p = g("gap"), C = g("gradientColorStops"), k = g("gradientColorStopPositions"), y = g("inset"), f = g("margin"), S = g("opacity"), T = g("padding"), j = g("saturate"), _ = g("scale"), c = g("sepia"), R = g("skew"), ae = g("space"), le = g("translate"), Z = () => ["auto", "contain", "none"], K = () => ["auto", "hidden", "clip", "visible", "scroll"], Q = () => ["auto", l, t], b = () => [l, t], ce = () => ["", E, z], V = () => ["auto", L, l], de = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], H = () => ["solid", "dashed", "dotted", "double", "none"], ue = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ee = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], U = () => ["", "0", l], pe = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], A = () => [L, l];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [O],
      spacing: [E, z],
      blur: ["none", "", M, l],
      brightness: A(),
      borderColor: [e],
      borderRadius: ["none", "", "full", M, l],
      borderSpacing: b(),
      borderWidth: ce(),
      contrast: A(),
      grayscale: U(),
      hueRotate: A(),
      invert: U(),
      gap: b(),
      gradientColorStops: [e],
      gradientColorStopPositions: [at, z],
      inset: Q(),
      margin: Q(),
      opacity: A(),
      padding: b(),
      saturate: A(),
      scale: A(),
      sepia: U(),
      skew: A(),
      space: b(),
      translate: b()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", l]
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
        columns: [M]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": pe()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": pe()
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
        object: [...de(), l]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: K()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": K()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": K()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: Z()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": Z()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": Z()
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
        inset: [y]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [y]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [y]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [y]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [y]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [y]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [y]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [y]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [y]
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
        z: ["auto", G, l]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: Q()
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
        flex: ["1", "auto", "initial", "none", l]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: U()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: U()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", G, l]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [O]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", G, l]
        }, l]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": V()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": V()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [O]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [G, l]
        }, l]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": V()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": V()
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
        "auto-cols": ["auto", "min", "max", "fr", l]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", l]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [p]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [p]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [p]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...ee()]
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
        content: ["normal", ...ee(), "baseline"]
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
        "place-content": [...ee(), "baseline"]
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
        p: [T]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [T]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [T]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [T]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [T]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [T]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [T]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [T]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [T]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [f]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [f]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [f]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [f]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [f]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [f]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [f]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [f]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [f]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [ae]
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
        "space-y": [ae]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", l, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [l, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [l, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [M]
        }, M]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [l, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [l, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [l, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", M, z]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", re]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [O]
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
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", l]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": ["none", L, re]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", E, l]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", l]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", l]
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
        "placeholder-opacity": [S]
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
        "text-opacity": [S]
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
        decoration: [...H(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", E, z]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", E, l]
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
        indent: b()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", l]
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
        content: ["none", l]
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
        "bg-opacity": [S]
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
        bg: [...de(), dt]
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
        bg: ["auto", "cover", "contain", ct]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, pt]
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
        from: [k]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [k]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [k]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [C]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [C]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [C]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [n]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [n]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [n]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [n]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [n]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [n]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [n]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [n]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [n]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [n]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [n]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [n]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [n]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [n]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [n]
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
        "border-opacity": [S]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...H(), "hidden"]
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
        "divide-opacity": [S]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: H()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [s]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [s]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [s]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [s]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [s]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [s]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [s]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [s]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [s]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [s]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...H()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [E, l]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [E, z]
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
        ring: ce()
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
        "ring-opacity": [S]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [E, z]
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
        shadow: ["", "inner", "none", M, ft]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [O]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [S]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ue(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ue()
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
        brightness: [o]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [d]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", M, l]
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
        "hue-rotate": [h]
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
        saturate: [j]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [c]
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
        "backdrop-brightness": [o]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [d]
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
        "backdrop-hue-rotate": [h]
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
        "backdrop-opacity": [S]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [j]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [c]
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
        "border-spacing": [a]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [a]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [a]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", l]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: A()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", l]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: A()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", l]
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
        scale: [_]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [_]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [_]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [G, l]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [le]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [le]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [R]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [R]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", l]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", l]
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
        "scroll-m": b()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": b()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": b()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": b()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": b()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": b()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": b()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": b()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": b()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": b()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": b()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": b()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": b()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": b()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": b()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": b()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": b()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": b()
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
        "will-change": ["auto", "scroll", "contents", "transform", l]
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
        stroke: [E, z, re]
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
}, yt = /* @__PURE__ */ Qe(bt);
function w(...e) {
  return yt(Oe(e));
}
const xt = "copanel_mobile_desktop_site";
function wt() {
  try {
    return localStorage.getItem(xt) === "1";
  } catch {
    return !1;
  }
}
function vt(e = window.innerWidth) {
  return wt() || e >= 1024;
}
const St = we(null);
function kt() {
  return ve(St);
}
function Ct() {
  return kt()?.isWindowed === !0;
}
function Tt({ children: e, className: t, constrained: r = !1 }) {
  const { theme: o } = Se(), s = Ct(), n = o === "dark", a = !s && !vt();
  return /* @__PURE__ */ u(
    "div",
    {
      className: w(
        "flex flex-col transition-colors duration-200",
        s ? "h-full min-h-0" : a ? "min-h-0" : "min-h-screen",
        n ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !s && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
class Y extends Error {
  constructor(r, o, s, n) {
    super(o);
    N(this, "code");
    N(this, "status");
    N(this, "details");
    this.code = r, this.status = s, this.details = n;
  }
}
async function B(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, o = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (o.Authorization = `Bearer ${r}`);
  const s = {
    method: t.method || "GET",
    headers: o,
    signal: t.signal
  };
  t.body !== void 0 && (s.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const n = await fetch(e, s), a = await n.text();
  let i = null;
  try {
    i = a ? JSON.parse(a) : null;
  } catch {
    i = null;
  }
  if (!t.raw && (/^\s*</.test(a) || a && i === null && a.trim() !== "null")) {
    const h = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${n.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${n.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new Y("INVALID_RESPONSE", h, n.status);
  }
  if (t.raw)
    return i;
  if (!n.ok) {
    const d = i && typeof i == "object" && i.error ? i.error : { code: `HTTP_${n.status}`, message: typeof i == "string" ? i : i?.detail || n.statusText };
    throw new Y(d.code || `HTTP_${n.status}`, d.message || "Request failed", n.status, d.details);
  }
  if (i && typeof i == "object" && "status" in i) {
    if (i.status === "success")
      return i.data !== void 0 ? i.data : i;
    if (i.status === "error" && i.error)
      throw new Y(i.error.code, i.error.message, n.status, i.error.details);
  }
  return i;
}
const Ee = "copanel-session-expired", Nt = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function _t(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function At(e) {
  if (!e) return !1;
  for (const t of Nt)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Et() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Ee));
}
function P() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function zt(e) {
  const t = {};
  e && new Headers(e).forEach((s, n) => {
    t[n] = s;
  });
  const r = P();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function ze(e, t = {}) {
  const r = zt(t.headers);
  return fetch(e, { ...t, headers: r }).then((o) => (o.status === 401 && !At(_t(e)) && Et(), o));
}
async function Mt() {
  if (!P()) return null;
  try {
    const e = await ze("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const Pt = "copanel-platform-sse-degraded", $ = 2e3, jt = 6e4, Rt = 3;
async function It(e, t, r) {
  const o = e.getReader(), s = new TextDecoder();
  let n = "", a = "message", i = [];
  const d = () => {
    i.length && r(a, i.join(`
`)), a = "message", i = [];
  };
  try {
    for (; ; ) {
      if (t.aborted) {
        try {
          await o.cancel();
        } catch {
        }
        return;
      }
      const { done: m, value: h } = await o.read();
      if (m) {
        if (n += s.decode(), n) {
          const p = n;
          n = "", p === "" ? d() : p.startsWith("event:") ? a = p.slice(6).trim() : p.startsWith("data:") && i.push(p.slice(5).replace(/^ /, ""));
        }
        d();
        return;
      }
      n += s.decode(h, { stream: !0 });
      const v = n.split(/\r?\n/);
      n = v.pop() ?? "";
      for (const p of v) {
        if (p === "") {
          d();
          continue;
        }
        if (!p.startsWith(":")) {
          if (p.startsWith("event:")) {
            a = p.slice(6).trim();
            continue;
          }
          p.startsWith("data:") && i.push(p.slice(5).replace(/^ /, ""));
        }
      }
    }
  } finally {
    try {
      o.releaseLock();
    } catch {
    }
  }
}
class Lt {
  constructor() {
    N(this, "abort", null);
    N(this, "handlers", /* @__PURE__ */ new Map());
    N(this, "retryDelay", $);
    N(this, "retryTimer", null);
    N(this, "failureCount", 0);
    N(this, "connecting", !1);
    N(this, "streamOpen", !1);
    N(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    N(this, "gaveUp", !1);
  }
  on(t, r) {
    let o = this.handlers.get(t);
    return o || (o = /* @__PURE__ */ new Set(), this.handlers.set(t, o)), o.add(r), this.ensureConnected(), () => {
      o.delete(r), o.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, r) {
    const o = this.handlers.get(t);
    o && o.forEach((s) => {
      try {
        s(r);
      } catch (n) {
        console.error("event handler failed", t, n);
      }
    });
  }
  async buildUrl() {
    if (!P()) return null;
    const t = await Mt();
    return t ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: t
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || P() && (this.connecting = !0, this.buildUrl().then((t) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!t) {
          if (!P()) {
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
      const o = await fetch(t, {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        credentials: "include",
        cache: "no-store",
        signal: r.signal
      });
      if (o.status === 401) {
        this.streamOpen = !1, this.abort = null, await this.handleStreamUnauthorized();
        return;
      }
      if (!o.ok || !o.body) {
        if (this.streamOpen = !1, this.abort = null, this.failureCount += 1, this.shouldGiveUp()) {
          this.stopForDegraded();
          return;
        }
        this.scheduleRetry();
        return;
      }
      if (this.failureCount = 0, this.retryDelay = $, await It(o.body, r.signal, (s, n) => {
        this.onStreamMessage(), (s === "jobs" || s === "notifications") && this.parseAndEmit(s, n);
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
    if (!P()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await ze("/api/auth/me")).status === 401 || !P()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Rt;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = $;
  }
  parseAndEmit(t, r) {
    try {
      const o = JSON.parse(r);
      this.emit(t, o.payload || o);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const t = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), jt), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = $);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Pt));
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
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = $, this.handlers.size > 0 && P() && this.ensureConnected());
  }
}
const X = new Lt();
function Ft(e) {
  X.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Ft();
});
typeof window < "u" && window.addEventListener(Ee, () => {
  X.stop();
});
function Me(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (o) => {
      const s = typeof o == "function" ? o(t) : o;
      if (!s || Object.keys(s).length === 0) return;
      let n = !1;
      for (const a of Object.keys(s))
        if (t[a] !== s[a]) {
          n = !0;
          break;
        }
      n && (t = { ...t, ...s }, r.forEach((a) => a()));
    },
    subscribe: (o) => (r.add(o), () => r.delete(o))
  };
}
const Pe = Me({ jobs: {}, order: [], lastFetch: 0 });
function Ut() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function be(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function I(e, t, r) {
  if (!e || typeof e != "object") return;
  const o = be(e[t], r);
  if (o) return o;
  const s = be(e[`${t}_i18n`], r);
  if (s) return s;
  const n = e[`${t}_${r}`];
  if (typeof n == "string" && n) return n;
  const a = e[`${t}_en`];
  if (typeof a == "string" && a) return a;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function Gt(e) {
  const t = Ut(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: I(e, "title", t) || I(r, "title", t) || e?.title || "",
    message: I(e, "message", t) || I(r, "message", t) || e?.message,
    error: I(e, "error", t) || I(r, "error", t) || e?.error || null
  };
}
function ye(e) {
  const t = Gt(e);
  Pe.setState((r) => {
    const o = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let s = r.order;
    return s.includes(t.id) || (s = [t.id, ...s].slice(0, 200)), { jobs: o, order: s };
  });
}
X.on("jobs", (e) => {
  if (e?.job) {
    ye(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = Pe.getState().jobs[e.job_id];
    t && ye({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const se = Me({ inbox: [], unread: 0, toasts: [] }), Ot = 6e3;
function $t() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function xe(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function q(e, t, r) {
  if (!e || typeof e != "object") return;
  const o = xe(e[t], r);
  if (o) return o;
  const s = xe(e[`${t}_i18n`], r);
  if (s) return s;
  const n = e[`${t}_${r}`];
  if (typeof n == "string" && n) return n;
  const a = e[`${t}_en`];
  if (typeof a == "string" && a) return a;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function Wt(e) {
  const t = $t(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, o = q(e, "title", t) || q(r, "title", t) || e?.title || "", s = q(e, "body", t) || q(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: o,
    body: s
  };
}
function Vt(e) {
  se.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    se.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, Ot);
}
X.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = Wt(e.notification);
    Vt({ ...t, ephemeral: !0 }), se.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
const Ht = {
  en: {
    title: "Speedtest",
    subtitle: "Measure this VPS uplink — download, upload, and latency.",
    go: "GO",
    again: "Test again",
    stopHint: "Test runs on the server, not your browser.",
    ping: "Ping",
    jitter: "Jitter",
    download: "Download",
    upload: "Upload",
    mbps: "Mbps",
    ms: "ms",
    phaseIdle: "Ready",
    phasePing: "Measuring latency…",
    phaseDownload: "Testing download…",
    phaseUpload: "Testing upload…",
    phaseDone: "Complete",
    history: "Recent results",
    noHistory: "No tests yet — press GO to start.",
    server: "Server",
    client: "VPS egress",
    error: "Test failed",
    running: "Running",
    busy: "A test is already running.",
    clearHint: "Results stay on this VPS only."
  },
  vi: {
    title: "Speedtest",
    subtitle: "Đo tốc độ mạng của VPS — tải xuống, tải lên và độ trễ.",
    go: "BẮT ĐẦU",
    again: "Kiểm tra lại",
    stopHint: "Bài test chạy trên server, không phải trình duyệt của bạn.",
    ping: "Ping",
    jitter: "Jitter",
    download: "Tải xuống",
    upload: "Tải lên",
    mbps: "Mbps",
    ms: "ms",
    phaseIdle: "Sẵn sàng",
    phasePing: "Đang đo độ trễ…",
    phaseDownload: "Đang đo tải xuống…",
    phaseUpload: "Đang đo tải lên…",
    phaseDone: "Hoàn tất",
    history: "Kết quả gần đây",
    noHistory: "Chưa có bài test — nhấn BẮT ĐẦU.",
    server: "Máy chủ",
    client: "IP ra của VPS",
    error: "Kiểm tra thất bại",
    running: "Đang chạy",
    busy: "Đang có bài test khác chạy.",
    clearHint: "Kết quả chỉ lưu trên VPS này."
  }
};
function Dt(e, t) {
  switch (e) {
    case "ping":
      return t.phasePing;
    case "download":
      return t.phaseDownload;
    case "upload":
      return t.phaseUpload;
    case "done":
      return t.phaseDone;
    default:
      return t.phaseIdle;
  }
}
function W(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 100 ? e.toFixed(0) : e >= 10 ? e.toFixed(1) : e.toFixed(2);
}
function oe(e) {
  return e == null || !Number.isFinite(e) ? "—" : e < 10 ? e.toFixed(1) : e.toFixed(0);
}
function Bt(e) {
  if (!e) return "—";
  try {
    return new Date(e * 1e3).toLocaleString();
  } catch {
    return "—";
  }
}
function qt(e) {
  if (e == null || e <= 0) return 0;
  const t = Math.min(1e3, e);
  return Math.min(100, Math.log10(t + 1) / Math.log10(1001) * 100);
}
function Jt({
  value: e,
  label: t,
  unit: r,
  isDark: o,
  active: s
}) {
  const n = qt(e), a = 88, i = 2 * Math.PI * a, d = i * 0.75, m = d - n / 100 * d, h = o ? "#1e293b" : "#e2e8f0", v = s ? "#0ea5e9" : o ? "#38bdf8" : "#0284c7";
  return /* @__PURE__ */ x("div", { className: "relative mx-auto h-56 w-56 sm:h-64 sm:w-64", children: [
    /* @__PURE__ */ x("svg", { viewBox: "0 0 220 220", className: "h-full w-full -rotate-[135deg]", children: [
      /* @__PURE__ */ u(
        "circle",
        {
          cx: "110",
          cy: "110",
          r: a,
          fill: "none",
          stroke: h,
          strokeWidth: "14",
          strokeLinecap: "round",
          strokeDasharray: `${d} ${i}`
        }
      ),
      /* @__PURE__ */ u(
        "circle",
        {
          cx: "110",
          cy: "110",
          r: a,
          fill: "none",
          stroke: v,
          strokeWidth: "14",
          strokeLinecap: "round",
          strokeDasharray: `${d} ${i}`,
          strokeDashoffset: m,
          className: w("transition-[stroke-dashoffset] duration-300", s && "animate-pulse")
        }
      )
    ] }),
    /* @__PURE__ */ x("div", { className: "absolute inset-0 flex rotate-0 flex-col items-center justify-center pt-2", children: [
      /* @__PURE__ */ u(
        "span",
        {
          className: w(
            "text-4xl font-bold tabular-nums tracking-tight sm:text-5xl",
            o ? "text-slate-50" : "text-slate-900"
          ),
          children: W(e)
        }
      ),
      /* @__PURE__ */ u("span", { className: w("mt-1 text-xs font-semibold uppercase tracking-[0.2em]", o ? "text-slate-400" : "text-slate-500"), children: r }),
      /* @__PURE__ */ u("span", { className: w("mt-2 text-sm", o ? "text-slate-400" : "text-slate-500"), children: t })
    ] })
  ] });
}
function J({
  label: e,
  value: t,
  unit: r,
  isDark: o,
  accent: s
}) {
  return /* @__PURE__ */ x(
    "div",
    {
      className: w(
        "flex min-w-0 flex-1 flex-col gap-1 rounded-2xl border px-4 py-3",
        o ? "border-slate-800 bg-slate-900/70" : "border-slate-200 bg-white"
      ),
      children: [
        /* @__PURE__ */ u("span", { className: w("text-[11px] font-semibold uppercase tracking-wider", o ? "text-slate-500" : "text-slate-400"), children: e }),
        /* @__PURE__ */ x("div", { className: "flex items-baseline gap-1.5", children: [
          /* @__PURE__ */ u("span", { className: w("text-2xl font-bold tabular-nums", s || (o ? "text-slate-50" : "text-slate-900")), children: t }),
          /* @__PURE__ */ u("span", { className: w("text-xs font-medium", o ? "text-slate-500" : "text-slate-400"), children: r })
        ] })
      ]
    }
  );
}
function Qt() {
  const { theme: e, language: t } = Se(), r = e === "dark", s = Ht[t === "vi" ? "vi" : "en"], [n, a] = D(null), [i, d] = D([]), [m, h] = D(null), [v, p] = D(!1), C = Ie(null), k = fe(async () => {
    try {
      const c = await B("/api/speedtest/history?limit=8");
      d(Array.isArray(c) ? c : []);
    } catch {
    }
  }, []);
  he(() => {
    k(), B("/api/speedtest/status").then((c) => {
      c && (c.status === "running" || c.status === "queued") && a(c);
    }).catch(() => {
    });
  }, [k]);
  const y = fe(() => {
    C.current != null && (window.clearInterval(C.current), C.current = null);
  }, []);
  he(() => {
    if (!n || n.status !== "running" && n.status !== "queued") {
      y();
      return;
    }
    return y(), C.current = window.setInterval(() => {
      B(`/api/speedtest/status?job_id=${encodeURIComponent(n.id)}`).then((c) => {
        a(c), (c.status === "done" || c.status === "error") && (y(), k(), c.status === "error" && h(c.error || s.error));
      }).catch(() => {
      });
    }, 400), y;
  }, [n?.id, n?.status, k, y, s.error]);
  const f = n?.status === "running" || n?.status === "queued" || v, S = te(() => n ? n.phase === "download" ? n.live_mbps ?? n.download_mbps : n.phase === "upload" ? n.live_mbps ?? n.upload_mbps : n.phase === "done" ? n.download_mbps : null : null, [n]), T = te(() => n ? Dt(n.phase, s) : s.phaseIdle, [n, s]), j = async () => {
    if (!f) {
      h(null), p(!0);
      try {
        const c = await B("/api/speedtest/run", { method: "POST", body: {} });
        a(c);
      } catch (c) {
        const R = c instanceof Y ? c.code === "SPEEDTEST_BUSY" ? s.busy : c.message : s.error;
        h(R);
      } finally {
        p(!1);
      }
    }
  }, _ = te(() => {
    const c = n?.meta;
    if (!c) return null;
    const R = [c.client_ip, c.colo, c.city, c.country].filter(Boolean);
    return R.length ? R.join(" · ") : null;
  }, [n?.meta]);
  return /* @__PURE__ */ u(Tt, { constrained: !0, className: "overflow-hidden", children: /* @__PURE__ */ x("div", { className: w("flex h-full min-h-0 flex-col", r ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"), children: [
    /* @__PURE__ */ x(
      "header",
      {
        className: w(
          "shrink-0 border-b px-5 py-4",
          r ? "border-slate-800 bg-slate-950/80" : "border-slate-200 bg-white/80"
        ),
        children: [
          /* @__PURE__ */ u("h1", { className: "text-lg font-bold tracking-tight", children: s.title }),
          /* @__PURE__ */ u("p", { className: w("mt-0.5 text-sm", r ? "text-slate-400" : "text-slate-500"), children: s.subtitle })
        ]
      }
    ),
    /* @__PURE__ */ u("main", { className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6", children: /* @__PURE__ */ x("div", { className: "mx-auto flex w-full max-w-xl flex-col items-center gap-6", children: [
      /* @__PURE__ */ u(
        Jt,
        {
          value: S,
          label: T,
          unit: s.mbps,
          isDark: r,
          active: f && (n?.phase === "download" || n?.phase === "upload")
        }
      ),
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          onClick: j,
          disabled: f,
          className: w(
            "relative flex h-20 w-20 items-center justify-center rounded-full text-sm font-bold tracking-wide transition",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2",
            f ? r ? "cursor-not-allowed bg-slate-800 text-slate-500" : "cursor-not-allowed bg-slate-200 text-slate-400" : "bg-sky-500 text-white shadow-lg shadow-sky-500/30 hover:bg-sky-400 active:scale-[0.98]"
          ),
          children: f ? "…" : n?.status === "done" ? s.again : s.go
        }
      ),
      /* @__PURE__ */ u("p", { className: w("text-center text-xs", r ? "text-slate-500" : "text-slate-400"), children: s.stopHint }),
      m && /* @__PURE__ */ u(
        "div",
        {
          className: w(
            "w-full rounded-xl border px-4 py-3 text-sm",
            r ? "border-rose-900/60 bg-rose-950/40 text-rose-300" : "border-rose-200 bg-rose-50 text-rose-700"
          ),
          children: m
        }
      ),
      /* @__PURE__ */ x("div", { className: "grid w-full grid-cols-2 gap-3 sm:grid-cols-4", children: [
        /* @__PURE__ */ u(
          J,
          {
            label: s.ping,
            value: oe(n?.ping_ms),
            unit: s.ms,
            isDark: r,
            accent: r ? "text-emerald-400" : "text-emerald-600"
          }
        ),
        /* @__PURE__ */ u(
          J,
          {
            label: s.jitter,
            value: oe(n?.jitter_ms),
            unit: s.ms,
            isDark: r
          }
        ),
        /* @__PURE__ */ u(
          J,
          {
            label: s.download,
            value: W(n?.download_mbps),
            unit: s.mbps,
            isDark: r,
            accent: r ? "text-sky-400" : "text-sky-600"
          }
        ),
        /* @__PURE__ */ u(
          J,
          {
            label: s.upload,
            value: W(n?.upload_mbps),
            unit: s.mbps,
            isDark: r,
            accent: r ? "text-violet-400" : "text-violet-600"
          }
        )
      ] }),
      (n?.server_name || _) && /* @__PURE__ */ x(
        "div",
        {
          className: w(
            "w-full rounded-2xl border px-4 py-3 text-sm",
            r ? "border-slate-800 bg-slate-900/50" : "border-slate-200 bg-white"
          ),
          children: [
            n?.server_name && /* @__PURE__ */ x("p", { children: [
              /* @__PURE__ */ x("span", { className: r ? "text-slate-500" : "text-slate-400", children: [
                s.server,
                ": "
              ] }),
              n.server_name
            ] }),
            _ && /* @__PURE__ */ x("p", { className: "mt-1", children: [
              /* @__PURE__ */ x("span", { className: r ? "text-slate-500" : "text-slate-400", children: [
                s.client,
                ": "
              ] }),
              _
            ] })
          ]
        }
      ),
      /* @__PURE__ */ x("section", { className: "w-full", children: [
        /* @__PURE__ */ x("div", { className: "mb-2 flex items-baseline justify-between", children: [
          /* @__PURE__ */ u("h2", { className: "text-sm font-semibold", children: s.history }),
          /* @__PURE__ */ u("span", { className: w("text-[11px]", r ? "text-slate-600" : "text-slate-400"), children: s.clearHint })
        ] }),
        i.length === 0 ? /* @__PURE__ */ u("p", { className: w("rounded-2xl border border-dashed px-4 py-6 text-center text-sm", r ? "border-slate-800 text-slate-500" : "border-slate-200 text-slate-400"), children: s.noHistory }) : /* @__PURE__ */ u("ul", { className: "flex flex-col gap-2", children: i.map((c) => /* @__PURE__ */ x(
          "li",
          {
            className: w(
              "flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-sm",
              r ? "border-slate-800 bg-slate-900/40" : "border-slate-200 bg-white"
            ),
            children: [
              /* @__PURE__ */ x("div", { className: "min-w-0", children: [
                /* @__PURE__ */ u("p", { className: "truncate font-medium", children: c.server_name || "Cloudflare" }),
                /* @__PURE__ */ u("p", { className: w("text-[11px]", r ? "text-slate-500" : "text-slate-400"), children: Bt(c.finished_at) })
              ] }),
              /* @__PURE__ */ x("div", { className: "flex gap-3 tabular-nums", children: [
                /* @__PURE__ */ x("span", { title: s.ping, children: [
                  /* @__PURE__ */ u("span", { className: r ? "text-slate-500" : "text-slate-400", children: "P " }),
                  oe(c.ping_ms)
                ] }),
                /* @__PURE__ */ x("span", { title: s.download, className: r ? "text-sky-400" : "text-sky-600", children: [
                  "↓ ",
                  W(c.download_mbps)
                ] }),
                /* @__PURE__ */ x("span", { title: s.upload, className: r ? "text-violet-400" : "text-violet-600", children: [
                  "↑ ",
                  W(c.upload_mbps)
                ] })
              ] })
            ]
          },
          c.id
        )) })
      ] })
    ] }) })
  ] }) });
}
export {
  Qt as default
};
