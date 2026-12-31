var Kt = Object.defineProperty;
var Yt = (e, r, o) => r in e ? Kt(e, r, { enumerable: !0, configurable: !0, writable: !0, value: o }) : e[r] = o;
var G = (e, r, o) => Yt(e, typeof r != "symbol" ? r + "" : r, o);
import { jsx as n, jsxs as c, Fragment as Ge } from "react/jsx-runtime";
import { createContext as ut, useContext as pt, useState as f, useEffect as ie, useRef as mt, useLayoutEffect as Xt, useMemo as qt, useCallback as at } from "react";
import { useOutletContext as Qt } from "react-router-dom";
import * as k from "lucide-react";
import { createPortal as Jt } from "react-dom";
const Zt = ut(null);
function er() {
  return pt(Zt);
}
const tr = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Ve() {
  const e = er(), r = Qt();
  return e || (r?.theme ? {
    theme: r.theme,
    setTheme: r.setTheme ?? (() => {
    }),
    language: r.language ?? "en",
    setLanguage: r.setLanguage ?? (() => {
    })
  } : tr);
}
function ht(e) {
  var r, o, t = "";
  if (typeof e == "string" || typeof e == "number") t += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var d = e.length;
    for (r = 0; r < d; r++) e[r] && (o = ht(e[r])) && (t && (t += " "), t += o);
  } else for (o in e) e[o] && (t && (t += " "), t += o);
  return t;
}
function rr() {
  for (var e, r, o = 0, t = "", d = arguments.length; o < d; o++) (e = arguments[o]) && (r = ht(e)) && (t && (t += " "), t += r);
  return t;
}
const Ke = "-", or = (e) => {
  const r = nr(e), {
    conflictingClassGroups: o,
    conflictingClassGroupModifiers: t
  } = e;
  return {
    getClassGroupId: (u) => {
      const i = u.split(Ke);
      return i[0] === "" && i.length !== 1 && i.shift(), ft(i, r) || ar(u);
    },
    getConflictingClassGroupIds: (u, i) => {
      const m = o[u] || [];
      return i && t[u] ? [...m, ...t[u]] : m;
    }
  };
}, ft = (e, r) => {
  if (e.length === 0)
    return r.classGroupId;
  const o = e[0], t = r.nextPart.get(o), d = t ? ft(e.slice(1), t) : void 0;
  if (d)
    return d;
  if (r.validators.length === 0)
    return;
  const l = e.join(Ke);
  return r.validators.find(({
    validator: u
  }) => u(l))?.classGroupId;
}, nt = /^\[(.+)\]$/, ar = (e) => {
  if (nt.test(e)) {
    const r = nt.exec(e)[1], o = r?.substring(0, r.indexOf(":"));
    if (o)
      return "arbitrary.." + o;
  }
}, nr = (e) => {
  const {
    theme: r,
    prefix: o
  } = e, t = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return sr(Object.entries(e.classGroups), o).forEach(([l, u]) => {
    Be(u, t, l, r);
  }), t;
}, Be = (e, r, o, t) => {
  e.forEach((d) => {
    if (typeof d == "string") {
      const l = d === "" ? r : lt(r, d);
      l.classGroupId = o;
      return;
    }
    if (typeof d == "function") {
      if (lr(d)) {
        Be(d(t), r, o, t);
        return;
      }
      r.validators.push({
        validator: d,
        classGroupId: o
      });
      return;
    }
    Object.entries(d).forEach(([l, u]) => {
      Be(u, lt(r, l), o, t);
    });
  });
}, lt = (e, r) => {
  let o = e;
  return r.split(Ke).forEach((t) => {
    o.nextPart.has(t) || o.nextPart.set(t, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), o = o.nextPart.get(t);
  }), o;
}, lr = (e) => e.isThemeGetter, sr = (e, r) => r ? e.map(([o, t]) => {
  const d = t.map((l) => typeof l == "string" ? r + l : typeof l == "object" ? Object.fromEntries(Object.entries(l).map(([u, i]) => [r + u, i])) : l);
  return [o, d];
}) : e, ir = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let r = 0, o = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  const d = (l, u) => {
    o.set(l, u), r++, r > e && (r = 0, t = o, o = /* @__PURE__ */ new Map());
  };
  return {
    get(l) {
      let u = o.get(l);
      if (u !== void 0)
        return u;
      if ((u = t.get(l)) !== void 0)
        return d(l, u), u;
    },
    set(l, u) {
      o.has(l) ? o.set(l, u) : d(l, u);
    }
  };
}, gt = "!", dr = (e) => {
  const {
    separator: r,
    experimentalParseClassName: o
  } = e, t = r.length === 1, d = r[0], l = r.length, u = (i) => {
    const m = [];
    let g = 0, w = 0, y;
    for (let v = 0; v < i.length; v++) {
      let T = i[v];
      if (g === 0) {
        if (T === d && (t || i.slice(v, v + l) === r)) {
          m.push(i.slice(w, v)), w = v + l;
          continue;
        }
        if (T === "/") {
          y = v;
          continue;
        }
      }
      T === "[" ? g++ : T === "]" && g--;
    }
    const b = m.length === 0 ? i : i.substring(w), E = b.startsWith(gt), U = E ? b.substring(1) : b, S = y && y > w ? y - w : void 0;
    return {
      modifiers: m,
      hasImportantModifier: E,
      baseClassName: U,
      maybePostfixModifierPosition: S
    };
  };
  return o ? (i) => o({
    className: i,
    parseClassName: u
  }) : u;
}, cr = (e) => {
  if (e.length <= 1)
    return e;
  const r = [];
  let o = [];
  return e.forEach((t) => {
    t[0] === "[" ? (r.push(...o.sort(), t), o = []) : o.push(t);
  }), r.push(...o.sort()), r;
}, ur = (e) => ({
  cache: ir(e.cacheSize),
  parseClassName: dr(e),
  ...or(e)
}), pr = /\s+/, mr = (e, r) => {
  const {
    parseClassName: o,
    getClassGroupId: t,
    getConflictingClassGroupIds: d
  } = r, l = [], u = e.trim().split(pr);
  let i = "";
  for (let m = u.length - 1; m >= 0; m -= 1) {
    const g = u[m], {
      modifiers: w,
      hasImportantModifier: y,
      baseClassName: b,
      maybePostfixModifierPosition: E
    } = o(g);
    let U = !!E, S = t(U ? b.substring(0, E) : b);
    if (!S) {
      if (!U) {
        i = g + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (S = t(b), !S) {
        i = g + (i.length > 0 ? " " + i : i);
        continue;
      }
      U = !1;
    }
    const v = cr(w).join(":"), T = y ? v + gt : v, h = T + S;
    if (l.includes(h))
      continue;
    l.push(h);
    const K = d(S, U);
    for (let j = 0; j < K.length; ++j) {
      const D = K[j];
      l.push(T + D);
    }
    i = g + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function hr() {
  let e = 0, r, o, t = "";
  for (; e < arguments.length; )
    (r = arguments[e++]) && (o = bt(r)) && (t && (t += " "), t += o);
  return t;
}
const bt = (e) => {
  if (typeof e == "string")
    return e;
  let r, o = "";
  for (let t = 0; t < e.length; t++)
    e[t] && (r = bt(e[t])) && (o && (o += " "), o += r);
  return o;
};
function fr(e, ...r) {
  let o, t, d, l = u;
  function u(m) {
    const g = r.reduce((w, y) => y(w), e());
    return o = ur(g), t = o.cache.get, d = o.cache.set, l = i, i(m);
  }
  function i(m) {
    const g = t(m);
    if (g)
      return g;
    const w = mr(m, o);
    return d(m, w), w;
  }
  return function() {
    return l(hr.apply(null, arguments));
  };
}
const C = (e) => {
  const r = (o) => o[e] || [];
  return r.isThemeGetter = !0, r;
}, yt = /^\[(?:([a-z-]+):)?(.+)\]$/i, gr = /^\d+\/\d+$/, br = /* @__PURE__ */ new Set(["px", "full", "screen"]), yr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, xr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, wr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, vr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Nr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, X = (e) => me(e) || br.has(e) || gr.test(e), te = (e) => he(e, "length", Pr), me = (e) => !!e && !Number.isNaN(Number(e)), ze = (e) => he(e, "number", me), we = (e) => !!e && Number.isInteger(Number(e)), Cr = (e) => e.endsWith("%") && me(e.slice(0, -1)), p = (e) => yt.test(e), re = (e) => yr.test(e), _r = /* @__PURE__ */ new Set(["length", "size", "percentage"]), kr = (e) => he(e, _r, xt), Sr = (e) => he(e, "position", xt), Tr = /* @__PURE__ */ new Set(["image", "url"]), $r = (e) => he(e, Tr, Mr), Ar = (e) => he(e, "", Ir), ve = () => !0, he = (e, r, o) => {
  const t = yt.exec(e);
  return t ? t[1] ? typeof r == "string" ? t[1] === r : r.has(t[1]) : o(t[2]) : !1;
}, Pr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  xr.test(e) && !wr.test(e)
), xt = () => !1, Ir = (e) => vr.test(e), Mr = (e) => Nr.test(e), Rr = () => {
  const e = C("colors"), r = C("spacing"), o = C("blur"), t = C("brightness"), d = C("borderColor"), l = C("borderRadius"), u = C("borderSpacing"), i = C("borderWidth"), m = C("contrast"), g = C("grayscale"), w = C("hueRotate"), y = C("invert"), b = C("gap"), E = C("gradientColorStops"), U = C("gradientColorStopPositions"), S = C("inset"), v = C("margin"), T = C("opacity"), h = C("padding"), K = C("saturate"), j = C("scale"), D = C("sepia"), fe = C("skew"), W = C("space"), de = C("translate"), I = () => ["auto", "contain", "none"], ae = () => ["auto", "hidden", "clip", "visible", "scroll"], ge = () => ["auto", p, r], x = () => [p, r], be = () => ["", X, te], q = () => ["auto", me, p], ne = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], le = () => ["solid", "dashed", "dotted", "double", "none"], ye = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ce = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], Q = () => ["", "0", p], _e = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], N = () => [me, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ve],
      spacing: [X, te],
      blur: ["none", "", re, p],
      brightness: N(),
      borderColor: [e],
      borderRadius: ["none", "", "full", re, p],
      borderSpacing: x(),
      borderWidth: be(),
      contrast: N(),
      grayscale: Q(),
      hueRotate: N(),
      invert: Q(),
      gap: x(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Cr, te],
      inset: ge(),
      margin: ge(),
      opacity: N(),
      padding: x(),
      saturate: N(),
      scale: N(),
      sepia: Q(),
      skew: N(),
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
        columns: [re]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": _e()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": _e()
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
        object: [...ne(), p]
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
        overscroll: I()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": I()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": I()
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
        inset: [S]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [S]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [S]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [S]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [S]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [S]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [S]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [S]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [S]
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
        z: ["auto", we, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: ge()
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
        grow: Q()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: Q()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", we, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [ve]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", we, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": q()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": q()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [ve]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [we, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": q()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": q()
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
        justify: ["normal", ...ce()]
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
        content: ["normal", ...ce(), "baseline"]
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
        "place-content": [...ce(), "baseline"]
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
        p: [h]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [h]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [h]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [h]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [h]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [h]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [h]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [h]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [h]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [v]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [v]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [v]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [v]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [v]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [v]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [v]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [v]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [v]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [W]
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
        "space-y": [W]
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
          screen: [re]
        }, re]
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
        text: ["base", re, te]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", ze]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ve]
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
        "line-clamp": ["none", me, ze]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", X, p]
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
        "placeholder-opacity": [T]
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
        "text-opacity": [T]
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
        decoration: [...le(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", X, te]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", X, p]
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
        "bg-opacity": [T]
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
        bg: [...ne(), Sr]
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
        bg: ["auto", "cover", "contain", kr]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, $r]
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
        from: [U]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [U]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [U]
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
        "border-opacity": [T]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...le(), "hidden"]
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
        "divide-opacity": [T]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: le()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [d]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [d]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [d]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [d]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [d]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [d]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [d]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [d]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [d]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [d]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...le()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [X, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [X, te]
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
        ring: be()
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
        "ring-opacity": [T]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [X, te]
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
        shadow: ["", "inner", "none", re, Ar]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [ve]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [T]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ye(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ye()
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
        contrast: [m]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", re, p]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [g]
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
        invert: [y]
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
        sepia: [D]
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
        "backdrop-contrast": [m]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [g]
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
        "backdrop-invert": [y]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [T]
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
        "backdrop-sepia": [D]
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
        "border-spacing": [u]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [u]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [u]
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
        duration: N()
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
        delay: N()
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
        scale: [j]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [j]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [j]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [we, p]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [de]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [de]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [fe]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [fe]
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
        stroke: [X, te, ze]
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
}, Er = /* @__PURE__ */ fr(Rr);
function V(...e) {
  return Er(rr(e));
}
const Lr = "copanel_mobile_desktop_site";
function Ur() {
  try {
    return localStorage.getItem(Lr) === "1";
  } catch {
    return !1;
  }
}
function We(e = window.innerWidth) {
  return Ur() || e >= 1024;
}
const Dr = ut(null);
function wt() {
  return pt(Dr);
}
function vt() {
  return wt()?.isWindowed === !0;
}
function zr({ children: e, className: r, constrained: o = !1 }) {
  const { theme: t } = Ve(), d = vt(), l = t === "dark", u = !d && !We();
  return /* @__PURE__ */ n(
    "div",
    {
      className: V(
        "flex flex-col transition-colors duration-200",
        d ? "h-full min-h-0" : u ? "min-h-0" : "min-h-screen",
        l ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !d && o && "mx-auto max-w-7xl",
        r
      ),
      children: e
    }
  );
}
function Fr({
  isDark: e,
  sidebar: r,
  children: o,
  mobileTitle: t,
  className: d
}) {
  const l = vt(), [u, i] = f(!1), [m, g] = f(() => We());
  ie(() => {
    const b = () => g(We());
    return window.addEventListener("resize", b), () => window.removeEventListener("resize", b);
  }, []);
  const w = !l && !m;
  ie(() => {
    m && i(!1);
  }, [m]);
  const y = () => i(!1);
  return w ? /* @__PURE__ */ c("div", { className: V("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", d), children: [
    /* @__PURE__ */ c(
      "div",
      {
        className: V(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              onClick: () => i(!0),
              className: V(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ n(k.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          t ? /* @__PURE__ */ n("span", { className: V("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: t }) : null
        ]
      }
    ),
    u ? /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: y
      }
    ) : null,
    /* @__PURE__ */ n(
      "div",
      {
        className: V(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          u ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: y,
        children: r
      }
    ),
    /* @__PURE__ */ n("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: o })
  ] }) : /* @__PURE__ */ c("div", { className: V("flex h-full min-h-0 flex-1 overflow-hidden", d), children: [
    r,
    /* @__PURE__ */ n("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: o })
  ] });
}
const Or = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function Fe({
  open: e,
  onClose: r,
  children: o,
  title: t,
  className: d,
  maxWidth: l = "lg",
  closeOnBackdropClick: u = !0
}) {
  const { theme: i } = Ve(), m = i === "dark", g = wt(), w = mt(null), [y, b] = f(null);
  Xt(() => {
    if (g?.isWindowed) return;
    const h = w.current?.closest(".module-window-viewport");
    b(h instanceof HTMLElement ? h : null);
  }, [g?.isWindowed, e]);
  const E = /* @__PURE__ */ n("span", { ref: w, hidden: !0, "aria-hidden": "true" });
  if (!e) return E;
  const U = !!(g?.isWindowed || y), S = /* @__PURE__ */ n(
    "div",
    {
      className: V(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        U ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: u ? r : void 0,
      children: /* @__PURE__ */ c(
        "div",
        {
          className: V(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            Or[l],
            m ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            d
          ),
          onClick: (h) => h.stopPropagation(),
          children: [
            t && /* @__PURE__ */ c(
              "div",
              {
                className: V(
                  "flex items-center justify-between border-b px-4 py-3",
                  m ? "border-slate-800" : "border-slate-200"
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
  ), v = (g?.isWindowed ? g.viewportRef.current : null) || y || document.body, T = Jt(S, v);
  return /* @__PURE__ */ c(Ge, { children: [
    E,
    T
  ] });
}
class Oe extends Error {
  constructor(o, t, d, l) {
    super(t);
    G(this, "code");
    G(this, "status");
    G(this, "details");
    this.code = o, this.status = d, this.details = l;
  }
}
async function _(e, r = {}) {
  const o = typeof window < "u" ? localStorage.getItem("copanel_token") : null, t = {
    "Content-Type": "application/json",
    ...r.headers || {}
  };
  o && (t.Authorization = `Bearer ${o}`);
  const d = {
    method: r.method || "GET",
    headers: t,
    signal: r.signal
  };
  r.body !== void 0 && (d.body = typeof r.body == "string" ? r.body : JSON.stringify(r.body));
  const l = await fetch(e, d), u = await l.text();
  let i = null;
  try {
    i = u ? JSON.parse(u) : null;
  } catch {
    i = null;
  }
  if (!r.raw && (/^\s*</.test(u) || u && i === null && u.trim() !== "null")) {
    const w = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${l.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${l.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new Oe("INVALID_RESPONSE", w, l.status);
  }
  if (r.raw)
    return i;
  if (!l.ok) {
    const m = i && typeof i == "object" && i.error ? i.error : { code: `HTTP_${l.status}`, message: typeof i == "string" ? i : i?.detail || l.statusText };
    throw new Oe(m.code || `HTTP_${l.status}`, m.message || "Request failed", l.status, m.details);
  }
  if (i && typeof i == "object" && "status" in i) {
    if (i.status === "success")
      return i.data !== void 0 ? i.data : i;
    if (i.status === "error" && i.error)
      throw new Oe(i.error.code, i.error.message, l.status, i.error.details);
  }
  return i;
}
const Nt = "copanel-session-expired", jr = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Gr(e) {
  try {
    const r = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (r.startsWith("http://") || r.startsWith("https://") ? new URL(r) : new URL(r, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function Br(e) {
  if (!e) return !1;
  for (const r of jr)
    if (e === r || e.startsWith(`${r}/`)) return !0;
  return !1;
}
function Wr() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Nt));
}
function oe() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Hr(e) {
  const r = {};
  e && new Headers(e).forEach((d, l) => {
    r[l] = d;
  });
  const o = oe();
  return o && (r.Authorization = `Bearer ${o}`), r;
}
function Ct(e, r = {}) {
  const o = Hr(r.headers);
  return fetch(e, { ...r, headers: o }).then((t) => (t.status === 401 && !Br(Gr(e)) && Wr(), t));
}
async function Vr() {
  if (!oe()) return null;
  try {
    const e = await Ct("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const r = await e.json();
    return typeof r?.ticket == "string" ? r.ticket : null;
  } catch {
    return null;
  }
}
const Kr = "copanel-platform-sse-degraded", Ne = 2e3, Yr = 6e4, Xr = 3;
async function qr(e, r, o) {
  const t = e.getReader(), d = new TextDecoder();
  let l = "", u = "message", i = [];
  const m = () => {
    i.length && o(u, i.join(`
`)), u = "message", i = [];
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
      const { done: g, value: w } = await t.read();
      if (g) {
        if (l += d.decode(), l) {
          const b = l;
          l = "", b === "" ? m() : b.startsWith("event:") ? u = b.slice(6).trim() : b.startsWith("data:") && i.push(b.slice(5).replace(/^ /, ""));
        }
        m();
        return;
      }
      l += d.decode(w, { stream: !0 });
      const y = l.split(/\r?\n/);
      l = y.pop() ?? "";
      for (const b of y) {
        if (b === "") {
          m();
          continue;
        }
        if (!b.startsWith(":")) {
          if (b.startsWith("event:")) {
            u = b.slice(6).trim();
            continue;
          }
          b.startsWith("data:") && i.push(b.slice(5).replace(/^ /, ""));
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
class Qr {
  constructor() {
    G(this, "abort", null);
    G(this, "handlers", /* @__PURE__ */ new Map());
    G(this, "retryDelay", Ne);
    G(this, "retryTimer", null);
    G(this, "failureCount", 0);
    G(this, "connecting", !1);
    G(this, "streamOpen", !1);
    G(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    G(this, "gaveUp", !1);
  }
  on(r, o) {
    let t = this.handlers.get(r);
    return t || (t = /* @__PURE__ */ new Set(), this.handlers.set(r, t)), t.add(o), this.ensureConnected(), () => {
      t.delete(o), t.size === 0 && this.handlers.delete(r), this.teardownIfIdle();
    };
  }
  emit(r, o) {
    const t = this.handlers.get(r);
    t && t.forEach((d) => {
      try {
        d(o);
      } catch (l) {
        console.error("event handler failed", r, l);
      }
    });
  }
  async buildUrl() {
    if (!oe()) return null;
    const r = await Vr();
    return r ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: r
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || oe() && (this.connecting = !0, this.buildUrl().then((r) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!r) {
          if (!oe()) {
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
      if (this.failureCount = 0, this.retryDelay = Ne, await qr(t.body, o.signal, (d, l) => {
        this.onStreamMessage(), (d === "jobs" || d === "notifications") && this.parseAndEmit(d, l);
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
    if (!oe()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await Ct("/api/auth/me")).status === 401 || !oe()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Xr;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = Ne;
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Yr), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, r);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = Ne);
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
  reconnect(r) {
    const o = r?.force === !0;
    (this.authFailed || this.gaveUp) && !o || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = Ne, this.handlers.size > 0 && oe() && this.ensureConnected());
  }
}
const Ie = new Qr();
function Jr(e) {
  Ie.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Jr();
});
typeof window < "u" && window.addEventListener(Nt, () => {
  Ie.stop();
});
function _t(e) {
  let r = e;
  const o = /* @__PURE__ */ new Set();
  return {
    getState: () => r,
    setState: (t) => {
      const d = typeof t == "function" ? t(r) : t;
      if (!d || Object.keys(d).length === 0) return;
      let l = !1;
      for (const u of Object.keys(d))
        if (r[u] !== d[u]) {
          l = !0;
          break;
        }
      l && (r = { ...r, ...d }, o.forEach((u) => u()));
    },
    subscribe: (t) => (o.add(t), () => o.delete(t))
  };
}
const kt = _t({ jobs: {}, order: [], lastFetch: 0 });
function Zr() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function st(e, r) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[r] || e.en || e.vi || e.default;
  }
}
function pe(e, r, o) {
  if (!e || typeof e != "object") return;
  const t = st(e[r], o);
  if (t) return t;
  const d = st(e[`${r}_i18n`], o);
  if (d) return d;
  const l = e[`${r}_${o}`];
  if (typeof l == "string" && l) return l;
  const u = e[`${r}_en`];
  if (typeof u == "string" && u) return u;
  const i = e[`${r}_vi`];
  if (typeof i == "string" && i) return i;
}
function eo(e) {
  const r = Zr(), o = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: pe(e, "title", r) || pe(o, "title", r) || e?.title || "",
    message: pe(e, "message", r) || pe(o, "message", r) || e?.message,
    error: pe(e, "error", r) || pe(o, "error", r) || e?.error || null
  };
}
function it(e) {
  const r = eo(e);
  kt.setState((o) => {
    const t = { ...o.jobs, [r.id]: { ...o.jobs[r.id], ...r } };
    let d = o.order;
    return d.includes(r.id) || (d = [r.id, ...d].slice(0, 200)), { jobs: t, order: d };
  });
}
Ie.on("jobs", (e) => {
  if (e?.job) {
    it(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const r = kt.getState().jobs[e.job_id];
    r && it({
      ...r,
      progress: e.progress ?? r.progress,
      message: e.message ?? r.message,
      status: e.status ?? r.status
    });
  }
});
const He = _t({ inbox: [], unread: 0, toasts: [] }), to = 6e3;
function ro() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function dt(e, r) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[r] || e.en || e.vi || e.default;
  }
}
function Pe(e, r, o) {
  if (!e || typeof e != "object") return;
  const t = dt(e[r], o);
  if (t) return t;
  const d = dt(e[`${r}_i18n`], o);
  if (d) return d;
  const l = e[`${r}_${o}`];
  if (typeof l == "string" && l) return l;
  const u = e[`${r}_en`];
  if (typeof u == "string" && u) return u;
  const i = e[`${r}_vi`];
  if (typeof i == "string" && i) return i;
}
function oo(e) {
  const r = ro(), o = e?.payload && typeof e.payload == "object" ? e.payload : {}, t = Pe(e, "title", r) || Pe(o, "title", r) || e?.title || "", d = Pe(e, "body", r) || Pe(o, "body", r) || e?.body || null;
  return {
    ...e,
    title: t,
    body: d
  };
}
function ao(e) {
  He.setState((r) => ({ toasts: [e, ...r.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    He.setState((r) => ({ toasts: r.toasts.filter((o) => o.id !== e.id) }));
  }, to);
}
Ie.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const r = oo(e.notification);
    ao({ ...r, ephemeral: !0 }), He.setState((o) => ({
      inbox: [r, ...o.inbox].slice(0, 200),
      unread: o.unread + 1
    }));
  }
});
const no = [
  { key: "all", icon: "List" },
  { key: "downloading", icon: "Download" },
  { key: "completed", icon: "CheckCircle2" },
  { key: "active", icon: "Activity" },
  { key: "inactive", icon: "PauseCircle" },
  { key: "stopped", icon: "Square" }
];
function Ce(e) {
  if (!e || e < 0) return "—";
  const r = ["B", "KB", "MB", "GB", "TB"];
  let o = e, t = 0;
  for (; o >= 1024 && t < r.length - 1; )
    o /= 1024, t += 1;
  return `${o.toFixed(t === 0 ? 0 : 2)} ${r[t]}`;
}
function je(e) {
  return e ? `${Ce(e)}/s` : "—";
}
function lo(e) {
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
function so({ status: e }) {
  return e === "completed" ? /* @__PURE__ */ n(k.CheckCircle2, { className: "w-4 h-4 text-emerald-500" }) : e === "downloading" || e === "connecting" ? /* @__PURE__ */ n(k.Loader2, { className: "w-4 h-4 text-blue-500 animate-spin" }) : e === "paused" || e === "stopped" ? /* @__PURE__ */ n(k.PauseCircle, { className: "w-4 h-4 text-amber-500" }) : e === "error" ? /* @__PURE__ */ n(k.AlertCircle, { className: "w-4 h-4 text-red-500" }) : /* @__PURE__ */ n(k.Clock, { className: "w-4 h-4 text-slate-400" });
}
function ct(e, r) {
  if (r !== "vi" || !e) return e;
  const o = e.match(/^yt-dlp (.+) is installed$/);
  return o ? "Đã cài yt-dlp " + o[1] : {
    "Updating yt-dlp…": "Đang cập nhật yt-dlp…",
    "yt-dlp update failed": "Cập nhật yt-dlp thất bại",
    "ffmpeg is installed": "Đã cài ffmpeg",
    "ffmpeg is already installed": "ffmpeg đã được cài",
    "Installing ffmpeg…": "Đang cài ffmpeg…",
    "ffmpeg install failed": "Cài ffmpeg thất bại"
  }[e] || e;
}
function ho() {
  const { theme: e, language: r } = Ve(), o = e === "dark", t = qt(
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
      accountCookie: "Cookie",
      tabYtdlp: "yt-dlp",
      ytdlpInstalled: "Phiên bản đang cài",
      ytdlpLatest: "Phiên bản mới nhất",
      ytdlpMissing: "Chưa cài",
      ytdlpUpdate: "Cập nhật yt-dlp",
      ytdlpInstall: "Cài yt-dlp",
      ytdlpUpdating: "Đang cập nhật…",
      ytdlpHint: "yt-dlp được cài riêng trong thư mục dữ liệu của Download Manager, không đụng tới Python hệ thống.",
      ffmpegOk: "ffmpeg đã sẵn sàng (cần để ghép video và xuất MP3).",
      ffmpegMissing: "Chưa có ffmpeg. Video sẽ dùng bản có sẵn không cần ghép. MP3 cần ffmpeg.",
      ffmpegInstall: "Cài ffmpeg",
      ffmpegInstalling: "Đang cài ffmpeg…",
      mediaTitle: "Tiêu đề",
      mediaDuration: "Thời lượng",
      mediaVideo: "Video",
      mediaAudio: "Chỉ âm thanh MP3",
      mediaQuality: "Chất lượng",
      mediaBest: "Tốt nhất",
      mediaBitrate: "Bitrate MP3",
      mediaProbe: "Đang đọc thông tin video…",
      mediaPlaylist: "Chỉ tải một video, không tải cả playlist.",
      colEta: "ETA"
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
      accountCookie: "Cookie",
      tabYtdlp: "yt-dlp",
      ytdlpInstalled: "Installed version",
      ytdlpLatest: "Latest version",
      ytdlpMissing: "Not installed",
      ytdlpUpdate: "Update yt-dlp",
      ytdlpInstall: "Install yt-dlp",
      ytdlpUpdating: "Updating…",
      ytdlpHint: "yt-dlp is kept in the Download Manager data folder and does not change system Python.",
      ffmpegOk: "ffmpeg is available (needed to merge video and to save MP3).",
      ffmpegMissing: "ffmpeg is missing. Video falls back to a format that does not need merging. MP3 needs ffmpeg.",
      ffmpegInstall: "Install ffmpeg",
      ffmpegInstalling: "Installing ffmpeg…",
      mediaTitle: "Title",
      mediaDuration: "Duration",
      mediaVideo: "Video",
      mediaAudio: "Audio only (MP3)",
      mediaQuality: "Quality",
      mediaBest: "Best",
      mediaBitrate: "MP3 bitrate",
      mediaProbe: "Reading video information…",
      mediaPlaylist: "Only this video is downloaded, not the whole playlist.",
      colEta: "ETA"
    },
    [r]
  ), d = {
    all: t.filterAll,
    downloading: t.filterDownloading,
    completed: t.filterCompleted,
    active: t.filterActive,
    inactive: t.filterInactive,
    stopped: t.filterStopped
  }, [l, u] = f("all"), [i, m] = f(""), [g, w] = f([]), [y, b] = f(null), [E, U] = f("general"), [S, v] = f(!0), [T, h] = f(null), [K, j] = f(!1), [D, fe] = f(""), [W, de] = f(null), [I, ae] = f(null), [ge, x] = f(!1), [be, q] = f(null), [ne, le] = f("video"), [ye, ce] = f("best"), [Q, _e] = f("192"), [N, Ye] = f(null), [Me, ke] = f(!1), [H, St] = f("general"), [Se, Tt] = f(null), [z, F] = f({}), [$t, At] = f([]), [L, Y] = f(null), [P, J] = f(null), [xe, Re] = f(null), [Pt, It] = f(null), [Xe, Mt] = f(""), [qe, Rt] = f(""), [Qe, Et] = f(`${typeof window < "u" ? window.location.origin : ""}/api/download_manager/oauth/google/callback`), Je = mt(null), [Z, Te] = f(null), [Ze, Ee] = f(null), M = g.find((a) => a.id === y) || null, ee = at(async () => {
    try {
      const a = await _(`/api/download_manager/tasks?filter=${l}&search=${encodeURIComponent(i)}`);
      w(a || []);
    } catch (a) {
      h(a.message);
    } finally {
      v(!1);
    }
  }, [l, i]), ue = at(async () => {
    const [a, s, R, se] = await Promise.all([
      _("/api/download_manager/settings"),
      _("/api/download_manager/file-hosting"),
      _("/api/download_manager/engine/status"),
      _("/api/download_manager/oauth/google/status")
    ]);
    Tt(a), F(a), At(s || []), Re(R), It(se);
  }, []);
  ie(() => {
    ee(), _("/api/download_manager/engine/status").then(Re).catch(() => {
    });
    const a = setInterval(() => {
      ee(), _("/api/download_manager/engine/status").then(Re).catch(() => {
      });
    }, 3e3);
    return () => clearInterval(a);
  }, [ee]), ie(() => {
    function a(s) {
      s.origin === window.location.origin && (!s.data || s.data.type !== "copanel_dm_google_oauth" || (s.data.ok ? (ue(), h(null)) : h(s.data.error || "Google OAuth failed")));
    }
    return window.addEventListener("message", a), () => window.removeEventListener("message", a);
  }, [ue]), ie(() => {
    D.length > 8 ? _("/api/download_manager/detect-url", {
      method: "POST",
      body: { url: D }
    }).then(de).catch(() => de(null)) : de(null);
  }, [D]), ie(() => {
    if (!K || W?.source_type !== "yt_dlp" || D.trim().length < 8) {
      ae(null), q(null), x(!1);
      return;
    }
    let a = !1;
    return x(!0), q(null), _("/api/download_manager/media/probe", { method: "POST", body: { url: D.trim() } }).then((s) => {
      a || (ae(s), ce((R) => s.qualities?.includes(R) ? R : "best"));
    }).catch((s) => {
      a || (ae(null), q(s.message || String(s)));
    }).finally(() => {
      a || x(!1);
    }), () => {
      a = !0;
    };
  }, [K, D, W?.source_type]);
  async function $e() {
    try {
      const a = await _("/api/download_manager/ytdlp/status");
      Ye(a);
    } catch {
      Ye(null);
    }
  }
  async function Lt() {
    try {
      await _("/api/download_manager/ytdlp/update", { method: "POST" }), await $e();
    } catch (a) {
      h(a.message);
    }
  }
  async function Ut() {
    try {
      await _("/api/download_manager/ffmpeg/install", { method: "POST" }), await $e();
    } catch (a) {
      h(a.message);
    }
  }
  ie(() => {
    if (!Me || H !== "ytdlp") return;
    $e();
    const a = window.setInterval($e, 2e3);
    return () => window.clearInterval(a);
  }, [Me, H]);
  function et(a) {
    if (a == null || !Number.isFinite(a)) return "—";
    const s = Math.max(0, Math.round(a)), R = Math.floor(s / 3600), se = Math.floor(s % 3600 / 60), Ae = s % 60, Vt = String(se).padStart(2, "0"), ot = String(Ae).padStart(2, "0");
    return R ? R + ":" + Vt + ":" + ot : se + ":" + ot;
  }
  function Dt(a) {
    const s = a.eta ?? a.meta?.eta;
    return a.status !== "downloading" || s == null || s < 0 ? "—" : et(s);
  }
  async function tt() {
    if (D.trim()) {
      h(null);
      try {
        const a = { url: D.trim() };
        W?.source_type === "yt_dlp" && (a.media_mode = ne, a.media_quality = ye, a.audio_bitrate = Q, I?.title && (a.media_title = I.title)), await _("/api/download_manager/tasks", { method: "POST", body: a }), fe(""), j(!1), ee();
      } catch (a) {
        h(a.message);
      }
    }
  }
  async function Le(a) {
    if (y)
      try {
        await _(`/api/download_manager/tasks/${y}/${a}`, { method: "POST" }), ee();
      } catch (s) {
        h(s.message);
      }
  }
  async function zt() {
    if (y)
      try {
        await _(`/api/download_manager/tasks/${y}`, { method: "DELETE" }), b(null), ee();
      } catch (a) {
        h(a.message);
      }
  }
  async function Ft() {
    try {
      await _("/api/download_manager/tasks/completed", { method: "DELETE" }), ee();
    } catch (a) {
      h(a.message);
    }
  }
  async function Ot() {
    try {
      await _("/api/download_manager/settings", { method: "PUT", body: z }), await ue(), ke(!1);
    } catch (a) {
      h(a.message);
    }
  }
  async function Ue(a) {
    Ee(a);
    const s = a === "temp_folder" ? z.temp_folder : a === "destination_folder" ? z.destination_folder : z.watched_folder, R = await _(`/api/download_manager/folders/browse?path=${encodeURIComponent(s || "")}`);
    Te(R);
  }
  async function rt(a) {
    const s = await _(`/api/download_manager/folders/browse?path=${encodeURIComponent(a)}`);
    Te(s);
  }
  function jt(a) {
    Ze && (F((s) => ({ ...s, [Ze]: a })), Te(null), Ee(null));
  }
  async function Gt(a) {
    if (a) {
      h(null);
      try {
        const s = localStorage.getItem("copanel_token"), R = new FormData();
        R.append("file", a);
        const se = await fetch("/api/download_manager/tasks/upload-torrent", {
          method: "POST",
          headers: s ? { Authorization: `Bearer ${s}` } : {},
          body: R
        }), Ae = await se.json();
        if (!se.ok || Ae.status === "error")
          throw new Error(Ae.error?.message || "Upload failed");
        ee();
      } catch (s) {
        h(s.message);
      }
    }
  }
  async function Bt() {
    try {
      const a = await _("/api/download_manager/oauth/google/start", {
        method: "POST",
        body: {
          client_id: Xe,
          client_secret: qe,
          redirect_uri: Qe
        }
      });
      window.open(a.auth_url, "copanel_google_oauth", "width=520,height=720");
    } catch (a) {
      h(a.message);
    }
  }
  async function Wt() {
    if (!P?.profileId || !P.label.trim()) return;
    const a = {
      label: P.label,
      username: P.username,
      password: P.password,
      api_key: P.api_key,
      cookie: P.cookie
    };
    try {
      P.account?.id ? await _(`/api/download_manager/file-hosting/${P.profileId}/accounts/${P.account.id}`, {
        method: "PUT",
        body: a
      }) : await _(`/api/download_manager/file-hosting/${P.profileId}/accounts`, {
        method: "POST",
        body: a
      }), J(null), await ue();
    } catch (s) {
      h(s.message);
    }
  }
  async function Ht() {
    if (!L?.name) return;
    const a = {
      ...L,
      url_patterns: L.url_patterns ? String(L.url_patterns).split(`
`).map((s) => s.trim()).filter(Boolean) : L.url_patterns || []
    };
    try {
      L.id ? await _(`/api/download_manager/file-hosting/${L.id}`, { method: "PUT", body: a }) : await _("/api/download_manager/file-hosting", { method: "POST", body: a }), Y(null), await ue();
    } catch (s) {
      h(s.message);
    }
  }
  const De = o ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200", $ = o ? "text-slate-400" : "text-slate-500", A = o ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200";
  return /* @__PURE__ */ n(zr, { constrained: !0, children: /* @__PURE__ */ c("div", { className: `flex flex-col h-full min-h-0 ${o ? "text-slate-100" : "text-slate-900"}`, children: [
    /* @__PURE__ */ c("div", { className: `px-4 py-3 border-b flex items-center justify-between ${o ? "border-slate-700" : "border-slate-200"}`, children: [
      /* @__PURE__ */ c("div", { children: [
        /* @__PURE__ */ n("h1", { className: "text-xl font-semibold", children: t.title }),
        /* @__PURE__ */ n("p", { className: `text-sm ${$}`, children: t.subtitle })
      ] }),
      xe && /* @__PURE__ */ c("div", { className: `text-xs px-2 py-1 rounded border ${xe.aria2_available ? "border-emerald-500/40 text-emerald-500" : "border-amber-500/40 text-amber-500"}`, children: [
        t.aria2Status,
        ": ",
        xe.aria2_available ? `v${xe.version || "?"}` : xe.message
      ] })
    ] }),
    /* @__PURE__ */ n(
      "input",
      {
        ref: Je,
        type: "file",
        accept: ".torrent",
        className: "hidden",
        onChange: (a) => {
          Gt(a.target.files?.[0] || null), a.target.value = "";
        }
      }
    ),
    T && /* @__PURE__ */ c("div", { className: "mx-4 mt-2 px-3 py-2 rounded bg-red-500/10 text-red-500 text-sm flex justify-between", children: [
      /* @__PURE__ */ n("span", { children: T }),
      /* @__PURE__ */ n("button", { type: "button", onClick: () => h(null), children: /* @__PURE__ */ n(k.X, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ n(
      Fr,
      {
        isDark: o,
        mobileTitle: t.title,
        sidebar: /* @__PURE__ */ c("aside", { className: `h-full w-52 shrink-0 border-r flex flex-col ${o ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50"}`, children: [
          /* @__PURE__ */ n("div", { className: "p-2", children: /* @__PURE__ */ n(
            "input",
            {
              className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
              placeholder: t.search,
              value: i,
              onChange: (a) => m(a.target.value)
            }
          ) }),
          /* @__PURE__ */ n("nav", { className: "flex-1 overflow-y-auto px-1", children: no.map(({ key: a, icon: s }) => {
            const R = k[s];
            return /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                onClick: () => u(a),
                className: `w-full flex items-center gap-2 px-3 py-2 text-sm rounded mb-0.5 ${l === a ? o ? "bg-blue-600/30 text-blue-300" : "bg-blue-50 text-blue-700" : `hover:${o ? "bg-slate-800" : "bg-slate-100"}`}`,
                children: [
                  /* @__PURE__ */ n(R, { className: "w-4 h-4" }),
                  d[a]
                ]
              },
              a
            );
          }) }),
          /* @__PURE__ */ n("div", { className: `p-2 border-t ${o ? "border-slate-700" : "border-slate-200"}`, children: /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              onClick: () => {
                ue(), ke(!0);
              },
              className: `w-full flex items-center justify-center gap-2 px-3 py-2 text-sm rounded border ${A}`,
              children: [
                /* @__PURE__ */ n(k.Settings, { className: "w-4 h-4" }),
                t.settings
              ]
            }
          ) })
        ] }),
        children: /* @__PURE__ */ c("div", { className: "flex-1 flex flex-col min-w-0", children: [
          /* @__PURE__ */ c("div", { className: `flex items-center gap-1 px-2 py-1.5 border-b flex-wrap ${o ? "border-slate-700" : "border-slate-200"}`, children: [
            /* @__PURE__ */ n("button", { type: "button", onClick: () => j(!0), className: `p-2 rounded border ${A}`, title: t.addUrl, children: /* @__PURE__ */ n(k.Plus, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: () => j(!0), className: `p-2 rounded border ${A}`, title: t.addUrl, children: /* @__PURE__ */ n(k.Globe, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: () => Je.current?.click(), className: `p-2 rounded border ${A}`, title: t.uploadTorrent, children: /* @__PURE__ */ n(k.FileUp, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("div", { className: `w-px h-6 mx-1 ${o ? "bg-slate-700" : "bg-slate-200"}` }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !y, onClick: () => Le("resume"), className: `p-2 rounded border ${A} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Play, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !y, onClick: () => Le("pause"), className: `p-2 rounded border ${A} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Pause, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !y, onClick: () => Le("stop"), className: `p-2 rounded border ${A} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Square, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("div", { className: `w-px h-6 mx-1 ${o ? "bg-slate-700" : "bg-slate-200"}` }),
            /* @__PURE__ */ n("button", { type: "button", disabled: !y, onClick: zt, className: `p-2 rounded border ${A} disabled:opacity-40`, children: /* @__PURE__ */ n(k.Trash2, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: Ft, className: `p-2 rounded border ${A}`, children: /* @__PURE__ */ n(k.Eraser, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ n("div", { className: "flex-1 overflow-auto min-h-0", children: S && g.length === 0 ? /* @__PURE__ */ n("div", { className: `p-8 text-center ${$}`, children: /* @__PURE__ */ n(k.Loader2, { className: "w-6 h-6 animate-spin mx-auto mb-2" }) }) : g.length === 0 ? /* @__PURE__ */ n("div", { className: `p-8 text-center ${$}`, children: t.noTasks }) : /* @__PURE__ */ c("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ n("thead", { className: `sticky top-0 ${o ? "bg-slate-800" : "bg-slate-100"}`, children: /* @__PURE__ */ c("tr", { children: [
              /* @__PURE__ */ n("th", { className: "w-8 p-2" }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium", children: t.colName }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-24", children: t.colSize }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-24", children: t.colDownloaded }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium w-36", children: t.colProgress }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-28", children: t.colSpeed }),
              /* @__PURE__ */ n("th", { className: "text-right p-2 font-medium w-16", children: t.colEta }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium w-28", children: t.colStatus }),
              /* @__PURE__ */ n("th", { className: "text-left p-2 font-medium", children: t.colDest })
            ] }) }),
            /* @__PURE__ */ n("tbody", { children: g.map((a) => /* @__PURE__ */ c(
              "tr",
              {
                onClick: () => b(a.id),
                className: `cursor-pointer border-b ${y === a.id ? o ? "bg-blue-900/30" : "bg-blue-50" : o ? "border-slate-800 hover:bg-slate-800/50" : "border-slate-100 hover:bg-slate-50"}`,
                children: [
                  /* @__PURE__ */ n("td", { className: "p-2", children: /* @__PURE__ */ n(so, { status: a.status }) }),
                  /* @__PURE__ */ n("td", { className: "p-2 truncate max-w-xs", title: a.name, children: a.name }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums", children: Ce(a.total_bytes) }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums", children: Ce(a.downloaded_bytes) }),
                  /* @__PURE__ */ n("td", { className: "p-2", children: /* @__PURE__ */ c("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ n("div", { className: `flex-1 h-2 rounded-full overflow-hidden ${o ? "bg-slate-700" : "bg-slate-200"}`, children: /* @__PURE__ */ n("div", { className: "h-full bg-blue-500 transition-all", style: { width: `${Math.min(100, a.progress || 0)}%` } }) }),
                    /* @__PURE__ */ c("span", { className: "text-xs tabular-nums w-12 text-right", children: [
                      (a.progress || 0).toFixed(1),
                      "%"
                    ] })
                  ] }) }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums text-xs", children: je(a.download_speed) }),
                  /* @__PURE__ */ n("td", { className: "p-2 text-right tabular-nums text-xs", children: Dt(a) }),
                  /* @__PURE__ */ n("td", { className: `p-2 capitalize text-xs ${lo(a.status)}`, children: a.status }),
                  /* @__PURE__ */ n("td", { className: `p-2 truncate max-w-[10rem] text-xs ${$}`, title: a.destination, children: a.destination })
                ]
              },
              a.id
            )) })
          ] }) }),
          M && /* @__PURE__ */ c("div", { className: `h-44 shrink-0 border-t ${o ? "border-slate-700 bg-slate-900/80" : "border-slate-200 bg-slate-50"}`, children: [
            /* @__PURE__ */ n("div", { className: "flex gap-4 px-4 pt-2 border-b border-transparent", children: [
              { key: "general", label: t.tabGeneral },
              { key: "transfer", label: t.tabTransfer }
            ].map(({ key: a, label: s }) => /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                onClick: () => U(a),
                className: `pb-2 text-sm border-b-2 ${E === a ? "border-blue-500 text-blue-500" : `border-transparent ${$}`}`,
                children: s
              },
              a
            )) }),
            /* @__PURE__ */ n("div", { className: "px-4 py-3 grid grid-cols-2 gap-x-8 gap-y-1 text-sm overflow-y-auto max-h-32", children: E === "general" ? /* @__PURE__ */ c(Ge, { children: [
              /* @__PURE__ */ n(O, { label: t.colName, value: M.name }),
              /* @__PURE__ */ n(O, { label: t.colDest, value: M.destination }),
              /* @__PURE__ */ n(O, { label: t.colSize, value: Ce(M.total_bytes) }),
              /* @__PURE__ */ n(O, { label: "URL", value: M.source_url, mono: !0 }),
              /* @__PURE__ */ n(O, { label: "Type", value: M.source_type }),
              /* @__PURE__ */ n(O, { label: "User", value: M.created_by || "—" }),
              /* @__PURE__ */ n(O, { label: "Created", value: M.created_at }),
              M.error_message && /* @__PURE__ */ n(O, { label: "Error", value: M.error_message, error: !0 })
            ] }) : /* @__PURE__ */ c(Ge, { children: [
              /* @__PURE__ */ n(O, { label: t.colDownloaded, value: Ce(M.downloaded_bytes) }),
              /* @__PURE__ */ n(O, { label: t.colSpeed, value: je(M.download_speed) }),
              /* @__PURE__ */ n(O, { label: "Upload", value: je(M.upload_speed) }),
              /* @__PURE__ */ n(O, { label: t.colProgress, value: `${(M.progress || 0).toFixed(1)}%` }),
              /* @__PURE__ */ n(O, { label: t.colStatus, value: M.status }),
              /* @__PURE__ */ n(O, { label: "Completed", value: M.completed_at || "—" })
            ] }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ n(Fe, { open: K, onClose: () => j(!1), title: t.addUrl, children: /* @__PURE__ */ c("div", { className: "p-4", children: [
      /* @__PURE__ */ n(
        "input",
        {
          className: `w-full px-3 py-2 rounded border mb-2 ${o ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
          placeholder: t.urlPlaceholder,
          value: D,
          onChange: (a) => fe(a.target.value),
          onKeyDown: (a) => a.key === "Enter" && tt()
        }
      ),
      W && W.source_type !== "yt_dlp" && /* @__PURE__ */ c("p", { className: `text-xs mb-3 ${$}`, children: [
        "Detected: ",
        /* @__PURE__ */ n("span", { className: "font-medium", children: W.source_type }),
        W.file_hosting_name ? ` → ${W.file_hosting_name}` : ""
      ] }),
      W?.source_type === "yt_dlp" && /* @__PURE__ */ c("div", { className: `mb-3 rounded border p-3 ${o ? "border-slate-600 bg-slate-800/60" : "border-slate-200 bg-slate-50"}`, children: [
        ge && /* @__PURE__ */ n("p", { className: `text-sm ${$}`, children: t.mediaProbe }),
        be && /* @__PURE__ */ n("p", { className: "text-sm text-red-500", children: be }),
        I && /* @__PURE__ */ c("div", { className: "flex gap-3", children: [
          I.thumbnail ? /* @__PURE__ */ n("img", { src: I.thumbnail, alt: "", className: "w-36 h-20 object-cover rounded shrink-0" }) : null,
          /* @__PURE__ */ c("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ n("div", { className: "text-sm font-medium truncate", title: I.title, children: I.title }),
            /* @__PURE__ */ c("div", { className: `text-xs mt-1 ${$}`, children: [
              t.mediaDuration,
              ": ",
              et(I.duration)
            ] }),
            /* @__PURE__ */ n("div", { className: `text-xs mt-1 ${$}`, children: t.mediaPlaylist })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "mt-3 flex gap-2", children: [
          /* @__PURE__ */ n("button", { type: "button", onClick: () => le("video"), className: `px-3 py-1.5 text-sm rounded border ${ne === "video" ? "bg-blue-600 text-white border-blue-600" : A}`, children: t.mediaVideo }),
          /* @__PURE__ */ n("button", { type: "button", onClick: () => le("audio"), className: `px-3 py-1.5 text-sm rounded border ${ne === "audio" ? "bg-blue-600 text-white border-blue-600" : A}`, children: t.mediaAudio })
        ] }),
        ne === "video" ? /* @__PURE__ */ c("label", { className: "block mt-3 text-sm", children: [
          /* @__PURE__ */ n("span", { className: $, children: t.mediaQuality }),
          /* @__PURE__ */ n("select", { className: `mt-1 w-full px-2 py-1.5 rounded border ${o ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`, value: ye, onChange: (a) => ce(a.target.value), children: (I?.qualities?.length ? I.qualities : ["best"]).map((a) => /* @__PURE__ */ n("option", { value: a, children: a === "best" ? t.mediaBest : a + "p" }, a)) })
        ] }) : /* @__PURE__ */ c("label", { className: "block mt-3 text-sm", children: [
          /* @__PURE__ */ n("span", { className: $, children: t.mediaBitrate }),
          /* @__PURE__ */ n("select", { className: `mt-1 w-full px-2 py-1.5 rounded border ${o ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`, value: Q, onChange: (a) => _e(a.target.value), children: ["128", "192", "320"].map((a) => /* @__PURE__ */ c("option", { value: a, children: [
            a,
            " kbps"
          ] }, a)) }),
          I && !I.ffmpeg_available && /* @__PURE__ */ n("p", { className: "text-xs text-amber-500 mt-1", children: t.ffmpegMissing })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "flex justify-end gap-2", children: [
        /* @__PURE__ */ n("button", { type: "button", onClick: () => j(!1), className: `px-4 py-2 rounded border ${A}`, children: t.cancel }),
        /* @__PURE__ */ n("button", { type: "button", onClick: tt, className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700", children: t.add })
      ] })
    ] }) }),
    Se && /* @__PURE__ */ c(Fe, { open: Me, onClose: () => ke(!1), title: t.settings, maxWidth: "2xl", className: "max-w-3xl", children: [
      /* @__PURE__ */ c("div", { className: "p-4 flex gap-4 min-h-[360px]", children: [
        /* @__PURE__ */ n("div", { className: `w-44 shrink-0 border-r pr-3 ${o ? "border-slate-700" : "border-slate-200"}`, children: ["general", "location", "file-hosting", "google", "aria2", "ytdlp"].map((a) => /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            onClick: () => St(a),
            className: `block w-full text-left px-2 py-1.5 text-sm rounded mb-1 ${H === a ? "bg-blue-600/20 text-blue-400" : $}`,
            children: a === "general" ? t.tabGeneral : a === "location" ? t.destFolder : a === "file-hosting" ? t.fileHosting : a === "ytdlp" ? t.tabYtdlp : a === "google" ? t.googleOAuth : t.aria2Rpc
          },
          a
        )) }),
        /* @__PURE__ */ c("div", { className: "flex-1 overflow-y-auto pr-2", children: [
          H === "general" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n(B, { label: t.tempFolder, children: /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: z.temp_folder || "",
                  onChange: (a) => F((s) => ({ ...s, temp_folder: a.target.value }))
                }
              ),
              /* @__PURE__ */ n("button", { type: "button", onClick: () => Ue("temp_folder"), className: `px-3 py-1.5 text-sm rounded border ${A}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ n(B, { label: t.maxConcurrent, children: /* @__PURE__ */ n(
              "input",
              {
                type: "number",
                min: 1,
                max: 20,
                className: `w-24 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                value: z.max_concurrent ?? 3,
                onChange: (a) => F((s) => ({ ...s, max_concurrent: Number(a.target.value) }))
              }
            ) }),
            /* @__PURE__ */ n(B, { label: t.speedDown, children: /* @__PURE__ */ n(
              "input",
              {
                type: "number",
                min: 0,
                className: `w-32 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                value: z.max_download_speed_kbps ?? 0,
                onChange: (a) => F((s) => ({ ...s, max_download_speed_kbps: Number(a.target.value) }))
              }
            ) }),
            /* @__PURE__ */ n(B, { label: t.speedUp, children: /* @__PURE__ */ n(
              "input",
              {
                type: "number",
                min: 0,
                className: `w-32 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                value: z.max_upload_speed_kbps ?? 0,
                onChange: (a) => F((s) => ({ ...s, max_upload_speed_kbps: Number(a.target.value) }))
              }
            ) }),
            /* @__PURE__ */ n(B, { label: t.googleApiKey, children: /* @__PURE__ */ n(
              "input",
              {
                type: "password",
                placeholder: Se.google_api_key_set ? "••••••••" : "",
                className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                onChange: (a) => F((s) => ({ ...s, google_api_key: a.target.value }))
              }
            ) })
          ] }),
          H === "location" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n(B, { label: t.destFolder, children: /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: z.destination_folder || "",
                  onChange: (a) => F((s) => ({ ...s, destination_folder: a.target.value }))
                }
              ),
              /* @__PURE__ */ n("button", { type: "button", onClick: () => Ue("destination_folder"), className: `px-3 py-1.5 text-sm rounded border ${A}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ n(B, { label: t.watchedFolder, children: /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: z.watched_folder || "",
                  onChange: (a) => F((s) => ({ ...s, watched_folder: a.target.value }))
                }
              ),
              /* @__PURE__ */ n("button", { type: "button", onClick: () => Ue("watched_folder"), className: `px-3 py-1.5 text-sm rounded border ${A}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ c("label", { className: "flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  type: "checkbox",
                  checked: !!z.watched_auto_delete,
                  onChange: (a) => F((s) => ({ ...s, watched_auto_delete: a.target.checked }))
                }
              ),
              t.watchedAutoDelete
            ] })
          ] }),
          H === "file-hosting" && /* @__PURE__ */ c("div", { className: "space-y-3", children: [
            /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                onClick: () => Y({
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
            $t.map((a) => /* @__PURE__ */ c("div", { className: `p-3 rounded border ${De}`, children: [
              /* @__PURE__ */ c("div", { className: "flex justify-between items-start", children: [
                /* @__PURE__ */ c("div", { children: [
                  /* @__PURE__ */ n("div", { className: "font-medium", children: a.name }),
                  /* @__PURE__ */ c("div", { className: `text-xs ${$}`, children: [
                    a.type,
                    " · ",
                    a.url_patterns.join(", ")
                  ] })
                ] }),
                /* @__PURE__ */ n("button", { type: "button", onClick: () => Y(a), className: "text-xs text-blue-500", children: "Edit" })
              ] }),
              (a.accounts?.length || 0) > 0 && /* @__PURE__ */ c("div", { className: `mt-2 text-xs ${$}`, children: [
                t.accounts,
                ": ",
                a.accounts.map((s) => s.label).join(", ")
              ] }),
              /* @__PURE__ */ c(
                "button",
                {
                  type: "button",
                  onClick: () => J({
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
            P && /* @__PURE__ */ c("div", { className: `mt-4 p-4 rounded border space-y-2 ${De}`, children: [
              /* @__PURE__ */ n("div", { className: "text-sm font-medium", children: t.manageAccounts }),
              /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountLabel, value: P.label, onChange: (a) => J((s) => s && { ...s, label: a.target.value }) }),
              /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountUser, value: P.username, onChange: (a) => J((s) => s && { ...s, username: a.target.value }) }),
              /* @__PURE__ */ n("input", { type: "password", className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountPass, value: P.password, onChange: (a) => J((s) => s && { ...s, password: a.target.value }) }),
              /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountApiKey, value: P.api_key, onChange: (a) => J((s) => s && { ...s, api_key: a.target.value }) }),
              /* @__PURE__ */ n("textarea", { className: `w-full px-2 py-1.5 text-sm rounded border h-16 ${o ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountCookie, value: P.cookie, onChange: (a) => J((s) => s && { ...s, cookie: a.target.value }) }),
              /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ n("button", { type: "button", onClick: () => J(null), className: `px-3 py-1.5 text-sm rounded border ${A}`, children: t.cancel }),
                /* @__PURE__ */ n("button", { type: "button", onClick: Wt, className: "px-3 py-1.5 text-sm rounded bg-blue-600 text-white", children: t.save })
              ] })
            ] }),
            L && /* @__PURE__ */ c("div", { className: `mt-4 p-4 rounded border space-y-3 ${De}`, children: [
              /* @__PURE__ */ n(
                "input",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: "Name (e.g. MEGA.nz)",
                  value: L.name || "",
                  onChange: (a) => Y((s) => ({ ...s, name: a.target.value }))
                }
              ),
              /* @__PURE__ */ c(
                "select",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  value: L.type || "curl",
                  onChange: (a) => Y((s) => ({ ...s, type: a.target.value })),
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
                  value: Array.isArray(L.url_patterns) ? L.url_patterns.join(`
`) : "",
                  onChange: (a) => Y((s) => ({
                    ...s,
                    url_patterns: a.target.value.split(`
`).map((R) => R.trim()).filter(Boolean)
                  }))
                }
              ),
              L.type === "curl" ? /* @__PURE__ */ n(
                "textarea",
                {
                  className: `w-full px-2 py-1.5 text-sm font-mono text-xs rounded border h-24 ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.curlTemplate,
                  value: L.curl_template || "",
                  onChange: (a) => Y((s) => ({ ...s, curl_template: a.target.value }))
                }
              ) : /* @__PURE__ */ n(
                "input",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.apiResolve,
                  value: L.api_config?.resolve_url || "",
                  onChange: (a) => Y((s) => ({
                    ...s,
                    api_config: { ...s?.api_config || { method: "POST", headers: {}, body_template: "", download_url_field: "direct_link" }, resolve_url: a.target.value }
                  }))
                }
              ),
              /* @__PURE__ */ c("p", { className: `text-xs ${$}`, children: [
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
              /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ n("button", { type: "button", onClick: () => Y(null), className: `px-3 py-1.5 text-sm rounded border ${A}`, children: t.cancel }),
                /* @__PURE__ */ n("button", { type: "button", onClick: Ht, className: "px-3 py-1.5 text-sm rounded bg-blue-600 text-white", children: t.save })
              ] })
            ] })
          ] }),
          H === "google" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n("p", { className: `text-sm ${$}`, children: Pt?.connected || Se.google_oauth_connected ? "✓ Google Drive connected" : "Connect Google account for private files and folder listing without API key." }),
            /* @__PURE__ */ n(B, { label: t.oauthClientId, children: /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: Xe, onChange: (a) => Mt(a.target.value) }) }),
            /* @__PURE__ */ n(B, { label: t.oauthClientSecret, children: /* @__PURE__ */ n("input", { type: "password", className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: qe, onChange: (a) => Rt(a.target.value) }) }),
            /* @__PURE__ */ n(B, { label: t.oauthRedirect, children: /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: Qe, onChange: (a) => Et(a.target.value) }) }),
            /* @__PURE__ */ n("button", { type: "button", onClick: Bt, className: "px-4 py-2 rounded bg-blue-600 text-white text-sm", children: t.connectGoogle })
          ] }),
          H === "ytdlp" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ n("p", { className: `text-sm ${$}`, children: t.ytdlpHint }),
            /* @__PURE__ */ c("div", { className: `rounded border p-3 text-sm space-y-1 ${o ? "border-slate-600" : "border-slate-200"}`, children: [
              /* @__PURE__ */ c("div", { children: [
                t.ytdlpInstalled,
                ": ",
                /* @__PURE__ */ n("span", { className: "font-medium", children: N?.installed_version || t.ytdlpMissing })
              ] }),
              /* @__PURE__ */ c("div", { children: [
                t.ytdlpLatest,
                ": ",
                /* @__PURE__ */ n("span", { className: "font-medium", children: N?.latest_version || "—" })
              ] }),
              N?.update?.message && /* @__PURE__ */ n("div", { className: N.update.ok === !1 ? "text-red-500" : $, children: ct(N.update.message, r) })
            ] }),
            /* @__PURE__ */ n(
              "button",
              {
                type: "button",
                disabled: !!N?.update?.running,
                onClick: Lt,
                className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50",
                children: N?.update?.running ? t.ytdlpUpdating : N?.installed ? t.ytdlpUpdate : t.ytdlpInstall
              }
            ),
            /* @__PURE__ */ c("div", { className: `rounded border p-3 text-sm ${o ? "border-slate-600" : "border-slate-200"}`, children: [
              /* @__PURE__ */ n("p", { className: N?.ffmpeg_available ? "text-emerald-500" : "text-amber-500", children: N?.ffmpeg_available ? t.ffmpegOk : t.ffmpegMissing }),
              !N?.ffmpeg_available && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  disabled: !!N?.ffmpeg_install?.running,
                  onClick: Ut,
                  className: `mt-2 px-3 py-1.5 rounded border ${A}`,
                  children: N?.ffmpeg_install?.running ? t.ffmpegInstalling : t.ffmpegInstall
                }
              ),
              N?.ffmpeg_install?.message && /* @__PURE__ */ n("p", { className: `mt-2 text-xs ${$}`, children: ct(N.ffmpeg_install.message, r) })
            ] })
          ] }),
          H === "aria2" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ c("p", { className: `text-sm ${$}`, children: [
              t.aria2AutoStartHint,
              " Log:",
              " ",
              /* @__PURE__ */ n("code", { className: "text-xs", children: "/opt/copanel/config/download_manager/aria2.log" })
            ] }),
            /* @__PURE__ */ c("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
              /* @__PURE__ */ n(
                "input",
                {
                  type: "checkbox",
                  checked: z.aria2_auto_start !== !1,
                  onChange: (a) => F((s) => ({ ...s, aria2_auto_start: a.target.checked }))
                }
              ),
              t.aria2AutoStart
            ] }),
            /* @__PURE__ */ n(B, { label: t.aria2Host, children: /* @__PURE__ */ n("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: z.aria2_rpc_host || "127.0.0.1", onChange: (a) => F((s) => ({ ...s, aria2_rpc_host: a.target.value })) }) }),
            /* @__PURE__ */ n(B, { label: t.aria2Port, children: /* @__PURE__ */ n("input", { type: "number", className: `w-32 px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, value: z.aria2_rpc_port ?? 6800, onChange: (a) => F((s) => ({ ...s, aria2_rpc_port: Number(a.target.value) })) }) }),
            /* @__PURE__ */ n(B, { label: t.aria2Secret, children: /* @__PURE__ */ n("input", { type: "password", placeholder: Se.aria2_rpc_secret_set ? "••••••••" : "", className: `w-full px-2 py-1.5 text-sm rounded border ${o ? "bg-slate-800 border-slate-600" : ""}`, onChange: (a) => F((s) => ({ ...s, aria2_rpc_secret: a.target.value })) }) })
          ] })
        ] })
      ] }),
      H !== "file-hosting" && /* @__PURE__ */ c("div", { className: "flex justify-end gap-2 mt-4 pt-3 border-t border-slate-700/30", children: [
        /* @__PURE__ */ n("button", { type: "button", onClick: () => ke(!1), className: `px-4 py-2 rounded border ${A}`, children: t.cancel }),
        /* @__PURE__ */ n("button", { type: "button", onClick: Ot, className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700", children: t.save })
      ] })
    ] }),
    /* @__PURE__ */ n(
      Fe,
      {
        open: !!Z,
        onClose: () => {
          Te(null), Ee(null);
        },
        title: t.selectFolder,
        children: Z && /* @__PURE__ */ c("div", { className: "p-4", children: [
          /* @__PURE__ */ n("div", { className: `text-xs mb-2 font-mono ${$}`, children: Z.current }),
          Z.parent && /* @__PURE__ */ c("button", { type: "button", onClick: () => rt(Z.parent), className: "text-sm text-blue-500 mb-2 flex items-center gap-1", children: [
            /* @__PURE__ */ n(k.ArrowUp, { className: "w-4 h-4" }),
            " .."
          ] }),
          /* @__PURE__ */ n("div", { className: "max-h-48 overflow-y-auto border rounded mb-3", children: Z.entries.map((a) => /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              onClick: () => rt(a.path),
              className: "w-full text-left px-3 py-1.5 text-sm flex items-center gap-2 hover:bg-blue-500/10",
              children: [
                /* @__PURE__ */ n(k.Folder, { className: "w-4 h-4 text-amber-500" }),
                a.name
              ]
            },
            a.path
          )) }),
          /* @__PURE__ */ c("button", { type: "button", onClick: () => jt(Z.current), className: "w-full py-2 rounded bg-blue-600 text-white text-sm", children: [
            t.selectFolder,
            ": ",
            Z.current
          ] })
        ] })
      }
    )
  ] }) });
}
function O({ label: e, value: r, mono: o, error: t }) {
  return /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
    /* @__PURE__ */ c("span", { className: "text-slate-500 shrink-0 w-24", children: [
      e,
      ":"
    ] }),
    /* @__PURE__ */ n("span", { className: `truncate ${o ? "font-mono text-xs" : ""} ${t ? "text-red-500" : ""}`, title: r, children: r })
  ] });
}
function B({ label: e, children: r }) {
  return /* @__PURE__ */ c("div", { children: [
    /* @__PURE__ */ n("div", { className: "text-sm font-medium text-blue-500 mb-1", children: e }),
    r
  ] });
}
export {
  ho as default
};
