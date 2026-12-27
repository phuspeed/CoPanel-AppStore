var dr = Object.defineProperty;
var ur = (e, t, n) => t in e ? dr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var M = (e, t, n) => ur(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as s, jsxs as d, Fragment as kt } from "react/jsx-runtime";
import { createContext as Ct, useContext as St, useState as b, useEffect as J, useRef as Tt, useLayoutEffect as mr, useMemo as Ge, useCallback as de } from "react";
import { useOutletContext as hr } from "react-router-dom";
import * as y from "lucide-react";
import { createPortal as pr } from "react-dom";
const fr = Ct(null);
function br() {
  return St(fr);
}
const gr = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Ke() {
  const e = br(), t = hr();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : gr);
}
function $t(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var i = e.length;
    for (t = 0; t < i; t++) e[t] && (n = $t(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function yr() {
  for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = $t(e)) && (r && (r += " "), r += t);
  return r;
}
const et = "-", xr = (e) => {
  const t = vr(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (l) => {
      const u = l.split(et);
      return u[0] === "" && u.length !== 1 && u.shift(), _t(u, t) || wr(l);
    },
    getConflictingClassGroupIds: (l, u) => {
      const c = n[l] || [];
      return u && r[l] ? [...c, ...r[l]] : c;
    }
  };
}, _t = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const n = e[0], r = t.nextPart.get(n), i = r ? _t(e.slice(1), r) : void 0;
  if (i)
    return i;
  if (t.validators.length === 0)
    return;
  const o = e.join(et);
  return t.validators.find(({
    validator: l
  }) => l(o))?.classGroupId;
}, bt = /^\[(.+)\]$/, wr = (e) => {
  if (bt.test(e)) {
    const t = bt.exec(e)[1], n = t?.substring(0, t.indexOf(":"));
    if (n)
      return "arbitrary.." + n;
  }
}, vr = (e) => {
  const {
    theme: t,
    prefix: n
  } = e, r = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return kr(Object.entries(e.classGroups), n).forEach(([o, l]) => {
    He(l, r, o, t);
  }), r;
}, He = (e, t, n, r) => {
  e.forEach((i) => {
    if (typeof i == "string") {
      const o = i === "" ? t : gt(t, i);
      o.classGroupId = n;
      return;
    }
    if (typeof i == "function") {
      if (Nr(i)) {
        He(i(r), t, n, r);
        return;
      }
      t.validators.push({
        validator: i,
        classGroupId: n
      });
      return;
    }
    Object.entries(i).forEach(([o, l]) => {
      He(l, gt(t, o), n, r);
    });
  });
}, gt = (e, t) => {
  let n = e;
  return t.split(et).forEach((r) => {
    n.nextPart.has(r) || n.nextPart.set(r, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), n = n.nextPart.get(r);
  }), n;
}, Nr = (e) => e.isThemeGetter, kr = (e, t) => t ? e.map(([n, r]) => {
  const i = r.map((o) => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([l, u]) => [t + l, u])) : o);
  return [n, i];
}) : e, Cr = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  const i = (o, l) => {
    n.set(o, l), t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let l = n.get(o);
      if (l !== void 0)
        return l;
      if ((l = r.get(o)) !== void 0)
        return i(o, l), l;
    },
    set(o, l) {
      n.has(o) ? n.set(o, l) : i(o, l);
    }
  };
}, At = "!", Sr = (e) => {
  const {
    separator: t,
    experimentalParseClassName: n
  } = e, r = t.length === 1, i = t[0], o = t.length, l = (u) => {
    const c = [];
    let g = 0, f = 0, S;
    for (let x = 0; x < u.length; x++) {
      let k = u[x];
      if (g === 0) {
        if (k === i && (r || u.slice(x, x + o) === t)) {
          c.push(u.slice(f, x)), f = x + o;
          continue;
        }
        if (k === "/") {
          S = x;
          continue;
        }
      }
      k === "[" ? g++ : k === "]" && g--;
    }
    const h = c.length === 0 ? u : u.substring(f), P = h.startsWith(At), L = P ? h.substring(1) : h, T = S && S > f ? S - f : void 0;
    return {
      modifiers: c,
      hasImportantModifier: P,
      baseClassName: L,
      maybePostfixModifierPosition: T
    };
  };
  return n ? (u) => n({
    className: u,
    parseClassName: l
  }) : l;
}, Tr = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let n = [];
  return e.forEach((r) => {
    r[0] === "[" ? (t.push(...n.sort(), r), n = []) : n.push(r);
  }), t.push(...n.sort()), t;
}, $r = (e) => ({
  cache: Cr(e.cacheSize),
  parseClassName: Sr(e),
  ...xr(e)
}), _r = /\s+/, Ar = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: i
  } = t, o = [], l = e.trim().split(_r);
  let u = "";
  for (let c = l.length - 1; c >= 0; c -= 1) {
    const g = l[c], {
      modifiers: f,
      hasImportantModifier: S,
      baseClassName: h,
      maybePostfixModifierPosition: P
    } = n(g);
    let L = !!P, T = r(L ? h.substring(0, P) : h);
    if (!T) {
      if (!L) {
        u = g + (u.length > 0 ? " " + u : u);
        continue;
      }
      if (T = r(h), !T) {
        u = g + (u.length > 0 ? " " + u : u);
        continue;
      }
      L = !1;
    }
    const x = Tr(f).join(":"), k = S ? x + At : x, C = k + T;
    if (o.includes(C))
      continue;
    o.push(C);
    const ne = i(T, L);
    for (let W = 0; W < ne.length; ++W) {
      const B = ne[W];
      o.push(k + B);
    }
    u = g + (u.length > 0 ? " " + u : u);
  }
  return u;
};
function Pr() {
  let e = 0, t, n, r = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (n = Pt(t)) && (r && (r += " "), r += n);
  return r;
}
const Pt = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Pt(e[r])) && (n && (n += " "), n += t);
  return n;
};
function Lr(e, ...t) {
  let n, r, i, o = l;
  function l(c) {
    const g = t.reduce((f, S) => S(f), e());
    return n = $r(g), r = n.cache.get, i = n.cache.set, o = u, u(c);
  }
  function u(c) {
    const g = r(c);
    if (g)
      return g;
    const f = Ar(c, n);
    return i(c, f), f;
  }
  return function() {
    return o(Pr.apply(null, arguments));
  };
}
const N = (e) => {
  const t = (n) => n[e] || [];
  return t.isThemeGetter = !0, t;
}, Lt = /^\[(?:([a-z-]+):)?(.+)\]$/i, Mr = /^\d+\/\d+$/, Rr = /* @__PURE__ */ new Set(["px", "full", "screen"]), Fr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Er = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, zr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Ir = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, jr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Q = (e) => me(e) || Rr.has(e) || Mr.test(e), ee = (e) => he(e, "length", qr), me = (e) => !!e && !Number.isNaN(Number(e)), De = (e) => he(e, "number", me), ge = (e) => !!e && Number.isInteger(Number(e)), Ur = (e) => e.endsWith("%") && me(e.slice(0, -1)), p = (e) => Lt.test(e), te = (e) => Fr.test(e), Or = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Gr = (e) => he(e, Or, Mt), Dr = (e) => he(e, "position", Mt), Wr = /* @__PURE__ */ new Set(["image", "url"]), Br = (e) => he(e, Wr, Qr), Vr = (e) => he(e, "", Hr), ye = () => !0, he = (e, t, n) => {
  const r = Lt.exec(e);
  return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1;
}, qr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Er.test(e) && !zr.test(e)
), Mt = () => !1, Hr = (e) => Ir.test(e), Qr = (e) => jr.test(e), Jr = () => {
  const e = N("colors"), t = N("spacing"), n = N("blur"), r = N("brightness"), i = N("borderColor"), o = N("borderRadius"), l = N("borderSpacing"), u = N("borderWidth"), c = N("contrast"), g = N("grayscale"), f = N("hueRotate"), S = N("invert"), h = N("gap"), P = N("gradientColorStops"), L = N("gradientColorStopPositions"), T = N("inset"), x = N("margin"), k = N("opacity"), C = N("padding"), ne = N("saturate"), W = N("scale"), B = N("sepia"), Ee = N("skew"), pe = N("space"), _ = N("translate"), V = () => ["auto", "contain", "none"], R = () => ["auto", "hidden", "clip", "visible", "scroll"], X = () => ["auto", p, t], w = () => [p, t], ae = () => ["", Q, ee], U = () => ["auto", me, p], we = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], O = () => ["solid", "dashed", "dotted", "double", "none"], Y = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], j = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], A = () => ["", "0", p], fe = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], F = () => [me, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ye],
      spacing: [Q, ee],
      blur: ["none", "", te, p],
      brightness: F(),
      borderColor: [e],
      borderRadius: ["none", "", "full", te, p],
      borderSpacing: w(),
      borderWidth: ae(),
      contrast: F(),
      grayscale: A(),
      hueRotate: F(),
      invert: A(),
      gap: w(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Ur, ee],
      inset: X(),
      margin: X(),
      opacity: F(),
      padding: w(),
      saturate: F(),
      scale: F(),
      sepia: A(),
      skew: F(),
      space: w(),
      translate: w()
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
        columns: [te]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": fe()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": fe()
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
        object: [...we(), p]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: R()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": R()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": R()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: V()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": V()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": V()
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
        z: ["auto", ge, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: X()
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
        grow: A()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: A()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", ge, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [ye]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", ge, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": U()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": U()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [ye]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [ge, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": U()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": U()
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
        gap: [h]
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": [h]
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": [h]
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: ["normal", ...j()]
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
        content: ["normal", ...j(), "baseline"]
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
        "place-content": [...j(), "baseline"]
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
        p: [C]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [C]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [C]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [C]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [C]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [C]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [C]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [C]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [C]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [x]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [x]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [x]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [x]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [x]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [x]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [x]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [x]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [x]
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
          screen: [te]
        }, te]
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
        text: ["base", te, ee]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", De]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ye]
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
        "line-clamp": ["none", me, De]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Q, p]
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
        "placeholder-opacity": [k]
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
        "text-opacity": [k]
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
        decoration: [...O(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", Q, ee]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", Q, p]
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
        indent: w()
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
        "bg-opacity": [k]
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
        bg: [...we(), Dr]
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
        bg: ["auto", "cover", "contain", Gr]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Br]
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
        from: [P]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [P]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [P]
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
        border: [u]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [u]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [u]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [u]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [u]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [u]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [u]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [u]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [u]
      }],
      /**
       * Border Opacity
       * @see https://tailwindcss.com/docs/border-opacity
       */
      "border-opacity": [{
        "border-opacity": [k]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...O(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [u]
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
        "divide-y": [u]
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
        "divide-opacity": [k]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: O()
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
        outline: ["", ...O()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Q, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [Q, ee]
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
        ring: ae()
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
        "ring-opacity": [k]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [Q, ee]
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
        shadow: ["", "inner", "none", te, Vr]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [ye]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [k]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...Y(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": Y()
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
        blur: [n]
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [r]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [c]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", te, p]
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
        "hue-rotate": [f]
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
        saturate: [ne]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [B]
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
        "backdrop-blur": [n]
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [r]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [c]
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
        "backdrop-hue-rotate": [f]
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
        "backdrop-opacity": [k]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [ne]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [B]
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
        duration: F()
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
        delay: F()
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
        scale: [W]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [W]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [W]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [ge, p]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [_]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [_]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [Ee]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [Ee]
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
        "scroll-m": w()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": w()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": w()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": w()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": w()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": w()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": w()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": w()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": w()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": w()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": w()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": w()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": w()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": w()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": w()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": w()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": w()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": w()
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
        stroke: [Q, ee, De]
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
}, Xr = /* @__PURE__ */ Lr(Jr);
function D(...e) {
  return Xr(yr(e));
}
const Yr = "copanel_mobile_desktop_site";
function Zr() {
  try {
    return localStorage.getItem(Yr) === "1";
  } catch {
    return !1;
  }
}
function Qe(e = window.innerWidth) {
  return Zr() || e >= 1024;
}
const Kr = Ct(null);
function Rt() {
  return St(Kr);
}
function Ft() {
  return Rt()?.isWindowed === !0;
}
function en({ children: e, className: t, constrained: n = !1 }) {
  const { theme: r } = Ke(), i = Ft(), o = r === "dark", l = !i && !Qe();
  return /* @__PURE__ */ s(
    "div",
    {
      className: D(
        "flex flex-col transition-colors duration-200",
        i ? "h-full min-h-0" : l ? "min-h-0" : "min-h-screen",
        o ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !i && n && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
function tn({
  isDark: e,
  sidebar: t,
  children: n,
  mobileTitle: r,
  className: i
}) {
  const o = Ft(), [l, u] = b(!1), [c, g] = b(() => Qe());
  J(() => {
    const h = () => g(Qe());
    return window.addEventListener("resize", h), () => window.removeEventListener("resize", h);
  }, []);
  const f = !o && !c;
  J(() => {
    c && u(!1);
  }, [c]);
  const S = () => u(!1);
  return f ? /* @__PURE__ */ d("div", { className: D("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", i), children: [
    /* @__PURE__ */ d(
      "div",
      {
        className: D(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => u(!0),
              className: D(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ s(y.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          r ? /* @__PURE__ */ s("span", { className: D("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: r }) : null
        ]
      }
    ),
    l ? /* @__PURE__ */ s(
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
        className: D(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          l ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: S,
        children: t
      }
    ),
    /* @__PURE__ */ s("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: n })
  ] }) : /* @__PURE__ */ d("div", { className: D("flex h-full min-h-0 flex-1 overflow-hidden", i), children: [
    t,
    /* @__PURE__ */ s("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: n })
  ] });
}
const rn = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl"
};
function We({
  open: e,
  onClose: t,
  children: n,
  title: r,
  className: i,
  maxWidth: o = "lg",
  closeOnBackdropClick: l = !0
}) {
  const { theme: u } = Ke(), c = u === "dark", g = Rt(), f = Tt(null), [S, h] = b(null);
  mr(() => {
    if (g?.isWindowed) return;
    const C = f.current?.closest(".module-window-viewport");
    h(C instanceof HTMLElement ? C : null);
  }, [g?.isWindowed, e]);
  const P = /* @__PURE__ */ s("span", { ref: f, hidden: !0, "aria-hidden": "true" });
  if (!e) return P;
  const L = !!(g?.isWindowed || S), T = /* @__PURE__ */ s(
    "div",
    {
      className: D(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        L ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: l ? t : void 0,
      children: /* @__PURE__ */ d(
        "div",
        {
          className: D(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            rn[o],
            c ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            i
          ),
          onClick: (C) => C.stopPropagation(),
          children: [
            r && /* @__PURE__ */ d(
              "div",
              {
                className: D(
                  "flex items-center justify-between border-b px-4 py-3",
                  c ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ s("h3", { className: "text-sm font-bold", children: r }),
                  /* @__PURE__ */ s("button", { type: "button", onClick: t, className: "rounded-lg p-1 hover:bg-slate-800/50", "aria-label": "Close", children: /* @__PURE__ */ s(y.X, { className: "h-4 w-4" }) })
                ]
              }
            ),
            n
          ]
        }
      )
    }
  ), x = (g?.isWindowed ? g.viewportRef.current : null) || S || document.body, k = pr(T, x);
  return /* @__PURE__ */ d(kt, { children: [
    P,
    k
  ] });
}
class yt extends Error {
  constructor(n, r, i, o) {
    super(r);
    M(this, "code");
    M(this, "status");
    M(this, "details");
    this.code = n, this.status = i, this.details = o;
  }
}
async function $(e, t = {}) {
  const n = typeof window < "u" ? localStorage.getItem("copanel_token") : null, r = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  n && (r.Authorization = `Bearer ${n}`);
  const i = {
    method: t.method || "GET",
    headers: r,
    signal: t.signal
  };
  t.body !== void 0 && (i.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const o = await fetch(e, i);
  let l = null;
  const u = await o.text();
  if (u)
    try {
      l = JSON.parse(u);
    } catch {
      l = u;
    }
  if (t.raw)
    return l;
  if (!o.ok) {
    const c = l && typeof l == "object" && l.error ? l.error : { code: `HTTP_${o.status}`, message: typeof l == "string" ? l : l?.detail || o.statusText };
    throw new yt(c.code || `HTTP_${o.status}`, c.message || "Request failed", o.status, c.details);
  }
  if (l && typeof l == "object" && "status" in l) {
    if (l.status === "success")
      return l.data !== void 0 ? l.data : l;
    if (l.status === "error" && l.error)
      throw new yt(l.error.code, l.error.message, o.status, l.error.details);
  }
  return l;
}
const Et = "copanel-session-expired", nn = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function sn(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function an(e) {
  if (!e) return !1;
  for (const t of nn)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function on() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Et));
}
function re() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function ln(e) {
  const t = {};
  e && new Headers(e).forEach((i, o) => {
    t[o] = i;
  });
  const n = re();
  return n && (t.Authorization = `Bearer ${n}`), t;
}
function zt(e, t = {}) {
  const n = ln(t.headers);
  return fetch(e, { ...t, headers: n }).then((r) => (r.status === 401 && !an(sn(e)) && on(), r));
}
async function cn() {
  if (!re()) return null;
  try {
    const e = await zt("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const dn = "copanel-platform-sse-degraded", xe = 2e3, un = 6e4, mn = 3;
async function hn(e, t, n) {
  const r = e.getReader(), i = new TextDecoder();
  let o = "", l = "message", u = [];
  const c = () => {
    u.length && n(l, u.join(`
`)), l = "message", u = [];
  };
  try {
    for (; ; ) {
      if (t.aborted) {
        try {
          await r.cancel();
        } catch {
        }
        return;
      }
      const { done: g, value: f } = await r.read();
      if (g) {
        if (o += i.decode(), o) {
          const h = o;
          o = "", h === "" ? c() : h.startsWith("event:") ? l = h.slice(6).trim() : h.startsWith("data:") && u.push(h.slice(5).replace(/^ /, ""));
        }
        c();
        return;
      }
      o += i.decode(f, { stream: !0 });
      const S = o.split(/\r?\n/);
      o = S.pop() ?? "";
      for (const h of S) {
        if (h === "") {
          c();
          continue;
        }
        if (!h.startsWith(":")) {
          if (h.startsWith("event:")) {
            l = h.slice(6).trim();
            continue;
          }
          h.startsWith("data:") && u.push(h.slice(5).replace(/^ /, ""));
        }
      }
    }
  } finally {
    try {
      r.releaseLock();
    } catch {
    }
  }
}
class pn {
  constructor() {
    M(this, "abort", null);
    M(this, "handlers", /* @__PURE__ */ new Map());
    M(this, "retryDelay", xe);
    M(this, "retryTimer", null);
    M(this, "failureCount", 0);
    M(this, "connecting", !1);
    M(this, "streamOpen", !1);
    M(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    M(this, "gaveUp", !1);
  }
  on(t, n) {
    let r = this.handlers.get(t);
    return r || (r = /* @__PURE__ */ new Set(), this.handlers.set(t, r)), r.add(n), this.ensureConnected(), () => {
      r.delete(n), r.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, n) {
    const r = this.handlers.get(t);
    r && r.forEach((i) => {
      try {
        i(n);
      } catch (o) {
        console.error("event handler failed", t, o);
      }
    });
  }
  async buildUrl() {
    if (!re()) return null;
    const t = await cn();
    return t ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: t
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || re() && (this.connecting = !0, this.buildUrl().then((t) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!t) {
          if (!re()) {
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
    const n = new AbortController();
    this.abort = n, this.streamOpen = !0;
    try {
      const r = await fetch(t, {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        credentials: "include",
        cache: "no-store",
        signal: n.signal
      });
      if (r.status === 401) {
        this.streamOpen = !1, this.abort = null, await this.handleStreamUnauthorized();
        return;
      }
      if (!r.ok || !r.body) {
        if (this.streamOpen = !1, this.abort = null, this.failureCount += 1, this.shouldGiveUp()) {
          this.stopForDegraded();
          return;
        }
        this.scheduleRetry();
        return;
      }
      if (this.failureCount = 0, this.retryDelay = xe, await hn(r.body, n.signal, (i, o) => {
        this.onStreamMessage(), (i === "jobs" || i === "notifications") && this.parseAndEmit(i, o);
      }), this.streamOpen = !1, this.abort = null, n.signal.aborted || this.authFailed || this.gaveUp || this.handlers.size === 0) return;
      this.scheduleRetry();
    } catch {
      if (this.streamOpen = !1, this.abort = null, n.signal.aborted || this.authFailed || this.gaveUp) return;
      if (this.failureCount += 1, this.shouldGiveUp()) {
        this.stopForDegraded();
        return;
      }
      this.scheduleRetry();
    }
  }
  async handleStreamUnauthorized() {
    if (!re()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await zt("/api/auth/me")).status === 401 || !re()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= mn;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = xe;
  }
  parseAndEmit(t, n) {
    try {
      const r = JSON.parse(n);
      this.emit(t, r.payload || r);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const t = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), un), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = xe);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(dn));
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
    const n = t?.force === !0;
    (this.authFailed || this.gaveUp) && !n || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = xe, this.handlers.size > 0 && re() && this.ensureConnected());
  }
}
const Fe = new pn();
function fn(e) {
  Fe.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || fn();
});
typeof window < "u" && window.addEventListener(Et, () => {
  Fe.stop();
});
function It(e) {
  let t = e;
  const n = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (r) => {
      const i = typeof r == "function" ? r(t) : r;
      if (!i || Object.keys(i).length === 0) return;
      let o = !1;
      for (const l of Object.keys(i))
        if (t[l] !== i[l]) {
          o = !0;
          break;
        }
      o && (t = { ...t, ...i }, n.forEach((l) => l()));
    },
    subscribe: (r) => (n.add(r), () => n.delete(r))
  };
}
const jt = It({ jobs: {}, order: [], lastFetch: 0 });
function bn() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function xt(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function ue(e, t, n) {
  if (!e || typeof e != "object") return;
  const r = xt(e[t], n);
  if (r) return r;
  const i = xt(e[`${t}_i18n`], n);
  if (i) return i;
  const o = e[`${t}_${n}`];
  if (typeof o == "string" && o) return o;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const u = e[`${t}_vi`];
  if (typeof u == "string" && u) return u;
}
function gn(e) {
  const t = bn(), n = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: ue(e, "title", t) || ue(n, "title", t) || e?.title || "",
    message: ue(e, "message", t) || ue(n, "message", t) || e?.message,
    error: ue(e, "error", t) || ue(n, "error", t) || e?.error || null
  };
}
function wt(e) {
  const t = gn(e);
  jt.setState((n) => {
    const r = { ...n.jobs, [t.id]: { ...n.jobs[t.id], ...t } };
    let i = n.order;
    return i.includes(t.id) || (i = [t.id, ...i].slice(0, 200)), { jobs: r, order: i };
  });
}
Fe.on("jobs", (e) => {
  if (e?.job) {
    wt(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = jt.getState().jobs[e.job_id];
    t && wt({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const Je = It({ inbox: [], unread: 0, toasts: [] }), yn = 6e3;
function xn() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function vt(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function Pe(e, t, n) {
  if (!e || typeof e != "object") return;
  const r = vt(e[t], n);
  if (r) return r;
  const i = vt(e[`${t}_i18n`], n);
  if (i) return i;
  const o = e[`${t}_${n}`];
  if (typeof o == "string" && o) return o;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const u = e[`${t}_vi`];
  if (typeof u == "string" && u) return u;
}
function wn(e) {
  const t = xn(), n = e?.payload && typeof e.payload == "object" ? e.payload : {}, r = Pe(e, "title", t) || Pe(n, "title", t) || e?.title || "", i = Pe(e, "body", t) || Pe(n, "body", t) || e?.body || null;
  return {
    ...e,
    title: r,
    body: i
  };
}
function vn(e) {
  Je.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    Je.setState((t) => ({ toasts: t.toasts.filter((n) => n.id !== e.id) }));
  }, yn);
}
Fe.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = wn(e.notification);
    vn({ ...t, ephemeral: !0 }), Je.setState((n) => ({
      inbox: [t, ...n.inbox].slice(0, 200),
      unread: n.unread + 1
    }));
  }
});
function Nn(e) {
  if (!e || e < 0) return "—";
  const t = ["B", "KB", "MB", "GB"];
  let n = e, r = 0;
  for (; n >= 1024 && r < t.length - 1; )
    n /= 1024, r += 1;
  return `${n.toFixed(r === 0 ? 0 : 1)} ${t[r]}`;
}
function Be(e) {
  if (!e || !Number.isFinite(e)) return "0:00";
  const t = Math.floor(e / 60), n = Math.floor(e % 60);
  return `${t}:${n.toString().padStart(2, "0")}`;
}
const Me = "/api/audio_station/stream", Re = "/api/audio_station/cover", tt = {}, Ve = {}, Xe = /* @__PURE__ */ new Set();
function Ut(e) {
  const t = Ve[e];
  if (t) return t;
  const n = (async () => {
    try {
      const r = localStorage.getItem("copanel_token") || "", i = await fetch("/api/auth/media-token", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...r ? { Authorization: `Bearer ${r}` } : {} },
        body: JSON.stringify({ scope: e })
      }), o = i.ok ? await i.json() : null;
      if (o && typeof o.token == "string") {
        const l = Number(o.expires_in) || 3600;
        return tt[e] = { token: o.token, exp: Date.now() + l * 1e3 }, Xe.forEach((u) => u()), o.token;
      }
    } catch {
    } finally {
      Ve[e] = void 0;
    }
    return "";
  })();
  return Ve[e] = n, n;
}
function Ye(e) {
  const t = tt[e];
  return (!t || t.exp - Date.now() < 10 * 60 * 1e3) && Ut(e), t && t.exp > Date.now() ? t.token : "";
}
async function Ze(e) {
  const t = tt[e];
  return t && t.exp - Date.now() > 60 * 1e3 ? t.token : Ut(e);
}
function Ot() {
  const [e, t] = b(0);
  return J(() => {
    const n = () => t((i) => i + 1);
    Xe.add(n), Ze(Re), Ze(Me);
    const r = setInterval(() => {
      Ye(Re), Ye(Me);
    }, 5 * 60 * 1e3);
    return () => {
      Xe.delete(n), clearInterval(r);
    };
  }, []), e;
}
async function kn(e) {
  const t = new URLSearchParams({ path: e, media_token: await Ze(Me) });
  return `${Me}?${t.toString()}`;
}
function Le(e) {
  if (!e.hash && !e.id && !e.path) return null;
  const t = Ye(Re);
  if (!t) return null;
  const n = new URLSearchParams({ media_token: t });
  return e.hash ? n.set("hash", e.hash) : e.id ? n.set("id", e.id) : e.path && n.set("path", e.path), `${Re}?${n.toString()}`;
}
function Nt(e) {
  if (typeof window > "u") return;
  const t = e.currentTrack?.name?.trim(), n = t ? e.playing ? "playing" : "paused" : null, r = t ? e.playing ? `▶ ${t}` : `⏸ ${t}` : "Audio Player";
  window.dispatchEvent(
    new CustomEvent("copanel:module-activity", {
      detail: {
        modulePath: "/audio-player",
        playing: e.playing,
        playbackState: n,
        trackName: t,
        title: r
      }
    })
  );
}
function qe({
  track: e,
  album: t,
  className: n = "w-10 h-10"
}) {
  Ot();
  const r = Le({ hash: t?.cover_hash || e?.cover_hash || void 0 }) || (e?.path ? Le({ path: e.path }) : null) || (e?.id ? Le({ id: e.id }) : null);
  return r ? /* @__PURE__ */ s("img", { src: r, alt: "", className: `${n} rounded object-cover shrink-0 bg-slate-200` }) : /* @__PURE__ */ s("div", { className: `${n} rounded bg-teal-500/10 flex items-center justify-center shrink-0`, children: /* @__PURE__ */ s(y.Disc, { className: "w-5 h-5 text-teal-500/50" }) });
}
function An() {
  const { theme: e, language: t } = Ke();
  Ot();
  const n = e === "dark", r = Ge(
    () => t === "vi" ? {
      title: "Audio Player",
      subtitle: "Thư viện nhạc — duyệt thư mục & phát nhạc",
      search: "Tìm nhạc…",
      settings: "Cài đặt",
      home: "Trang chủ",
      myMusic: "NHẠC CỦA TÔI",
      allMusic: "Tất cả nhạc",
      byFolder: "Theo thư mục",
      byAlbum: "Theo album",
      byArtist: "Theo nghệ sĩ",
      byGenre: "Theo thể loại",
      comingSoon: "Cần quét thư viện — sắp có",
      noFiles: "Không có file nhạc trong thư mục này.",
      noFolders: "Chưa có thư mục nhạc.",
      colTitle: "Tiêu đề",
      colAlbum: "Album",
      colArtist: "Nghệ sĩ",
      colDuration: "Thời lượng",
      libraryRoots: "Thư mục nhạc",
      addRoot: "Thêm thư mục",
      browse: "Duyệt",
      scanNow: "Quét thư viện",
      scanOnStartup: "Tự quét khi khởi động",
      save: "Lưu",
      cancel: "Hủy",
      selectFolder: "Chọn thư mục",
      useThisFolder: "Chọn thư mục này",
      tracks: "bài",
      albums: "album",
      artists: "nghệ sĩ",
      scanning: "Đang quét…",
      scanDone: "Quét xong",
      scanError: "Lỗi quét",
      play: "Phát",
      pause: "Tạm dừng",
      next: "Tiếp",
      prev: "Trước",
      queue: "Hàng đợi",
      emptyQueue: "Hàng đợi trống",
      openFolder: "Mở thư mục",
      statsHint: "Quét thư viện để nhóm theo album/nghệ sĩ.",
      noLibrary: "Chưa có nhạc trong thư viện. Bấm Quét thư viện.",
      back: "Quay lại",
      songs: "bài hát",
      indexed: "đã index",
      playlists: "PLAYLIST",
      recentlyAdded: "Mới thêm",
      random100: "Ngẫu nhiên 100",
      newPlaylist: "Tạo playlist",
      playlistName: "Tên playlist",
      deletePlaylist: "Xóa playlist",
      addToPlaylist: "Thêm vào playlist"
    } : {
      title: "Audio Player",
      subtitle: "Music library — browse folders and play tracks",
      search: "Search music…",
      settings: "Settings",
      home: "Home",
      myMusic: "MY MUSIC",
      allMusic: "All Music",
      byFolder: "By Folder",
      byAlbum: "By Album",
      byArtist: "By Artist",
      byGenre: "By Genre",
      comingSoon: "Requires library scan — coming in v0.2",
      noFiles: "No audio files in this folder.",
      noFolders: "No music folders yet.",
      colTitle: "Title",
      colAlbum: "Album",
      colArtist: "Artist",
      colDuration: "Duration",
      libraryRoots: "Music folders",
      addRoot: "Add folder",
      browse: "Browse",
      scanNow: "Scan library",
      scanOnStartup: "Scan on startup",
      save: "Save",
      cancel: "Cancel",
      selectFolder: "Select folder",
      useThisFolder: "Use this folder",
      tracks: "tracks",
      albums: "albums",
      artists: "artists",
      scanning: "Scanning…",
      scanDone: "Scan complete",
      scanError: "Scan error",
      play: "Play",
      pause: "Pause",
      next: "Next",
      prev: "Previous",
      queue: "Queue",
      emptyQueue: "Queue is empty",
      openFolder: "Open folder",
      statsHint: "Scan library to group by album/artist.",
      noLibrary: "No music in library yet. Run Scan library.",
      back: "Back",
      songs: "songs",
      indexed: "indexed",
      playlists: "PLAYLIST",
      recentlyAdded: "Recently Added",
      random100: "Random 100",
      newPlaylist: "New playlist",
      playlistName: "Playlist name",
      deletePlaylist: "Delete playlist",
      addToPlaylist: "Add to playlist"
    },
    [t]
  ), i = n ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-white border-slate-200 text-slate-900", o = n ? "text-slate-400" : "text-slate-500", l = n ? "hover:bg-slate-800" : "hover:bg-slate-50", u = n ? "bg-teal-900/40 text-teal-300" : "bg-teal-50 text-teal-700", [c, g] = b("folder"), [f, S] = b(null), [h, P] = b(null), [L, T] = b(!0), [x, k] = b(null), [C, ne] = b(""), [W, B] = b(!1), [Ee, pe] = b(null), [_, V] = b(null), [R, X] = b(null), [w, ae] = b(null), [U, we] = b([]), [O, Y] = b(0), [j, A] = b(!1), [fe, F] = b(0), [rt, Gt] = b(0), [nt, Dt] = b(!1), E = Tt(null), [q, se] = b([]), [st, Wt] = b([]), [at, Bt] = b([]), [ot, Vt] = b([]), [lt, qt] = b([]), [H, ve] = b(null), [Z, Ne] = b(null), [K, be] = b(null), [G, ke] = b(null), [it, Ht] = b([]), [ze, Qt] = b([]), [Jt, Ce] = b(!1), [ct, dt] = b(""), [Se, ut] = b(!1), z = U[O] || null, oe = de(async (a = "") => {
    try {
      const m = await $(`/api/audio_station/browse?path=${encodeURIComponent(a)}`);
      S(m), k(null);
    } catch (m) {
      k(m.message);
    }
  }, []), le = de(async () => {
    try {
      const a = await $("/api/audio_station/library/stats");
      P(a);
    } catch {
    }
  }, []), Te = de(async () => {
    if (c === "folder" || c === "home") return;
    ut(!0), k(null);
    const a = C.trim();
    try {
      if (c === "all") {
        const m = await $(
          `/api/audio_station/library/tracks?q=${encodeURIComponent(a)}&limit=1000`
        );
        se(m.items || []);
      } else if (c === "recent") {
        const m = await $("/api/audio_station/library/recent?limit=100");
        se(m.items || []);
      } else if (c === "random") {
        const m = await $("/api/audio_station/library/random?limit=100");
        se(m.items || []);
      } else if (c === "playlist" && G) {
        const m = await $(
          `/api/audio_station/playlists/${encodeURIComponent(G.id)}/tracks`
        );
        se(m.items || []);
      } else if (c === "album")
        if (H) {
          const m = await $(
            `/api/audio_station/library/albums/${encodeURIComponent(H.key)}/tracks`
          );
          se(m.items || []);
        } else {
          const m = await $(
            `/api/audio_station/library/albums?q=${encodeURIComponent(a)}`
          );
          Wt(m.items || []);
        }
      else if (c === "artist")
        if (Z) {
          const m = await $(
            `/api/audio_station/library/artists/${encodeURIComponent(Z)}/tracks`
          );
          se(m.items || []);
        } else {
          const m = await $(
            `/api/audio_station/library/artists?q=${encodeURIComponent(a)}`
          );
          Bt(m.items || []);
        }
      else if (c === "genre")
        if (K) {
          const m = await $(
            `/api/audio_station/library/genres/${encodeURIComponent(K)}/tracks`
          );
          se(m.items || []);
        } else {
          const m = await $(
            `/api/audio_station/library/genres?q=${encodeURIComponent(a)}`
          );
          Vt(m.items || []);
        }
    } catch (m) {
      k(m.message);
    } finally {
      ut(!1);
    }
  }, [c, C, H, Z, K, G]), ie = de(async () => {
    try {
      const a = await $("/api/audio_station/playlists");
      Ht(a.items || []);
    } catch {
    }
  }, []), $e = de(async () => {
    try {
      const a = await $("/api/audio_station/library/recent?limit=8");
      Qt(a.items || []);
    } catch {
    }
  }, []), _e = de(async () => {
    try {
      const a = await $("/api/audio_station/library/top-genres");
      qt(a || []);
    } catch {
    }
  }, []);
  J(() => {
    (async () => (T(!0), await Promise.all([oe(""), le(), _e(), ie(), $e()]), T(!1)))();
  }, [oe, le, _e, ie, $e]), J(() => {
    Te();
  }, [Te]), J(() => {
    if (h?.scan.status !== "running") {
      c !== "folder" && c !== "home" && Te(), _e(), ie(), $e();
      return;
    }
    const a = setInterval(() => {
      le();
    }, 2e3);
    return () => clearInterval(a);
  }, [h?.scan.status, c, le, Te, _e, ie, $e]), J(() => {
    if (!E.current || !z) return;
    let m = !1;
    const v = z.path;
    return kn(v).then((I) => {
      m || !E.current || (E.current.src = I, E.current.load(), j && E.current.play().catch(() => A(!1)));
    }), () => {
      m = !0;
    };
  }, [z?.path]), J(() => {
    const a = E.current;
    a && (j ? a.play().catch(() => A(!1)) : a.pause());
  }, [j]), J(() => (Nt({ playing: j, currentTrack: z }), () => {
    Nt({ playing: !1, currentTrack: null });
  }), [j, z?.path]);
  function Ie(a, m = 0) {
    a.length && (we(a), Y(m), A(!0));
  }
  function je(a, m = 0) {
    Ie(
      a.map((v) => ({ name: v.title || v.path, path: v.path })),
      m
    );
  }
  function Ue(a, m) {
    const v = m.findIndex((I) => I.path === a.path);
    je(m, v >= 0 ? v : 0);
  }
  function mt(a) {
    if (!f) return;
    const m = f.files.map((I) => ({ name: I.name, path: I.path })), v = m.findIndex((I) => I.path === a.path);
    Ie(m, v >= 0 ? v : 0);
  }
  function Xt() {
    f?.files.length && Ie(f.files.map((a) => ({ name: a.name, path: a.path })));
  }
  function Yt() {
    O < U.length - 1 ? (Y((a) => a + 1), A(!0)) : A(!1);
  }
  function Zt() {
    O < U.length - 1 && (Y((a) => a + 1), A(!0));
  }
  function Kt() {
    const a = E.current;
    if (a && a.currentTime > 3) {
      a.currentTime = 0;
      return;
    }
    O > 0 && (Y((m) => m - 1), A(!0));
  }
  async function er() {
    const a = await $("/api/audio_station/settings");
    pe(a), V({ ...a, library_roots: [...a.library_roots] }), B(!0);
  }
  async function tr() {
    if (!_) return;
    const a = await $("/api/audio_station/settings", {
      method: "PUT",
      body: _
    });
    pe(a), V({ ...a, library_roots: [...a.library_roots] }), B(!1), await Promise.all([oe(""), le()]);
  }
  async function rr() {
    const a = ct.trim();
    if (!a) return;
    const m = await $("/api/audio_station/playlists", {
      method: "POST",
      body: { name: a }
    });
    dt(""), Ce(!1), await ie(), ke(m), g("playlist");
  }
  async function nr() {
    !G || G.kind === "system" || (await $(`/api/audio_station/playlists/${encodeURIComponent(G.id)}`, { method: "DELETE" }), ke(null), g("home"), await ie());
  }
  function ht(a) {
    ve(null), Ne(null), be(null), ke(a), g("playlist");
  }
  function sr(a) {
    const m = it.find((v) => v.id === "__recent__");
    m ? ht(m) : g(a);
  }
  async function pt() {
    await $("/api/audio_station/library/scan", { method: "POST" }), await le();
  }
  async function ar() {
    ae("add");
    const a = await $("/api/audio_station/folders/browse");
    X(a);
  }
  async function Oe(a) {
    const m = await $(`/api/audio_station/folders/browse?path=${encodeURIComponent(a)}`);
    X(m);
  }
  function or(a) {
    !_ || w !== "add" || (_.library_roots.includes(a) || V({
      ..._,
      library_roots: [..._.library_roots, a]
    }), X(null), ae(null));
  }
  function lr(a) {
    !_ || _.library_roots.length <= 1 || V({
      ..._,
      library_roots: _.library_roots.filter((m) => m !== a)
    });
  }
  const ft = Ge(() => {
    if (!f) return [];
    const a = C.trim().toLowerCase();
    return a ? f.files.filter((m) => m.name.toLowerCase().includes(a)) : f.files;
  }, [f, C]), ce = (a, m, v, I = !1) => {
    const cr = y[v];
    return /* @__PURE__ */ d(
      "button",
      {
        type: "button",
        disabled: I,
        onClick: () => {
          I || (ve(null), Ne(null), be(null), ke(null), g(a));
        },
        className: `w-full text-left px-3 py-2 rounded-md text-sm flex items-center gap-2 ${c === a ? u : `${o} ${I ? "opacity-40 cursor-not-allowed" : l}`}`,
        children: [
          /* @__PURE__ */ s(cr, { className: "w-4 h-4 shrink-0" }),
          m
        ]
      }
    );
  }, ir = Ge(() => c === "folder" ? r.byFolder : c === "all" ? r.allMusic : c === "recent" ? r.recentlyAdded : c === "random" ? r.random100 : c === "playlist" ? G?.name || r.playlists : c === "album" ? H ? H.album : r.byAlbum : c === "artist" ? Z || r.byArtist : c === "genre" ? K || r.byGenre : r.home, [c, H, Z, K, G, r]);
  function Ae(a, m) {
    return Se ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center ${o}`, children: /* @__PURE__ */ s(y.Loader2, { className: "w-8 h-8 animate-spin" }) }) : a.length ? /* @__PURE__ */ s("div", { className: "flex-1 overflow-y-auto", children: /* @__PURE__ */ d("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ s("thead", { className: `sticky top-0 z-10 ${n ? "bg-slate-900" : "bg-white"}`, children: /* @__PURE__ */ d("tr", { className: `border-b text-left ${n ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-500"}`, children: [
        /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium", children: r.colTitle }),
        /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium hidden md:table-cell", children: r.colAlbum }),
        /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium hidden lg:table-cell", children: r.colArtist }),
        /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium w-24 text-right", children: r.colDuration })
      ] }) }),
      /* @__PURE__ */ s("tbody", { children: a.map((v) => /* @__PURE__ */ d(
        "tr",
        {
          className: `border-b cursor-pointer ${z?.path === v.path ? n ? "bg-teal-900/30" : "bg-teal-50" : l} ${n ? "border-slate-800" : "border-slate-100"}`,
          onClick: () => Ue(v, a),
          onDoubleClick: () => Ue(v, a),
          children: [
            /* @__PURE__ */ s("td", { className: "px-4 py-2", children: /* @__PURE__ */ d("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ s(qe, { track: v, className: "w-8 h-8" }),
              /* @__PURE__ */ s("span", { className: "truncate", children: v.title })
            ] }) }),
            /* @__PURE__ */ s("td", { className: `px-4 py-2 hidden md:table-cell truncate ${o}`, children: v.album || "—" }),
            /* @__PURE__ */ s("td", { className: `px-4 py-2 hidden lg:table-cell truncate ${o}`, children: v.artist || "—" }),
            /* @__PURE__ */ s("td", { className: `px-4 py-2 text-right ${o}`, children: v.duration_sec ? Be(v.duration_sec) : "—" })
          ]
        },
        v.path
      )) })
    ] }) }) : /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center p-8 ${o}`, children: m });
  }
  return /* @__PURE__ */ s(en, { constrained: !0, children: /* @__PURE__ */ d("div", { className: `flex flex-col h-full min-h-[32rem] border rounded-lg overflow-hidden ${i}`, children: [
    /* @__PURE__ */ d("div", { className: `flex items-center gap-3 px-4 py-3 border-b shrink-0 ${n ? "border-slate-700" : "border-slate-200"}`, children: [
      /* @__PURE__ */ s(y.Music, { className: "w-6 h-6 text-teal-500" }),
      /* @__PURE__ */ d("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ s("h1", { className: "font-semibold text-lg leading-tight", children: r.title }),
        /* @__PURE__ */ s("p", { className: `text-xs ${o}`, children: r.subtitle })
      ] }),
      /* @__PURE__ */ d("div", { className: "relative hidden sm:block", children: [
        /* @__PURE__ */ s(y.Search, { className: `absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 ${o}` }),
        /* @__PURE__ */ s(
          "input",
          {
            value: C,
            onChange: (a) => ne(a.target.value),
            placeholder: r.search,
            className: `pl-8 pr-3 py-1.5 text-sm rounded-md border w-48 lg:w-64 ${n ? "bg-slate-800 border-slate-600" : "bg-slate-50 border-slate-300"}`
          }
        )
      ] }),
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          onClick: er,
          className: `flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border ${n ? "border-slate-600 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-50"}`,
          children: [
            /* @__PURE__ */ s(y.Settings, { className: "w-4 h-4" }),
            r.settings
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s(
      tn,
      {
        isDark: n,
        mobileTitle: r.title,
        sidebar: /* @__PURE__ */ d(
          "aside",
          {
            className: `h-full w-52 shrink-0 border-r overflow-y-auto p-3 space-y-4 ${n ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50/80"}`,
            children: [
              ce("home", r.home, "Home"),
              /* @__PURE__ */ d("div", { children: [
                /* @__PURE__ */ s("div", { className: `text-[10px] font-bold tracking-wider px-3 mb-1 ${o}`, children: r.myMusic }),
                ce("all", r.allMusic, "ListMusic"),
                ce("folder", r.byFolder, "FolderOpen"),
                ce("album", r.byAlbum, "Disc"),
                ce("artist", r.byArtist, "Mic2"),
                ce("genre", r.byGenre, "Tags")
              ] }),
              /* @__PURE__ */ d("div", { children: [
                /* @__PURE__ */ d("div", { className: "flex items-center justify-between px-3 mb-1", children: [
                  /* @__PURE__ */ s("div", { className: `text-[10px] font-bold tracking-wider ${o}`, children: r.playlists }),
                  /* @__PURE__ */ s(
                    "button",
                    {
                      type: "button",
                      onClick: () => Ce(!0),
                      className: "p-0.5 rounded hover:bg-teal-500/20 text-teal-500",
                      title: r.newPlaylist,
                      children: /* @__PURE__ */ s(y.Plus, { className: "w-3.5 h-3.5" })
                    }
                  )
                ] }),
                it.map((a) => /* @__PURE__ */ d(
                  "button",
                  {
                    type: "button",
                    onClick: () => ht(a),
                    className: `w-full text-left px-3 py-2 rounded-md text-sm flex items-center gap-2 ${c === "playlist" && G?.id === a.id ? u : `${o} ${l}`}`,
                    children: [
                      a.kind === "system" ? /* @__PURE__ */ s(y.Clock, { className: "w-4 h-4 shrink-0" }) : /* @__PURE__ */ s(y.ListMusic, { className: "w-4 h-4 shrink-0" }),
                      /* @__PURE__ */ s("span", { className: "truncate", children: a.name })
                    ]
                  },
                  a.id
                ))
              ] })
            ]
          }
        ),
        children: /* @__PURE__ */ d("main", { className: "flex-1 flex flex-col min-w-0 min-h-0", children: [
          x && /* @__PURE__ */ s("div", { className: "mx-4 mt-3 px-3 py-2 text-sm rounded bg-red-500/10 text-red-500 border border-red-500/30", children: x }),
          c === "home" && /* @__PURE__ */ d("div", { className: "p-6 space-y-6 overflow-y-auto", children: [
            /* @__PURE__ */ s("h2", { className: "text-xl font-semibold", children: r.home }),
            h && /* @__PURE__ */ d("div", { className: "grid grid-cols-3 gap-4 max-w-lg", children: [
              /* @__PURE__ */ d("div", { className: `p-4 rounded-lg border ${n ? "border-slate-700" : "border-slate-200"}`, children: [
                /* @__PURE__ */ s("div", { className: "text-2xl font-bold text-teal-500", children: h.tracks }),
                /* @__PURE__ */ s("div", { className: `text-sm ${o}`, children: r.tracks })
              ] }),
              /* @__PURE__ */ d("div", { className: `p-4 rounded-lg border ${n ? "border-slate-700" : "border-slate-200"}`, children: [
                /* @__PURE__ */ s("div", { className: "text-2xl font-bold text-teal-500", children: h.albums }),
                /* @__PURE__ */ s("div", { className: `text-sm ${o}`, children: r.albums })
              ] }),
              /* @__PURE__ */ d("div", { className: `p-4 rounded-lg border ${n ? "border-slate-700" : "border-slate-200"}`, children: [
                /* @__PURE__ */ s("div", { className: "text-2xl font-bold text-teal-500", children: h.artists }),
                /* @__PURE__ */ s("div", { className: `text-sm ${o}`, children: r.artists })
              ] })
            ] }),
            /* @__PURE__ */ s("p", { className: `text-sm ${o}`, children: r.statsHint }),
            ze.length > 0 && /* @__PURE__ */ d("div", { children: [
              /* @__PURE__ */ d("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ s("h3", { className: "text-sm font-semibold", children: r.recentlyAdded }),
                /* @__PURE__ */ s(
                  "button",
                  {
                    type: "button",
                    onClick: () => sr("recent"),
                    className: "text-xs text-teal-500 hover:underline",
                    children: r.allMusic
                  }
                )
              ] }),
              /* @__PURE__ */ s("div", { className: "space-y-1 max-w-xl", children: ze.slice(0, 5).map((a) => /* @__PURE__ */ d(
                "button",
                {
                  type: "button",
                  onClick: () => Ue(a, ze),
                  className: `w-full flex items-center gap-3 p-2 rounded-lg text-left ${l}`,
                  children: [
                    /* @__PURE__ */ s(qe, { track: a, className: "w-10 h-10" }),
                    /* @__PURE__ */ d("div", { className: "min-w-0 flex-1", children: [
                      /* @__PURE__ */ s("div", { className: "text-sm font-medium truncate", children: a.title }),
                      /* @__PURE__ */ s("div", { className: `text-xs truncate ${o}`, children: a.artist || a.album })
                    ] })
                  ]
                },
                a.path
              )) })
            ] }),
            lt.length > 0 && /* @__PURE__ */ d("div", { children: [
              /* @__PURE__ */ s("h3", { className: "text-sm font-semibold mb-2", children: r.byGenre }),
              /* @__PURE__ */ s("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 max-w-3xl", children: lt.map((a) => /* @__PURE__ */ d(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    be(a.name), g("genre");
                  },
                  className: `p-3 rounded-lg border text-left text-sm hover:border-teal-500 ${n ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`,
                  children: [
                    /* @__PURE__ */ s("div", { className: "font-medium truncate", children: a.name }),
                    /* @__PURE__ */ d("div", { className: `text-xs ${o}`, children: [
                      a.track_count,
                      " ",
                      r.tracks
                    ] })
                  ]
                },
                a.name
              )) })
            ] }),
            /* @__PURE__ */ d("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  onClick: () => g("folder"),
                  className: "px-4 py-2 text-sm rounded-md bg-teal-600 text-white hover:bg-teal-500",
                  children: r.byFolder
                }
              ),
              /* @__PURE__ */ s(
                "button",
                {
                  type: "button",
                  onClick: pt,
                  disabled: h?.scan.status === "running",
                  className: "px-4 py-2 text-sm rounded-md border border-teal-600 text-teal-600 hover:bg-teal-500/10 disabled:opacity-50",
                  children: h?.scan.status === "running" ? r.scanning : r.scanNow
                }
              )
            ] })
          ] }),
          (c === "folder" || c === "all" || c === "album" || c === "artist" || c === "genre" || c === "recent" || c === "random" || c === "playlist") && /* @__PURE__ */ d(kt, { children: [
            /* @__PURE__ */ d(
              "div",
              {
                className: `flex items-center justify-between px-4 py-2 border-b shrink-0 ${n ? "border-slate-700" : "border-slate-200"}`,
                children: [
                  /* @__PURE__ */ d("div", { className: "flex items-center gap-2 min-w-0 flex-wrap", children: [
                    (H || Z || K) && /* @__PURE__ */ d(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          ve(null), Ne(null), be(null);
                        },
                        className: "text-sm text-teal-500 hover:underline flex items-center gap-1",
                        children: [
                          /* @__PURE__ */ s(y.ArrowLeft, { className: "w-4 h-4" }),
                          r.back
                        ]
                      }
                    ),
                    /* @__PURE__ */ s("h2", { className: "font-semibold", children: ir }),
                    c === "folder" && f?.breadcrumbs.map((a, m) => /* @__PURE__ */ d("span", { className: "flex items-center gap-1 text-sm", children: [
                      m > 0 && /* @__PURE__ */ s("span", { className: o, children: "/" }),
                      /* @__PURE__ */ s(
                        "button",
                        {
                          type: "button",
                          onClick: () => oe(a.path),
                          className: "text-teal-500 hover:underline truncate max-w-[8rem]",
                          children: a.name
                        }
                      )
                    ] }, a.path))
                  ] }),
                  c === "folder" && f && f.files.length > 0 && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      onClick: Xt,
                      className: "flex items-center gap-1 text-sm text-teal-600 hover:underline shrink-0",
                      children: [
                        /* @__PURE__ */ s(y.Play, { className: "w-4 h-4" }),
                        r.play
                      ]
                    }
                  ),
                  c === "all" && q.length > 0 && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      onClick: () => je(q),
                      className: "flex items-center gap-1 text-sm text-teal-600 hover:underline shrink-0",
                      children: [
                        /* @__PURE__ */ s(y.Play, { className: "w-4 h-4" }),
                        r.play
                      ]
                    }
                  ),
                  (c === "recent" || c === "random" || c === "playlist") && q.length > 0 && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      onClick: () => je(q),
                      className: "flex items-center gap-1 text-sm text-teal-600 hover:underline shrink-0",
                      children: [
                        /* @__PURE__ */ s(y.Play, { className: "w-4 h-4" }),
                        r.play
                      ]
                    }
                  ),
                  c === "playlist" && G?.kind === "user" && /* @__PURE__ */ d(
                    "button",
                    {
                      type: "button",
                      onClick: nr,
                      className: "flex items-center gap-1 text-sm text-red-500 hover:underline shrink-0",
                      children: [
                        /* @__PURE__ */ s(y.Trash2, { className: "w-4 h-4" }),
                        r.deletePlaylist
                      ]
                    }
                  )
                ]
              }
            ),
            (c === "all" || c === "recent" || c === "random" || c === "playlist") && Ae(q, r.noLibrary),
            c === "album" && !H && (Se ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center ${o}`, children: /* @__PURE__ */ s(y.Loader2, { className: "w-8 h-8 animate-spin" }) }) : st.length === 0 ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center p-8 ${o}`, children: r.noLibrary }) : /* @__PURE__ */ s("div", { className: "flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3", children: st.map((a) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                onClick: () => ve(a),
                className: `p-3 rounded-lg border text-left hover:border-teal-500 ${n ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`,
                children: [
                  /* @__PURE__ */ s("div", { className: `w-full aspect-square rounded mb-2 overflow-hidden ${n ? "bg-slate-800" : "bg-slate-100"}`, children: a.has_cover && a.cover_hash ? /* @__PURE__ */ s(
                    "img",
                    {
                      src: Le({ hash: a.cover_hash }) || "",
                      alt: "",
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ s("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ s(y.Disc, { className: "w-10 h-10 text-teal-500/60" }) }) }),
                  /* @__PURE__ */ s("div", { className: "font-medium text-sm truncate", children: a.album }),
                  /* @__PURE__ */ s("div", { className: `text-xs truncate ${o}`, children: a.album_artist || a.artist }),
                  /* @__PURE__ */ d("div", { className: `text-xs ${o}`, children: [
                    a.track_count,
                    " ",
                    r.songs
                  ] })
                ]
              },
              a.key
            )) })),
            c === "album" && H && Ae(q, r.noFiles),
            c === "artist" && !Z && (Se ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center ${o}`, children: /* @__PURE__ */ s(y.Loader2, { className: "w-8 h-8 animate-spin" }) }) : at.length === 0 ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center p-8 ${o}`, children: r.noLibrary }) : /* @__PURE__ */ s("div", { className: "flex-1 overflow-y-auto", children: /* @__PURE__ */ s("table", { className: "w-full text-sm", children: /* @__PURE__ */ s("tbody", { children: at.map((a) => /* @__PURE__ */ d(
              "tr",
              {
                className: `border-b cursor-pointer ${l} ${n ? "border-slate-800" : "border-slate-100"}`,
                onClick: () => Ne(a.name),
                children: [
                  /* @__PURE__ */ s("td", { className: "px-4 py-2", children: /* @__PURE__ */ d("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ s(y.Mic2, { className: "w-4 h-4 text-teal-500" }),
                    a.name
                  ] }) }),
                  /* @__PURE__ */ s("td", { className: `px-4 py-2 text-right ${o}`, children: a.track_count })
                ]
              },
              a.name
            )) }) }) })),
            c === "artist" && Z && Ae(q, r.noFiles),
            c === "genre" && !K && (Se ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center ${o}`, children: /* @__PURE__ */ s(y.Loader2, { className: "w-8 h-8 animate-spin" }) }) : ot.length === 0 ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center p-8 ${o}`, children: r.noLibrary }) : /* @__PURE__ */ s("div", { className: "flex-1 overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2", children: ot.map((a) => /* @__PURE__ */ d(
              "button",
              {
                type: "button",
                onClick: () => be(a.name),
                className: `p-3 rounded-lg border text-left hover:border-teal-500 ${n ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`,
                children: [
                  /* @__PURE__ */ s("div", { className: "font-medium truncate", children: a.name }),
                  /* @__PURE__ */ d("div", { className: `text-xs ${o}`, children: [
                    a.track_count,
                    " ",
                    r.tracks
                  ] })
                ]
              },
              a.name
            )) })),
            c === "genre" && K && Ae(q, r.noFiles),
            c === "folder" && (L && !f ? /* @__PURE__ */ s("div", { className: `flex-1 flex items-center justify-center ${o}`, children: /* @__PURE__ */ s(y.Loader2, { className: "w-8 h-8 animate-spin" }) }) : /* @__PURE__ */ d("div", { className: "flex-1 overflow-y-auto", children: [
              /* @__PURE__ */ d("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ s("thead", { className: `sticky top-0 z-10 ${n ? "bg-slate-900" : "bg-white"}`, children: /* @__PURE__ */ d("tr", { className: `border-b text-left ${n ? "border-slate-700 text-slate-400" : "border-slate-200 text-slate-500"}`, children: [
                  /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium", children: r.colTitle }),
                  /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium hidden md:table-cell", children: r.colAlbum }),
                  /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium hidden lg:table-cell", children: r.colArtist }),
                  /* @__PURE__ */ s("th", { className: "px-4 py-2 font-medium w-24 text-right", children: r.colDuration })
                ] }) }),
                /* @__PURE__ */ d("tbody", { children: [
                  f?.dirs.map((a) => /* @__PURE__ */ s(
                    "tr",
                    {
                      className: `border-b cursor-pointer ${l} ${n ? "border-slate-800" : "border-slate-100"}`,
                      onDoubleClick: () => oe(a.path),
                      children: /* @__PURE__ */ s("td", { className: "px-4 py-2", colSpan: 4, children: /* @__PURE__ */ d("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ s(y.Folder, { className: "w-4 h-4 text-amber-500 shrink-0" }),
                        /* @__PURE__ */ s("span", { children: a.name }),
                        /* @__PURE__ */ s(
                          "button",
                          {
                            type: "button",
                            onClick: (m) => {
                              m.stopPropagation(), oe(a.path);
                            },
                            className: `ml-auto text-xs ${o} hover:text-teal-500`,
                            children: r.openFolder
                          }
                        )
                      ] }) })
                    },
                    a.path
                  )),
                  ft.map((a) => /* @__PURE__ */ d(
                    "tr",
                    {
                      className: `border-b cursor-pointer ${z?.path === a.path ? n ? "bg-teal-900/30" : "bg-teal-50" : l} ${n ? "border-slate-800" : "border-slate-100"}`,
                      onDoubleClick: () => mt(a),
                      onClick: () => mt(a),
                      children: [
                        /* @__PURE__ */ s("td", { className: "px-4 py-2", children: /* @__PURE__ */ d("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ s(y.Music2, { className: "w-4 h-4 text-teal-500 shrink-0" }),
                          /* @__PURE__ */ s("span", { className: "truncate", children: a.name })
                        ] }) }),
                        /* @__PURE__ */ s("td", { className: `px-4 py-2 hidden md:table-cell ${o}`, children: "—" }),
                        /* @__PURE__ */ s("td", { className: `px-4 py-2 hidden lg:table-cell ${o}`, children: "—" }),
                        /* @__PURE__ */ s("td", { className: `px-4 py-2 text-right ${o}`, children: a.size ? Nn(a.size) : "—" })
                      ]
                    },
                    a.path
                  ))
                ] })
              ] }),
              f && !f.dirs.length && !ft.length && /* @__PURE__ */ s("div", { className: `p-8 text-center ${o}`, children: r.noFiles })
            ] }))
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ d("div", { className: `border-t px-4 py-2 shrink-0 ${n ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-slate-50"}`, children: [
      /* @__PURE__ */ s(
        "audio",
        {
          ref: E,
          onTimeUpdate: () => F(E.current?.currentTime || 0),
          onLoadedMetadata: () => Gt(E.current?.duration || 0),
          onEnded: Yt,
          onPlay: () => A(!0),
          onPause: () => A(!1)
        }
      ),
      /* @__PURE__ */ d("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ d("div", { className: "flex items-center gap-1 shrink-0", children: [
          /* @__PURE__ */ s("button", { type: "button", onClick: Kt, className: "p-2 rounded-full hover:bg-black/10", title: r.prev, children: /* @__PURE__ */ s(y.SkipBack, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => A((a) => !a),
              className: "p-2 rounded-full bg-teal-600 text-white hover:bg-teal-500",
              title: j ? r.pause : r.play,
              children: j ? /* @__PURE__ */ s(y.Pause, { className: "w-5 h-5" }) : /* @__PURE__ */ s(y.Play, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ s("button", { type: "button", onClick: Zt, className: "p-2 rounded-full hover:bg-black/10", title: r.next, children: /* @__PURE__ */ s(y.SkipForward, { className: "w-5 h-5" }) })
        ] }),
        /* @__PURE__ */ d("div", { className: "flex-1 min-w-0 flex items-center gap-3", children: [
          z && /* @__PURE__ */ s(
            qe,
            {
              track: q.find((a) => a.path === z.path) || { id: "", path: z.path, title: z.name, artist: "", album: "", genre: "" },
              className: "w-10 h-10 hidden sm:block"
            }
          ),
          /* @__PURE__ */ d("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ s("div", { className: "text-sm font-medium truncate", children: z?.name || "—" }),
            /* @__PURE__ */ d("div", { className: "flex items-center gap-2 mt-1", children: [
              /* @__PURE__ */ s("span", { className: `text-xs tabular-nums ${o}`, children: Be(fe) }),
              /* @__PURE__ */ s(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: rt || 0,
                  value: fe,
                  onChange: (a) => {
                    const m = Number(a.target.value);
                    E.current && (E.current.currentTime = m), F(m);
                  },
                  className: "flex-1 h-1 accent-teal-600"
                }
              ),
              /* @__PURE__ */ s("span", { className: `text-xs tabular-nums ${o}`, children: Be(rt) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            onClick: () => Dt((a) => !a),
            className: `p-2 rounded-md ${nt ? "bg-teal-600/20 text-teal-500" : l}`,
            title: r.queue,
            children: /* @__PURE__ */ s(y.ListMusic, { className: "w-5 h-5" })
          }
        )
      ] }),
      nt && /* @__PURE__ */ s("div", { className: `mt-2 max-h-32 overflow-y-auto rounded border text-sm ${n ? "border-slate-700" : "border-slate-200"}`, children: U.length === 0 ? /* @__PURE__ */ s("div", { className: `p-3 ${o}`, children: r.emptyQueue }) : U.map((a, m) => /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          onClick: () => {
            Y(m), A(!0);
          },
          className: `w-full text-left px-3 py-1.5 flex items-center gap-2 ${m === O ? n ? "bg-teal-900/40" : "bg-teal-50" : l}`,
          children: [
            /* @__PURE__ */ s("span", { className: `w-5 text-xs ${o}`, children: m + 1 }),
            /* @__PURE__ */ s("span", { className: "truncate", children: a.name })
          ]
        },
        a.path
      )) })
    ] }),
    /* @__PURE__ */ s(We, { open: Jt, onClose: () => Ce(!1), title: r.newPlaylist, children: /* @__PURE__ */ d("div", { className: "p-4", children: [
      /* @__PURE__ */ s(
        "input",
        {
          value: ct,
          onChange: (a) => dt(a.target.value),
          placeholder: r.playlistName,
          className: `w-full px-3 py-2 text-sm rounded border mb-3 ${n ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`
        }
      ),
      /* @__PURE__ */ d("div", { className: "flex gap-2 justify-end", children: [
        /* @__PURE__ */ s("button", { type: "button", onClick: () => Ce(!1), className: `px-3 py-1.5 text-sm rounded border ${n ? "border-slate-600" : "border-slate-300"}`, children: r.cancel }),
        /* @__PURE__ */ s("button", { type: "button", onClick: rr, className: "px-3 py-1.5 text-sm rounded bg-teal-600 text-white hover:bg-teal-500", children: r.save })
      ] })
    ] }) }),
    /* @__PURE__ */ s(We, { open: W && !!_, onClose: () => B(!1), title: r.settings, maxWidth: "2xl", className: "max-w-2xl", children: _ && /* @__PURE__ */ d("div", { className: "p-4 space-y-4", children: [
      /* @__PURE__ */ d("div", { children: [
        /* @__PURE__ */ s("label", { className: `block text-sm font-medium mb-2 ${o}`, children: r.libraryRoots }),
        /* @__PURE__ */ s("div", { className: "space-y-2", children: _.library_roots.map((a) => /* @__PURE__ */ d("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ s("code", { className: `flex-1 text-xs px-2 py-1.5 rounded border truncate ${n ? "bg-slate-800 border-slate-600" : "bg-slate-50 border-slate-300"}`, children: a }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              disabled: _.library_roots.length <= 1,
              onClick: () => lr(a),
              className: "p-1.5 text-red-500 hover:bg-red-500/10 rounded disabled:opacity-30",
              children: /* @__PURE__ */ s(y.Trash2, { className: "w-4 h-4" })
            }
          )
        ] }, a)) }),
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            onClick: ar,
            className: "mt-2 text-sm text-teal-600 hover:underline flex items-center gap-1",
            children: [
              /* @__PURE__ */ s(y.Plus, { className: "w-4 h-4" }),
              r.addRoot
            ]
          }
        )
      ] }),
      /* @__PURE__ */ d("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
        /* @__PURE__ */ s(
          "input",
          {
            type: "checkbox",
            checked: _.scan_on_startup,
            onChange: (a) => V((m) => m && { ...m, scan_on_startup: a.target.checked })
          }
        ),
        r.scanOnStartup
      ] }),
      h?.scan.status === "running" && /* @__PURE__ */ d("div", { className: `text-sm ${o} flex items-center gap-2`, children: [
        /* @__PURE__ */ s(y.Loader2, { className: "w-4 h-4 animate-spin" }),
        r.scanning,
        " (",
        h.scan.files_indexed,
        "/",
        h.scan.files_found,
        " ",
        r.indexed,
        ")"
      ] }),
      /* @__PURE__ */ d("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ s(
          "button",
          {
            type: "button",
            onClick: pt,
            disabled: h?.scan.status === "running",
            className: "px-3 py-1.5 text-sm rounded border border-teal-600 text-teal-600 hover:bg-teal-500/10 disabled:opacity-50",
            children: r.scanNow
          }
        ),
        /* @__PURE__ */ s("div", { className: "flex-1" }),
        /* @__PURE__ */ s("button", { type: "button", onClick: () => B(!1), className: `px-3 py-1.5 text-sm rounded border ${n ? "border-slate-600" : "border-slate-300"}`, children: r.cancel }),
        /* @__PURE__ */ s("button", { type: "button", onClick: tr, className: "px-3 py-1.5 text-sm rounded bg-teal-600 text-white hover:bg-teal-500", children: r.save })
      ] })
    ] }) }),
    /* @__PURE__ */ s(
      We,
      {
        open: !!R,
        onClose: () => {
          X(null), ae(null);
        },
        title: r.selectFolder,
        children: R && /* @__PURE__ */ d("div", { className: "p-4", children: [
          /* @__PURE__ */ s("div", { className: `text-xs mb-2 font-mono truncate ${o}`, children: R.current }),
          /* @__PURE__ */ s("div", { className: "flex flex-wrap gap-1 mb-2", children: R.volumes.map((a) => /* @__PURE__ */ s("button", { type: "button", onClick: () => Oe(a.path), className: "text-xs px-2 py-0.5 rounded bg-teal-600/20 text-teal-600", children: a.label }, a.path)) }),
          R.parent && /* @__PURE__ */ d("button", { type: "button", onClick: () => Oe(R.parent), className: "text-sm text-teal-500 mb-2 flex items-center gap-1", children: [
            /* @__PURE__ */ s(y.ArrowUp, { className: "w-4 h-4" }),
            " .."
          ] }),
          /* @__PURE__ */ s("div", { className: `max-h-48 overflow-y-auto border rounded mb-3 ${n ? "border-slate-700" : "border-slate-200"}`, children: R.entries.map((a) => /* @__PURE__ */ d(
            "button",
            {
              type: "button",
              onClick: () => Oe(a.path),
              className: `w-full text-left px-3 py-1.5 text-sm flex items-center gap-2 ${l}`,
              children: [
                /* @__PURE__ */ s(y.Folder, { className: "w-4 h-4 text-amber-500" }),
                a.name
              ]
            },
            a.path
          )) }),
          /* @__PURE__ */ s(
            "button",
            {
              type: "button",
              onClick: () => or(R.current),
              className: "w-full py-2 text-sm rounded bg-teal-600 text-white hover:bg-teal-500",
              children: r.useThisFolder
            }
          )
        ] })
      }
    )
  ] }) });
}
export {
  An as default
};
