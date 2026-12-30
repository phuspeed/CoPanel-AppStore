var _t = Object.defineProperty;
var St = (e, r, o) => r in e ? _t(e, r, { enumerable: !0, configurable: !0, writable: !0, value: o }) : e[r] = o;
var D = (e, r, o) => St(e, typeof r != "symbol" ? r + "" : r, o);
import { jsx as n, jsxs as u, Fragment as Re } from "react/jsx-runtime";
import { createContext as Ye, useContext as Ze, useState as y, useEffect as be, useRef as Qe, useLayoutEffect as Tt, useMemo as At, useCallback as He } from "react";
import { useOutletContext as $t } from "react-router-dom";
import * as k from "lucide-react";
import { createPortal as Pt } from "react-dom";
const Rt = Ye(null);
function It() {
  return Ze(Rt);
}
const Et = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function ze() {
  const e = It(), r = $t();
  return e || (r?.theme ? {
    theme: r.theme,
    setTheme: r.setTheme ?? (() => {
    }),
    language: r.language ?? "en",
    setLanguage: r.setLanguage ?? (() => {
    })
  } : Et);
}
function et(e) {
  var r, o, t = "";
  if (typeof e == "string" || typeof e == "number") t += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (r = 0; r < i; r++) e[r] && (o = et(e[r])) && (t && (t += " "), t += o);
  } else for (o in e) e[o] && (t && (t += " "), t += o);
  return t;
}
function Lt() {
  for (var e, r, o = 0, t = "", i = arguments.length; o < i; o++) (e = arguments[o]) && (r = et(e)) && (t && (t += " "), t += r);
  return t;
}
const Fe = "-", zt = (e) => {
  const r = Ut(e), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: t
  } = e;
  return {
    getClassGroupId: (d) => {
      const l = d.split(Fe);
      return l[0] === "" && l.length !== 1 && l.shift(), tt(l, r) || Ft(d);
    },
    getConflictingClassGroupIds: (d, l) => {
      const h = o[d] || [];
      return l && t[d] ? [...h, ...t[d]] : h;
    }
  };
}, tt = (e, r) => {
  if (e.length === 0)
    return r.classGroupId;
  const o = e[0], t = r.nextPart.get(o), i = t ? tt(e.slice(1), t) : void 0;
  if (i)
    return i;
  if (r.validators.length === 0)
    return;
  const s = e.join(Fe);
  return r.validators.find(({
    validator: d
  }) => d(s))?.classGroupId;
}, Ve = /^\[(.+)\]$/, Ft = (e) => {
  if (Ve.test(e)) {
    const r = Ve.exec(e)[1], o = r?.substring(0, r.indexOf(":"));
    if (o)
      return "arbitrary.." + o;
  }
}, Ut = (e) => {
  const {
    theme: r,
    prefix: o
  } = e, t = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return Ot(Object.entries(e.classGroups), o).forEach(([s, d]) => {
    Ie(d, t, s, r);
  }), t;
}, Ie = (e, r, o, t) => {
  e.forEach((i) => {
    if (typeof i == "string") {
      const s = i === "" ? r : Ke(r, i);
      s.classGroupId = o;
      return;
    }
    if (typeof i == "function") {
      if (Dt(i)) {
        Ie(i(t), r, o, t);
        return;
      }
      r.validators.push({
        validator: i,
        classGroupId: o
      });
      return;
    }
    Object.entries(i).forEach(([s, d]) => {
      Ie(d, Ke(r, s), o, t);
    });
  });
}, Ke = (e, r) => {
  let o = e;
  return r.split(Fe).forEach((t) => {
    o.nextPart.has(t) || o.nextPart.set(t, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), o = o.nextPart.get(t);
  }), o;
}, Dt = (e) => e.isThemeGetter, Ot = (e, r) => r ? e.map(([o, t]) => {
  const i = t.map((s) => typeof s == "string" ? r + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map(([d, l]) => [r + d, l])) : s);
  return [o, i];
}) : e, Mt = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let r = 0, o = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  const i = (s, d) => {
    o.set(s, d), r++, r > e && (r = 0, t = o, o = /* @__PURE__ */ new Map());
  };
  return {
    get(s) {
      let d = o.get(s);
      if (d !== void 0)
        return d;
      if ((d = t.get(s)) !== void 0)
        return i(s, d), d;
    },
    set(s, d) {
      o.has(s) ? o.set(s, d) : i(s, d);
    }
  };
}, rt = "!", Gt = (e) => {
  const {
    separator: r,
    experimentalParseClassName: o
  } = e, t = r.length === 1, i = r[0], s = r.length, d = (l) => {
    const h = [];
    let f = 0, w = 0, g;
    for (let C = 0; C < l.length; C++) {
      let S = l[C];
      if (f === 0) {
        if (S === i && (t || l.slice(C, C + s) === r)) {
          h.push(l.slice(w, C)), w = C + s;
          continue;
        }
        if (S === "/") {
          g = C;
          continue;
        }
      }
      S === "[" ? f++ : S === "]" && f--;
    }
    const b = h.length === 0 ? l : l.substring(w), E = b.startsWith(rt), L = E ? b.substring(1) : b, _ = g && g > w ? g - w : void 0;
    return {
      modifiers: h,
      hasImportantModifier: E,
      baseClassName: L,
      maybePostfixModifierPosition: _
    };
  };
  return o ? (l) => o({
    className: l,
    parseClassName: d
  }) : d;
}, jt = (e) => {
  if (e.length <= 1)
    return e;
  const r = [];
  let o = [];
  return e.forEach((t) => {
    t[0] === "[" ? (r.push(...o.sort(), t), o = []) : o.push(t);
  }), r.push(...o.sort()), r;
}, Wt = (e) => ({
  cache: Mt(e.cacheSize),
  parseClassName: Gt(e),
  ...zt(e)
}), Bt = /\s+/, Ht = (e, r) => {
  const {
    parseClassName: o,
    getClassGroupId: t,
    getConflictingClassGroupIds: i
  } = r, s = [], d = e.trim().split(Bt);
  let l = "";
  for (let h = d.length - 1; h >= 0; h -= 1) {
    const f = d[h], {
      modifiers: w,
      hasImportantModifier: g,
      baseClassName: b,
      maybePostfixModifierPosition: E
    } = o(f);
    let L = !!E, _ = t(L ? b.substring(0, E) : b);
    if (!_) {
      if (!L) {
        l = f + (l.length > 0 ? " " + l : l);
        continue;
      }
      if (_ = t(b), !_) {
        l = f + (l.length > 0 ? " " + l : l);
        continue;
      }
      L = !1;
    }
    const C = jt(w).join(":"), S = g ? C + rt : C, m = S + _;
    if (s.includes(m))
      continue;
    s.push(m);
    const Q = i(_, L);
    for (let F = 0; F < Q.length; ++F) {
      const G = Q[F];
      s.push(S + G);
    }
    l = f + (l.length > 0 ? " " + l : l);
  }
  return l;
};
function Vt() {
  let e = 0, r, o, t = "";
  for (; e < arguments.length; )
    (r = arguments[e++]) && (o = ot(r)) && (t && (t += " "), t += o);
  return t;
}
const ot = (e) => {
  if (typeof e == "string")
    return e;
  let r, o = "";
  for (let t = 0; t < e.length; t++)
    e[t] && (r = ot(e[t])) && (o && (o += " "), o += r);
  return o;
};
function Kt(e, ...r) {
  let o, t, i, s = d;
  function d(h) {
    const f = r.reduce((w, g) => g(w), e());
    return o = Wt(f), t = o.cache.get, i = o.cache.set, s = l, l(h);
  }
  function l(h) {
    const f = t(h);
    if (f)
      return f;
    const w = Ht(h, o);
    return i(h, w), w;
  }
  return function() {
    return s(Vt.apply(null, arguments));
  };
}
const N = (e) => {
  const r = (o) => o[e] || [];
  return r.isThemeGetter = !0, r;
}, nt = /^\[(?:([a-z-]+):)?(.+)\]$/i, Xt = /^\d+\/\d+$/, qt = /* @__PURE__ */ new Set(["px", "full", "screen"]), Jt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Yt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Zt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Qt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, er = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, H = (e) => se(e) || qt.has(e) || Xt.test(e), J = (e) => le(e, "length", ir), se = (e) => !!e && !Number.isNaN(Number(e)), Te = (e) => le(e, "number", se), pe = (e) => !!e && Number.isInteger(Number(e)), tr = (e) => e.endsWith("%") && se(e.slice(0, -1)), p = (e) => nt.test(e), Y = (e) => Jt.test(e), rr = /* @__PURE__ */ new Set(["length", "size", "percentage"]), or = (e) => le(e, rr, at), nr = (e) => le(e, "position", at), ar = /* @__PURE__ */ new Set(["image", "url"]), sr = (e) => le(e, ar, dr), lr = (e) => le(e, "", cr), he = () => !0, le = (e, r, o) => {
  const t = nt.exec(e);
  return t ? t[1] ? typeof r == "string" ? t[1] === r : r.has(t[1]) : o(t[2]) : !1;
}, ir = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Yt.test(e) && !Zt.test(e)
), at = () => !1, cr = (e) => Qt.test(e), dr = (e) => er.test(e), ur = () => {
  const e = N("colors"), r = N("spacing"), o = N("blur"), t = N("brightness"), i = N("borderColor"), s = N("borderRadius"), d = N("borderSpacing"), l = N("borderWidth"), h = N("contrast"), f = N("grayscale"), w = N("hueRotate"), g = N("invert"), b = N("gap"), E = N("gradientColorStops"), L = N("gradientColorStopPositions"), _ = N("inset"), C = N("margin"), S = N("opacity"), m = N("padding"), Q = N("saturate"), F = N("scale"), G = N("sepia"), ie = N("skew"), ee = N("space"), re = N("translate"), ce = () => ["auto", "contain", "none"], V = () => ["auto", "hidden", "clip", "visible", "scroll"], j = () => ["auto", p, r], v = () => [p, r], te = () => ["", H, J], oe = () => ["auto", se, p], P = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], $ = () => ["solid", "dashed", "dotted", "double", "none"], ge = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], de = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], T = () => ["", "0", p], M = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], x = () => [se, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [he],
      spacing: [H, J],
      blur: ["none", "", Y, p],
      brightness: x(),
      borderColor: [e],
      borderRadius: ["none", "", "full", Y, p],
      borderSpacing: v(),
      borderWidth: te(),
      contrast: x(),
      grayscale: T(),
      hueRotate: x(),
      invert: T(),
      gap: v(),
      gradientColorStops: [e],
      gradientColorStopPositions: [tr, J],
      inset: j(),
      margin: j(),
      opacity: x(),
      padding: v(),
      saturate: x(),
      scale: x(),
      sepia: T(),
      skew: x(),
      space: v(),
      translate: v()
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
        columns: [Y]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": M()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": M()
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
        overflow: V()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": V()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": V()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: ce()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": ce()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": ce()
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
        inset: [_]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [_]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [_]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [_]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [_]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [_]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [_]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [_]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [_]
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
        z: ["auto", pe, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: j()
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
        grow: T()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: T()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", pe, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [he]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", pe, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": oe()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": oe()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [he]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [pe, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": oe()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": oe()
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
        justify: ["normal", ...de()]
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
        content: ["normal", ...de(), "baseline"]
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
        "place-content": [...de(), "baseline"]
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
        p: [m]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [m]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [m]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [m]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [m]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [m]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [m]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [m]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [m]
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
        "space-x": [ee]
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
        "space-y": [ee]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", p, r]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [p, r, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [p, r, "none", "full", "min", "max", "fit", "prose", {
          screen: [Y]
        }, Y]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [p, r, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [p, r, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [p, r, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [p, r, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", Y, J]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Te]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [he]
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
        "line-clamp": ["none", se, Te]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", H, p]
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
        decoration: [...$(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", H, J]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", H, p]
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
        indent: v()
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
        bg: [...P(), nr]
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
        bg: ["auto", "cover", "contain", or]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, sr]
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
        from: [L]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [L]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [L]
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
        rounded: [s]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [s]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [s]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [s]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [s]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [s]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [s]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [s]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [s]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [s]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [s]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [s]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [s]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [s]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [s]
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: [l]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [l]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [l]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [l]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [l]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [l]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [l]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [l]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [l]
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
        border: [...$(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [l]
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
        "divide-y": [l]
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
        divide: $()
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
        outline: ["", ...$()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [H, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [H, J]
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
        ring: te()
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
        "ring-offset": [H, J]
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
        shadow: ["", "inner", "none", Y, lr]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [he]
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
        "mix-blend": [...ge(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ge()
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
        blur: [o]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [t]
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
        "drop-shadow": ["", "none", Y, p]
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
        invert: [g]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Q]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [G]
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
        "backdrop-blur": [o]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [t]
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
        "backdrop-invert": [g]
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
        "backdrop-saturate": [Q]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [G]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", p]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: x()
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
        delay: x()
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
        scale: [F]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [F]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [F]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [pe, p]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [re]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [re]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [ie]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [ie]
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
        "scroll-m": v()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": v()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": v()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": v()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": v()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": v()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": v()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": v()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": v()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": v()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": v()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": v()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": v()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": v()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": v()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": v()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": v()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": v()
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
        stroke: [H, J, Te]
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
}, pr = /* @__PURE__ */ Kt(ur);
function B(...e) {
  return pr(Lt(e));
}
const hr = "copanel_mobile_desktop_site";
function mr() {
  try {
    return localStorage.getItem(hr) === "1";
  } catch {
    return !1;
  }
}
function Ee(e = window.innerWidth) {
  return mr() || e >= 1024;
}
const fr = Ye(null);
function st() {
  return Ze(fr);
}
function lt() {
  return st()?.isWindowed === !0;
}
function br({ children: e, className: r, constrained: o = !1 }) {
  const { theme: t } = ze(), i = lt(), s = t === "dark", d = !i && !Ee();
  return /* @__PURE__ */ n(
    "div",
    {
      className: B(
        "flex flex-col transition-colors duration-200",
        i ? "h-full min-h-0" : d ? "min-h-0" : "min-h-screen",
        s ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !i && o && "mx-auto max-w-7xl",
        r
      ),
      children: e
    }
  );
}
function gr({
  isDark: e,
  sidebar: r,
  children: o,
  mobileTitle: t,
  className: i
}) {
  const s = lt(), [d, l] = y(!1), [h, f] = y(() => Ee());
  be(() => {
    const b = () => f(Ee());
    return window.addEventListener("resize", b), () => window.removeEventListener("resize", b);
  }, []);
  const w = !s && !h;
  be(() => {
    h && l(!1);
  }, [h]);
  const g = () => l(!1);
  return w ? /* @__PURE__ */ u("div", { className: B("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", i), children: [
    /* @__PURE__ */ u(
      "div",
      {
        className: B(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              onClick: () => l(!0),
              className: B(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ n(k.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          t ? /* @__PURE__ */ n("span", { className: B("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: t }) : null
        ]
      }
    ),
    d ? /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: g
      }
    ) : null,
    /* @__PURE__ */ n(
      "div",
      {
        className: B(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          d ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: g,
        children: r
      }
    ),
    /* @__PURE__ */ n("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: o })
  ] }) : /* @__PURE__ */ u("div", { className: B("flex h-full min-h-0 flex-1 overflow-hidden", i), children: [
    r,
    /* @__PURE__ */ n("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: o })
  ] });
}
const xr = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function Ae({
  open: e,
  onClose: r,
  children: o,
  title: t,
  className: i,
  maxWidth: s = "lg",
  closeOnBackdropClick: d = !0
}) {
  const { theme: l } = ze(), h = l === "dark", f = st(), w = Qe(null), [g, b] = y(null);
  Tt(() => {
    if (f?.isWindowed) return;
    const m = w.current?.closest(".module-window-viewport");
    b(m instanceof HTMLElement ? m : null);
  }, [f?.isWindowed, e]);
  const E = /* @__PURE__ */ n("span", { ref: w, hidden: !0, "aria-hidden": "true" });
  if (!e) return E;
  const L = !!(f?.isWindowed || g), _ = /* @__PURE__ */ n(
    "div",
    {
      className: B(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        L ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: d ? r : void 0,
      children: /* @__PURE__ */ u(
        "div",
        {
          className: B(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            xr[s],
            h ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            i
          ),
          onClick: (m) => m.stopPropagation(),
          children: [
            t && /* @__PURE__ */ u(
              "div",
              {
                className: B(
                  "flex items-center justify-between border-b px-4 py-3",
                  h ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ n("h3", { className: "text-sm font-bold", children: t }),
                  /* @__PURE__ */ n("button", { type: "button", onClick: r, className: "rounded-lg p-1 hover:bg-slate-800/50", "aria-label": "Close", children: /* @__PURE__ */ n(k.X, { className: "h-4 w-4" }) })
                ]
              }
            ),
            o
          ]
        }
      )
    }
  ), C = (f?.isWindowed ? f.viewportRef.current : null) || g || document.body, S = Pt(_, C);
  return /* @__PURE__ */ u(Re, { children: [
    E,
    S
  ] });
}
class $e extends Error {
  constructor(o, t, i, s) {
    super(t);
    D(this, "code");
    D(this, "status");
    D(this, "details");
    this.code = o, this.status = i, this.details = s;
  }
}
async function A(e, r = {}) {
  const o = typeof window < "u" ? localStorage.getItem("copanel_token") : null, t = {
    "Content-Type": "application/json",
    ...r.headers || {}
  };
  o && (t.Authorization = `Bearer ${o}`);
  const i = {
    method: r.method || "GET",
    headers: t,
    signal: r.signal
  };
  r.body !== void 0 && (i.body = typeof r.body == "string" ? r.body : JSON.stringify(r.body));
  const s = await fetch(e, i), d = await s.text();
  let l = null;
  try {
    l = d ? JSON.parse(d) : null;
  } catch {
    l = null;
  }
  if (!r.raw && (/^\s*</.test(d) || d && l === null && d.trim() !== "null")) {
    const w = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${s.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${s.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new $e("INVALID_RESPONSE", w, s.status);
  }
  if (r.raw)
    return l;
  if (!s.ok) {
    const h = l && typeof l == "object" && l.error ? l.error : { code: `HTTP_${s.status}`, message: typeof l == "string" ? l : l?.detail || s.statusText };
    throw new $e(h.code || `HTTP_${s.status}`, h.message || "Request failed", s.status, h.details);
  }
  if (l && typeof l == "object" && "status" in l) {
    if (l.status === "success")
      return l.data !== void 0 ? l.data : l;
    if (l.status === "error" && l.error)
      throw new $e(l.error.code, l.error.message, s.status, l.error.details);
  }
  return l;
}
const it = "copanel-session-expired", yr = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function wr(e) {
  try {
    const r = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (r.startsWith("http://") || r.startsWith("https://") ? new URL(r) : new URL(r, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function vr(e) {
  if (!e) return !1;
  for (const r of yr)
    if (e === r || e.startsWith(`${r}/`)) return !0;
  return !1;
}
function Cr() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(it));
}
function Z() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Nr(e) {
  const r = {};
  e && new Headers(e).forEach((i, s) => {
    r[s] = i;
  });
  const o = Z();
  return o && (r.Authorization = `Bearer ${o}`), r;
}
function ct(e, r = {}) {
  const o = Nr(r.headers);
  return fetch(e, { ...r, headers: o }).then((t) => (t.status === 401 && !vr(wr(e)) && Cr(), t));
}
async function kr() {
  if (!Z()) return null;
  try {
    const e = await ct("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const r = await e.json();
    return typeof r?.ticket == "string" ? r.ticket : null;
  } catch {
    return null;
  }
}
const _r = "copanel-platform-sse-degraded", me = 2e3, Sr = 6e4, Tr = 3;
async function Ar(e, r, o) {
  const t = e.getReader(), i = new TextDecoder();
  let s = "", d = "message", l = [];
  const h = () => {
    l.length && o(d, l.join(`
`)), d = "message", l = [];
  };
  try {
    for (; ; ) {
      if (r.aborted) {
        try {
          await t.cancel();
        } catch {
        }
        return;
      }
      const { done: f, value: w } = await t.read();
      if (f) {
        if (s += i.decode(), s) {
          const b = s;
          s = "", b === "" ? h() : b.startsWith("event:") ? d = b.slice(6).trim() : b.startsWith("data:") && l.push(b.slice(5).replace(/^ /, ""));
        }
        h();
        return;
      }
      s += i.decode(w, { stream: !0 });
      const g = s.split(/\r?\n/);
      s = g.pop() ?? "";
      for (const b of g) {
        if (b === "") {
          h();
          continue;
        }
        if (!b.startsWith(":")) {
          if (b.startsWith("event:")) {
            d = b.slice(6).trim();
            continue;
          }
          b.startsWith("data:") && l.push(b.slice(5).replace(/^ /, ""));
        }
      }
    }
  } finally {
    try {
      t.releaseLock();
    } catch {
    }
  }
}
class $r {
  constructor() {
    D(this, "abort", null);
    D(this, "handlers", /* @__PURE__ */ new Map());
    D(this, "retryDelay", me);
    D(this, "retryTimer", null);
    D(this, "failureCount", 0);
    D(this, "connecting", !1);
    D(this, "streamOpen", !1);
    D(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    D(this, "gaveUp", !1);
  }
  on(r, o) {
    let t = this.handlers.get(r);
    return t || (t = /* @__PURE__ */ new Set(), this.handlers.set(r, t)), t.add(o), this.ensureConnected(), () => {
      t.delete(o), t.size === 0 && this.handlers.delete(r), this.teardownIfIdle();
    };
  }
  emit(r, o) {
    const t = this.handlers.get(r);
    t && t.forEach((i) => {
      try {
        i(o);
      } catch (s) {
        console.error("event handler failed", r, s);
      }
    });
  }
  async buildUrl() {
    if (!Z()) return null;
    const r = await kr();
    return r ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: r
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || Z() && (this.connecting = !0, this.buildUrl().then((r) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!r) {
          if (!Z()) {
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
        this.openSource(r);
      }
    }).catch(() => {
      this.connecting = !1, this.scheduleRetry();
    }));
  }
  async openSource(r) {
    if (this.authFailed || this.gaveUp || this.streamOpen) return;
    const o = new AbortController();
    this.abort = o, this.streamOpen = !0;
    try {
      const t = await fetch(r, {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        credentials: "include",
        cache: "no-store",
        signal: o.signal
      });
      if (t.status === 401) {
        this.streamOpen = !1, this.abort = null, await this.handleStreamUnauthorized();
        return;
      }
      if (!t.ok || !t.body) {
        if (this.streamOpen = !1, this.abort = null, this.failureCount += 1, this.shouldGiveUp()) {
          this.stopForDegraded();
          return;
        }
        this.scheduleRetry();
        return;
      }
      if (this.failureCount = 0, this.retryDelay = me, await Ar(t.body, o.signal, (i, s) => {
        this.onStreamMessage(), (i === "jobs" || i === "notifications") && this.parseAndEmit(i, s);
      }), this.streamOpen = !1, this.abort = null, o.signal.aborted || this.authFailed || this.gaveUp || this.handlers.size === 0) return;
      this.scheduleRetry();
    } catch {
      if (this.streamOpen = !1, this.abort = null, o.signal.aborted || this.authFailed || this.gaveUp) return;
      if (this.failureCount += 1, this.shouldGiveUp()) {
        this.stopForDegraded();
        return;
      }
      this.scheduleRetry();
    }
  }
  async handleStreamUnauthorized() {
    if (!Z()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await ct("/api/auth/me")).status === 401 || !Z()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Tr;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = me;
  }
  parseAndEmit(r, o) {
    try {
      const t = JSON.parse(o);
      this.emit(r, t.payload || t);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const r = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Sr), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, r);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = me);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(_r));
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
  reconnect(r) {
    const o = r?.force === !0;
    (this.authFailed || this.gaveUp) && !o || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = me, this.handlers.size > 0 && Z() && this.ensureConnected());
  }
}
const ve = new $r();
function Pr(e) {
  ve.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Pr();
});
typeof window < "u" && window.addEventListener(it, () => {
  ve.stop();
});
function dt(e) {
  let r = e;
  const o = /* @__PURE__ */ new Set();
  return {
    getState: () => r,
    setState: (t) => {
      const i = typeof t == "function" ? t(r) : t;
      if (!i || Object.keys(i).length === 0) return;
      let s = !1;
      for (const d of Object.keys(i))
        if (r[d] !== i[d]) {
          s = !0;
          break;
        }
      s && (r = { ...r, ...i }, o.forEach((d) => d()));
    },
    subscribe: (t) => (o.add(t), () => o.delete(t))
  };
}
const ut = dt({ jobs: {}, order: [], lastFetch: 0 });
function Rr() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Xe(e, r) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[r] || e.en || e.vi || e.default;
  }
}
function ae(e, r, o) {
  if (!e || typeof e != "object") return;
  const t = Xe(e[r], o);
  if (t) return t;
  const i = Xe(e[`${r}_i18n`], o);
  if (i) return i;
  const s = e[`${r}_${o}`];
  if (typeof s == "string" && s) return s;
  const d = e[`${r}_en`];
  if (typeof d == "string" && d) return d;
  const l = e[`${r}_vi`];
  if (typeof l == "string" && l) return l;
}
function Ir(e) {
  const r = Rr(), o = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: ae(e, "title", r) || ae(o, "title", r) || e?.title || "",
    message: ae(e, "message", r) || ae(o, "message", r) || e?.message,
    error: ae(e, "error", r) || ae(o, "error", r) || e?.error || null
  };
}
function qe(e) {
  const r = Ir(e);
  ut.setState((o) => {
    const t = { ...o.jobs, [r.id]: { ...o.jobs[r.id], ...r } };
    let i = o.order;
    return i.includes(r.id) || (i = [r.id, ...i].slice(0, 200)), { jobs: t, order: i };
  });
}
ve.on("jobs", (e) => {
  if (e?.job) {
    qe(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const r = ut.getState().jobs[e.job_id];
    r && qe({
      ...r,
      progress: e.progress ?? r.progress,
      message: e.message ?? r.message,
      status: e.status ?? r.status
    });
  }
});
const Le = dt({ inbox: [], unread: 0, toasts: [] }), Er = 6e3;
function Lr() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Je(e, r) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[r] || e.en || e.vi || e.default;
  }
}
function we(e, r, o) {
  if (!e || typeof e != "object") return;
  const t = Je(e[r], o);
  if (t) return t;
  const i = Je(e[`${r}_i18n`], o);
  if (i) return i;
  const s = e[`${r}_${o}`];
  if (typeof s == "string" && s) return s;
  const d = e[`${r}_en`];
  if (typeof d == "string" && d) return d;
  const l = e[`${r}_vi`];
  if (typeof l == "string" && l) return l;
}
function zr(e) {
  const r = Lr(), o = e?.payload && typeof e.payload == "object" ? e.payload : {}, t = we(e, "title", r) || we(o, "title", r) || e?.title || "", i = we(e, "body", r) || we(o, "body", r) || e?.body || null;
  return {
    ...e,
    title: t,
    body: i
  };
}
function Fr(e) {
  Le.setState((r) => ({ toasts: [e, ...r.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    Le.setState((r) => ({ toasts: r.toasts.filter((o) => o.id !== e.id) }));
  }, Er);
}
ve.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const r = zr(e.notification);
    Fr({ ...r, ephemeral: !0 }), Le.setState((o) => ({
      inbox: [r, ...o.inbox].slice(0, 200),
      unread: o.unread + 1
    }));
  }
});
const Ur = [
  { key: "all", icon: "List" },
  { key: "downloading", icon: "Download" },
  { key: "completed", icon: "CheckCircle2" },
  { key: "active", icon: "Activity" },
  { key: "inactive", icon: "PauseCircle" },
  { key: "stopped", icon: "Square" }
];
function fe(e) {
  if (!e || e < 0) return "—";
  const r = ["B", "KB", "MB", "GB", "TB"];
  let o = e, t = 0;
  for (; o >= 1024 && t < r.length - 1; )
    o /= 1024, t += 1;
  return `${o.toFixed(t === 0 ? 0 : 2)} ${r[t]}`;
}
function Pe(e) {
  return e ? `${fe(e)}/s` : "—";
}
function Dr(e) {
  switch (e) {
    case "completed":
      return "text-emerald-500";
    case "downloading":
    case "connecting":
      return "text-blue-500";
    case "paused":
    case "stopped":
      return "text-amber-500";
    case "error":
      return "text-red-500";
    default:
      return "text-slate-500";
  }
}
function Or({ status: e }) {
  return e === "completed" ? /* @__PURE__ */ n(k.CheckCircle2, { className: "w-4 h-4 text-emerald-500" }) : e === "downloading" || e === "connecting" ? /* @__PURE__ */ n(k.Loader2, { className: "w-4 h-4 text-blue-500 animate-spin" }) : e === "paused" || e === "stopped" ? /* @__PURE__ */ n(k.PauseCircle, { className: "w-4 h-4 text-amber-500" }) : e === "error" ? /* @__PURE__ */ n(k.AlertCircle, { className: "w-4 h-4 text-red-500" }) : /* @__PURE__ */ n(k.Clock, { className: "w-4 h-4 text-slate-400" });
}
function Hr() {
  const { theme: e, language: r } = ze(), o = e === "dark", t = At(
    () => r === "vi" ? {
      title: "Download Manager",
      subtitle: "Direct link, Google Drive, file hosting tùy chỉnh",
      search: "Từ khóa hoặc URL",
      addUrl: "Thêm URL",
      pause: "Tạm dừng",
      resume: "Tiếp tục",
      stop: "Dừng",
      delete: "Xóa",
      clearCompleted: "Xóa hoàn tất",
      settings: "Cài đặt",
      noTasks: "Chưa có tác vụ tải.",
      colName: "Tên tệp",
      colSize: "Kích thước",
      colDownloaded: "Đã tải",
      colProgress: "Tiến độ",
      colSpeed: "Tốc độ tải",
      colStatus: "Trạng thái",
      colDest: "Đích",
      tabGeneral: "Chung",
      tabTransfer: "Truyền tải",
      filterAll: "Tất cả",
      filterDownloading: "Đang tải",
      filterCompleted: "Hoàn tất",
      filterActive: "Đang hoạt động",
      filterInactive: "Không hoạt động",
      filterStopped: "Đã dừng",
      tempFolder: "Thư mục tạm",
      destFolder: "Thư mục đích",
      maxConcurrent: "Tải đồng thời tối đa",
      watchedFolder: "Thư mục theo dõi torrent/NZB",
      watchedAutoDelete: "Xóa file torrent sau khi nạp",
      googleApiKey: "Google API Key (folder listing)",
      fileHosting: "File Hosting",
      addHosting: "Thêm hosting",
      curlTemplate: "Mẫu curl",
      apiResolve: "API resolve URL",
      urlPatterns: "Mẫu URL (mỗi dòng một pattern)",
      save: "Lưu",
      cancel: "Hủy",
      add: "Thêm",
      urlPlaceholder: "https://... hoặc link Google Drive",
      selectFolder: "Chọn",
      accounts: "Tài khoản",
      addAccount: "Thêm tài khoản",
      uploadTorrent: "Tải lên .torrent",
      aria2Status: "aria2",
      speedDown: "Tốc độ tải tối đa (KB/s, 0=không giới hạn)",
      speedUp: "Tốc độ upload tối đa (KB/s, 0=không giới hạn)",
      googleOAuth: "Google OAuth",
      connectGoogle: "Kết nối Google Drive",
      oauthClientId: "OAuth Client ID",
      oauthClientSecret: "OAuth Client Secret",
      oauthRedirect: "Redirect URI",
      aria2Rpc: "aria2 RPC",
      aria2Host: "RPC host",
      aria2Port: "RPC port",
      aria2Secret: "RPC secret",
      aria2AutoStart: "Tự khởi động aria2 khi mở panel",
      aria2AutoStartHint: "CoPanel tự chạy aria2c với RPC trên localhost (cần cho BitTorrent).",
      manageAccounts: "Quản lý tài khoản",
      accountLabel: "Nhãn",
      accountUser: "Tên đăng nhập",
      accountPass: "Mật khẩu",
      accountApiKey: "API key",
      accountCookie: "Cookie"
    } : {
      title: "Download Manager",
      subtitle: "Direct links, Google Drive, custom file hosting",
      search: "Keyword or URL",
      addUrl: "Add URL",
      pause: "Pause",
      resume: "Resume",
      stop: "Stop",
      delete: "Delete",
      clearCompleted: "Clear completed",
      settings: "Settings",
      noTasks: "No download tasks yet.",
      colName: "File name",
      colSize: "File size",
      colDownloaded: "Downloaded",
      colProgress: "Progress",
      colSpeed: "Download speed",
      colStatus: "Status",
      colDest: "Destination",
      tabGeneral: "General",
      tabTransfer: "Transfer",
      filterAll: "All Downloads",
      filterDownloading: "Downloading",
      filterCompleted: "Completed",
      filterActive: "Active",
      filterInactive: "Inactive",
      filterStopped: "Stopped",
      tempFolder: "Temporary location",
      destFolder: "Default destination",
      maxConcurrent: "Max concurrent downloads",
      watchedFolder: "Torrent/NZB watched folder",
      watchedAutoDelete: "Delete loaded torrent/NZB files",
      googleApiKey: "Google API Key (folder listing)",
      fileHosting: "File Hosting",
      addHosting: "Add hosting",
      curlTemplate: "curl template",
      apiResolve: "API resolve URL",
      urlPatterns: "URL patterns (one per line)",
      save: "Save",
      cancel: "Cancel",
      add: "Add",
      urlPlaceholder: "https://... or Google Drive link",
      selectFolder: "Browse",
      accounts: "Accounts",
      addAccount: "Add account",
      uploadTorrent: "Upload .torrent",
      aria2Status: "aria2",
      speedDown: "Max download (KB/s, 0=unlimited)",
      speedUp: "Max upload (KB/s, 0=unlimited)",
      googleOAuth: "Google OAuth",
      connectGoogle: "Connect Google Drive",
      oauthClientId: "OAuth Client ID",
      oauthClientSecret: "OAuth Client Secret",
      oauthRedirect: "Redirect URI",
      aria2Rpc: "aria2 RPC",
      aria2Host: "RPC host",
      aria2Port: "RPC port",
      aria2Secret: "RPC secret",
      aria2AutoStart: "Auto-start aria2 on panel load",
      aria2AutoStartHint: "CoPanel starts aria2c with RPC on localhost when BitTorrent support is needed.",
      manageAccounts: "Manage accounts",
      accountLabel: "Label",
      accountUser: "Username",
      accountPass: "Password",
      accountApiKey: "API key",
      accountCookie: "Cookie"
    },
    [r]
  ), i = {
    all: t.filterAll,
    downloading: t.filterDownloading,
    completed: t.filterCompleted,
    active: t.filterActive,
    inactive: t.filterInactive,
    stopped: t.filterStopped
  }, [s, d] = y("all"), [l, h] = y(""), [f, w] = y([]), [g, b] = y(null), [E, L] = y("general"), [_, C] = y(!0), [S, m] = y(null), [Q, F] = y(!1), [G, ie] = y(""), [ee, re] = y(null), [ce, V] = y(!1), [j, v] = y("general"), [te, oe] = y(null), [P, $] = y({}), [ge, de] = y([]), [T, M] = y(null), [x, K] = y(null), [ue, Ce] = y(null), [pt, ht] = y(null), [Ue, mt] = y(""), [De, ft] = y(""), [Oe, bt] = y(`${typeof window < "u" ? window.location.origin : ""}/api/download_manager/oauth/google/callback`), Me = Qe(null), [X, xe] = y(null), [Ge, Ne] = y(null), R = f.find((a) => a.id === g) || null, q = He(async () => {
    try {
      const a = await A(`/api/download_manager/tasks?filter=${s}&search=${encodeURIComponent(l)}`);
      w(a || []);
    } catch (a) {
      m(a.message);
    } finally {
      C(!1);
    }
  }, [s, l]), ne = He(async () => {
    const [a, c, W, ye] = await Promise.all([
      A("/api/download_manager/settings"),
      A("/api/download_manager/file-hosting"),
      A("/api/download_manager/engine/status"),
      A("/api/download_manager/oauth/google/status")
    ]);
    oe(a), $(a), de(c || []), Ce(W), ht(ye);
  }, []);
  be(() => {
    q(), A("/api/download_manager/engine/status").then(Ce).catch(() => {
    });
    const a = setInterval(() => {
      q(), A("/api/download_manager/engine/status").then(Ce).catch(() => {
      });
    }, 3e3);
    return () => clearInterval(a);
  }, [q]), be(() => {
    function a(c) {
      c.origin === window.location.origin && (!c.data || c.data.type !== "copanel_dm_google_oauth" || (c.data.ok ? (ne(), m(null)) : m(c.data.error || "Google OAuth failed")));
    }
    return window.addEventListener("message", a), () => window.removeEventListener("message", a);
  }, [ne]), be(() => {
    G.length > 8 ? A("/api/download_manager/detect-url", {
      method: "POST",
      body: { url: G }
    }).then(re).catch(() => re(null)) : re(null);
  }, [G]);
  async function je() {
    if (G.trim()) {
      m(null);
      try {
        await A("/api/download_manager/tasks", { method: "POST", body: { url: G.trim() } }), ie(""), F(!1), q();
      } catch (a) {
        m(a.message);
      }
    }
  }
  async function ke(a) {
    if (g)
      try {
        await A(`/api/download_manager/tasks/${g}/${a}`, { method: "POST" }), q();
      } catch (c) {
        m(c.message);
      }
  }
  async function gt() {
    if (g)
      try {
        await A(`/api/download_manager/tasks/${g}`, { method: "DELETE" }), b(null), q();
      } catch (a) {
        m(a.message);
      }
  }
  async function xt() {
    try {
      await A("/api/download_manager/tasks/completed", { method: "DELETE" }), q();
    } catch (a) {
      m(a.message);
    }
  }
  async function yt() {
    try {
      await A("/api/download_manager/settings", { method: "PUT", body: P }), await ne(), V(!1);
    } catch (a) {
      m(a.message);
    }
  }
  async function _e(a) {
    Ne(a);
    const c = a === "temp_folder" ? P.temp_folder : a === "destination_folder" ? P.destination_folder : P.watched_folder, W = await A(`/api/download_manager/folders/browse?path=${encodeURIComponent(c || "")}`);
    xe(W);
  }
  async function We(a) {
    const c = await A(`/api/download_manager/folders/browse?path=${encodeURIComponent(a)}`);
    xe(c);
  }
  function wt(a) {
    Ge && ($((c) => ({ ...c, [Ge]: a })), xe(null), Ne(null));
  }
  async function vt(a) {
    if (a) {
      m(null);
      try {
        const c = localStorage.getItem("copanel_token"), W = new FormData();
        W.append("file", a);
        const ye = await fetch("/api/download_manager/tasks/upload-torrent", {
          method: "POST",
          headers: c ? { Authorization: `Bearer ${c}` } : {},
          body: W
        }), Be = await ye.json();
        if (!ye.ok || Be.status === "error")
          throw new Error(Be.error?.message || "Upload failed");
        q();
      } catch (c) {
        m(c.message);
      }
    }
  }
  async function Ct() {
    try {
      const a = await A("/api/download_manager/oauth/google/start", {
        method: "POST",
        body: {
          client_id: Ue,
          client_secret: De,
          redirect_uri: Oe
        }
      });
      window.open(a.auth_url, "copanel_google_oauth", "width=520,height=720");
    } catch (a) {
      m(a.message);
    }
  }
  async function Nt() {
    if (!x?.profileId || !x.label.trim()) return;
    const a = {
      label: x.label,
      username: x.username,
      password: x.password,
      api_key: x.api_key,
      cookie: x.cookie
    };
    try {
      x.account?.id ? await A(`/api/download_manager/file-hosting/${x.profileId}/accounts/${x.account.id}`, {
        method: "PUT",
        body: a
      }) : await A(`/api/download_manager/file-hosting/${x.profileId}/accounts`, {
        method: "POST",
        body: a
      }), K(null), await ne();
    } catch (c) {
      m(c.message);
    }
  }
  async function kt() {
    if (!T?.name) return;
    const a = {
      ...T,
      url_patterns: T.url_patterns ? String(T.url_patterns).split(`
`).map((c) => c.trim()).filter(Boolean) : T.url_patterns || []
    };
    try {
      T.id ? await A(`/api/download_manager/file-hosting/${T.id}`, { method: "PUT", body: a }) : await A("/api/download_manager/file-hosting", { method: "POST", body: a }), M(null), await ne();
    } catch (c) {
      m(c.message);
    }
  }
  const Se = o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200", U = o ? "text-slate-400" : "text-slate-500", I = o ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200";
  return /* @__PURE__ */ n(br, { constrained: !0, children: /* @__PURE__ */ u("div", { className: `flex flex-col h-full min-h-0 ${o ? "text-slate-100" : "text-slate-900"}`, children: [
    /* @__PURE__ */ u("div", { className: `px-4 py-3 border-b flex items-center justify-between ${o ? "border-slate-700" : "border-slate-200"}`, children: [
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ n("h1", { className: "text-xl font-semibold", children: t.title }),
        /* @__PURE__ */ n("p", { className: `text-sm ${U}`, children: t.subtitle })
      ] }),
      ue && /* @__PURE__ */ u("div", { className: `text-xs px-2 py-1 rounded border ${ue.aria2_available ? "border-emerald-500/40 text-emerald-500" : "border-amber-500/40 text-amber-500"}`, children: [
        t.aria2Status,
        ": ",
        ue.aria2_available ? `v${ue.version || "?"}` : ue.message
      ] })
    ] }),
    /* @__PURE__ */ n(
      "input",
      {
        ref: Me,
        type: "file",
        accept: ".torrent",
        className: "hidden",
        onChange: (a) => {
          vt(a.target.files?.[0] || null), a.target.value = "";
        }
      }
    ),
    S && /* @__PURE__ */ u("div", { className: "mx-4 mt-2 px-3 py-2 rounded bg-red-500/10 text-red-500 text-sm flex justify-between", children: [
      /* @__PURE__ */ n("span", { children: S }),
      /* @__PURE__ */ n("button", { type: "button", onClick: () => m(null), children: /* @__PURE__ */ n(k.X, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ n(
      gr,
      {
        isDark: o,
        mobileTitle: t.title,
        sidebar: /* @__PURE__ */ u("aside", { className: `h-full w-52 shrink-0 border-r flex flex-col ${o ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50"}`, children: [
          /* @__PURE__ */ n("div", { className: "p-2", children: /* @__PURE__ */ n(
            "input",
            {
              className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
              placeholder: t.search,
              value: l,
              onChange: (a) => h(a.target.value)
            }
          ) }),
          /* @__PURE__ */ n("nav", { className: "flex-1 overflow-y-auto px-1", children: Ur.map(({ key: a, icon: c }) => {
            const W = k[c];
            return /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: () => d(a),
                className: `w-full flex items-center gap-2 px-3 py-2 text-sm rounded mb-0.5 ${s === a ? o ? "bg-blue-600/30 text-blue-300" : "bg-blue-50 text-blue-700" : `hover:${o ? "bg-slate-800" : "bg-slate-100"}`}`,
                children: [
                  /* @__PURE__ */ n(W, { className: "w-4 h-4" }),
                  i[a]
                ]
              },
              a
            );
          }) }),
          /* @__PURE__ */ n("div", { className: `p-2 border-t ${o ? "border-slate-700" : "border-slate-200"}`, children: /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => {
                ne(), V(!0);
              },
              className: `w-full flex items-center justify-center gap-2 px-3 py-2 text-sm rounded border ${I}`,
              children: [
                /* @__PURE__ */ n(k.Settings, { className: "w-4 h-4" }),
                t.settings
              ]
            }
          ) })
        ] }),
        children: /* @__PURE__ */ u("div", { className: "flex-1 flex flex-col min-w-0", children: [
          /* @__PURE__ */ u("div", { className: `flex items-center gap-1 px-2 py-1.5 border-b flex-wrap ${o ? "border-slate-700" : "border-slate-200"}`, children: [
            /* @__PURE__ */ n("button", { type: "button", onClick: () => F(!0), className: `p-2 rounded border ${I}`, title: t.addUrl, children: /* @__PURE__ */ n(k.Plus, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: () => F(!0), className: `p-2 rounded border ${I}`, title: t.addUrl, children: /* @__PURE__ */ n(k.Globe, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: () => Me.current?.click(), className: `p-2 rounded border ${I}`, title: t.uploadTorrent, children: /* @__PURE__ */ n(k.FileUp, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("div", { className: `w-px h-6 mx-1 ${o ? "bg-slate-700" : "bg-slate-200"}` }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !g, onClick: () => ke("resume"), className: `p-2 rounded border ${I} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Play, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !g, onClick: () => ke("pause"), className: `p-2 rounded border ${I} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Pause, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !g, onClick: () => ke("stop"), className: `p-2 rounded border ${I} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Square, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("div", { className: `w-px h-6 mx-1 ${o ? "bg-slate-700" : "bg-slate-200"}` }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !g, onClick: gt, className: `p-2 rounded border ${I} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Trash2, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: xt, className: `p-2 rounded border ${I}`, children: /* @__PURE__ */ n(k.Eraser, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex-1 overflow-auto min-h-0", children: _ && f.length === 0 ? /* @__PURE__ */ n("div", { className: `p-8 text-center ${U}`, children: /* @__PURE__ */ n(k.Loader2, { className: "w-6 h-6 animate-spin mx-auto mb-2" }) }) : f.length === 0 ? /* @__PURE__ */ n("div", { className: `p-8 text-center ${U}`, children: t.noTasks }) : /* @__PURE__ */ u("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ n("thead", { className: `sticky top-0 ${o ? "bg-slate-800" : "bg-slate-100"}`, children: /* @__PURE__ */ u("tr", { children: [
              /* @__PURE__ */ n("th", { className: "w-8 p-2" }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium", children: t.colName }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-24", children: t.colSize }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-24", children: t.colDownloaded }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium w-36", children: t.colProgress }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-28", children: t.colSpeed }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium w-28", children: t.colStatus }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium", children: t.colDest })
            ] }) }),
            /* @__PURE__ */ n("tbody", { children: f.map((a) => /* @__PURE__ */ u(
              "tr",
              {
                onClick: () => b(a.id),
                className: `cursor-pointer border-b ${g === a.id ? o ? "bg-blue-900/30" : "bg-blue-50" : o ? "border-slate-800 hover:bg-slate-800/50" : "border-slate-100 hover:bg-slate-50"}`,
                children: [
                  /* @__PURE__ */ n("td", { className: "p-2", children: /* @__PURE__ */ n(Or, { status: a.status }) }),
                  /* @__PURE__ */ n("td", { className: "p-2 truncate max-w-xs", title: a.name, children: a.name }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums", children: fe(a.total_bytes) }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums", children: fe(a.downloaded_bytes) }),
                  /* @__PURE__ */ n("td", { className: "p-2", children: /* @__PURE__ */ u("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ n("div", { className: `flex-1 h-2 rounded-full overflow-hidden ${o ? "bg-slate-700" : "bg-slate-200"}`, children: /* @__PURE__ */ n("div", { className: "h-full bg-blue-500 transition-all", style: { width: `${Math.min(100, a.progress || 0)}%` } }) }),
                    /* @__PURE__ */ u("span", { className: "text-xs tabular-nums w-12 text-right", children: [
                      (a.progress || 0).toFixed(1),
                      "%"
                    ] })
                  ] }) }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums text-xs", children: Pe(a.download_speed) }),
                  /* @__PURE__ */ n("td", { className: `p-2 capitalize text-xs ${Dr(a.status)}`, children: a.status }),
                  /* @__PURE__ */ n("td", { className: `p-2 truncate max-w-[10rem] text-xs ${U}`, title: a.destination, children: a.destination })
                ]
              },
              a.id
            )) })
          ] }) }),
          R && /* @__PURE__ */ u("div", { className: `h-44 shrink-0 border-t ${o ? "border-slate-700 bg-slate-900/80" : "border-slate-200 bg-slate-50"}`, children: [
            /* @__PURE__ */ n("div", { className: "flex gap-4 px-4 pt-2 border-b border-transparent", children: [
              { key: "general", label: t.tabGeneral },
              { key: "transfer", label: t.tabTransfer }
            ].map(({ key: a, label: c }) => /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: () => L(a),
                className: `pb-2 text-sm border-b-2 ${E === a ? "border-blue-500 text-blue-500" : `border-transparent ${U}`}`,
                children: c
              },
              a
            )) }),
            /* @__PURE__ */ n("div", { className: "px-4 py-3 grid grid-cols-2 gap-x-8 gap-y-1 text-sm overflow-y-auto max-h-32", children: E === "general" ? /* @__PURE__ */ u(Re, { children: [
              /* @__PURE__ */ n(z, { label: t.colName, value: R.name }),
              /* @__PURE__ */ n(z, { label: t.colDest, value: R.destination }),
              /* @__PURE__ */ n(z, { label: t.colSize, value: fe(R.total_bytes) }),
              /* @__PURE__ */ n(z, { label: "URL", value: R.source_url, mono: !0 }),
              /* @__PURE__ */ n(z, { label: "Type", value: R.source_type }),
              /* @__PURE__ */ n(z, { label: "User", value: R.created_by || "—" }),
              /* @__PURE__ */ n(z, { label: "Created", value: R.created_at }),
              R.error_message && /* @__PURE__ */ n(z, { label: "Error", value: R.error_message, error: !0 })
            ] }) : /* @__PURE__ */ u(Re, { children: [
              /* @__PURE__ */ n(z, { label: t.colDownloaded, value: fe(R.downloaded_bytes) }),
              /* @__PURE__ */ n(z, { label: t.colSpeed, value: Pe(R.download_speed) }),
              /* @__PURE__ */ n(z, { label: "Upload", value: Pe(R.upload_speed) }),
              /* @__PURE__ */ n(z, { label: t.colProgress, value: `${(R.progress || 0).toFixed(1)}%` }),
              /* @__PURE__ */ n(z, { label: t.colStatus, value: R.status }),
              /* @__PURE__ */ n(z, { label: "Completed", value: R.completed_at || "—" })
            ] }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ n(Ae, { open: Q, onClose: () => F(!1), title: t.addUrl, children: /* @__PURE__ */ u("div", { className: "p-4", children: [
      /* @__PURE__ */ n(
        "input",
        {
          className: `w-full px-3 py-2 rounded border mb-2 ${o ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
          placeholder: t.urlPlaceholder,
          value: G,
          onChange: (a) => ie(a.target.value),
          onKeyDown: (a) => a.key === "Enter" && je()
        }
      ),
      ee && /* @__PURE__ */ u("p", { className: `text-xs mb-3 ${U}`, children: [
        "Detected: ",
        /* @__PURE__ */ n("span", { className: "font-medium", children: ee.source_type }),
        ee.file_hosting_name ? ` → ${ee.file_hosting_name}` : ""
      ] }),
      /* @__PURE__ */ u("div", { className: "flex justify-end gap-2", children: [
        /* @__PURE__ */ n("button", { type: "button", onClick: () => F(!1), className: `px-4 py-2 rounded border ${I}`, children: t.cancel }),
        /* @__PURE__ */ n("button", { type: "button", onClick: je, className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700", children: t.add })
      ] })
    ] }) }),
    te && /* @__PURE__ */ u(Ae, { open: ce, onClose: () => V(!1), title: t.settings, maxWidth: "2xl", className: "max-w-3xl", children: [
      /* @__PURE__ */ u("div", { className: "p-4 flex gap-4 min-h-[360px]", children: [
        /* @__PURE__ */ n("div", { className: `w-44 shrink-0 border-r pr-3 ${o ? "border-slate-700" : "border-slate-200"}`, children: ["general", "location", "file-hosting", "google", "aria2"].map((a) => /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            onClick: () => v(a),
            className: `block w-full text-left px-2 py-1.5 text-sm rounded mb-1 ${j === a ? "bg-blue-600/20 text-blue-400" : U}`,
            children: a === "general" ? t.tabGeneral : a === "location" ? t.destFolder : a === "file-hosting" ? t.fileHosting : a === "google" ? t.googleOAuth : t.aria2Rpc
          },
          a
        )) }),
        /* @__PURE__ */ u("div", { className: "flex-1 overflow-y-auto pr-2", children: [
          j === "general" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n(O, { label: t.tempFolder, children: /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: P.temp_folder || "",
                  onChange: (a) => $((c) => ({ ...c, temp_folder: a.target.value }))
                }
              ),
              /* @__PURE__ */ n("button", { type: "button", onClick: () => _e("temp_folder"), className: `px-3 py-1.5 text-sm rounded border ${I}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ n(O, { label: t.maxConcurrent, children: /* @__PURE__ */ n(
              "input",
              {
                type: "number",
                min: 1,
                max: 20,
                className: `w-24 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                value: P.max_concurrent ?? 3,
                onChange: (a) => $((c) => ({ ...c, max_concurrent: Number(a.target.value) }))
              }
            ) }),
            /* @__PURE__ */ n(O, { label: t.speedDown, children: /* @__PURE__ */ n(
              "input",
              {
                type: "number",
                min: 0,
                className: `w-32 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                value: P.max_download_speed_kbps ?? 0,
                onChange: (a) => $((c) => ({ ...c, max_download_speed_kbps: Number(a.target.value) }))
              }
            ) }),
            /* @__PURE__ */ n(O, { label: t.speedUp, children: /* @__PURE__ */ n(
              "input",
              {
                type: "number",
                min: 0,
                className: `w-32 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                value: P.max_upload_speed_kbps ?? 0,
                onChange: (a) => $((c) => ({ ...c, max_upload_speed_kbps: Number(a.target.value) }))
              }
            ) }),
            /* @__PURE__ */ n(O, { label: t.googleApiKey, children: /* @__PURE__ */ n(
              "input",
              {
                type: "password",
                placeholder: te.google_api_key_set ? "••••••••" : "",
                className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                onChange: (a) => $((c) => ({ ...c, google_api_key: a.target.value }))
              }
            ) })
          ] }),
          j === "location" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n(O, { label: t.destFolder, children: /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: P.destination_folder || "",
                  onChange: (a) => $((c) => ({ ...c, destination_folder: a.target.value }))
                }
              ),
              /* @__PURE__ */ n("button", { type: "button", onClick: () => _e("destination_folder"), className: `px-3 py-1.5 text-sm rounded border ${I}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ n(O, { label: t.watchedFolder, children: /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: P.watched_folder || "",
                  onChange: (a) => $((c) => ({ ...c, watched_folder: a.target.value }))
                }
              ),
              /* @__PURE__ */ n("button", { type: "button", onClick: () => _e("watched_folder"), className: `px-3 py-1.5 text-sm rounded border ${I}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  type: "checkbox",
                  checked: !!P.watched_auto_delete,
                  onChange: (a) => $((c) => ({ ...c, watched_auto_delete: a.target.checked }))
                }
              ),
              t.watchedAutoDelete
            ] })
          ] }),
          j === "file-hosting" && /* @__PURE__ */ u("div", { className: "space-y-3", children: [
            /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: () => M({
                  name: "",
                  type: "curl",
                  url_patterns: [],
                  enabled: !0,
                  curl_template: "curl -L -o '{OUT}' -b '{COOKIE}' '{URL}'"
                }),
                className: "text-sm text-blue-500 hover:underline flex items-center gap-1",
                children: [
                  /* @__PURE__ */ n(k.Plus, { className: "w-4 h-4" }),
                  " ",
                  t.addHosting
                ]
              }
            ),
            ge.map((a) => /* @__PURE__ */ u("div", { className: `p-3 rounded border ${Se}`, children: [
              /* @__PURE__ */ u("div", { className: "flex justify-between items-start", children: [
                /* @__PURE__ */ u("div", { children: [
                  /* @__PURE__ */ n("div", { className: "font-medium", children: a.name }),
                  /* @__PURE__ */ u("div", { className: `text-xs ${U}`, children: [
                    a.type,
                    " · ",
                    a.url_patterns.join(", ")
                  ] })
                ] }),
                /* @__PURE__ */ n("button", { type: "button", onClick: () => M(a), className: "text-xs text-blue-500", children: "Edit" })
              ] }),
              (a.accounts?.length || 0) > 0 && /* @__PURE__ */ u("div", { className: `mt-2 text-xs ${U}`, children: [
                t.accounts,
                ": ",
                a.accounts.map((c) => c.label).join(", ")
              ] }),
              /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  onClick: () => K({
                    profileId: a.id,
                    label: "",
                    username: "",
                    password: "",
                    api_key: "",
                    cookie: ""
                  }),
                  className: "mt-2 text-xs text-blue-500 hover:underline",
                  children: [
                    "+ ",
                    t.addAccount
                  ]
                }
              )
            ] }, a.id)),
            x && /* @__PURE__ */ u("div", { className: `mt-4 p-4 rounded border space-y-2 ${Se}`, children: [
              /* @__PURE__ */ n("div", { className: "text-sm font-medium", children: t.manageAccounts }),
              /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountLabel, value: x.label, onChange: (a) => K((c) => c && { ...c, label: a.target.value }) }),
              /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountUser, value: x.username, onChange: (a) => K((c) => c && { ...c, username: a.target.value }) }),
              /* @__PURE__ */ n("input", { type: "password", className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountPass, value: x.password, onChange: (a) => K((c) => c && { ...c, password: a.target.value }) }),
              /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountApiKey, value: x.api_key, onChange: (a) => K((c) => c && { ...c, api_key: a.target.value }) }),
              /* @__PURE__ */ n("textarea", { className: `w-full px-2 py-1.5 text-sm rounded border h-16 ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountCookie, value: x.cookie, onChange: (a) => K((c) => c && { ...c, cookie: a.target.value }) }),
              /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ n("button", { type: "button", onClick: () => K(null), className: `px-3 py-1.5 text-sm rounded border ${I}`, children: t.cancel }),
                /* @__PURE__ */ n("button", { type: "button", onClick: Nt, className: "px-3 py-1.5 text-sm rounded bg-blue-600 text-white", children: t.save })
              ] })
            ] }),
            T && /* @__PURE__ */ u("div", { className: `mt-4 p-4 rounded border space-y-3 ${Se}`, children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: "Name (e.g. MEGA.nz)",
                  value: T.name || "",
                  onChange: (a) => M((c) => ({ ...c, name: a.target.value }))
                }
              ),
              /* @__PURE__ */ u(
                "select",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: T.type || "curl",
                  onChange: (a) => M((c) => ({ ...c, type: a.target.value })),
                  children: [
                    /* @__PURE__ */ n("option", { value: "curl", children: "curl template" }),
                    /* @__PURE__ */ n("option", { value: "api", children: "API resolve" })
                  ]
                }
              ),
              /* @__PURE__ */ n(
                "textarea",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border h-20 ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.urlPatterns,
                  value: Array.isArray(T.url_patterns) ? T.url_patterns.join(`
`) : "",
                  onChange: (a) => M((c) => ({
                    ...c,
                    url_patterns: a.target.value.split(`
`).map((W) => W.trim()).filter(Boolean)
                  }))
                }
              ),
              T.type === "curl" ? /* @__PURE__ */ n(
                "textarea",
                {
                  className: `w-full px-2 py-1.5 text-sm font-mono text-xs rounded border h-24 ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.curlTemplate,
                  value: T.curl_template || "",
                  onChange: (a) => M((c) => ({ ...c, curl_template: a.target.value }))
                }
              ) : /* @__PURE__ */ n(
                "input",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.apiResolve,
                  value: T.api_config?.resolve_url || "",
                  onChange: (a) => M((c) => ({
                    ...c,
                    api_config: { ...c?.api_config || { method: "POST", headers: {}, body_template: "", download_url_field: "direct_link" }, resolve_url: a.target.value }
                  }))
                }
              ),
              /* @__PURE__ */ u("p", { className: `text-xs ${U}`, children: [
                "Placeholders: ",
                "{URL}",
                " ",
                "{OUT}",
                " ",
                "{USER}",
                " ",
                "{PASS}",
                " ",
                "{API_KEY}",
                " ",
                "{COOKIE}"
              ] }),
              /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ n("button", { type: "button", onClick: () => M(null), className: `px-3 py-1.5 text-sm rounded border ${I}`, children: t.cancel }),
                /* @__PURE__ */ n("button", { type: "button", onClick: kt, className: "px-3 py-1.5 text-sm rounded bg-blue-600 text-white", children: t.save })
              ] })
            ] })
          ] }),
          j === "google" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n("p", { className: `text-sm ${U}`, children: pt?.connected || te.google_oauth_connected ? "✓ Google Drive connected" : "Connect Google account for private files and folder listing without API key." }),
            /* @__PURE__ */ n(O, { label: t.oauthClientId, children: /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: Ue, onChange: (a) => mt(a.target.value) }) }),
            /* @__PURE__ */ n(O, { label: t.oauthClientSecret, children: /* @__PURE__ */ n("input", { type: "password", className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: De, onChange: (a) => ft(a.target.value) }) }),
            /* @__PURE__ */ n(O, { label: t.oauthRedirect, children: /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: Oe, onChange: (a) => bt(a.target.value) }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: Ct, className: "px-4 py-2 rounded bg-blue-600 text-white text-sm", children: t.connectGoogle })
          ] }),
          j === "aria2" && /* @__PURE__ */ u("div", { className: "space-y-4", children: [
            /* @__PURE__ */ u("p", { className: `text-sm ${U}`, children: [
              t.aria2AutoStartHint,
              " Log:",
              " ",
              /* @__PURE__ */ n("code", { className: "text-xs", children: "/opt/copanel/config/download_manager/aria2.log" })
            ] }),
            /* @__PURE__ */ u("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  type: "checkbox",
                  checked: P.aria2_auto_start !== !1,
                  onChange: (a) => $((c) => ({ ...c, aria2_auto_start: a.target.checked }))
                }
              ),
              t.aria2AutoStart
            ] }),
            /* @__PURE__ */ n(O, { label: t.aria2Host, children: /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: P.aria2_rpc_host || "127.0.0.1", onChange: (a) => $((c) => ({ ...c, aria2_rpc_host: a.target.value })) }) }),
            /* @__PURE__ */ n(O, { label: t.aria2Port, children: /* @__PURE__ */ n("input", { type: "number", className: `w-32 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: P.aria2_rpc_port ?? 6800, onChange: (a) => $((c) => ({ ...c, aria2_rpc_port: Number(a.target.value) })) }) }),
            /* @__PURE__ */ n(O, { label: t.aria2Secret, children: /* @__PURE__ */ n("input", { type: "password", placeholder: te.aria2_rpc_secret_set ? "••••••••" : "", className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, onChange: (a) => $((c) => ({ ...c, aria2_rpc_secret: a.target.value })) }) })
          ] })
        ] })
      ] }),
      j !== "file-hosting" && /* @__PURE__ */ u("div", { className: "flex justify-end gap-2 mt-4 pt-3 border-t border-slate-700/30", children: [
        /* @__PURE__ */ n("button", { type: "button", onClick: () => V(!1), className: `px-4 py-2 rounded border ${I}`, children: t.cancel }),
        /* @__PURE__ */ n("button", { type: "button", onClick: yt, className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700", children: t.save })
      ] })
    ] }),
    /* @__PURE__ */ n(
      Ae,
      {
        open: !!X,
        onClose: () => {
          xe(null), Ne(null);
        },
        title: t.selectFolder,
        children: X && /* @__PURE__ */ u("div", { className: "p-4", children: [
          /* @__PURE__ */ n("div", { className: `text-xs mb-2 font-mono ${U}`, children: X.current }),
          X.parent && /* @__PURE__ */ u("button", { type: "button", onClick: () => We(X.parent), className: "text-sm text-blue-500 mb-2 flex items-center gap-1", children: [
            /* @__PURE__ */ n(k.ArrowUp, { className: "w-4 h-4" }),
            " .."
          ] }),
          /* @__PURE__ */ n("div", { className: "max-h-48 overflow-y-auto border rounded mb-3", children: X.entries.map((a) => /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => We(a.path),
              className: "w-full text-left px-3 py-1.5 text-sm flex items-center gap-2 hover:bg-blue-500/10",
              children: [
                /* @__PURE__ */ n(k.Folder, { className: "w-4 h-4 text-amber-500" }),
                a.name
              ]
            },
            a.path
          )) }),
          /* @__PURE__ */ u("button", { type: "button", onClick: () => wt(X.current), className: "w-full py-2 rounded bg-blue-600 text-white text-sm", children: [
            t.selectFolder,
            ": ",
            X.current
          ] })
        ] })
      }
    )
  ] }) });
}
function z({ label: e, value: r, mono: o, error: t }) {
  return /* @__PURE__ */ u("div", { className: "flex gap-2", children: [
    /* @__PURE__ */ u("span", { className: "text-slate-500 shrink-0 w-24", children: [
      e,
      ":"
    ] }),
    /* @__PURE__ */ n("span", { className: `truncate ${o ? "font-mono text-xs" : ""} ${t ? "text-red-500" : ""}`, title: r, children: r })
  ] });
}
function O({ label: e, children: r }) {
  return /* @__PURE__ */ u("div", { children: [
    /* @__PURE__ */ n("div", { className: "text-sm font-medium text-blue-500 mb-1", children: e }),
    r
  ] });
}
export {
  Hr as default
};
