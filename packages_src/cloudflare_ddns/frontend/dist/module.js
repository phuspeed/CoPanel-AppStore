var Nt = Object.defineProperty;
var kt = (e, n, o) => n in e ? Nt(e, n, { enumerable: !0, configurable: !0, writable: !0, value: o }) : e[n] = o;
var $ = (e, n, o) => kt(e, typeof n != "symbol" ? n + "" : n, o);
import { jsx as s, jsxs as c, Fragment as ge } from "/assets/react-vendor.js";
import { createContext as Ge, useContext as Ze, useState as S, useEffect as ke, useRef as Ct, useLayoutEffect as _t, useCallback as oe } from "/assets/react-vendor.js";
import { useOutletContext as St } from "/assets/router-vendor.js";
import * as j from "/assets/lucide-vendor.js";
import { createPortal as Tt } from "/assets/react-dom-vendor.js";
const At = Ge(null);
function Dt() {
  return Ze(At);
}
const Pt = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Fe() {
  const e = Dt(), n = St();
  return e || (n?.theme ? {
    theme: n.theme,
    setTheme: n.setTheme ?? (() => {
    }),
    language: n.language ?? "en",
    setLanguage: n.setLanguage ?? (() => {
    })
  } : Pt);
}
function He(e) {
  var n, o, t = "";
  if (typeof e == "string" || typeof e == "number") t += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var l = e.length;
    for (n = 0; n < l; n++) e[n] && (o = He(e[n])) && (t && (t += " "), t += o);
  } else for (o in e) e[o] && (t && (t += " "), t += o);
  return t;
}
function It() {
  for (var e, n, o = 0, t = "", l = arguments.length; o < l; o++) (e = arguments[o]) && (n = He(e)) && (t && (t += " "), t += n);
  return t;
}
const $e = "-", Ft = (e) => {
  const n = Rt(e), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: t
  } = e;
  return {
    getClassGroupId: (d) => {
      const a = d.split($e);
      return a[0] === "" && a.length !== 1 && a.shift(), Be(a, n) || $t(d);
    },
    getConflictingClassGroupIds: (d, a) => {
      const p = o[d] || [];
      return a && t[d] ? [...p, ...t[d]] : p;
    }
  };
}, Be = (e, n) => {
  if (e.length === 0)
    return n.classGroupId;
  const o = e[0], t = n.nextPart.get(o), l = t ? Be(e.slice(1), t) : void 0;
  if (l)
    return l;
  if (n.validators.length === 0)
    return;
  const i = e.join($e);
  return n.validators.find(({
    validator: d
  }) => d(i))?.classGroupId;
}, Me = /^\[(.+)\]$/, $t = (e) => {
  if (Me.test(e)) {
    const n = Me.exec(e)[1], o = n?.substring(0, n.indexOf(":"));
    if (o)
      return "arbitrary.." + o;
  }
}, Rt = (e) => {
  const {
    theme: n,
    prefix: o
  } = e, t = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return zt(Object.entries(e.classGroups), o).forEach(([i, d]) => {
    De(d, t, i, n);
  }), t;
}, De = (e, n, o, t) => {
  e.forEach((l) => {
    if (typeof l == "string") {
      const i = l === "" ? n : Oe(n, l);
      i.classGroupId = o;
      return;
    }
    if (typeof l == "function") {
      if (Et(l)) {
        De(l(t), n, o, t);
        return;
      }
      n.validators.push({
        validator: l,
        classGroupId: o
      });
      return;
    }
    Object.entries(l).forEach(([i, d]) => {
      De(d, Oe(n, i), o, t);
    });
  });
}, Oe = (e, n) => {
  let o = e;
  return n.split($e).forEach((t) => {
    o.nextPart.has(t) || o.nextPart.set(t, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), o = o.nextPart.get(t);
  }), o;
}, Et = (e) => e.isThemeGetter, zt = (e, n) => n ? e.map(([o, t]) => {
  const l = t.map((i) => typeof i == "string" ? n + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map(([d, a]) => [n + d, a])) : i);
  return [o, l];
}) : e, Lt = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let n = 0, o = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  const l = (i, d) => {
    o.set(i, d), n++, n > e && (n = 0, t = o, o = /* @__PURE__ */ new Map());
  };
  return {
    get(i) {
      let d = o.get(i);
      if (d !== void 0)
        return d;
      if ((d = t.get(i)) !== void 0)
        return l(i, d), d;
    },
    set(i, d) {
      o.has(i) ? o.set(i, d) : l(i, d);
    }
  };
}, qe = "!", Mt = (e) => {
  const {
    separator: n,
    experimentalParseClassName: o
  } = e, t = n.length === 1, l = n[0], i = n.length, d = (a) => {
    const p = [];
    let m = 0, g = 0, v;
    for (let w = 0; w < a.length; w++) {
      let C = a[w];
      if (m === 0) {
        if (C === l && (t || a.slice(w, w + i) === n)) {
          p.push(a.slice(g, w)), g = w + i;
          continue;
        }
        if (C === "/") {
          v = w;
          continue;
        }
      }
      C === "[" ? m++ : C === "]" && m--;
    }
    const f = p.length === 0 ? a : a.substring(g), D = f.startsWith(qe), I = D ? f.substring(1) : f, T = v && v > g ? v - g : void 0;
    return {
      modifiers: p,
      hasImportantModifier: D,
      baseClassName: I,
      maybePostfixModifierPosition: T
    };
  };
  return o ? (a) => o({
    className: a,
    parseClassName: d
  }) : d;
}, Ot = (e) => {
  if (e.length <= 1)
    return e;
  const n = [];
  let o = [];
  return e.forEach((t) => {
    t[0] === "[" ? (n.push(...o.sort(), t), o = []) : o.push(t);
  }), n.push(...o.sort()), n;
}, jt = (e) => ({
  cache: Lt(e.cacheSize),
  parseClassName: Mt(e),
  ...Ft(e)
}), Ut = /\s+/, Vt = (e, n) => {
  const {
    parseClassName: o,
    getClassGroupId: t,
    getConflictingClassGroupIds: l
  } = n, i = [], d = e.trim().split(Ut);
  let a = "";
  for (let p = d.length - 1; p >= 0; p -= 1) {
    const m = d[p], {
      modifiers: g,
      hasImportantModifier: v,
      baseClassName: f,
      maybePostfixModifierPosition: D
    } = o(m);
    let I = !!D, T = t(I ? f.substring(0, D) : f);
    if (!T) {
      if (!I) {
        a = m + (a.length > 0 ? " " + a : a);
        continue;
      }
      if (T = t(f), !T) {
        a = m + (a.length > 0 ? " " + a : a);
        continue;
      }
      I = !1;
    }
    const w = Ot(g).join(":"), C = v ? w + qe : w, A = C + T;
    if (i.includes(A))
      continue;
    i.push(A);
    const K = l(T, I);
    for (let R = 0; R < K.length; ++R) {
      const Q = K[R];
      i.push(C + Q);
    }
    a = m + (a.length > 0 ? " " + a : a);
  }
  return a;
};
function Wt() {
  let e = 0, n, o, t = "";
  for (; e < arguments.length; )
    (n = arguments[e++]) && (o = Xe(n)) && (t && (t += " "), t += o);
  return t;
}
const Xe = (e) => {
  if (typeof e == "string")
    return e;
  let n, o = "";
  for (let t = 0; t < e.length; t++)
    e[t] && (n = Xe(e[t])) && (o && (o += " "), o += n);
  return o;
};
function Gt(e, ...n) {
  let o, t, l, i = d;
  function d(p) {
    const m = n.reduce((g, v) => v(g), e());
    return o = jt(m), t = o.cache.get, l = o.cache.set, i = a, a(p);
  }
  function a(p) {
    const m = t(p);
    if (m)
      return m;
    const g = Vt(p, o);
    return l(p, g), g;
  }
  return function() {
    return i(Wt.apply(null, arguments));
  };
}
const N = (e) => {
  const n = (o) => o[e] || [];
  return n.isThemeGetter = !0, n;
}, Ye = /^\[(?:([a-z-]+):)?(.+)\]$/i, Zt = /^\d+\/\d+$/, Ht = /* @__PURE__ */ new Set(["px", "full", "screen"]), Bt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, qt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Xt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Yt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Jt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, G = (e) => se(e) || Ht.has(e) || Zt.test(e), X = (e) => le(e, "length", an), se = (e) => !!e && !Number.isNaN(Number(e)), Te = (e) => le(e, "number", se), he = (e) => !!e && Number.isInteger(Number(e)), Kt = (e) => e.endsWith("%") && se(e.slice(0, -1)), h = (e) => Ye.test(e), Y = (e) => Bt.test(e), Qt = /* @__PURE__ */ new Set(["length", "size", "percentage"]), en = (e) => le(e, Qt, Je), tn = (e) => le(e, "position", Je), nn = /* @__PURE__ */ new Set(["image", "url"]), rn = (e) => le(e, nn, ln), on = (e) => le(e, "", sn), me = () => !0, le = (e, n, o) => {
  const t = Ye.exec(e);
  return t ? t[1] ? typeof n == "string" ? t[1] === n : n.has(t[1]) : o(t[2]) : !1;
}, an = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  qt.test(e) && !Xt.test(e)
), Je = () => !1, sn = (e) => Yt.test(e), ln = (e) => Jt.test(e), cn = () => {
  const e = N("colors"), n = N("spacing"), o = N("blur"), t = N("brightness"), l = N("borderColor"), i = N("borderRadius"), d = N("borderSpacing"), a = N("borderWidth"), p = N("contrast"), m = N("grayscale"), g = N("hueRotate"), v = N("invert"), f = N("gap"), D = N("gradientColorStops"), I = N("gradientColorStopPositions"), T = N("inset"), w = N("margin"), C = N("opacity"), A = N("padding"), K = N("saturate"), R = N("scale"), Q = N("sepia"), E = N("skew"), ye = N("space"), ie = N("translate"), ce = () => ["auto", "contain", "none"], F = () => ["auto", "hidden", "clip", "visible", "scroll"], Z = () => ["auto", h, n], x = () => [h, n], xe = () => ["", G, X], y = () => ["auto", se, h], ve = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], b = () => ["solid", "dashed", "dotted", "double", "none"], z = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], H = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], ee = () => ["", "0", h], de = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], L = () => [se, h];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [me],
      spacing: [G, X],
      blur: ["none", "", Y, h],
      brightness: L(),
      borderColor: [e],
      borderRadius: ["none", "", "full", Y, h],
      borderSpacing: x(),
      borderWidth: xe(),
      contrast: L(),
      grayscale: ee(),
      hueRotate: L(),
      invert: ee(),
      gap: x(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Kt, X],
      inset: Z(),
      margin: Z(),
      opacity: L(),
      padding: x(),
      saturate: L(),
      scale: L(),
      sepia: ee(),
      skew: L(),
      space: x(),
      translate: x()
    },
    classGroups: {
      // Layout
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", "video", h]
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
        "break-after": de()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": de()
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
        object: [...ve(), h]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: F()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": F()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": F()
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
        z: ["auto", he, h]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: Z()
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
        flex: ["1", "auto", "initial", "none", h]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ee()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ee()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", he, h]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [me]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", he, h]
        }, h]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": y()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": y()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [me]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [he, h]
        }, h]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": y()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": y()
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
        "auto-cols": ["auto", "min", "max", "fr", h]
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": ["auto", "min", "max", "fr", h]
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: [f]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [f]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [f]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...H()]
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
        content: ["normal", ...H(), "baseline"]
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
        "place-content": [...H(), "baseline"]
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
        p: [A]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [A]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [A]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [A]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [A]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [A]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [A]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [A]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [A]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [w]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [w]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [w]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [w]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [w]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [w]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [w]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [w]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [w]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [ye]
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
        "space-y": [ye]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", h, n]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [h, n, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [h, n, "none", "full", "min", "max", "fit", "prose", {
          screen: [Y]
        }, Y]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [h, n, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [h, n, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [h, n, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [h, n, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", Y, X]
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
        font: [me]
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
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", h]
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
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", G, h]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", h]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["none", "disc", "decimal", h]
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
        "placeholder-opacity": [C]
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
        "text-opacity": [C]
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
        decoration: [...b(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", G, X]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", G, h]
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
        indent: x()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", h]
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
        content: ["none", h]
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
        "bg-opacity": [C]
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
        bg: [...ve(), tn]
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
        bg: ["auto", "cover", "contain", en]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, rn]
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
        from: [I]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [I]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [I]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [D]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [D]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [D]
      }],
      // Borders
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: [i]
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": [i]
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": [i]
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": [i]
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": [i]
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": [i]
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": [i]
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": [i]
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": [i]
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": [i]
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": [i]
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": [i]
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": [i]
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": [i]
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": [i]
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
        "border-opacity": [C]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...b(), "hidden"]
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
        "divide-opacity": [C]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: b()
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
        outline: ["", ...b()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [G, h]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [G, X]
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
        ring: xe()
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
        "ring-opacity": [C]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [G, X]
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
        shadow: ["", "inner", "none", Y, on]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [me]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [C]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...z(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": z()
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
        contrast: [p]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", Y, h]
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
        "hue-rotate": [g]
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
        saturate: [K]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [Q]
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
        "backdrop-hue-rotate": [g]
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
        "backdrop-opacity": [C]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [K]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [Q]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", h]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: L()
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "in", "out", "in-out", h]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: L()
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", "spin", "ping", "pulse", "bounce", h]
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
        scale: [R]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [R]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [R]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [he, h]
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
        "skew-x": [E]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [E]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", h]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", h]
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
        "scroll-m": x()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": x()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": x()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": x()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": x()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": x()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": x()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": x()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": x()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": x()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": x()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": x()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": x()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": x()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": x()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": x()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": x()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": x()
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
        "will-change": ["auto", "scroll", "contents", "transform", h]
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
        stroke: [G, X, Te]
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
}, dn = /* @__PURE__ */ Gt(cn);
function V(...e) {
  return dn(It(e));
}
const un = "copanel_mobile_desktop_site";
function pn() {
  try {
    return localStorage.getItem(un) === "1";
  } catch {
    return !1;
  }
}
function Pe(e = window.innerWidth) {
  return pn() || e >= 1024;
}
const fn = Ge(null);
function Ke() {
  return Ze(fn);
}
function Qe() {
  return Ke()?.isWindowed === !0;
}
function hn({ children: e, className: n, constrained: o = !1 }) {
  const { theme: t } = Fe(), l = Qe(), i = t === "dark", d = !l && !Pe();
  return /* @__PURE__ */ s(
    "div",
    {
      className: V(
        "flex flex-col transition-colors duration-200",
        l ? "h-full min-h-0" : d ? "min-h-0" : "min-h-screen",
        i ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !l && o && "mx-auto max-w-7xl",
        n
      ),
      children: e
    }
  );
}
function mn({
  isDark: e,
  sidebar: n,
  children: o,
  mobileTitle: t,
  className: l
}) {
  const i = Qe(), [d, a] = S(!1), [p, m] = S(() => Pe());
  ke(() => {
    const f = () => m(Pe());
    return window.addEventListener("resize", f), () => window.removeEventListener("resize", f);
  }, []);
  const g = !i && !p;
  ke(() => {
    p && a(!1);
  }, [p]);
  const v = () => a(!1);
  return g ? /* @__PURE__ */ c("div", { className: V("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", l), children: [
    /* @__PURE__ */ c(
      "div",
      {
        className: V(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => a(!0),
              className: V(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ s(j.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          t ? /* @__PURE__ */ s("span", { className: V("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: t }) : null
        ]
      }
    ),
    d ? /* @__PURE__ */ s(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: v
      }
    ) : null,
    /* @__PURE__ */ s(
      "div",
      {
        className: V(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          d ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: v,
        children: n
      }
    ),
    /* @__PURE__ */ s("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: o })
  ] }) : /* @__PURE__ */ c("div", { className: V("flex h-full min-h-0 flex-1 overflow-hidden", l), children: [
    n,
    /* @__PURE__ */ s("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: o })
  ] });
}
const bn = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function gn({
  open: e,
  onClose: n,
  children: o,
  title: t,
  className: l,
  maxWidth: i = "lg",
  closeOnBackdropClick: d = !0
}) {
  const { theme: a } = Fe(), p = a === "dark", m = Ke(), g = Ct(null), [v, f] = S(null);
  _t(() => {
    if (m?.isWindowed) return;
    const A = g.current?.closest(".module-window-viewport");
    f(A instanceof HTMLElement ? A : null);
  }, [m?.isWindowed, e]);
  const D = /* @__PURE__ */ s("span", { ref: g, hidden: !0, "aria-hidden": "true" });
  if (!e) return D;
  const I = !!(m?.isWindowed || v), T = /* @__PURE__ */ s(
    "div",
    {
      className: V(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        I ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: d ? n : void 0,
      children: /* @__PURE__ */ c(
        "div",
        {
          className: V(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            bn[i],
            p ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            l
          ),
          onClick: (A) => A.stopPropagation(),
          children: [
            t && /* @__PURE__ */ c(
              "div",
              {
                className: V(
                  "flex items-center justify-between border-b px-4 py-3",
                  p ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ s("h3", { className: "text-sm font-bold", children: t }),
                  /* @__PURE__ */ s("button", { type: "button", onClick: n, className: "rounded-lg p-1 hover:bg-slate-800/50", "aria-label": "Close", children: /* @__PURE__ */ s(j.X, { className: "h-4 w-4" }) })
                ]
              }
            ),
            o
          ]
        }
      )
    }
  ), w = (m?.isWindowed ? m.viewportRef.current : null) || v || document.body, C = Tt(T, w);
  return /* @__PURE__ */ c(ge, { children: [
    D,
    C
  ] });
}
class Ae extends Error {
  constructor(o, t, l, i) {
    super(t);
    $(this, "code");
    $(this, "status");
    $(this, "details");
    this.code = o, this.status = l, this.details = i;
  }
}
async function k(e, n = {}) {
  const o = typeof window < "u" ? localStorage.getItem("copanel_token") : null, t = {
    "Content-Type": "application/json",
    ...n.headers || {}
  };
  o && (t.Authorization = `Bearer ${o}`);
  const l = {
    method: n.method || "GET",
    headers: t,
    signal: n.signal
  };
  n.body !== void 0 && (l.body = typeof n.body == "string" ? n.body : JSON.stringify(n.body));
  const i = await fetch(e, l), d = await i.text();
  let a = null;
  try {
    a = d ? JSON.parse(d) : null;
  } catch {
    a = null;
  }
  if (!n.raw && (/^\s*</.test(d) || d && a === null && d.trim() !== "null")) {
    const g = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${i.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${i.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new Ae("INVALID_RESPONSE", g, i.status);
  }
  if (n.raw)
    return a;
  if (!i.ok) {
    const p = a && typeof a == "object" && a.error ? a.error : { code: `HTTP_${i.status}`, message: typeof a == "string" ? a : a?.detail || i.statusText };
    throw new Ae(p.code || `HTTP_${i.status}`, p.message || "Request failed", i.status, p.details);
  }
  if (a && typeof a == "object" && "status" in a) {
    if (a.status === "success")
      return a.data !== void 0 ? a.data : a;
    if (a.status === "error" && a.error)
      throw new Ae(a.error.code, a.error.message, i.status, a.error.details);
  }
  return a;
}
const et = "copanel-session-expired", yn = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function xn(e) {
  try {
    const n = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (n.startsWith("http://") || n.startsWith("https://") ? new URL(n) : new URL(n, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function vn(e) {
  if (!e) return !1;
  for (const n of yn)
    if (e === n || e.startsWith(`${n}/`)) return !0;
  return !1;
}
function wn() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(et));
}
function J() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Nn(e) {
  const n = {};
  e && new Headers(e).forEach((l, i) => {
    n[i] = l;
  });
  const o = J();
  return o && (n.Authorization = `Bearer ${o}`), n;
}
function tt(e, n = {}) {
  const o = Nn(n.headers);
  return fetch(e, { ...n, headers: o }).then((t) => (t.status === 401 && !vn(xn(e)) && wn(), t));
}
async function kn() {
  if (!J()) return null;
  try {
    const e = await tt("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const n = await e.json();
    return typeof n?.ticket == "string" ? n.ticket : null;
  } catch {
    return null;
  }
}
const Cn = "copanel-platform-sse-degraded", be = 2e3, _n = 6e4, Sn = 3;
async function Tn(e, n, o) {
  const t = e.getReader(), l = new TextDecoder();
  let i = "", d = "message", a = [];
  const p = () => {
    a.length && o(d, a.join(`
`)), d = "message", a = [];
  };
  try {
    for (; ; ) {
      if (n.aborted) {
        try {
          await t.cancel();
        } catch {
        }
        return;
      }
      const { done: m, value: g } = await t.read();
      if (m) {
        if (i += l.decode(), i) {
          const f = i;
          i = "", f === "" ? p() : f.startsWith("event:") ? d = f.slice(6).trim() : f.startsWith("data:") && a.push(f.slice(5).replace(/^ /, ""));
        }
        p();
        return;
      }
      i += l.decode(g, { stream: !0 });
      const v = i.split(/\r?\n/);
      i = v.pop() ?? "";
      for (const f of v) {
        if (f === "") {
          p();
          continue;
        }
        if (!f.startsWith(":")) {
          if (f.startsWith("event:")) {
            d = f.slice(6).trim();
            continue;
          }
          f.startsWith("data:") && a.push(f.slice(5).replace(/^ /, ""));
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
class An {
  constructor() {
    $(this, "abort", null);
    $(this, "handlers", /* @__PURE__ */ new Map());
    $(this, "retryDelay", be);
    $(this, "retryTimer", null);
    $(this, "failureCount", 0);
    $(this, "connecting", !1);
    $(this, "streamOpen", !1);
    $(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    $(this, "gaveUp", !1);
  }
  on(n, o) {
    let t = this.handlers.get(n);
    return t || (t = /* @__PURE__ */ new Set(), this.handlers.set(n, t)), t.add(o), this.ensureConnected(), () => {
      t.delete(o), t.size === 0 && this.handlers.delete(n), this.teardownIfIdle();
    };
  }
  emit(n, o) {
    const t = this.handlers.get(n);
    t && t.forEach((l) => {
      try {
        l(o);
      } catch (i) {
        console.error("event handler failed", n, i);
      }
    });
  }
  async buildUrl() {
    if (!J()) return null;
    const n = await kn();
    return n ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: n
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || J() && (this.connecting = !0, this.buildUrl().then((n) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!n) {
          if (!J()) {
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
        this.openSource(n);
      }
    }).catch(() => {
      this.connecting = !1, this.scheduleRetry();
    }));
  }
  async openSource(n) {
    if (this.authFailed || this.gaveUp || this.streamOpen) return;
    const o = new AbortController();
    this.abort = o, this.streamOpen = !0;
    try {
      const t = await fetch(n, {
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
      if (this.failureCount = 0, this.retryDelay = be, await Tn(t.body, o.signal, (l, i) => {
        this.onStreamMessage(), (l === "jobs" || l === "notifications") && this.parseAndEmit(l, i);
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
    if (!J()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await tt("/api/auth/me")).status === 401 || !J()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Sn;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = be;
  }
  parseAndEmit(n, o) {
    try {
      const t = JSON.parse(o);
      this.emit(n, t.payload || t);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const n = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), _n), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, n);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = be);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Cn));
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
  reconnect(n) {
    const o = n?.force === !0;
    (this.authFailed || this.gaveUp) && !o || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = be, this.handlers.size > 0 && J() && this.ensureConnected());
  }
}
const Ce = new An();
function Dn(e) {
  Ce.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Dn();
});
typeof window < "u" && window.addEventListener(et, () => {
  Ce.stop();
});
function nt(e) {
  let n = e;
  const o = /* @__PURE__ */ new Set();
  return {
    getState: () => n,
    setState: (t) => {
      const l = typeof t == "function" ? t(n) : t;
      if (!l || Object.keys(l).length === 0) return;
      let i = !1;
      for (const d of Object.keys(l))
        if (n[d] !== l[d]) {
          i = !0;
          break;
        }
      i && (n = { ...n, ...l }, o.forEach((d) => d()));
    },
    subscribe: (t) => (o.add(t), () => o.delete(t))
  };
}
const rt = nt({ jobs: {}, order: [], lastFetch: 0 });
function Pn() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function je(e, n) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[n] || e.en || e.vi || e.default;
  }
}
function ae(e, n, o) {
  if (!e || typeof e != "object") return;
  const t = je(e[n], o);
  if (t) return t;
  const l = je(e[`${n}_i18n`], o);
  if (l) return l;
  const i = e[`${n}_${o}`];
  if (typeof i == "string" && i) return i;
  const d = e[`${n}_en`];
  if (typeof d == "string" && d) return d;
  const a = e[`${n}_vi`];
  if (typeof a == "string" && a) return a;
}
function In(e) {
  const n = Pn(), o = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: ae(e, "title", n) || ae(o, "title", n) || e?.title || "",
    message: ae(e, "message", n) || ae(o, "message", n) || e?.message,
    error: ae(e, "error", n) || ae(o, "error", n) || e?.error || null
  };
}
function Ue(e) {
  const n = In(e);
  rt.setState((o) => {
    const t = { ...o.jobs, [n.id]: { ...o.jobs[n.id], ...n } };
    let l = o.order;
    return l.includes(n.id) || (l = [n.id, ...l].slice(0, 200)), { jobs: t, order: l };
  });
}
Ce.on("jobs", (e) => {
  if (e?.job) {
    Ue(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const n = rt.getState().jobs[e.job_id];
    n && Ue({
      ...n,
      progress: e.progress ?? n.progress,
      message: e.message ?? n.message,
      status: e.status ?? n.status
    });
  }
});
const Ie = nt({ inbox: [], unread: 0, toasts: [] }), Fn = 6e3;
function $n() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Ve(e, n) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[n] || e.en || e.vi || e.default;
  }
}
function Ne(e, n, o) {
  if (!e || typeof e != "object") return;
  const t = Ve(e[n], o);
  if (t) return t;
  const l = Ve(e[`${n}_i18n`], o);
  if (l) return l;
  const i = e[`${n}_${o}`];
  if (typeof i == "string" && i) return i;
  const d = e[`${n}_en`];
  if (typeof d == "string" && d) return d;
  const a = e[`${n}_vi`];
  if (typeof a == "string" && a) return a;
}
function Rn(e) {
  const n = $n(), o = e?.payload && typeof e.payload == "object" ? e.payload : {}, t = Ne(e, "title", n) || Ne(o, "title", n) || e?.title || "", l = Ne(e, "body", n) || Ne(o, "body", n) || e?.body || null;
  return {
    ...e,
    title: t,
    body: l
  };
}
function En(e) {
  Ie.setState((n) => ({ toasts: [e, ...n.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    Ie.setState((n) => ({ toasts: n.toasts.filter((o) => o.id !== e.id) }));
  }, Fn);
}
Ce.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const n = Rn(e.notification);
    En({ ...n, ephemeral: !0 }), Ie.setState((o) => ({
      inbox: [n, ...o.inbox].slice(0, 200),
      unread: o.unread + 1
    }));
  }
});
const zn = ["A", "AAAA", "CNAME", "TXT", "MX", "NS"], We = {
  name: "",
  record_name: "@",
  record_type: "A",
  proxied: !1,
  ttl: 1,
  ip_source: "public",
  interface_name: "eth0",
  custom_ip_url: "",
  interval_minutes: 5,
  enabled: !0
}, Ln = {
  en: {
    category: "Network",
    title: "Cloudflare DDNS",
    subtitle: "Dynamic DNS updates, DNS record management, and Cloudflare Tunnel (cloudflared). Requires API Token with Zone:DNS:Edit and Account:Cloudflare Tunnel permissions.",
    tabs: { settings: "API", ddns: "DDNS", records: "DNS Records", tunnels: "Tunnel" },
    apiToken: "Cloudflare API Token",
    apiTokenHintBefore: "Create a token at ",
    apiTokenHintAfter: ". Permissions: Zone → DNS → Edit, Account → Cloudflare Tunnel → Edit.",
    tokenSaved: "Token saved:",
    tokenOptional: "(leave blank to keep current)",
    accountId: "Account ID (optional)",
    accountIdPlaceholder: "Auto-detect on verify",
    saveVerify: "Save & Verify",
    verifyAgain: "Verify again",
    tokenValid: "Token valid ·",
    accounts: "account(s)",
    cronTitle: "DDNS Cron",
    cronOk: "OK — crontab synced",
    cronCheck: "Needs attention",
    cronProfiles: "enabled profile(s) ·",
    cronIntervals: "interval(s)",
    cronDaemon: "daemon",
    cronRunning: "running",
    cronStopped: "stopped",
    cronPlayHint: "Play button = run once via API (not cron). Scheduled runs require enabled profiles and OS cron daemon.",
    cronNoLines: "No cron lines (disabled profiles or not synced).",
    cronSync: "Install cron & sync",
    cronMissingScript: "Missing run_update.py — upgrade module.",
    addDdns: "Add DDNS profile",
    selectZone: "Select zone",
    profileName: "Profile name",
    recordName: "Record (@, home, …)",
    publicIp: "Public IP",
    networkIface: "Network interface",
    customUrl: "Custom URL",
    intervalMin: "Interval (minutes)",
    proxied: "Proxied (orange cloud)",
    add: "Add & update IP",
    ddnsProfiles: "DDNS profiles",
    pending: "pending",
    disabled: "disabled",
    every: "every",
    min: "min",
    lastRun: "Last run:",
    noProfiles: "No DDNS profiles yet.",
    runNow: "Run now",
    enable: "Enable",
    disable: "Disable",
    needZone: "Select a Cloudflare zone before adding a DDNS profile.",
    needProfileName: "Enter a profile name before adding.",
    zones: "Zones",
    noZones: "No zones loaded — configure API token first.",
    selectZoneRecords: "Select a zone to view/edit DNS records.",
    addRecord: "Add",
    noRecords: "No records.",
    proxiedLabel: "proxied",
    cloudflared: "cloudflared",
    installed: "Installed:",
    notInstalled: "cloudflared not installed. Install Cloudflare package before using Tunnel.",
    service: "Service:",
    tunnels: "Tunnels",
    selectTunnel: "Select a tunnel to configure ingress rules.",
    hostname: "hostname (e.g. app.example.com)",
    serviceUrl: "http://localhost:80",
    remove: "Remove",
    addRule: "+ Add rule",
    catchAll404: "+ Catch-all 404",
    saveConfig: "Save config.yml",
    installService: "Install systemd service",
    configPath: "Config saved at",
    configHint: 'After saving, run "Install systemd service" to register cloudflared (Linux).',
    noTunnels: "No tunnels yet.",
    confirmDeleteRecord: "Delete this DNS record?",
    confirmDeleteDdns: "Delete this DDNS profile?",
    confirmDeleteTunnel: "Delete this tunnel from Cloudflare?",
    cancel: "Cancel",
    delete: "Delete",
    needAccountId: "Account ID is missing. Open the API tab, click Save & Verify (or paste Account ID), then return here. Token needs Account → Cloudflare Tunnel → Edit.",
    api404: "Cloudflare DDNS API not found (404) — backend module not loaded. Run: systemctl restart copanel. Previously saved token remains at /var/lib/copanel/cloudflare_ddns.json unless manually deleted.",
    loadFailed: "Load failed",
    loadZonesFailed: "Failed to load zones",
    cronSyncFailed: "Cron sync failed",
    saveFailed: "Save failed",
    verifyFailed: "Verify failed",
    loadRecordsFailed: "Failed to load records",
    addRecordFailed: "Add record failed",
    deleteFailed: "Delete failed",
    createDdnsFailed: "Create DDNS failed",
    runFailed: "Run failed",
    updateFailed: "Update failed",
    createTunnelFailed: "Create tunnel failed",
    saveTunnelFailed: "Save tunnel config failed",
    installFailed: "Install service failed",
    deleteTunnelFailed: "Delete tunnel failed",
    loadTunnelsFailed: "Failed to load tunnels"
  },
  vi: {
    category: "Network",
    title: "Cloudflare DDNS",
    subtitle: "Cập nhật IP động lên Cloudflare DNS, quản lý bản ghi DNS, và cấu hình Cloudflare Tunnel (cloudflared). Cần API Token với quyền Zone:DNS:Edit và Account:Cloudflare Tunnel.",
    tabs: { settings: "API", ddns: "DDNS", records: "DNS Records", tunnels: "Tunnel" },
    apiToken: "Cloudflare API Token",
    apiTokenHintBefore: "Tạo token tại ",
    apiTokenHintAfter: ". Quyền: Zone → DNS → Edit, Account → Cloudflare Tunnel → Edit.",
    tokenSaved: "Token đã lưu:",
    tokenOptional: "(để trống nếu không đổi)",
    accountId: "Account ID (tùy chọn)",
    accountIdPlaceholder: "Auto-detect khi verify",
    saveVerify: "Lưu & Verify",
    verifyAgain: "Verify lại",
    tokenValid: "Token hợp lệ ·",
    accounts: "account(s)",
    cronTitle: "Cron DDNS",
    cronOk: "OK — crontab đã sync",
    cronCheck: "Cần kiểm tra",
    cronProfiles: "profile bật ·",
    cronIntervals: "interval",
    cronDaemon: "daemon",
    cronRunning: "đang chạy",
    cronStopped: "tắt",
    cronPlayHint: "Nút ▶ (Play) = chạy ngay một lần qua API, không phụ thuộc cron. Lịch tự động cần profile bật và daemon cron OS đang chạy.",
    cronNoLines: "Chưa có dòng cron (profile disabled hoặc chưa sync).",
    cronSync: "Cài cron & sync",
    cronMissingScript: "Thiếu run_update.py — cập nhật module lên bản mới.",
    addDdns: "Thêm DDNS profile",
    selectZone: "Chọn zone",
    profileName: "Tên profile",
    recordName: "Record (@, home, …)",
    publicIp: "Public IP",
    networkIface: "Network interface",
    customUrl: "Custom URL",
    intervalMin: "Interval (phút)",
    proxied: "Proxied (orange cloud)",
    add: "Thêm & cập nhật IP",
    ddnsProfiles: "DDNS profiles",
    pending: "pending",
    disabled: "disabled",
    every: "mỗi",
    min: "p",
    lastRun: "Lần chạy:",
    noProfiles: "Chưa có profile DDNS.",
    runNow: "Chạy ngay",
    enable: "Bật",
    disable: "Tắt",
    needZone: "Chọn zone Cloudflare trước khi thêm DDNS profile.",
    needProfileName: "Nhập tên profile trước khi thêm.",
    zones: "Zones",
    noZones: "Chưa load zones — cấu hình API token trước.",
    selectZoneRecords: "Chọn zone để xem/sửa DNS records.",
    addRecord: "Add",
    noRecords: "Không có record.",
    proxiedLabel: "proxied",
    cloudflared: "cloudflared",
    installed: "Đã cài:",
    notInstalled: "Chưa cài cloudflared. Cài từ package Cloudflare trước khi dùng Tunnel.",
    service: "Service:",
    tunnels: "Tunnels",
    selectTunnel: "Chọn tunnel để cấu hình ingress rules.",
    hostname: "hostname (vd: app.example.com)",
    serviceUrl: "http://localhost:80",
    remove: "Xóa",
    addRule: "+ Thêm rule",
    catchAll404: "+ Catch-all 404",
    saveConfig: "Lưu config.yml",
    installService: "Cài systemd service",
    configPath: "Config lưu tại",
    configHint: 'Sau khi lưu, chạy "Cài systemd service" để đăng ký cloudflared (Linux).',
    noTunnels: "Chưa có tunnel.",
    confirmDeleteRecord: "Delete this record?",
    confirmDeleteDdns: "Delete this DDNS profile?",
    confirmDeleteTunnel: "Xóa tunnel này khỏi Cloudflare?",
    cancel: "Hủy",
    delete: "Xóa",
    needAccountId: "Thiếu Account ID. Vào tab API, bấm Lưu & Verify (hoặc dán Account ID), rồi quay lại. Token cần quyền Account → Cloudflare Tunnel → Edit.",
    api404: "API Cloudflare DDNS không tìm thấy (404) — module backend chưa load. Chạy: systemctl restart copanel. Token cấu hình trước đó vẫn nằm tại /var/lib/copanel/cloudflare_ddns.json trên server (trừ khi file bị xóa thủ công).",
    loadFailed: "Load failed",
    loadZonesFailed: "Failed to load zones",
    cronSyncFailed: "Cron sync failed",
    saveFailed: "Save failed",
    verifyFailed: "Verify failed",
    loadRecordsFailed: "Failed to load records",
    addRecordFailed: "Add record failed",
    deleteFailed: "Delete failed",
    createDdnsFailed: "Create DDNS failed",
    runFailed: "Run failed",
    updateFailed: "Update failed",
    createTunnelFailed: "Create tunnel failed",
    saveTunnelFailed: "Save tunnel config failed",
    installFailed: "Install service failed",
    deleteTunnelFailed: "Delete tunnel failed",
    loadTunnelsFailed: "Không tải được danh sách tunnels"
  }
};
function Mn(e) {
  return e ? new Date(e * 1e3).toLocaleString() : "—";
}
function On(e) {
  const n = (e || "").toLowerCase();
  return n === "updated" || n === "created" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : n === "unchanged" ? "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300" : n === "error" ? "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300" : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300";
}
function Zn() {
  const { theme: e, language: n } = Fe(), o = e === "dark", t = Ln[n === "vi" ? "vi" : "en"], [l, i] = S("settings"), [d, a] = S(null), [p, m] = S(!1), [g, v] = S(null), [f, D] = S(null), [I, T] = S(""), [w, C] = S(""), [A, K] = S(null), [R, Q] = S([]), [E, ye] = S(null), [ie, ce] = S([]), [F, Z] = S({ type: "A", name: "@", content: "", ttl: 1, proxied: !1 }), [x, xe] = S([]), [y, ve] = S(null), [b, z] = S(We), [H, ee] = S(null), [de, L] = S([]), [_e, Re] = S(""), [M, Ee] = S(null), [B, te] = S([{ hostname: "", service: "http://localhost:80", path: "" }]), [ue, ze] = S(null), q = o ? "bg-slate-900/60 border-slate-700" : "bg-white border-slate-200", _ = o ? "text-slate-400" : "text-slate-500", P = o ? "bg-slate-950/40 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900", pe = o ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200", fe = oe(async () => {
    const r = await k("/api/cloudflare_ddns/zones");
    return Q(r || []), r || [];
  }, []), re = oe(async () => {
    const r = await k("/api/cloudflare_ddns/ddns");
    xe(r || []);
  }, []), W = oe(async () => {
    const r = await k("/api/cloudflare_ddns/ddns/cron-status");
    ve(r);
  }, []), ne = oe(async () => {
    const [r, u] = await Promise.all([
      k("/api/cloudflare_ddns/tunnels"),
      k("/api/cloudflare_ddns/tunnels/service/status")
    ]);
    L(r || []), ze(u);
  }, []), we = oe(async (r) => {
    K(r), r?.account_id && C(r.account_id);
    try {
      const u = await k("/api/cloudflare_ddns/config");
      D(u), u.account_id && C(u.account_id);
    } catch {
    }
  }, []), Le = oe(async () => {
    try {
      a(null);
      const r = await k("/api/cloudflare_ddns/config");
      if (D(r), C(r.account_id || ""), r.api_token_set)
        try {
          await fe();
        } catch (u) {
          a(u?.message || t.loadZonesFailed);
        }
      else
        Q([]);
      await re(), await W(), l === "tunnels" && r.api_token_set && await ne();
    } catch (r) {
      const u = r?.status, U = r?.message || t.loadFailed;
      a(u === 404 ? t.api404 : U);
    }
  }, [W, re, ne, fe, l, t.api404, t.loadFailed, t.loadZonesFailed]);
  ke(() => {
    Le();
  }, []), ke(() => {
    (l === "ddns" || l === "records") && f?.api_token_set && fe().catch((r) => a(r?.message || t.loadZonesFailed)), l === "ddns" && W().catch(() => {
    }), l === "tunnels" && f?.api_token_set && (async () => {
      try {
        if (!f.account_id)
          try {
            const r = await k("/api/cloudflare_ddns/config/verify", { method: "POST" });
            await we(r);
          } catch (r) {
            a(r?.message || t.needAccountId);
            return;
          }
        await ne(), a(null);
      } catch (r) {
        a(r?.message || t.loadTunnelsFailed);
      }
    })();
  }, [
    l,
    f?.api_token_set,
    f?.account_id,
    we,
    W,
    ne,
    fe,
    t.loadFailed,
    t.loadTunnelsFailed,
    t.loadZonesFailed,
    t.needAccountId
  ]);
  async function ot() {
    m(!0);
    try {
      await k("/api/cloudflare_ddns/ddns/cron-sync", { method: "POST" }), a(null), await W();
    } catch (r) {
      a(r?.message || t.cronSyncFailed);
    } finally {
      m(!1);
    }
  }
  async function at() {
    m(!0);
    try {
      const r = await k("/api/cloudflare_ddns/config", {
        method: "PUT",
        body: { api_token: I || void 0, account_id: w || void 0 }
      });
      D(r), C(r.account_id || w), T(""), a(null);
      const u = await k("/api/cloudflare_ddns/config/verify", { method: "POST" });
      await we(u), await fe(), await W();
    } catch (r) {
      a(r?.message || t.saveFailed);
    } finally {
      m(!1);
    }
  }
  async function st() {
    m(!0);
    try {
      const r = await k("/api/cloudflare_ddns/config/verify", { method: "POST" });
      await we(r), a(null);
    } catch (r) {
      a(r?.message || t.verifyFailed);
    } finally {
      m(!1);
    }
  }
  async function Se(r) {
    ye(r);
    try {
      const u = await k(`/api/cloudflare_ddns/zones/${r.id}/records`);
      ce(u || []), a(null);
    } catch (u) {
      a(u?.message || t.loadRecordsFailed);
    }
  }
  async function lt() {
    if (!(!E || !F.content.trim()))
      try {
        await k(`/api/cloudflare_ddns/zones/${E.id}/records`, {
          method: "POST",
          body: F
        }), Z({ ...F, content: "" }), Se(E);
      } catch (r) {
        a(r?.message || t.addRecordFailed);
      }
  }
  async function it(r) {
    if (E)
      try {
        await k(`/api/cloudflare_ddns/zones/${E.id}/records/${r}`, { method: "DELETE" }), Se(E);
      } catch (u) {
        a(u?.message || t.deleteFailed);
      }
  }
  async function ct() {
    if (!H) {
      a(t.needZone);
      return;
    }
    if (!b.name?.trim()) {
      a(t.needProfileName);
      return;
    }
    const r = Number(b.interval_minutes), u = Number.isFinite(r) && r >= 1 ? Math.min(1440, Math.floor(r)) : 5, U = (b.record_name || "@").trim() || "@";
    m(!0);
    try {
      const O = await k("/api/cloudflare_ddns/ddns", {
        method: "POST",
        body: {
          name: b.name.trim(),
          zone_id: H.id,
          zone_name: H.name,
          record_name: U,
          record_type: b.record_type || "A",
          proxied: !!b.proxied,
          ttl: Number(b.ttl) > 0 ? Number(b.ttl) : 1,
          ip_source: b.ip_source || "public",
          interface_name: b.interface_name || "",
          custom_ip_url: b.custom_ip_url || "",
          interval_minutes: u,
          enabled: b.enabled !== !1
        }
      });
      z({ ...We }), a(null);
      try {
        await k(`/api/cloudflare_ddns/ddns/${O.id}/run`, { method: "POST" });
      } catch (wt) {
        a(wt?.message || t.runFailed);
      }
      await re(), await W();
    } catch (O) {
      a(O?.message || t.createDdnsFailed);
    } finally {
      m(!1);
    }
  }
  async function dt(r) {
    try {
      await k(`/api/cloudflare_ddns/ddns/${r}/run`, { method: "POST" }), await re();
    } catch (u) {
      a(u?.message || t.runFailed);
    }
  }
  async function ut(r) {
    try {
      await k(`/api/cloudflare_ddns/ddns/${r.id}`, {
        method: "PUT",
        body: { enabled: !r.enabled }
      }), await re(), await W();
    } catch (u) {
      a(u?.message || t.updateFailed);
    }
  }
  async function pt(r) {
    try {
      await k(`/api/cloudflare_ddns/ddns/${r}`, { method: "DELETE" }), await re(), await W();
    } catch (u) {
      a(u?.message || t.deleteFailed);
    }
  }
  async function ft() {
    if (_e.trim())
      try {
        await k("/api/cloudflare_ddns/tunnels", { method: "POST", body: { name: _e.trim() } }), Re(""), await ne();
      } catch (r) {
        a(r?.message || t.createTunnelFailed);
      }
  }
  async function ht(r) {
    Ee(r);
    try {
      const u = await k(`/api/cloudflare_ddns/tunnels/${r.id}/config`);
      te(
        u.ingress?.length ? u.ingress : [{ hostname: "", service: "http://localhost:80", path: "" }]
      );
    } catch {
      te([{ hostname: "", service: "http://localhost:80", path: "" }]);
    }
  }
  async function mt() {
    if (M)
      try {
        await k(`/api/cloudflare_ddns/tunnels/${M.id}/config`, {
          method: "PUT",
          body: { tunnel_id: M.id, tunnel_name: M.name, ingress: B }
        }), await ne(), a(null);
      } catch (r) {
        a(r?.message || t.saveTunnelFailed);
      }
  }
  async function bt() {
    if (M)
      try {
        const r = await k(`/api/cloudflare_ddns/tunnels/${M.id}/install`, { method: "POST" });
        ze(r);
      } catch (r) {
        a(r?.message || t.installFailed);
      }
  }
  async function gt(r) {
    try {
      await k(`/api/cloudflare_ddns/tunnels/${r}`, { method: "DELETE" }), M?.id === r && Ee(null), await ne();
    } catch (u) {
      a(u?.message || t.deleteTunnelFailed);
    }
  }
  async function yt() {
    if (!g) return;
    const { kind: r, id: u } = g;
    v(null), r === "record" ? await it(u) : r === "ddns" ? await pt(u) : r === "tunnel" && await gt(u);
  }
  const xt = [
    { id: "settings", label: t.tabs.settings, icon: "Key" },
    { id: "ddns", label: t.tabs.ddns, icon: "RefreshCw" },
    { id: "records", label: t.tabs.records, icon: "Globe" },
    { id: "tunnels", label: t.tabs.tunnels, icon: "Route" }
  ], vt = g?.kind === "record" ? t.confirmDeleteRecord : g?.kind === "ddns" ? t.confirmDeleteDdns : g?.kind === "tunnel" ? t.confirmDeleteTunnel : "";
  return /* @__PURE__ */ s(hn, { constrained: !0, children: /* @__PURE__ */ c("div", { className: `flex flex-col h-full min-h-0 ${o ? "text-slate-100" : "text-slate-900"}`, children: [
    /* @__PURE__ */ c(
      "header",
      {
        className: `shrink-0 px-4 py-3 border-b flex items-center justify-between gap-4 ${o ? "border-slate-700" : "border-slate-200"}`,
        children: [
          /* @__PURE__ */ c("div", { className: "min-w-0", children: [
            /* @__PURE__ */ s("p", { className: "text-[10px] uppercase tracking-widest text-orange-500 font-bold", children: t.category }),
            /* @__PURE__ */ s("h1", { className: "text-lg font-semibold truncate", children: t.title }),
            /* @__PURE__ */ s("p", { className: `text-xs mt-0.5 line-clamp-2 ${_}`, children: t.subtitle })
          ] }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => Le(),
              className: `shrink-0 p-2 rounded-lg border ${pe}`,
              title: "Refresh",
              children: /* @__PURE__ */ s(j.RefreshCw, { className: "w-4 h-4" })
            }
          )
        ]
      }
    ),
    d && /* @__PURE__ */ c("div", { className: "shrink-0 mx-4 mt-2 rounded-xl border border-red-200 bg-red-50 dark:bg-red-500/10 dark:border-red-500/30 px-4 py-3 text-sm text-red-600 dark:text-red-300 flex justify-between gap-2", children: [
      /* @__PURE__ */ s("span", { children: d }),
      /* @__PURE__ */ s("button", { type: "button", onClick: () => a(null), className: "shrink-0", children: /* @__PURE__ */ s(j.X, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ s(
      mn,
      {
        isDark: o,
        mobileTitle: t.title,
        sidebar: /* @__PURE__ */ s(
          "aside",
          {
            className: `h-full w-44 shrink-0 border-r flex flex-col ${o ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50"}`,
            children: /* @__PURE__ */ s("nav", { className: "flex-1 overflow-y-auto p-2 space-y-0.5", children: xt.map((r) => {
              const u = j[r.icon], U = l === r.id;
              return /* @__PURE__ */ c(
                "button",
                {
                  type: "button",
                  onClick: () => i(r.id),
                  className: `w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition ${U ? o ? "bg-orange-600/25 text-orange-300 font-semibold" : "bg-orange-50 text-orange-700 font-semibold" : `hover:${o ? "bg-slate-800" : "bg-slate-100"} ${_}`}`,
                  children: [
                    /* @__PURE__ */ s(u, { className: "w-4 h-4 shrink-0" }),
                    /* @__PURE__ */ s("span", { className: "truncate", children: r.label })
                  ]
                },
                r.id
              );
            }) })
          }
        ),
        children: /* @__PURE__ */ c("main", { className: "flex-1 min-h-0 overflow-y-auto p-4", children: [
          l === "settings" && /* @__PURE__ */ c("section", { className: `rounded-2xl border p-5 space-y-4 ${q}`, children: [
            /* @__PURE__ */ s("h2", { className: "text-sm font-bold", children: t.apiToken }),
            /* @__PURE__ */ c("p", { className: `text-xs ${_}`, children: [
              t.apiTokenHintBefore,
              /* @__PURE__ */ s(
                "a",
                {
                  href: "https://dash.cloudflare.com/profile/api-tokens",
                  target: "_blank",
                  rel: "noreferrer",
                  className: "text-orange-500 underline",
                  children: "Cloudflare Dashboard"
                }
              ),
              t.apiTokenHintAfter
            ] }),
            f?.api_token_set && /* @__PURE__ */ c("p", { className: "text-sm text-emerald-600 dark:text-emerald-400", children: [
              t.tokenSaved,
              " ",
              /* @__PURE__ */ s("span", { className: "font-mono", children: f.api_token_hint }),
              f.account_name && /* @__PURE__ */ c(ge, { children: [
                " ",
                "· Account: ",
                /* @__PURE__ */ s("strong", { children: f.account_name })
              ] })
            ] }),
            /* @__PURE__ */ c("div", { className: "grid gap-3 md:grid-cols-2", children: [
              /* @__PURE__ */ c("label", { className: `block text-xs font-semibold ${_}`, children: [
                "API Token ",
                f?.api_token_set && t.tokenOptional,
                /* @__PURE__ */ s(
                  "input",
                  {
                    type: "password",
                    value: I,
                    onChange: (r) => T(r.target.value),
                    placeholder: "Cloudflare API Token",
                    className: `mt-1 w-full rounded-xl border px-3 py-2 text-sm font-mono ${P}`
                  }
                )
              ] }),
              /* @__PURE__ */ c("label", { className: `block text-xs font-semibold ${_}`, children: [
                t.accountId,
                /* @__PURE__ */ s(
                  "input",
                  {
                    value: w,
                    onChange: (r) => C(r.target.value),
                    placeholder: t.accountIdPlaceholder,
                    className: `mt-1 w-full rounded-xl border px-3 py-2 text-sm font-mono ${P}`
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ c("div", { className: "flex flex-wrap gap-2", children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  onClick: at,
                  disabled: p,
                  className: "px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold disabled:opacity-50",
                  children: t.saveVerify
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  onClick: st,
                  disabled: p || !f?.api_token_set,
                  className: `px-4 py-2 rounded-xl border text-sm font-semibold disabled:opacity-50 ${pe}`,
                  children: t.verifyAgain
                }
              )
            ] }),
            A?.valid && /* @__PURE__ */ c("div", { className: `text-xs space-y-1 ${_}`, children: [
              /* @__PURE__ */ c("p", { children: [
                t.tokenValid,
                " ",
                A.accounts?.length || 0,
                " ",
                t.accounts
              ] }),
              /* @__PURE__ */ s("ul", { className: "list-disc pl-4", children: (A.accounts || []).map((r) => /* @__PURE__ */ c("li", { className: "font-mono", children: [
                r.name,
                " (",
                r.id,
                ")"
              ] }, r.id)) })
            ] })
          ] }),
          l === "ddns" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            y && /* @__PURE__ */ c(
              "section",
              {
                className: `rounded-2xl border p-4 text-xs ${y.sync_ok ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30" : "border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30"}`,
                children: [
                  /* @__PURE__ */ s("h2", { className: "text-sm font-bold mb-2", children: t.cronTitle }),
                  !y.supported && /* @__PURE__ */ s("p", { children: y.message }),
                  y.supported && /* @__PURE__ */ c(ge, { children: [
                    /* @__PURE__ */ c("p", { children: [
                      /* @__PURE__ */ s("strong", { children: y.sync_ok ? t.cronOk : t.cronCheck }),
                      " · ",
                      y.enabled_profiles,
                      " ",
                      t.cronProfiles,
                      " ",
                      y.intervals_minutes?.length || 0,
                      " ",
                      t.cronIntervals,
                      y.cron_daemon?.service && /* @__PURE__ */ c(ge, { children: [
                        " ",
                        "· ",
                        t.cronDaemon,
                        " ",
                        y.cron_daemon.service,
                        ":",
                        " ",
                        y.cron_service_active ? t.cronRunning : t.cronStopped
                      ] })
                    ] }),
                    /* @__PURE__ */ s("p", { className: `mt-1 ${_}`, children: t.cronPlayHint }),
                    (y.cron_entries || []).length > 0 ? /* @__PURE__ */ s("ul", { className: "mt-2 font-mono space-y-1 text-[11px]", children: y.cron_entries.map((r, u) => /* @__PURE__ */ s("li", { className: "break-all", children: r }, u)) }) : /* @__PURE__ */ s("p", { className: `mt-1 ${_}`, children: t.cronNoLines }),
                    !y.crontab_available && y.install_hint && /* @__PURE__ */ s("p", { className: "mt-2 text-amber-800 dark:text-amber-200", children: y.install_hint }),
                    y.crontab_available && y.cron_service_active === !1 && y.install_hint && /* @__PURE__ */ s("p", { className: "mt-2 text-amber-800 dark:text-amber-200", children: y.install_hint }),
                    !y.sync_ok && /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        onClick: ot,
                        disabled: p,
                        className: "mt-3 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold disabled:opacity-50",
                        children: t.cronSync
                      }
                    ),
                    y.scheduler_sync?.message && /* @__PURE__ */ s("p", { className: `mt-2 ${_}`, children: y.scheduler_sync.message }),
                    !y.run_script_exists && /* @__PURE__ */ s("p", { className: "mt-1 text-red-600", children: t.cronMissingScript }),
                    (y.log_files || []).map(
                      (r) => r.tail?.length > 0 && /* @__PURE__ */ c("details", { className: "mt-2", children: [
                        /* @__PURE__ */ c("summary", { className: "cursor-pointer", children: [
                          "Log ",
                          r.interval_minutes,
                          "p — ",
                          r.path
                        ] }),
                        /* @__PURE__ */ s("pre", { className: "mt-1 whitespace-pre-wrap text-[10px] opacity-80", children: r.tail.join(`
`) })
                      ] }, r.path)
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ c("section", { className: `rounded-2xl border p-5 space-y-3 ${q}`, children: [
              /* @__PURE__ */ s("h2", { className: "text-sm font-bold", children: t.addDdns }),
              /* @__PURE__ */ c("div", { className: "grid gap-2 md:grid-cols-4", children: [
                /* @__PURE__ */ c(
                  "select",
                  {
                    value: H?.id || "",
                    onChange: (r) => ee(R.find((u) => u.id === r.target.value) || null),
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`,
                    children: [
                      /* @__PURE__ */ s("option", { value: "", children: t.selectZone }),
                      R.map((r) => /* @__PURE__ */ s("option", { value: r.id, children: r.name }, r.id))
                    ]
                  }
                ),
                /* @__PURE__ */ s(
                  "input",
                  {
                    value: b.name || "",
                    onChange: (r) => z({ ...b, name: r.target.value }),
                    placeholder: t.profileName,
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                /* @__PURE__ */ s(
                  "input",
                  {
                    value: b.record_name ?? "@",
                    onChange: (r) => z({ ...b, record_name: r.target.value }),
                    placeholder: t.recordName,
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                /* @__PURE__ */ c(
                  "select",
                  {
                    value: b.record_type || "A",
                    onChange: (r) => z({ ...b, record_type: r.target.value }),
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`,
                    children: [
                      /* @__PURE__ */ s("option", { value: "A", children: "A" }),
                      /* @__PURE__ */ s("option", { value: "AAAA", children: "AAAA" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ c("div", { className: "grid gap-2 md:grid-cols-4", children: [
                /* @__PURE__ */ c(
                  "select",
                  {
                    value: b.ip_source || "public",
                    onChange: (r) => z({ ...b, ip_source: r.target.value }),
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`,
                    children: [
                      /* @__PURE__ */ s("option", { value: "public", children: t.publicIp }),
                      /* @__PURE__ */ s("option", { value: "interface", children: t.networkIface }),
                      /* @__PURE__ */ s("option", { value: "custom_url", children: t.customUrl })
                    ]
                  }
                ),
                b.ip_source === "interface" && /* @__PURE__ */ s(
                  "input",
                  {
                    value: b.interface_name || "",
                    onChange: (r) => z({ ...b, interface_name: r.target.value }),
                    placeholder: "eth0",
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                b.ip_source === "custom_url" && /* @__PURE__ */ s(
                  "input",
                  {
                    value: b.custom_ip_url || "",
                    onChange: (r) => z({ ...b, custom_ip_url: r.target.value }),
                    placeholder: "https://…",
                    className: `md:col-span-2 rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                /* @__PURE__ */ s(
                  "input",
                  {
                    type: "number",
                    min: 1,
                    max: 1440,
                    value: b.interval_minutes ?? 5,
                    onChange: (r) => {
                      const u = Number(r.target.value);
                      z({
                        ...b,
                        interval_minutes: Number.isFinite(u) ? u : 5
                      });
                    },
                    placeholder: t.intervalMin,
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                /* @__PURE__ */ c("label", { className: "flex items-center gap-2 text-sm px-2", children: [
                  /* @__PURE__ */ s(
                    "input",
                    {
                      type: "checkbox",
                      checked: !!b.proxied,
                      onChange: (r) => z({ ...b, proxied: r.target.checked })
                    }
                  ),
                  t.proxied
                ] }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: ct,
                    disabled: p,
                    className: "rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold px-4 py-2 disabled:opacity-50",
                    children: p ? "…" : t.add
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ c("section", { className: `rounded-2xl border p-5 ${q}`, children: [
              /* @__PURE__ */ c("h2", { className: "text-sm font-bold mb-3", children: [
                t.ddnsProfiles,
                " (",
                x.length,
                ")"
              ] }),
              /* @__PURE__ */ c("ul", { className: `divide-y ${o ? "divide-slate-800" : "divide-slate-100"}`, children: [
                x.map((r) => /* @__PURE__ */ c("li", { className: "py-3 flex flex-col md:flex-row md:items-center gap-2 md:gap-4", children: [
                  /* @__PURE__ */ c("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ c("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      /* @__PURE__ */ s("span", { className: "font-semibold text-sm", children: r.name }),
                      /* @__PURE__ */ s("span", { className: `text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${On(r.last_status)}`, children: r.last_status || t.pending }),
                      !r.enabled && /* @__PURE__ */ s("span", { className: "text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400", children: t.disabled })
                    ] }),
                    /* @__PURE__ */ c("p", { className: `text-xs font-mono mt-1 ${_}`, children: [
                      r.record_name,
                      ".",
                      r.zone_name,
                      " · ",
                      r.record_type,
                      " · ",
                      r.ip_source,
                      " · ",
                      t.every,
                      " ",
                      r.interval_minutes,
                      t.min
                    ] }),
                    /* @__PURE__ */ c("p", { className: `text-xs mt-0.5 ${_}`, children: [
                      "IP: ",
                      r.last_ip || "—",
                      " · ",
                      t.lastRun,
                      " ",
                      Mn(r.last_run),
                      r.last_error && /* @__PURE__ */ s("span", { className: "text-red-500 ml-2", children: r.last_error })
                    ] })
                  ] }),
                  /* @__PURE__ */ c("div", { className: "flex items-center gap-2 shrink-0", children: [
                    /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        onClick: () => dt(r.id),
                        className: `p-2 rounded-lg border ${pe}`,
                        title: t.runNow,
                        children: /* @__PURE__ */ s(j.Play, { className: "w-4 h-4 text-emerald-500" })
                      }
                    ),
                    /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        onClick: () => ut(r),
                        className: `p-2 rounded-lg border ${pe}`,
                        title: r.enabled ? t.disable : t.enable,
                        children: r.enabled ? /* @__PURE__ */ s(j.Pause, { className: "w-4 h-4" }) : /* @__PURE__ */ s(j.PlayCircle, { className: "w-4 h-4" })
                      }
                    ),
                    /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        onClick: () => v({ kind: "ddns", id: r.id }),
                        className: "p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10",
                        children: /* @__PURE__ */ s(j.Trash2, { className: "w-4 h-4 text-red-500" })
                      }
                    )
                  ] })
                ] }, r.id)),
                x.length === 0 && /* @__PURE__ */ s("li", { className: `py-4 text-xs ${_}`, children: t.noProfiles })
              ] })
            ] })
          ] }),
          l === "records" && /* @__PURE__ */ c("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0", children: [
            /* @__PURE__ */ c("aside", { className: `rounded-2xl border p-4 ${q}`, children: [
              /* @__PURE__ */ s("h2", { className: "text-sm font-bold mb-3", children: t.zones }),
              /* @__PURE__ */ c("ul", { className: "space-y-1 max-h-64 lg:max-h-none overflow-y-auto", children: [
                R.map((r) => /* @__PURE__ */ s("li", { children: /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: () => Se(r),
                    className: `w-full text-left px-3 py-2 rounded-xl text-sm transition ${E?.id === r.id ? o ? "bg-orange-600/20 text-orange-300" : "bg-orange-50 text-orange-700" : o ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                    children: r.name
                  }
                ) }, r.id)),
                R.length === 0 && /* @__PURE__ */ s("li", { className: `text-xs ${_}`, children: t.noZones })
              ] })
            ] }),
            /* @__PURE__ */ s("section", { className: `lg:col-span-2 rounded-2xl border p-4 ${q}`, children: E ? /* @__PURE__ */ c("div", { className: "space-y-4", children: [
              /* @__PURE__ */ s("h2", { className: "text-base font-bold", children: E.name }),
              /* @__PURE__ */ c("div", { className: "grid grid-cols-2 md:grid-cols-6 gap-2", children: [
                /* @__PURE__ */ s(
                  "select",
                  {
                    value: F.type,
                    onChange: (r) => Z({ ...F, type: r.target.value }),
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`,
                    children: zn.map((r) => /* @__PURE__ */ s("option", { children: r }, r))
                  }
                ),
                /* @__PURE__ */ s(
                  "input",
                  {
                    value: F.name,
                    onChange: (r) => Z({ ...F, name: r.target.value }),
                    placeholder: "name",
                    className: `rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                /* @__PURE__ */ s(
                  "input",
                  {
                    value: F.content,
                    onChange: (r) => Z({ ...F, content: r.target.value }),
                    placeholder: "content",
                    className: `md:col-span-2 rounded-xl border px-3 py-2 text-sm ${P}`
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: lt,
                    className: "rounded-xl bg-emerald-600 text-white text-sm font-bold",
                    children: t.addRecord
                  }
                )
              ] }),
              /* @__PURE__ */ c("ul", { className: `divide-y ${o ? "divide-slate-800" : "divide-slate-100"}`, children: [
                ie.map((r) => /* @__PURE__ */ c("li", { className: "flex items-center justify-between py-2 text-sm gap-2", children: [
                  /* @__PURE__ */ c("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ s("span", { className: "text-[10px] uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300 mr-2", children: r.type }),
                    /* @__PURE__ */ s("span", { className: "font-mono", children: r.name }),
                    /* @__PURE__ */ s("span", { className: `mx-1 ${_}`, children: "→" }),
                    /* @__PURE__ */ s("span", { className: "font-mono break-all", children: r.content }),
                    r.proxied && /* @__PURE__ */ s("span", { className: "ml-2 text-[10px] text-orange-500", children: t.proxiedLabel })
                  ] }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: () => v({ kind: "record", id: r.id }),
                      className: "shrink-0 text-slate-400 hover:text-red-500",
                      children: /* @__PURE__ */ s(j.Trash2, { className: "w-4 h-4" })
                    }
                  )
                ] }, r.id)),
                ie.length === 0 && /* @__PURE__ */ s("li", { className: `py-2 text-xs ${_}`, children: t.noRecords })
              ] })
            ] }) : /* @__PURE__ */ s("p", { className: `text-sm ${_}`, children: t.selectZoneRecords }) })
          ] }),
          l === "tunnels" && /* @__PURE__ */ c("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4", children: [
            /* @__PURE__ */ c("aside", { className: "space-y-4", children: [
              /* @__PURE__ */ c("section", { className: `rounded-2xl border p-4 ${q}`, children: [
                /* @__PURE__ */ s("h2", { className: "text-sm font-bold mb-2", children: t.cloudflared }),
                /* @__PURE__ */ s("p", { className: `text-xs ${_}`, children: ue?.installed ? /* @__PURE__ */ c(ge, { children: [
                  t.installed,
                  " ",
                  /* @__PURE__ */ s("span", { className: "font-mono", children: ue.cloudflared_path })
                ] }) : t.notInstalled }),
                ue?.installed && /* @__PURE__ */ c("p", { className: "text-xs mt-1", children: [
                  t.service,
                  " ",
                  /* @__PURE__ */ s("span", { className: ue.active ? "text-emerald-500" : _, children: ue.message || "unknown" })
                ] })
              ] }),
              /* @__PURE__ */ c("section", { className: `rounded-2xl border p-4 ${q}`, children: [
                /* @__PURE__ */ s("h2", { className: "text-sm font-bold mb-3", children: t.tunnels }),
                /* @__PURE__ */ c("div", { className: "flex gap-2 mb-3", children: [
                  /* @__PURE__ */ s(
                    "input",
                    {
                      value: _e,
                      onChange: (r) => Re(r.target.value),
                      placeholder: "my-tunnel",
                      className: `flex-1 rounded-xl border px-3 py-2 text-sm ${P}`
                    }
                  ),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: ft,
                      className: "px-3 py-2 rounded-xl bg-orange-500 text-white text-xs font-bold",
                      children: "+"
                    }
                  )
                ] }),
                /* @__PURE__ */ c("ul", { className: "space-y-1 max-h-48 overflow-y-auto", children: [
                  de.map((r) => /* @__PURE__ */ c("li", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ c(
                      "button",
                      {
                        type: "button",
                        onClick: () => ht(r),
                        className: `flex-1 text-left px-3 py-2 rounded-xl text-sm transition ${M?.id === r.id ? o ? "bg-orange-600/20 text-orange-300" : "bg-orange-50 text-orange-700" : o ? "hover:bg-slate-800" : "hover:bg-slate-100"}`,
                        children: [
                          /* @__PURE__ */ s("span", { className: "font-semibold", children: r.name }),
                          /* @__PURE__ */ s("span", { className: `block text-[10px] ${_}`, children: r.status })
                        ]
                      }
                    ),
                    /* @__PURE__ */ s(
                      "button",
                      {
                        type: "button",
                        onClick: () => v({ kind: "tunnel", id: r.id }),
                        className: "p-2 text-slate-400 hover:text-red-500",
                        children: /* @__PURE__ */ s(j.Trash2, { className: "w-4 h-4" })
                      }
                    )
                  ] }, r.id)),
                  de.length === 0 && /* @__PURE__ */ s("li", { className: `text-xs ${_}`, children: t.noTunnels })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ s("section", { className: `lg:col-span-2 rounded-2xl border p-4 ${q}`, children: M ? /* @__PURE__ */ c("div", { className: "space-y-4", children: [
              /* @__PURE__ */ c("header", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ s("h2", { className: "text-base font-bold", children: M.name }),
                /* @__PURE__ */ s("span", { className: `text-[10px] font-mono ${_}`, children: M.id })
              ] }),
              /* @__PURE__ */ c("div", { className: "space-y-2", children: [
                B.map((r, u) => /* @__PURE__ */ c("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-2", children: [
                  /* @__PURE__ */ s(
                    "input",
                    {
                      value: r.hostname,
                      onChange: (U) => {
                        const O = [...B];
                        O[u] = { ...r, hostname: U.target.value }, te(O);
                      },
                      placeholder: t.hostname,
                      className: `rounded-xl border px-3 py-2 text-sm ${P}`
                    }
                  ),
                  /* @__PURE__ */ s(
                    "input",
                    {
                      value: r.service,
                      onChange: (U) => {
                        const O = [...B];
                        O[u] = { ...r, service: U.target.value }, te(O);
                      },
                      placeholder: t.serviceUrl,
                      className: `md:col-span-2 rounded-xl border px-3 py-2 text-sm font-mono ${P}`
                    }
                  ),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: () => te(B.filter((U, O) => O !== u)),
                      className: "text-red-500 text-sm",
                      disabled: B.length <= 1,
                      children: t.remove
                    }
                  )
                ] }, u)),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: () => te([...B, { hostname: "", service: "http://localhost:8080", path: "" }]),
                    className: "text-xs text-orange-500 font-semibold",
                    children: t.addRule
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: () => te([...B, { hostname: "", service: "http_status:404", path: "" }]),
                    className: `text-xs ml-3 ${_}`,
                    children: t.catchAll404
                  }
                )
              ] }),
              /* @__PURE__ */ c("div", { className: "flex flex-wrap gap-2 pt-2", children: [
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: mt,
                    className: "px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold",
                    children: t.saveConfig
                  }
                ),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: bt,
                    className: "px-4 py-2 rounded-xl bg-orange-500 text-white text-sm font-bold",
                    children: t.installService
                  }
                )
              ] }),
              /* @__PURE__ */ c("p", { className: `text-xs ${_}`, children: [
                t.configPath,
                " ",
                /* @__PURE__ */ c("span", { className: "font-mono", children: [
                  f?.config_dir,
                  "/config.yml"
                ] }),
                ". ",
                t.configHint
              ] })
            ] }) : /* @__PURE__ */ s("p", { className: `text-sm ${_}`, children: t.selectTunnel }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ s(gn, { open: !!g, onClose: () => v(null), title: vt, maxWidth: "sm", children: /* @__PURE__ */ c("div", { className: "p-4 flex justify-end gap-2", children: [
      /* @__PURE__ */ s("button", { type: "button", onClick: () => v(null), className: `px-4 py-2 rounded-lg border text-sm ${pe}`, children: t.cancel }),
      /* @__PURE__ */ s(
        "button",
        {
          type: "button",
          onClick: yt,
          className: "px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-bold",
          children: t.delete
        }
      )
    ] }) })
  ] }) });
}
export {
  Zn as default
};
