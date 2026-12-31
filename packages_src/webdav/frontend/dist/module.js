var He = Object.defineProperty;
var qe = (e, t, r) => t in e ? He(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var _ = (e, t, r) => qe(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as d, jsxs as p } from "/assets/react-vendor.js";
import { createContext as Re, useContext as Ee, useState as k, useCallback as Je, useEffect as Ye } from "/assets/react-vendor.js";
import { useOutletContext as Xe } from "/assets/router-vendor.js";
import * as $ from "/assets/lucide-vendor.js";
const Ze = Re(null);
function Qe() {
  return Ee(Ze);
}
const Ke = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function ze() {
  const e = Qe(), t = Xe();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : Ke);
}
function Ie(e) {
  var t, r, s = "";
  if (typeof e == "string" || typeof e == "number") s += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var a = e.length;
    for (t = 0; t < a; t++) e[t] && (r = Ie(e[t])) && (s && (s += " "), s += r);
  } else for (r in e) e[r] && (s && (s += " "), s += r);
  return s;
}
function et() {
  for (var e, t, r = 0, s = "", a = arguments.length; r < a; r++) (e = arguments[r]) && (t = Ie(e)) && (s && (s += " "), s += t);
  return s;
}
const ye = "-", tt = (e) => {
  const t = st(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: s
  } = e;
  return {
    getClassGroupId: (i) => {
      const n = i.split(ye);
      return n[0] === "" && n.length !== 1 && n.shift(), Le(n, t) || rt(i);
    },
    getConflictingClassGroupIds: (i, n) => {
      const u = r[i] || [];
      return n && s[i] ? [...u, ...s[i]] : u;
    }
  };
}, Le = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], s = t.nextPart.get(r), a = s ? Le(e.slice(1), s) : void 0;
  if (a)
    return a;
  if (t.validators.length === 0)
    return;
  const o = e.join(ye);
  return t.validators.find(({
    validator: i
  }) => i(o))?.classGroupId;
}, Pe = /^\[(.+)\]$/, rt = (e) => {
  if (Pe.test(e)) {
    const t = Pe.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, st = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, s = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return nt(Object.entries(e.classGroups), r).forEach(([o, i]) => {
    fe(i, s, o, t);
  }), s;
}, fe = (e, t, r, s) => {
  e.forEach((a) => {
    if (typeof a == "string") {
      const o = a === "" ? t : _e(t, a);
      o.classGroupId = r;
      return;
    }
    if (typeof a == "function") {
      if (ot(a)) {
        fe(a(s), t, r, s);
        return;
      }
      t.validators.push({
        validator: a,
        classGroupId: r
      });
      return;
    }
    Object.entries(a).forEach(([o, i]) => {
      fe(i, _e(t, o), r, s);
    });
  });
}, _e = (e, t) => {
  let r = e;
  return t.split(ye).forEach((s) => {
    r.nextPart.has(s) || r.nextPart.set(s, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(s);
  }), r;
}, ot = (e) => e.isThemeGetter, nt = (e, t) => t ? e.map(([r, s]) => {
  const a = s.map((o) => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([i, n]) => [t + i, n])) : o);
  return [r, a];
}) : e, at = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  const a = (o, i) => {
    r.set(o, i), t++, t > e && (t = 0, s = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let i = r.get(o);
      if (i !== void 0)
        return i;
      if ((i = s.get(o)) !== void 0)
        return a(o, i), i;
    },
    set(o, i) {
      r.has(o) ? r.set(o, i) : a(o, i);
    }
  };
}, $e = "!", it = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, s = t.length === 1, a = t[0], o = t.length, i = (n) => {
    const u = [];
    let w = 0, g = 0, v;
    for (let y = 0; y < n.length; y++) {
      let S = n[y];
      if (w === 0) {
        if (S === a && (s || n.slice(y, y + o) === t)) {
          u.push(n.slice(g, y)), g = y + o;
          continue;
        }
        if (S === "/") {
          v = y;
          continue;
        }
      }
      S === "[" ? w++ : S === "]" && w--;
    }
    const b = u.length === 0 ? n : n.substring(g), M = b.startsWith($e), P = M ? b.substring(1) : b, x = v && v > g ? v - g : void 0;
    return {
      modifiers: u,
      hasImportantModifier: M,
      baseClassName: P,
      maybePostfixModifierPosition: x
    };
  };
  return r ? (n) => r({
    className: n,
    parseClassName: i
  }) : i;
}, lt = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((s) => {
    s[0] === "[" ? (t.push(...r.sort(), s), r = []) : r.push(s);
  }), t.push(...r.sort()), t;
}, ct = (e) => ({
  cache: at(e.cacheSize),
  parseClassName: it(e),
  ...tt(e)
}), dt = /\s+/, ut = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: s,
    getConflictingClassGroupIds: a
  } = t, o = [], i = e.trim().split(dt);
  let n = "";
  for (let u = i.length - 1; u >= 0; u -= 1) {
    const w = i[u], {
      modifiers: g,
      hasImportantModifier: v,
      baseClassName: b,
      maybePostfixModifierPosition: M
    } = r(w);
    let P = !!M, x = s(P ? b.substring(0, M) : b);
    if (!x) {
      if (!P) {
        n = w + (n.length > 0 ? " " + n : n);
        continue;
      }
      if (x = s(b), !x) {
        n = w + (n.length > 0 ? " " + n : n);
        continue;
      }
      P = !1;
    }
    const y = lt(g).join(":"), S = v ? y + $e : y, C = S + x;
    if (o.includes(C))
      continue;
    o.push(C);
    const W = a(x, P);
    for (let R = 0; R < W.length; ++R) {
      const E = W[R];
      o.push(S + E);
    }
    n = w + (n.length > 0 ? " " + n : n);
  }
  return n;
};
function pt() {
  let e = 0, t, r, s = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Oe(t)) && (s && (s += " "), s += r);
  return s;
}
const Oe = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let s = 0; s < e.length; s++)
    e[s] && (t = Oe(e[s])) && (r && (r += " "), r += t);
  return r;
};
function ht(e, ...t) {
  let r, s, a, o = i;
  function i(u) {
    const w = t.reduce((g, v) => v(g), e());
    return r = ct(w), s = r.cache.get, a = r.cache.set, o = n, n(u);
  }
  function n(u) {
    const w = s(u);
    if (w)
      return w;
    const g = ut(u, r);
    return a(u, g), g;
  }
  return function() {
    return o(pt.apply(null, arguments));
  };
}
const f = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, We = /^\[(?:([a-z-]+):)?(.+)\]$/i, bt = /^\d+\/\d+$/, mt = /* @__PURE__ */ new Set(["px", "full", "screen"]), ft = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, gt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, yt = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, vt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, wt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, O = (e) => ee(e) || mt.has(e) || bt.test(e), U = (e) => te(e, "length", Mt), ee = (e) => !!e && !Number.isNaN(Number(e)), be = (e) => te(e, "number", ee), ae = (e) => !!e && Number.isInteger(Number(e)), xt = (e) => e.endsWith("%") && ee(e.slice(0, -1)), h = (e) => We.test(e), F = (e) => ft.test(e), St = /* @__PURE__ */ new Set(["length", "size", "percentage"]), kt = (e) => te(e, St, je), Ct = (e) => te(e, "position", je), Nt = /* @__PURE__ */ new Set(["image", "url"]), Pt = (e) => te(e, Nt, At), _t = (e) => te(e, "", Tt), ie = () => !0, te = (e, t, r) => {
  const s = We.exec(e);
  return s ? s[1] ? typeof t == "string" ? s[1] === t : t.has(s[1]) : r(s[2]) : !1;
}, Mt = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  gt.test(e) && !yt.test(e)
), je = () => !1, Tt = (e) => vt.test(e), At = (e) => wt.test(e), Rt = () => {
  const e = f("colors"), t = f("spacing"), r = f("blur"), s = f("brightness"), a = f("borderColor"), o = f("borderRadius"), i = f("borderSpacing"), n = f("borderWidth"), u = f("contrast"), w = f("grayscale"), g = f("hueRotate"), v = f("invert"), b = f("gap"), M = f("gradientColorStops"), P = f("gradientColorStopPositions"), x = f("inset"), y = f("margin"), S = f("opacity"), C = f("padding"), W = f("saturate"), R = f("scale"), E = f("sepia"), re = f("skew"), z = f("space"), se = f("translate"), D = () => ["auto", "contain", "none"], H = () => ["auto", "hidden", "clip", "visible", "scroll"], j = () => ["auto", h, t], m = () => [h, t], q = () => ["", O, U], J = () => ["auto", ee, h], G = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], Y = () => ["solid", "dashed", "dotted", "double", "none"], N = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], B = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], l = () => ["", "0", h], oe = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], T = () => [ee, h];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [ie],
      spacing: [O, U],
      blur: ["none", "", F, h],
      brightness: T(),
      borderColor: [e],
      borderRadius: ["none", "", "full", F, h],
      borderSpacing: m(),
      borderWidth: q(),
      contrast: T(),
      grayscale: l(),
      hueRotate: T(),
      invert: l(),
      gap: m(),
      gradientColorStops: [e],
      gradientColorStopPositions: [xt, U],
      inset: j(),
      margin: j(),
      opacity: T(),
      padding: m(),
      saturate: T(),
      scale: T(),
      sepia: l(),
      skew: T(),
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
        columns: [F]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": oe()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": oe()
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
        object: [...G(), h]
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
        overscroll: D()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": D()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": D()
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
        inset: [x]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [x]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [x]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [x]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [x]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [x]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [x]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [x]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [x]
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
        z: ["auto", ae, h]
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
        flex: ["1", "auto", "initial", "none", h]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: l()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: l()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", ae, h]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [ie]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", ae, h]
        }, h]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": J()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": J()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [ie]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [ae, h]
        }, h]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": J()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": J()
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
        justify: ["normal", ...B()]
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
        content: ["normal", ...B(), "baseline"]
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
        "place-content": [...B(), "baseline"]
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
        "space-x": [z]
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
        "space-y": [z]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", h, t]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [h, t, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [h, t, "none", "full", "min", "max", "fit", "prose", {
          screen: [F]
        }, F]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [h, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [h, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [h, t, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [h, t, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", F, U]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", be]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ie]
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
        "line-clamp": ["none", ee, be]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", O, h]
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
        decoration: [...Y(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", O, U]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", O, h]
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
        bg: [...G(), Ct]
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
        bg: ["auto", "cover", "contain", kt]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Pt]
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
        from: [P]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [P]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [P]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [M]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [M]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [M]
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
        border: [n]
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": [n]
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": [n]
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": [n]
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": [n]
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": [n]
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": [n]
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": [n]
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": [n]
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
        border: [...Y(), "hidden"]
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/divide-width
       */
      "divide-x": [{
        "divide-x": [n]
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
        "divide-y": [n]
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
        divide: Y()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [a]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [a]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [a]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [a]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [a]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [a]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [a]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [a]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [a]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [a]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...Y()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [O, h]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [O, U]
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
        ring: q()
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
        "ring-offset": [O, U]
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
        shadow: ["", "inner", "none", F, _t]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [ie]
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
        "mix-blend": [...N(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": N()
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
        brightness: [s]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [u]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", F, h]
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
        saturate: [W]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [E]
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
        "backdrop-brightness": [s]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [u]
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
        "backdrop-opacity": [S]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [W]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [E]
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
        "border-spacing": [i]
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": [i]
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": [i]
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
        duration: T()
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
        delay: T()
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
        rotate: [ae, h]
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
        "skew-x": [re]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [re]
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
        stroke: [O, U, be]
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
}, Et = /* @__PURE__ */ ht(Rt);
function zt(...e) {
  return Et(et(e));
}
const It = "copanel_mobile_desktop_site";
function Lt() {
  try {
    return localStorage.getItem(It) === "1";
  } catch {
    return !1;
  }
}
function $t(e = window.innerWidth) {
  return Lt() || e >= 1024;
}
const Ot = Re(null);
function Wt() {
  return Ee(Ot);
}
function jt() {
  return Wt()?.isWindowed === !0;
}
function Bt({ children: e, className: t, constrained: r = !1 }) {
  const { theme: s } = ze(), a = jt(), o = s === "dark", i = !a && !$t();
  return /* @__PURE__ */ d(
    "div",
    {
      className: zt(
        "flex flex-col transition-colors duration-200",
        a ? "h-full min-h-0" : i ? "min-h-0" : "min-h-screen",
        o ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !a && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
class me extends Error {
  constructor(r, s, a, o) {
    super(s);
    _(this, "code");
    _(this, "status");
    _(this, "details");
    this.code = r, this.status = a, this.details = o;
  }
}
async function Q(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, s = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (s.Authorization = `Bearer ${r}`);
  const a = {
    method: t.method || "GET",
    headers: s,
    signal: t.signal
  };
  t.body !== void 0 && (a.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const o = await fetch(e, a), i = await o.text();
  let n = null;
  try {
    n = i ? JSON.parse(i) : null;
  } catch {
    n = null;
  }
  if (!t.raw && (/^\s*</.test(i) || i && n === null && i.trim() !== "null")) {
    const g = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${o.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${o.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new me("INVALID_RESPONSE", g, o.status);
  }
  if (t.raw)
    return n;
  if (!o.ok) {
    const u = n && typeof n == "object" && n.error ? n.error : { code: `HTTP_${o.status}`, message: typeof n == "string" ? n : n?.detail || o.statusText };
    throw new me(u.code || `HTTP_${o.status}`, u.message || "Request failed", o.status, u.details);
  }
  if (n && typeof n == "object" && "status" in n) {
    if (n.status === "success")
      return n.data !== void 0 ? n.data : n;
    if (n.status === "error" && n.error)
      throw new me(n.error.code, n.error.message, o.status, n.error.details);
  }
  return n;
}
const Be = "copanel-session-expired", Ut = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Ft(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function Vt(e) {
  if (!e) return !1;
  for (const t of Ut)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Gt() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Be));
}
function V() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Dt(e) {
  const t = {};
  e && new Headers(e).forEach((a, o) => {
    t[o] = a;
  });
  const r = V();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function Ue(e, t = {}) {
  const r = Dt(t.headers);
  return fetch(e, { ...t, headers: r }).then((s) => (s.status === 401 && !Vt(Ft(e)) && Gt(), s));
}
async function Ht() {
  if (!V()) return null;
  try {
    const e = await Ue("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const qt = "copanel-platform-sse-degraded", le = 2e3, Jt = 6e4, Yt = 3;
async function Xt(e, t, r) {
  const s = e.getReader(), a = new TextDecoder();
  let o = "", i = "message", n = [];
  const u = () => {
    n.length && r(i, n.join(`
`)), i = "message", n = [];
  };
  try {
    for (; ; ) {
      if (t.aborted) {
        try {
          await s.cancel();
        } catch {
        }
        return;
      }
      const { done: w, value: g } = await s.read();
      if (w) {
        if (o += a.decode(), o) {
          const b = o;
          o = "", b === "" ? u() : b.startsWith("event:") ? i = b.slice(6).trim() : b.startsWith("data:") && n.push(b.slice(5).replace(/^ /, ""));
        }
        u();
        return;
      }
      o += a.decode(g, { stream: !0 });
      const v = o.split(/\r?\n/);
      o = v.pop() ?? "";
      for (const b of v) {
        if (b === "") {
          u();
          continue;
        }
        if (!b.startsWith(":")) {
          if (b.startsWith("event:")) {
            i = b.slice(6).trim();
            continue;
          }
          b.startsWith("data:") && n.push(b.slice(5).replace(/^ /, ""));
        }
      }
    }
  } finally {
    try {
      s.releaseLock();
    } catch {
    }
  }
}
class Zt {
  constructor() {
    _(this, "abort", null);
    _(this, "handlers", /* @__PURE__ */ new Map());
    _(this, "retryDelay", le);
    _(this, "retryTimer", null);
    _(this, "failureCount", 0);
    _(this, "connecting", !1);
    _(this, "streamOpen", !1);
    _(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    _(this, "gaveUp", !1);
  }
  on(t, r) {
    let s = this.handlers.get(t);
    return s || (s = /* @__PURE__ */ new Set(), this.handlers.set(t, s)), s.add(r), this.ensureConnected(), () => {
      s.delete(r), s.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, r) {
    const s = this.handlers.get(t);
    s && s.forEach((a) => {
      try {
        a(r);
      } catch (o) {
        console.error("event handler failed", t, o);
      }
    });
  }
  async buildUrl() {
    if (!V()) return null;
    const t = await Ht();
    return t ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: t
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || V() && (this.connecting = !0, this.buildUrl().then((t) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!t) {
          if (!V()) {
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
      const s = await fetch(t, {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        credentials: "include",
        cache: "no-store",
        signal: r.signal
      });
      if (s.status === 401) {
        this.streamOpen = !1, this.abort = null, await this.handleStreamUnauthorized();
        return;
      }
      if (!s.ok || !s.body) {
        if (this.streamOpen = !1, this.abort = null, this.failureCount += 1, this.shouldGiveUp()) {
          this.stopForDegraded();
          return;
        }
        this.scheduleRetry();
        return;
      }
      if (this.failureCount = 0, this.retryDelay = le, await Xt(s.body, r.signal, (a, o) => {
        this.onStreamMessage(), (a === "jobs" || a === "notifications") && this.parseAndEmit(a, o);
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
    if (!V()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await Ue("/api/auth/me")).status === 401 || !V()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Yt;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = le;
  }
  parseAndEmit(t, r) {
    try {
      const s = JSON.parse(r);
      this.emit(t, s.payload || s);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const t = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Jt), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = le);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(qt));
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
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = le, this.handlers.size > 0 && V() && this.ensureConnected());
  }
}
const ue = new Zt();
function Qt(e) {
  ue.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Qt();
});
typeof window < "u" && window.addEventListener(Be, () => {
  ue.stop();
});
function Fe(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (s) => {
      const a = typeof s == "function" ? s(t) : s;
      if (!a || Object.keys(a).length === 0) return;
      let o = !1;
      for (const i of Object.keys(a))
        if (t[i] !== a[i]) {
          o = !0;
          break;
        }
      o && (t = { ...t, ...a }, r.forEach((i) => i()));
    },
    subscribe: (s) => (r.add(s), () => r.delete(s))
  };
}
const Ve = Fe({ jobs: {}, order: [], lastFetch: 0 });
function Kt() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Me(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function K(e, t, r) {
  if (!e || typeof e != "object") return;
  const s = Me(e[t], r);
  if (s) return s;
  const a = Me(e[`${t}_i18n`], r);
  if (a) return a;
  const o = e[`${t}_${r}`];
  if (typeof o == "string" && o) return o;
  const i = e[`${t}_en`];
  if (typeof i == "string" && i) return i;
  const n = e[`${t}_vi`];
  if (typeof n == "string" && n) return n;
}
function er(e) {
  const t = Kt(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: K(e, "title", t) || K(r, "title", t) || e?.title || "",
    message: K(e, "message", t) || K(r, "message", t) || e?.message,
    error: K(e, "error", t) || K(r, "error", t) || e?.error || null
  };
}
function Te(e) {
  const t = er(e);
  Ve.setState((r) => {
    const s = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let a = r.order;
    return a.includes(t.id) || (a = [t.id, ...a].slice(0, 200)), { jobs: s, order: a };
  });
}
ue.on("jobs", (e) => {
  if (e?.job) {
    Te(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = Ve.getState().jobs[e.job_id];
    t && Te({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const ge = Fe({ inbox: [], unread: 0, toasts: [] }), tr = 6e3;
function rr() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function Ae(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function de(e, t, r) {
  if (!e || typeof e != "object") return;
  const s = Ae(e[t], r);
  if (s) return s;
  const a = Ae(e[`${t}_i18n`], r);
  if (a) return a;
  const o = e[`${t}_${r}`];
  if (typeof o == "string" && o) return o;
  const i = e[`${t}_en`];
  if (typeof i == "string" && i) return i;
  const n = e[`${t}_vi`];
  if (typeof n == "string" && n) return n;
}
function sr(e) {
  const t = rr(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, s = de(e, "title", t) || de(r, "title", t) || e?.title || "", a = de(e, "body", t) || de(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: s,
    body: a
  };
}
function or(e) {
  ge.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    ge.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, tr);
}
ue.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = sr(e.notification);
    or({ ...t, ephemeral: !0 }), ge.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
function cr() {
  const { theme: e, language: t } = ze(), r = e === "dark", [s, a] = k(null), [o, i] = k(null), [n, u] = k(null), [w, g] = k(null), [v, b] = k(!1), [M, P] = k("0.0.0.0"), [x, y] = k(8085), [S, C] = k(445), [W, R] = k("/"), [E, re] = k("copanel"), [z, se] = k(!1), [D, H] = k(!1), [j, m] = k(!1), [q, J] = k(null), [G, Y] = k(!0), [N, B] = k(""), l = {
    en: {
      title: "WebDAV & SMB",
      desc: "Share files over WebDAV and SMB. Login with the same username/password as the panel root (superadmin) account.",
      settings: "Settings",
      status: "Status",
      bindAddress: "Bind address",
      webdavPort: "WebDAV port",
      smbPort: "SMB port",
      sharePath: "Share folder",
      shareName: "Share name",
      webdavRootMount: "WebDAV root mount (IP:port only)",
      webdavRootMountHint: "Serve files at http://IP:port/ — no /share-name/ in URL. SMB still uses share name below.",
      enableWebdav: "Enable WebDAV",
      enableSmb: "Enable SMB",
      save: "Save & apply",
      saving: "Saving...",
      webdavUrl: "WebDAV URL",
      smbPath: "SMB path (Windows)",
      loginUser: "Login user",
      loginHint: "Password = same as panel root user password",
      running: "Running",
      stopped: "Stopped",
      enabled: "Enabled",
      disabled: "Disabled",
      start: "Start",
      stop: "Stop",
      restart: "Restart",
      applySmb: "Apply SMB config",
      syncPassword: "Sync SMB password",
      serverIps: "Server IPs",
      deps: "Dependencies",
      sambaOk: "Samba installed",
      sambaMissing: "Samba not installed (apt install samba)",
      wsgidavOk: "wsgidav ready",
      wsgidavMissing: "wsgidav missing (pip install wsgidav)",
      linuxOnly: "SMB requires Linux production host",
      saved: "Configuration saved.",
      copy: "Copy",
      smbPassword: "Panel password (for SMB sync)",
      smbPasswordHint: "Required once if the server has no stored admin password file. Must match your CoPanel login password.",
      smbPasswordRequired: "Enter your panel superadmin password to enable or sync SMB.",
      backendTooOld: "Backend module is too old to save root mount (need webdav >= 1.0.6). Upgrade from AppStore or copy backend via SSH, then restart copanel.",
      moduleVersion: "Module version"
    },
    vi: {
      title: "WebDAV & SMB",
      desc: "Chia sẻ file qua WebDAV và SMB. Đăng nhập bằng cùng tài khoản root (superadmin) của panel.",
      settings: "Cấu hình",
      status: "Trạng thái",
      bindAddress: "Địa chỉ lắng nghe",
      webdavPort: "Cổng WebDAV",
      smbPort: "Cổng SMB",
      sharePath: "Thư mục chia sẻ",
      shareName: "Tên share",
      webdavRootMount: "WebDAV mount tại root (chỉ IP:port)",
      webdavRootMountHint: "Truy cập http://IP:port/ — không cần /tên-share/. SMB vẫn dùng tên share bên dưới.",
      enableWebdav: "Bật WebDAV",
      enableSmb: "Bật SMB",
      save: "Lưu & áp dụng",
      saving: "Đang lưu...",
      webdavUrl: "URL WebDAV",
      smbPath: "Đường dẫn SMB (Windows)",
      loginUser: "Tài khoản đăng nhập",
      loginHint: "Mật khẩu = mật khẩu user root của panel",
      running: "Đang chạy",
      stopped: "Đã dừng",
      enabled: "Đã bật",
      disabled: "Đã tắt",
      start: "Khởi động",
      stop: "Dừng",
      restart: "Khởi động lại",
      applySmb: "Áp dụng cấu hình SMB",
      syncPassword: "Đồng bộ mật khẩu SMB",
      serverIps: "IP máy chủ",
      deps: "Phụ thuộc",
      sambaOk: "Đã cài Samba",
      sambaMissing: "Chưa cài Samba (apt install samba)",
      wsgidavOk: "wsgidav sẵn sàng",
      wsgidavMissing: "Thiếu wsgidav (pip install wsgidav)",
      linuxOnly: "SMB cần máy chủ Linux production",
      saved: "Đã lưu cấu hình.",
      copy: "Sao chép",
      smbPassword: "Mật khẩu panel (đồng bộ SMB)",
      smbPasswordHint: "Nhập một lần nếu server chưa có file mật khẩu admin. Phải trùng mật khẩu đăng nhập CoPanel.",
      smbPasswordRequired: "Nhập mật khẩu superadmin panel để bật hoặc đồng bộ SMB.",
      backendTooOld: "Backend module quá cũ, không lưu được root mount (cần webdav >= 1.0.6). Nâng cấp AppStore hoặc copy backend qua SSH, rồi restart copanel.",
      moduleVersion: "Phiên bản module"
    }
  }[t], oe = (c) => c.split(".").map((A) => parseInt(A, 10) || 0), T = (c, A) => {
    const Ce = oe(c), Ne = oe(A);
    for (let Z = 0; Z < 3; Z += 1) {
      if ((Ce[Z] || 0) < (Ne[Z] || 0)) return !0;
      if ((Ce[Z] || 0) > (Ne[Z] || 0)) return !1;
    }
    return !1;
  }, ne = Je(async () => {
    const [c, A] = await Promise.all([
      Q("/api/webdav/config"),
      Q("/api/webdav/status")
    ]);
    a(c), i(A), P(c.bind_address), y(c.webdav_port), C(c.smb_port), R(c.share_path), re(c.share_name), se(!!c.webdav_root_mount), H(c.webdav_enabled), m(c.smb_enabled), J(c.module_version || null), Y(c.supports_root_mount !== !1 && !T(c.module_version || "0.0.0", "1.0.6"));
  }, []);
  Ye(() => {
    ne().catch((c) => u(c.message || "Failed to load"));
  }, [ne]);
  const Ge = async () => {
    if (!G && z) {
      u(l.backendTooOld);
      return;
    }
    if (j && !s?.admin_password_file_present && !N.trim()) {
      u(l.smbPasswordRequired);
      return;
    }
    b(!0), u(null), g(null);
    try {
      const c = {
        bind_address: M,
        webdav_port: x,
        smb_port: S,
        share_path: W,
        share_name: E,
        webdav_root_mount: z,
        webdav_enabled: D,
        smb_enabled: j
      };
      N.trim() && (c.smb_password = N), await Q("/api/webdav/config", { method: "PUT", body: c }), g(l.saved), B(""), await ne(), z && !G && u(l.backendTooOld);
    } catch (c) {
      u(c.message || "Save failed");
    } finally {
      b(!1);
    }
  }, pe = async (c) => {
    b(!0), u(null);
    try {
      await Q(`/api/webdav/webdav/${c}`, { method: "POST" }), await ne();
    } catch (A) {
      u(A.message || "Action failed");
    } finally {
      b(!1);
    }
  }, ve = async (c) => {
    if (c === "apply" && !s?.admin_password_file_present && !N.trim()) {
      u(l.smbPasswordRequired);
      return;
    }
    b(!0), u(null);
    try {
      const A = N.trim() ? { password: N } : {};
      await Q(`/api/webdav/smb/${c}`, { method: "POST", body: A }), N.trim() && B(""), await ne();
    } catch (A) {
      u(A.message || "Action failed");
    } finally {
      b(!1);
    }
  }, De = async () => {
    if (!s?.admin_password_file_present && !N.trim()) {
      u(l.smbPasswordRequired);
      return;
    }
    b(!0), u(null);
    try {
      const c = N.trim() ? { password: N } : {};
      await Q("/api/webdav/smb/sync-password", { method: "POST", body: c }), B(""), g(t === "vi" ? "Đã đồng bộ mật khẩu SMB." : "SMB password synced.");
    } catch (c) {
      u(c.message || "Sync failed");
    } finally {
      b(!1);
    }
  }, we = (c) => {
    navigator.clipboard.writeText(c).catch(() => {
    }), g(t === "vi" ? "Đã sao chép." : "Copied.");
  }, ce = `${r ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"} border rounded-xl p-5`, X = `w-full px-3 py-2 rounded-lg border text-sm ${r ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-300"}`, I = `block text-xs font-medium mb-1 ${r ? "text-slate-400" : "text-slate-500"}`, L = (c = !1) => `px-3 py-1.5 rounded-lg text-sm font-medium disabled:opacity-50 ${c ? "bg-blue-600 text-white hover:bg-blue-700" : r ? "bg-slate-800 text-slate-200 hover:bg-slate-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`, xe = (c) => `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${c ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`;
  if (!s || !o)
    return /* @__PURE__ */ d("div", { className: `p-6 ${r ? "text-slate-300" : "text-slate-600"}`, children: /* @__PURE__ */ d($.Loader2, { className: "w-6 h-6 animate-spin" }) });
  const he = s.local_ips[0] || "YOUR_SERVER_IP", Se = z ? `http://${he}:${x}/` : `http://${he}:${x}/${E}/`, ke = `\\\\${he}\\${E}`;
  return /* @__PURE__ */ d(Bt, { constrained: !0, children: /* @__PURE__ */ p("div", { className: `p-4 md:p-6 space-y-6 ${r ? "text-slate-100" : "text-slate-900"}`, children: [
    /* @__PURE__ */ p("div", { children: [
      /* @__PURE__ */ p("h1", { className: "text-2xl font-bold flex items-center gap-2", children: [
        /* @__PURE__ */ d($.FolderSync, { className: "w-7 h-7 text-blue-500" }),
        l.title
      ] }),
      /* @__PURE__ */ d("p", { className: `mt-1 text-sm ${r ? "text-slate-400" : "text-slate-500"}`, children: l.desc })
    ] }),
    n && /* @__PURE__ */ d("div", { className: "rounded-lg border border-red-300 bg-red-50 dark:bg-red-500/10 dark:border-red-500/30 px-4 py-3 text-sm text-red-700 dark:text-red-300", children: n }),
    w && /* @__PURE__ */ d("div", { className: "rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 dark:border-emerald-500/30 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300", children: w }),
    !G && /* @__PURE__ */ p("div", { className: "rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-500/10 dark:border-amber-500/30 px-4 py-3 text-sm text-amber-800 dark:text-amber-200", children: [
      l.backendTooOld,
      q ? ` (${l.moduleVersion}: ${q})` : ""
    ] }),
    /* @__PURE__ */ p("div", { className: "grid lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ p("div", { className: ce, children: [
        /* @__PURE__ */ p("h2", { className: "font-semibold mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ d($.Settings, { className: "w-4 h-4" }),
          l.settings
        ] }),
        /* @__PURE__ */ p("div", { className: "space-y-3", children: [
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ d("label", { className: I, children: l.bindAddress }),
            /* @__PURE__ */ d("input", { className: X, value: M, onChange: (c) => P(c.target.value) })
          ] }),
          /* @__PURE__ */ p("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ p("div", { children: [
              /* @__PURE__ */ d("label", { className: I, children: l.webdavPort }),
              /* @__PURE__ */ d(
                "input",
                {
                  className: X,
                  type: "number",
                  value: x,
                  onChange: (c) => y(Number(c.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ p("div", { children: [
              /* @__PURE__ */ d("label", { className: I, children: l.smbPort }),
              /* @__PURE__ */ d(
                "input",
                {
                  className: X,
                  type: "number",
                  value: S,
                  onChange: (c) => C(Number(c.target.value))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ d("label", { className: I, children: l.sharePath }),
            /* @__PURE__ */ d("input", { className: X, value: W, onChange: (c) => R(c.target.value) })
          ] }),
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ d("label", { className: I, children: l.shareName }),
            /* @__PURE__ */ d("input", { className: X, value: E, onChange: (c) => re(c.target.value) })
          ] }),
          /* @__PURE__ */ p("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
            /* @__PURE__ */ d(
              "input",
              {
                type: "checkbox",
                checked: z,
                disabled: !G,
                onChange: (c) => se(c.target.checked)
              }
            ),
            l.webdavRootMount
          ] }),
          z && /* @__PURE__ */ d("p", { className: `text-xs -mt-1 ${r ? "text-slate-400" : "text-slate-500"}`, children: l.webdavRootMountHint }),
          /* @__PURE__ */ p("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
            /* @__PURE__ */ d("input", { type: "checkbox", checked: D, onChange: (c) => H(c.target.checked) }),
            l.enableWebdav
          ] }),
          /* @__PURE__ */ p("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
            /* @__PURE__ */ d("input", { type: "checkbox", checked: j, onChange: (c) => m(c.target.checked) }),
            l.enableSmb
          ] }),
          (j || !s.admin_password_file_present) && /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ d("label", { className: I, children: l.smbPassword }),
            /* @__PURE__ */ d(
              "input",
              {
                className: X,
                type: "password",
                value: N,
                onChange: (c) => B(c.target.value),
                autoComplete: "current-password",
                placeholder: s.admin_username
              }
            ),
            /* @__PURE__ */ d("p", { className: `mt-1 text-xs ${r ? "text-slate-400" : "text-slate-500"}`, children: l.smbPasswordHint })
          ] }),
          /* @__PURE__ */ d("button", { className: L(!0), disabled: v, onClick: Ge, children: v ? l.saving : l.save })
        ] })
      ] }),
      /* @__PURE__ */ p("div", { className: ce, children: [
        /* @__PURE__ */ p("h2", { className: "font-semibold mb-4 flex items-center gap-2", children: [
          /* @__PURE__ */ d($.Activity, { className: "w-4 h-4" }),
          l.status
        ] }),
        /* @__PURE__ */ p("div", { className: "space-y-4 text-sm", children: [
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ p("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ d("span", { className: "font-medium", children: "WebDAV" }),
              /* @__PURE__ */ d("span", { className: xe(o.webdav.running), children: o.webdav.running ? l.running : l.stopped })
            ] }),
            /* @__PURE__ */ d("div", { className: `text-xs mb-2 ${r ? "text-slate-400" : "text-slate-500"}`, children: o.webdav.enabled ? l.enabled : l.disabled }),
            /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-2", children: [
              /* @__PURE__ */ d("button", { className: L(), disabled: v, onClick: () => pe("start"), children: l.start }),
              /* @__PURE__ */ d("button", { className: L(), disabled: v, onClick: () => pe("stop"), children: l.stop }),
              /* @__PURE__ */ d("button", { className: L(), disabled: v, onClick: () => pe("restart"), children: l.restart })
            ] })
          ] }),
          /* @__PURE__ */ p("div", { className: "border-t pt-4 border-slate-700/30", children: [
            /* @__PURE__ */ p("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ d("span", { className: "font-medium", children: "SMB" }),
              /* @__PURE__ */ d("span", { className: xe(!!o.smb.running), children: o.smb.running ? l.running : l.stopped })
            ] }),
            /* @__PURE__ */ p("div", { className: `text-xs mb-2 ${r ? "text-slate-400" : "text-slate-500"}`, children: [
              o.smb.enabled ? l.enabled : l.disabled,
              !s.is_linux && ` — ${l.linuxOnly}`
            ] }),
            /* @__PURE__ */ p("div", { className: "flex flex-wrap gap-2", children: [
              /* @__PURE__ */ d("button", { className: L(), disabled: v, onClick: () => ve("apply"), children: l.applySmb }),
              /* @__PURE__ */ d("button", { className: L(), disabled: v, onClick: () => ve("restart"), children: l.restart }),
              /* @__PURE__ */ d("button", { className: L(), disabled: v, onClick: De, children: l.syncPassword })
            ] })
          ] }),
          /* @__PURE__ */ p("div", { className: "border-t pt-4 border-slate-700/30 space-y-2", children: [
            /* @__PURE__ */ p("div", { children: [
              /* @__PURE__ */ d("span", { className: I, children: l.loginUser }),
              /* @__PURE__ */ d("code", { className: "text-sm font-mono", children: o.admin_username })
            ] }),
            /* @__PURE__ */ d("p", { className: `text-xs ${r ? "text-slate-400" : "text-slate-500"}`, children: l.loginHint })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: ce, children: [
      /* @__PURE__ */ d("h2", { className: "font-semibold mb-3", children: l.serverIps }),
      /* @__PURE__ */ d("div", { className: "flex flex-wrap gap-2 mb-4", children: s.local_ips.map((c) => /* @__PURE__ */ d("span", { className: "px-2 py-1 rounded bg-blue-500/10 text-blue-600 dark:text-blue-300 text-sm font-mono", children: c }, c)) }),
      /* @__PURE__ */ p("div", { className: "grid md:grid-cols-2 gap-4 text-sm", children: [
        /* @__PURE__ */ p("div", { children: [
          /* @__PURE__ */ d("span", { className: I, children: l.webdavUrl }),
          /* @__PURE__ */ p("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ d("code", { className: "flex-1 text-xs font-mono break-all p-2 rounded bg-slate-500/10", children: Se }),
            /* @__PURE__ */ d("button", { className: L(), onClick: () => we(Se), children: l.copy })
          ] })
        ] }),
        /* @__PURE__ */ p("div", { children: [
          /* @__PURE__ */ d("span", { className: I, children: l.smbPath }),
          /* @__PURE__ */ p("div", { className: "flex gap-2 items-center", children: [
            /* @__PURE__ */ d("code", { className: "flex-1 text-xs font-mono break-all p-2 rounded bg-slate-500/10", children: ke }),
            /* @__PURE__ */ d("button", { className: L(), onClick: () => we(ke), children: l.copy })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ p("div", { className: ce, children: [
      /* @__PURE__ */ d("h2", { className: "font-semibold mb-3", children: l.deps }),
      /* @__PURE__ */ p("ul", { className: "space-y-2 text-sm", children: [
        /* @__PURE__ */ p("li", { className: "flex items-center gap-2", children: [
          s.wsgidav_available ? /* @__PURE__ */ d($.CheckCircle, { className: "w-4 h-4 text-emerald-500" }) : /* @__PURE__ */ d($.AlertCircle, { className: "w-4 h-4 text-amber-500" }),
          s.wsgidav_available ? l.wsgidavOk : l.wsgidavMissing
        ] }),
        /* @__PURE__ */ p("li", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ d($.Info, { className: "w-4 h-4 text-blue-500" }),
          l.moduleVersion,
          ": ",
          /* @__PURE__ */ d("code", { className: "font-mono", children: q || "unknown" })
        ] }),
        /* @__PURE__ */ p("li", { className: "flex items-center gap-2", children: [
          s.samba_installed ? /* @__PURE__ */ d($.CheckCircle, { className: "w-4 h-4 text-emerald-500" }) : /* @__PURE__ */ d($.AlertCircle, { className: "w-4 h-4 text-amber-500" }),
          s.samba_installed ? l.sambaOk : l.sambaMissing
        ] })
      ] })
    ] })
  ] }) });
}
export {
  cr as default
};
