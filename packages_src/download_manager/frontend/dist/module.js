var to = Object.defineProperty;
var oo = (e, o, r) => o in e ? to(e, o, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[o] = r;
var W = (e, o, r) => oo(e, typeof o != "symbol" ? o + "" : o, r);
import { jsx as a, jsxs as c, Fragment as Ye } from "/assets/react-vendor.js";
import { createContext as wt, useContext as vt, useState as m, useEffect as ue, useRef as kt, useLayoutEffect as ro, useMemo as no, useCallback as ht } from "/assets/react-vendor.js";
import { useOutletContext as ao } from "/assets/router-vendor.js";
import * as T from "/assets/lucide-vendor.js";
import { createPortal as lo } from "/assets/react-dom-vendor.js";
const so = wt(null);
function io() {
  return vt(so);
}
const co = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Qe() {
  const e = io(), o = ao();
  return e || (o?.theme ? {
    theme: o.theme,
    setTheme: o.setTheme ?? (() => {
    }),
    language: o.language ?? "en",
    setLanguage: o.setLanguage ?? (() => {
    })
  } : co);
}
function Nt(e) {
  var o, r, t = "";
  if (typeof e == "string" || typeof e == "number") t += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var d = e.length;
    for (o = 0; o < d; o++) e[o] && (r = Nt(e[o])) && (t && (t += " "), t += r);
  } else for (r in e) e[r] && (t && (t += " "), t += r);
  return t;
}
function uo() {
  for (var e, o, r = 0, t = "", d = arguments.length; r < d; r++) (e = arguments[r]) && (o = Nt(e)) && (t && (t += " "), t += o);
  return t;
}
const Ze = "-", po = (e) => {
  const o = mo(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: t
  } = e;
  return {
    getClassGroupId: (u) => {
      const i = u.split(Ze);
      return i[0] === "" && i.length !== 1 && i.shift(), Ct(i, o) || ho(u);
    },
    getConflictingClassGroupIds: (u, i) => {
      const h = r[u] || [];
      return i && t[u] ? [...h, ...t[u]] : h;
    }
  };
}, Ct = (e, o) => {
  if (e.length === 0)
    return o.classGroupId;
  const r = e[0], t = o.nextPart.get(r), d = t ? Ct(e.slice(1), t) : void 0;
  if (d)
    return d;
  if (o.validators.length === 0)
    return;
  const l = e.join(Ze);
  return o.validators.find(({
    validator: u
  }) => u(l))?.classGroupId;
}, mt = /^\[(.+)\]$/, ho = (e) => {
  if (mt.test(e)) {
    const o = mt.exec(e)[1], r = o?.substring(0, o.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, mo = (e) => {
  const {
    theme: o,
    prefix: r
  } = e, t = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return bo(Object.entries(e.classGroups), r).forEach(([l, u]) => {
    Ke(u, t, l, o);
  }), t;
}, Ke = (e, o, r, t) => {
  e.forEach((d) => {
    if (typeof d == "string") {
      const l = d === "" ? o : gt(o, d);
      l.classGroupId = r;
      return;
    }
    if (typeof d == "function") {
      if (go(d)) {
        Ke(d(t), o, r, t);
        return;
      }
      o.validators.push({
        validator: d,
        classGroupId: r
      });
      return;
    }
    Object.entries(d).forEach(([l, u]) => {
      Ke(u, gt(o, l), r, t);
    });
  });
}, gt = (e, o) => {
  let r = e;
  return o.split(Ze).forEach((t) => {
    r.nextPart.has(t) || r.nextPart.set(t, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(t);
  }), r;
}, go = (e) => e.isThemeGetter, bo = (e, o) => o ? e.map(([r, t]) => {
  const d = t.map((l) => typeof l == "string" ? o + l : typeof l == "object" ? Object.fromEntries(Object.entries(l).map(([u, i]) => [o + u, i])) : l);
  return [r, d];
}) : e, fo = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let o = 0, r = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  const d = (l, u) => {
    r.set(l, u), o++, o > e && (o = 0, t = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(l) {
      let u = r.get(l);
      if (u !== void 0)
        return u;
      if ((u = t.get(l)) !== void 0)
        return d(l, u), u;
    },
    set(l, u) {
      r.has(l) ? r.set(l, u) : d(l, u);
    }
  };
}, _t = "!", yo = (e) => {
  const {
    separator: o,
    experimentalParseClassName: r
  } = e, t = o.length === 1, d = o[0], l = o.length, u = (i) => {
    const h = [];
    let b = 0, v = 0, x;
    for (let N = 0; N < i.length; N++) {
      let $ = i[N];
      if (b === 0) {
        if ($ === d && (t || i.slice(N, N + l) === o)) {
          h.push(i.slice(v, N)), v = N + l;
          continue;
        }
        if ($ === "/") {
          x = N;
          continue;
        }
      }
      $ === "[" ? b++ : $ === "]" && b--;
    }
    const f = h.length === 0 ? i : i.substring(v), E = f.startsWith(_t), U = E ? f.substring(1) : f, A = x && x > v ? x - v : void 0;
    return {
      modifiers: h,
      hasImportantModifier: E,
      baseClassName: U,
      maybePostfixModifierPosition: A
    };
  };
  return r ? (i) => r({
    className: i,
    parseClassName: u
  }) : u;
}, xo = (e) => {
  if (e.length <= 1)
    return e;
  const o = [];
  let r = [];
  return e.forEach((t) => {
    t[0] === "[" ? (o.push(...r.sort(), t), r = []) : r.push(t);
  }), o.push(...r.sort()), o;
}, wo = (e) => ({
  cache: fo(e.cacheSize),
  parseClassName: yo(e),
  ...po(e)
}), vo = /\s+/, ko = (e, o) => {
  const {
    parseClassName: r,
    getClassGroupId: t,
    getConflictingClassGroupIds: d
  } = o, l = [], u = e.trim().split(vo);
  let i = "";
  for (let h = u.length - 1; h >= 0; h -= 1) {
    const b = u[h], {
      modifiers: v,
      hasImportantModifier: x,
      baseClassName: f,
      maybePostfixModifierPosition: E
    } = r(b);
    let U = !!E, A = t(U ? f.substring(0, E) : f);
    if (!A) {
      if (!U) {
        i = b + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (A = t(f), !A) {
        i = b + (i.length > 0 ? " " + i : i);
        continue;
      }
      U = !1;
    }
    const N = xo(v).join(":"), $ = x ? N + _t : N, g = $ + A;
    if (l.includes(g))
      continue;
    l.push(g);
    const q = d(A, U);
    for (let z = 0; z < q.length; ++z) {
      const O = q[z];
      l.push($ + O);
    }
    i = b + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function No() {
  let e = 0, o, r, t = "";
  for (; e < arguments.length; )
    (o = arguments[e++]) && (r = St(o)) && (t && (t += " "), t += r);
  return t;
}
const St = (e) => {
  if (typeof e == "string")
    return e;
  let o, r = "";
  for (let t = 0; t < e.length; t++)
    e[t] && (o = St(e[t])) && (r && (r += " "), r += o);
  return r;
};
function Co(e, ...o) {
  let r, t, d, l = u;
  function u(h) {
    const b = o.reduce((v, x) => x(v), e());
    return r = wo(b), t = r.cache.get, d = r.cache.set, l = i, i(h);
  }
  function i(h) {
    const b = t(h);
    if (b)
      return b;
    const v = ko(h, r);
    return d(h, v), v;
  }
  return function() {
    return l(No.apply(null, arguments));
  };
}
const _ = (e) => {
  const o = (r) => r[e] || [];
  return o.isThemeGetter = !0, o;
}, Tt = /^\[(?:([a-z-]+):)?(.+)\]$/i, _o = /^\d+\/\d+$/, So = /* @__PURE__ */ new Set(["px", "full", "screen"]), To = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ao = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, $o = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Po = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Mo = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Z = (e) => fe(e) || So.has(e) || _o.test(e), ne = (e) => ye(e, "length", Oo), fe = (e) => !!e && !Number.isNaN(Number(e)), Be = (e) => ye(e, "number", fe), Ce = (e) => !!e && Number.isInteger(Number(e)), Io = (e) => e.endsWith("%") && fe(e.slice(0, -1)), p = (e) => Tt.test(e), ae = (e) => To.test(e), Ro = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Eo = (e) => ye(e, Ro, At), Do = (e) => ye(e, "position", At), Lo = /* @__PURE__ */ new Set(["image", "url"]), Uo = (e) => ye(e, Lo, jo), zo = (e) => ye(e, "", Fo), _e = () => !0, ye = (e, o, r) => {
  const t = Tt.exec(e);
  return t ? t[1] ? typeof o == "string" ? t[1] === o : o.has(t[1]) : r(t[2]) : !1;
}, Oo = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Ao.test(e) && !$o.test(e)
), At = () => !1, Fo = (e) => Po.test(e), jo = (e) => Mo.test(e), Go = () => {
  const e = _("colors"), o = _("spacing"), r = _("blur"), t = _("brightness"), d = _("borderColor"), l = _("borderRadius"), u = _("borderSpacing"), i = _("borderWidth"), h = _("contrast"), b = _("grayscale"), v = _("hueRotate"), x = _("invert"), f = _("gap"), E = _("gradientColorStops"), U = _("gradientColorStopPositions"), A = _("inset"), N = _("margin"), $ = _("opacity"), g = _("padding"), q = _("saturate"), z = _("scale"), O = _("sepia"), xe = _("skew"), F = _("space"), pe = _("translate"), S = () => ["auto", "contain", "none"], se = () => ["auto", "hidden", "clip", "visible", "scroll"], V = () => ["auto", p, o], w = () => [p, o], Y = () => ["", Z, ne], J = () => ["auto", fe, p], ie = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], de = () => ["solid", "dashed", "dotted", "double", "none"], we = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], he = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], ee = () => ["", "0", p], Ae = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], y = () => [fe, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [_e],
      spacing: [Z, ne],
      blur: ["none", "", ae, p],
      brightness: y(),
      borderColor: [e],
      borderRadius: ["none", "", "full", ae, p],
      borderSpacing: w(),
      borderWidth: Y(),
      contrast: y(),
      grayscale: ee(),
      hueRotate: y(),
      invert: ee(),
      gap: w(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Io, ne],
      inset: V(),
      margin: V(),
      opacity: y(),
      padding: w(),
      saturate: y(),
      scale: y(),
      sepia: ee(),
      skew: y(),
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
        columns: [ae]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Ae()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Ae()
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
        object: [...ie(), p]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: se()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": se()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": se()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: S()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": S()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": S()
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
        inset: [A]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [A]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [A]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [A]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [A]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [A]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [A]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [A]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [A]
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
        z: ["auto", Ce, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: V()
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
        order: ["first", "last", "none", Ce, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [_e]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", Ce, p]
        }, p]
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
        "grid-rows": [_e]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [Ce, p]
        }, p]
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
        justify: ["normal", ...he()]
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
        content: ["normal", ...he(), "baseline"]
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
        "place-content": [...he(), "baseline"]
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
        p: [g]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [g]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [g]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [g]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [g]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [g]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [g]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [g]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [g]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [N]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [N]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [N]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [N]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [N]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [N]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [N]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [N]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [N]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [F]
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
        "space-y": [F]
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
        w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", p, o]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [p, o, "min", "max", "fit"]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [p, o, "none", "full", "min", "max", "fit", "prose", {
          screen: [ae]
        }, ae]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: [p, o, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": [p, o, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": [p, o, "min", "max", "fit", "svh", "lvh", "dvh"]
      }],
      /**
       * Size
       * @see https://tailwindcss.com/docs/size
       */
      size: [{
        size: [p, o, "auto", "min", "max", "fit"]
      }],
      // Typography
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", ae, ne]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Be]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [_e]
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
        "line-clamp": ["none", fe, Be]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", Z, p]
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
        "placeholder-opacity": [$]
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
        "text-opacity": [$]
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
        decoration: [...de(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", Z, ne]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", Z, p]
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
        "bg-opacity": [$]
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
        bg: [...ie(), Do]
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
        bg: ["auto", "cover", "contain", Eo]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Uo]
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
        "border-opacity": [$]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...de(), "hidden"]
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
        "divide-opacity": [$]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: de()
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
        outline: ["", ...de()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Z, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [Z, ne]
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
        ring: Y()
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
        "ring-opacity": [$]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [Z, ne]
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
        shadow: ["", "inner", "none", ae, zo]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [_e]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [$]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...we(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": we()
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
        "drop-shadow": ["", "none", ae, p]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [b]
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
        invert: [x]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [q]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: [O]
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
        "backdrop-grayscale": [b]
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
        "backdrop-invert": [x]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [$]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [q]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": [O]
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
        duration: y()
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
        delay: y()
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
        rotate: [Ce, p]
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": [pe]
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": [pe]
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": [xe]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [xe]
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
        stroke: [Z, ne, Be]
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
}, Bo = /* @__PURE__ */ Co(Go);
function X(...e) {
  return Bo(uo(e));
}
const Wo = "copanel_mobile_desktop_site";
function Ho() {
  try {
    return localStorage.getItem(Wo) === "1";
  } catch {
    return !1;
  }
}
function Xe(e = window.innerWidth) {
  return Ho() || e >= 1024;
}
const Vo = wt(null);
function $t() {
  return vt(Vo);
}
function Pt() {
  return $t()?.isWindowed === !0;
}
function Yo({ children: e, className: o, constrained: r = !1 }) {
  const { theme: t } = Qe(), d = Pt(), l = t === "dark", u = !d && !Xe();
  return /* @__PURE__ */ a(
    "div",
    {
      className: X(
        "flex flex-col transition-colors duration-200",
        d ? "h-full min-h-0" : u ? "min-h-0" : "min-h-screen",
        l ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !d && r && "mx-auto max-w-7xl",
        o
      ),
      children: e
    }
  );
}
function Ko({
  isDark: e,
  sidebar: o,
  children: r,
  mobileTitle: t,
  className: d
}) {
  const l = Pt(), [u, i] = m(!1), [h, b] = m(() => Xe());
  ue(() => {
    const f = () => b(Xe());
    return window.addEventListener("resize", f), () => window.removeEventListener("resize", f);
  }, []);
  const v = !l && !h;
  ue(() => {
    h && i(!1);
  }, [h]);
  const x = () => i(!1);
  return v ? /* @__PURE__ */ c("div", { className: X("relative flex h-full min-h-0 flex-1 flex-col overflow-hidden", d), children: [
    /* @__PURE__ */ c(
      "div",
      {
        className: X(
          "flex shrink-0 items-center gap-2 border-b px-3 py-2.5",
          e ? "border-slate-800 bg-slate-950/90" : "border-slate-200 bg-white"
        ),
        children: [
          /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              onClick: () => i(!0),
              className: X(
                "inline-flex items-center justify-center rounded-lg p-2",
                e ? "text-slate-200 hover:bg-slate-800" : "text-slate-700 hover:bg-slate-100"
              ),
              "aria-label": "Open module menu",
              children: /* @__PURE__ */ a(T.PanelLeft, { className: "h-5 w-5" })
            }
          ),
          t ? /* @__PURE__ */ a("span", { className: X("truncate text-sm font-semibold", e ? "text-slate-100" : "text-slate-900"), children: t }) : null
        ]
      }
    ),
    u ? /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: "fixed inset-0 z-[60] bg-black/45",
        "aria-label": "Close module menu",
        onClick: x
      }
    ) : null,
    /* @__PURE__ */ a(
      "div",
      {
        className: X(
          "fixed inset-y-0 left-0 z-[61] flex max-w-[min(85vw,280px)] transform shadow-xl transition-transform duration-200 ease-out",
          u ? "translate-x-0" : "-translate-x-full pointer-events-none"
        ),
        onClick: x,
        children: o
      }
    ),
    /* @__PURE__ */ a("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] }) : /* @__PURE__ */ c("div", { className: X("flex h-full min-h-0 flex-1 overflow-hidden", d), children: [
    o,
    /* @__PURE__ */ a("div", { className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden", children: r })
  ] });
}
const Xo = {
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
  onClose: o,
  children: r,
  title: t,
  className: d,
  maxWidth: l = "lg",
  closeOnBackdropClick: u = !0
}) {
  const { theme: i } = Qe(), h = i === "dark", b = $t(), v = kt(null), [x, f] = m(null);
  ro(() => {
    if (b?.isWindowed) return;
    const g = v.current?.closest(".module-window-viewport");
    f(g instanceof HTMLElement ? g : null);
  }, [b?.isWindowed, e]);
  const E = /* @__PURE__ */ a("span", { ref: v, hidden: !0, "aria-hidden": "true" });
  if (!e) return E;
  const U = !!(b?.isWindowed || x), A = /* @__PURE__ */ a(
    "div",
    {
      className: X(
        "z-[80] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",
        U ? "absolute inset-0" : "fixed inset-0"
      ),
      onClick: u ? o : void 0,
      children: /* @__PURE__ */ c(
        "div",
        {
          className: X(
            "flex w-full flex-col overflow-hidden rounded-2xl border shadow-2xl",
            Xo[l],
            h ? "border-slate-700 bg-slate-900 text-slate-100" : "border-slate-200 bg-white text-slate-900",
            d
          ),
          onClick: (g) => g.stopPropagation(),
          children: [
            t && /* @__PURE__ */ c(
              "div",
              {
                className: X(
                  "flex items-center justify-between border-b px-4 py-3",
                  h ? "border-slate-800" : "border-slate-200"
                ),
                children: [
                  /* @__PURE__ */ a("h3", { className: "text-sm font-bold", children: t }),
                  /* @__PURE__ */ a("button", { type: "button", onClick: o, className: "rounded-lg p-1 hover:bg-slate-800/50", "aria-label": "Close", children: /* @__PURE__ */ a(T.X, { className: "h-4 w-4" }) })
                ]
              }
            ),
            r
          ]
        }
      )
    }
  ), N = (b?.isWindowed ? b.viewportRef.current : null) || x || document.body, $ = lo(A, N);
  return /* @__PURE__ */ c(Ye, { children: [
    E,
    $
  ] });
}
class He extends Error {
  constructor(r, t, d, l) {
    super(t);
    W(this, "code");
    W(this, "status");
    W(this, "details");
    this.code = r, this.status = d, this.details = l;
  }
}
async function k(e, o = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, t = {
    "Content-Type": "application/json",
    ...o.headers || {}
  };
  r && (t.Authorization = `Bearer ${r}`);
  const d = {
    method: o.method || "GET",
    headers: t,
    signal: o.signal
  };
  o.body !== void 0 && (d.body = typeof o.body == "string" ? o.body : JSON.stringify(o.body));
  const l = await fetch(e, d), u = await l.text();
  let i = null;
  try {
    i = u ? JSON.parse(u) : null;
  } catch {
    i = null;
  }
  if (!o.raw && (/^\s*</.test(u) || u && i === null && u.trim() !== "null")) {
    const v = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${l.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${l.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new He("INVALID_RESPONSE", v, l.status);
  }
  if (o.raw)
    return i;
  if (!l.ok) {
    const h = i && typeof i == "object" && i.error ? i.error : { code: `HTTP_${l.status}`, message: typeof i == "string" ? i : i?.detail || l.statusText };
    throw new He(h.code || `HTTP_${l.status}`, h.message || "Request failed", l.status, h.details);
  }
  if (i && typeof i == "object" && "status" in i) {
    if (i.status === "success")
      return i.data !== void 0 ? i.data : i;
    if (i.status === "error" && i.error)
      throw new He(i.error.code, i.error.message, l.status, i.error.details);
  }
  return i;
}
const Mt = "copanel-session-expired", qo = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Qo(e) {
  try {
    const o = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (o.startsWith("http://") || o.startsWith("https://") ? new URL(o) : new URL(o, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function Zo(e) {
  if (!e) return !1;
  for (const o of qo)
    if (e === o || e.startsWith(`${o}/`)) return !0;
  return !1;
}
function Jo() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Mt));
}
function le() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function er(e) {
  const o = {};
  e && new Headers(e).forEach((d, l) => {
    o[l] = d;
  });
  const r = le();
  return r && (o.Authorization = `Bearer ${r}`), o;
}
function It(e, o = {}) {
  const r = er(o.headers);
  return fetch(e, { ...o, headers: r }).then((t) => (t.status === 401 && !Zo(Qo(e)) && Jo(), t));
}
async function tr() {
  if (!le()) return null;
  try {
    const e = await It("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const o = await e.json();
    return typeof o?.ticket == "string" ? o.ticket : null;
  } catch {
    return null;
  }
}
const or = "copanel-platform-sse-degraded", Se = 2e3, rr = 6e4, nr = 3;
async function ar(e, o, r) {
  const t = e.getReader(), d = new TextDecoder();
  let l = "", u = "message", i = [];
  const h = () => {
    i.length && r(u, i.join(`
`)), u = "message", i = [];
  };
  try {
    for (; ; ) {
      if (o.aborted) {
        try {
          await t.cancel();
        } catch {
        }
        return;
      }
      const { done: b, value: v } = await t.read();
      if (b) {
        if (l += d.decode(), l) {
          const f = l;
          l = "", f === "" ? h() : f.startsWith("event:") ? u = f.slice(6).trim() : f.startsWith("data:") && i.push(f.slice(5).replace(/^ /, ""));
        }
        h();
        return;
      }
      l += d.decode(v, { stream: !0 });
      const x = l.split(/\r?\n/);
      l = x.pop() ?? "";
      for (const f of x) {
        if (f === "") {
          h();
          continue;
        }
        if (!f.startsWith(":")) {
          if (f.startsWith("event:")) {
            u = f.slice(6).trim();
            continue;
          }
          f.startsWith("data:") && i.push(f.slice(5).replace(/^ /, ""));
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
class lr {
  constructor() {
    W(this, "abort", null);
    W(this, "handlers", /* @__PURE__ */ new Map());
    W(this, "retryDelay", Se);
    W(this, "retryTimer", null);
    W(this, "failureCount", 0);
    W(this, "connecting", !1);
    W(this, "streamOpen", !1);
    W(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    W(this, "gaveUp", !1);
  }
  on(o, r) {
    let t = this.handlers.get(o);
    return t || (t = /* @__PURE__ */ new Set(), this.handlers.set(o, t)), t.add(r), this.ensureConnected(), () => {
      t.delete(r), t.size === 0 && this.handlers.delete(o), this.teardownIfIdle();
    };
  }
  emit(o, r) {
    const t = this.handlers.get(o);
    t && t.forEach((d) => {
      try {
        d(r);
      } catch (l) {
        console.error("event handler failed", o, l);
      }
    });
  }
  async buildUrl() {
    if (!le()) return null;
    const o = await tr();
    return o ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: o
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || le() && (this.connecting = !0, this.buildUrl().then((o) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!o) {
          if (!le()) {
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
        this.openSource(o);
      }
    }).catch(() => {
      this.connecting = !1, this.scheduleRetry();
    }));
  }
  async openSource(o) {
    if (this.authFailed || this.gaveUp || this.streamOpen) return;
    const r = new AbortController();
    this.abort = r, this.streamOpen = !0;
    try {
      const t = await fetch(o, {
        method: "GET",
        headers: { Accept: "text/event-stream" },
        credentials: "include",
        cache: "no-store",
        signal: r.signal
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
      if (this.failureCount = 0, this.retryDelay = Se, await ar(t.body, r.signal, (d, l) => {
        this.onStreamMessage(), (d === "jobs" || d === "notifications") && this.parseAndEmit(d, l);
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
    if (!le()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await It("/api/auth/me")).status === 401 || !le()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= nr;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = Se;
  }
  parseAndEmit(o, r) {
    try {
      const t = JSON.parse(r);
      this.emit(o, t.payload || t);
    } catch {
    }
  }
  scheduleRetry() {
    if (this.authFailed || this.gaveUp || this.retryTimer || this.handlers.size === 0) return;
    const o = this.retryDelay;
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), rr), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, o);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = Se);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(or));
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
  reconnect(o) {
    const r = o?.force === !0;
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = Se, this.handlers.size > 0 && le() && this.ensureConnected());
  }
}
const Ie = new lr();
function sr(e) {
  Ie.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || sr();
});
typeof window < "u" && window.addEventListener(Mt, () => {
  Ie.stop();
});
function Rt(e) {
  let o = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => o,
    setState: (t) => {
      const d = typeof t == "function" ? t(o) : t;
      if (!d || Object.keys(d).length === 0) return;
      let l = !1;
      for (const u of Object.keys(d))
        if (o[u] !== d[u]) {
          l = !0;
          break;
        }
      l && (o = { ...o, ...d }, r.forEach((u) => u()));
    },
    subscribe: (t) => (r.add(t), () => r.delete(t))
  };
}
const Et = Rt({ jobs: {}, order: [], lastFetch: 0 });
function ir() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function bt(e, o) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[o] || e.en || e.vi || e.default;
  }
}
function be(e, o, r) {
  if (!e || typeof e != "object") return;
  const t = bt(e[o], r);
  if (t) return t;
  const d = bt(e[`${o}_i18n`], r);
  if (d) return d;
  const l = e[`${o}_${r}`];
  if (typeof l == "string" && l) return l;
  const u = e[`${o}_en`];
  if (typeof u == "string" && u) return u;
  const i = e[`${o}_vi`];
  if (typeof i == "string" && i) return i;
}
function dr(e) {
  const o = ir(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: be(e, "title", o) || be(r, "title", o) || e?.title || "",
    message: be(e, "message", o) || be(r, "message", o) || e?.message,
    error: be(e, "error", o) || be(r, "error", o) || e?.error || null
  };
}
function ft(e) {
  const o = dr(e);
  Et.setState((r) => {
    const t = { ...r.jobs, [o.id]: { ...r.jobs[o.id], ...o } };
    let d = r.order;
    return d.includes(o.id) || (d = [o.id, ...d].slice(0, 200)), { jobs: t, order: d };
  });
}
Ie.on("jobs", (e) => {
  if (e?.job) {
    ft(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const o = Et.getState().jobs[e.job_id];
    o && ft({
      ...o,
      progress: e.progress ?? o.progress,
      message: e.message ?? o.message,
      status: e.status ?? o.status
    });
  }
});
const qe = Rt({ inbox: [], unread: 0, toasts: [] }), cr = 6e3;
function ur() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function yt(e, o) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[o] || e.en || e.vi || e.default;
  }
}
function Me(e, o, r) {
  if (!e || typeof e != "object") return;
  const t = yt(e[o], r);
  if (t) return t;
  const d = yt(e[`${o}_i18n`], r);
  if (d) return d;
  const l = e[`${o}_${r}`];
  if (typeof l == "string" && l) return l;
  const u = e[`${o}_en`];
  if (typeof u == "string" && u) return u;
  const i = e[`${o}_vi`];
  if (typeof i == "string" && i) return i;
}
function pr(e) {
  const o = ur(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, t = Me(e, "title", o) || Me(r, "title", o) || e?.title || "", d = Me(e, "body", o) || Me(r, "body", o) || e?.body || null;
  return {
    ...e,
    title: t,
    body: d
  };
}
function hr(e) {
  qe.setState((o) => ({ toasts: [e, ...o.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    qe.setState((o) => ({ toasts: o.toasts.filter((r) => r.id !== e.id) }));
  }, cr);
}
Ie.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const o = pr(e.notification);
    hr({ ...o, ephemeral: !0 }), qe.setState((r) => ({
      inbox: [o, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
const mr = [
  { key: "all", icon: "List" },
  { key: "downloading", icon: "Download" },
  { key: "completed", icon: "CheckCircle2" },
  { key: "active", icon: "Activity" },
  { key: "inactive", icon: "PauseCircle" },
  { key: "stopped", icon: "Square" }
];
function Te(e) {
  if (!e || e < 0) return "—";
  const o = ["B", "KB", "MB", "GB", "TB"];
  let r = e, t = 0;
  for (; r >= 1024 && t < o.length - 1; )
    r /= 1024, t += 1;
  return `${r.toFixed(t === 0 ? 0 : 2)} ${o[t]}`;
}
function Ve(e) {
  return e ? `${Te(e)}/s` : "—";
}
function gr(e) {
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
function br({ status: e }) {
  return e === "completed" ? /* @__PURE__ */ a(T.CheckCircle2, { className: "w-4 h-4 text-emerald-500" }) : e === "downloading" || e === "connecting" ? /* @__PURE__ */ a(T.Loader2, { className: "w-4 h-4 text-blue-500 animate-spin" }) : e === "paused" || e === "stopped" ? /* @__PURE__ */ a(T.PauseCircle, { className: "w-4 h-4 text-amber-500" }) : e === "error" ? /* @__PURE__ */ a(T.AlertCircle, { className: "w-4 h-4 text-red-500" }) : /* @__PURE__ */ a(T.Clock, { className: "w-4 h-4 text-slate-400" });
}
function xt(e, o) {
  if (o !== "vi" || !e) return e;
  const r = e.match(/^yt-dlp (.+) is installed$/);
  return r ? "Đã cài yt-dlp " + r[1] : {
    "Updating yt-dlp…": "Đang cập nhật yt-dlp…",
    "yt-dlp update failed": "Cập nhật yt-dlp thất bại",
    "ffmpeg is installed": "Đã cài ffmpeg",
    "ffmpeg is already installed": "ffmpeg đã được cài",
    "Installing ffmpeg…": "Đang cài ffmpeg…",
    "ffmpeg install failed": "Cài ffmpeg thất bại"
  }[e] || e;
}
function fr(e) {
  const o = (e || "").trim();
  if (o.length < 12) return !1;
  let r;
  try {
    r = new URL(o);
  } catch {
    return !1;
  }
  if (r.protocol !== "http:" && r.protocol !== "https:") return !1;
  const t = r.hostname.toLowerCase();
  if (!(t === "youtu.be" || t.endsWith("youtube.com") || t.endsWith("youtube-nocookie.com"))) return r.pathname.length > 1 || r.search.length > 1;
  if (t === "youtu.be") return /^\/[A-Za-z0-9_-]{11}/.test(r.pathname);
  const l = r.searchParams.get("v") || "";
  return /^[A-Za-z0-9_-]{11}$/.test(l) ? !0 : /\/(shorts|embed|live|v)\/[A-Za-z0-9_-]{11}/.test(r.pathname);
}
function yr(e, o, r) {
  const l = r === "vi" ? {
    bot_check: "YouTube yêu cầu xác nhận bạn không phải bot. Hãy thêm cookies YouTube trong cài đặt Download Manager rồi thử lại.",
    private: "Video này ở chế độ riêng tư.",
    unavailable: "Video này không còn khả dụng.",
    age: "Video này bị giới hạn độ tuổi. Hãy thêm cookies của tài khoản xem được video.",
    geo: "Video này không xem được tại quốc gia của máy chủ.",
    network: "Máy chủ không kết nối được tới trang video. Kiểm tra mạng rồi thử lại.",
    unsupported: "Liên kết này không được hỗ trợ.",
    timeout: "Đọc liên kết quá lâu nên đã dừng.",
    cookies: "Tệp cookies đã lưu bị từ chối. Hãy xuất cookies.txt mới và lưu lại.",
    unknown: "Không đọc được liên kết này."
  } : {
    bot_check: "YouTube is asking to confirm you are not a bot. Add YouTube cookies in Download Manager settings, then try again.",
    private: "This video is private.",
    unavailable: "This video is unavailable.",
    age: "This video is age-restricted. Add cookies from an account that can watch it.",
    geo: "This video is not available in the server's country.",
    network: "The server could not reach the video site. Check the network and try again.",
    unsupported: "This link is not supported.",
    timeout: "Reading this link took too long and was stopped.",
    cookies: "The saved cookies file was rejected. Export a fresh cookies.txt and save it again.",
    unknown: "Could not read this link."
  };
  return e && l[e] ? l[e] : o;
}
function Cr() {
  const { theme: e, language: o } = Qe(), r = e === "dark", t = no(
    () => o === "vi" ? {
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
    [o]
  ), d = {
    all: t.filterAll,
    downloading: t.filterDownloading,
    completed: t.filterCompleted,
    active: t.filterActive,
    inactive: t.filterInactive,
    stopped: t.filterStopped
  }, [l, u] = m("all"), [i, h] = m(""), [b, v] = m([]), [x, f] = m(null), [E, U] = m("general"), [A, N] = m(!0), [$, g] = m(null), [q, z] = m(!1), [O, xe] = m(""), [F, pe] = m(null), [S, se] = m(null), [V, w] = m(!1), [Y, J] = m(null), [ie, de] = m("video"), [we, he] = m("best"), [ee, Ae] = m("192"), [y, Je] = m(null), [Re, Ee] = m(""), [et, ve] = m(null), [tt, De] = m(null), [ot, Le] = m(null), [Ue, ke] = m(!1), [K, rt] = m("general"), [$e, Dt] = m(null), [j, G] = m({}), [Lt, Ut] = m([]), [D, Q] = m(null), [I, te] = m(null), [Ne, ze] = m(null), [zt, Ot] = m(null), [nt, Ft] = m(""), [at, jt] = m(""), [lt, Gt] = m(`${typeof window < "u" ? window.location.origin : ""}/api/download_manager/oauth/google/callback`), st = kt(null), [oe, Pe] = m(null), [it, Oe] = m(null), R = b.find((n) => n.id === x) || null, re = ht(async () => {
    try {
      const n = await k(`/api/download_manager/tasks?filter=${l}&search=${encodeURIComponent(i)}`);
      v(n || []);
    } catch (n) {
      g(n.message);
    } finally {
      N(!1);
    }
  }, [l, i]), me = ht(async () => {
    const [n, s, L, M] = await Promise.all([
      k("/api/download_manager/settings"),
      k("/api/download_manager/file-hosting"),
      k("/api/download_manager/engine/status"),
      k("/api/download_manager/oauth/google/status")
    ]);
    Dt(n), G(n), Ut(s || []), ze(L), Ot(M);
  }, []);
  ue(() => {
    re(), k("/api/download_manager/engine/status").then(ze).catch(() => {
    });
    const n = setInterval(() => {
      re(), k("/api/download_manager/engine/status").then(ze).catch(() => {
      });
    }, 3e3);
    return () => clearInterval(n);
  }, [re]), ue(() => {
    function n(s) {
      s.origin === window.location.origin && (!s.data || s.data.type !== "copanel_dm_google_oauth" || (s.data.ok ? (me(), g(null)) : g(s.data.error || "Google OAuth failed")));
    }
    return window.addEventListener("message", n), () => window.removeEventListener("message", n);
  }, [me]), ue(() => {
    O.length > 8 ? k("/api/download_manager/detect-url", {
      method: "POST",
      body: { url: O }
    }).then(pe).catch(() => pe(null)) : pe(null);
  }, [O]), ue(() => {
    if (!q || F?.source_type !== "yt_dlp" || !fr(O)) {
      se(null), J(null), De(null), Le(null), w(!1);
      return;
    }
    let n = !1;
    const s = new AbortController();
    w(!0), J(null), De(null), Le(null);
    const L = window.setTimeout(() => {
      k("/api/download_manager/media/probe", { method: "POST", body: { url: O.trim() }, signal: s.signal }).then((M) => {
        n || (se(M), he((ce) => M.qualities?.includes(ce) ? ce : "best"));
      }).catch((M) => {
        !n && M?.name !== "AbortError" && (se(null), J(M.message || String(M)), De(M?.details?.reason || null), Le(M?.details?.detail || M.message || String(M)));
      }).finally(() => {
        n || w(!1);
      });
    }, 750);
    return () => {
      n = !0, s.abort(), window.clearTimeout(L);
    };
  }, [q, O, F?.source_type]);
  async function ge() {
    try {
      const n = await k("/api/download_manager/ytdlp/status");
      Je(n);
    } catch {
      Je(null);
    }
  }
  async function Bt() {
    try {
      await k("/api/download_manager/ytdlp/update", { method: "POST" }), await ge();
    } catch (n) {
      g(n.message);
    }
  }
  async function Wt() {
    try {
      await k("/api/download_manager/ffmpeg/install", { method: "POST" }), await ge();
    } catch (n) {
      g(n.message);
    }
  }
  ue(() => {
    if (!Ue || K !== "ytdlp") return;
    ge();
    const n = window.setInterval(ge, 2e3);
    return () => window.clearInterval(n);
  }, [Ue, K]);
  function dt(n) {
    if (n == null || !Number.isFinite(n)) return "—";
    const s = Math.max(0, Math.round(n)), L = Math.floor(s / 3600), M = Math.floor(s % 3600 / 60), ce = s % 60, eo = String(M).padStart(2, "0"), pt = String(ce).padStart(2, "0");
    return L ? L + ":" + eo + ":" + pt : M + ":" + pt;
  }
  function Ht(n) {
    const s = n.eta ?? n.meta?.eta;
    return n.status !== "downloading" || s == null || s < 0 ? "—" : dt(s);
  }
  async function ct() {
    if (O.trim()) {
      g(null);
      try {
        const n = { url: O.trim() };
        F?.source_type === "yt_dlp" && (n.media_mode = ie, n.media_quality = we, n.audio_bitrate = ee, S?.title && (n.media_title = S.title)), await k("/api/download_manager/tasks", { method: "POST", body: n }), xe(""), z(!1), re();
      } catch (n) {
        g(n.message);
      }
    }
  }
  async function Fe(n) {
    if (x)
      try {
        await k(`/api/download_manager/tasks/${x}/${n}`, { method: "POST" }), re();
      } catch (s) {
        g(s.message);
      }
  }
  async function Vt() {
    if (x)
      try {
        await k(`/api/download_manager/tasks/${x}`, { method: "DELETE" }), f(null), re();
      } catch (n) {
        g(n.message);
      }
  }
  async function Yt() {
    try {
      await k("/api/download_manager/tasks/completed", { method: "DELETE" }), re();
    } catch (n) {
      g(n.message);
    }
  }
  async function Kt() {
    try {
      await k("/api/download_manager/settings", { method: "PUT", body: j }), await me(), ke(!1);
    } catch (n) {
      g(n.message);
    }
  }
  async function je(n) {
    Oe(n);
    const s = n === "temp_folder" ? j.temp_folder : n === "destination_folder" ? j.destination_folder : j.watched_folder, L = await k(`/api/download_manager/folders/browse?path=${encodeURIComponent(s || "")}`);
    Pe(L);
  }
  async function ut(n) {
    const s = await k(`/api/download_manager/folders/browse?path=${encodeURIComponent(n)}`);
    Pe(s);
  }
  function Xt(n) {
    it && (G((s) => ({ ...s, [it]: n })), Pe(null), Oe(null));
  }
  async function qt(n) {
    if (n) {
      g(null);
      try {
        const s = localStorage.getItem("copanel_token"), L = new FormData();
        L.append("file", n);
        const M = await fetch("/api/download_manager/tasks/upload-torrent", {
          method: "POST",
          headers: s ? { Authorization: `Bearer ${s}` } : {},
          body: L
        }), ce = await M.json();
        if (!M.ok || ce.status === "error")
          throw new Error(ce.error?.message || "Upload failed");
        re();
      } catch (s) {
        g(s.message);
      }
    }
  }
  async function Qt() {
    try {
      const n = await k("/api/download_manager/oauth/google/start", {
        method: "POST",
        body: {
          client_id: nt,
          client_secret: at,
          redirect_uri: lt
        }
      });
      window.open(n.auth_url, "copanel_google_oauth", "width=520,height=720");
    } catch (n) {
      g(n.message);
    }
  }
  async function Zt() {
    if (!I?.profileId || !I.label.trim()) return;
    const n = {
      label: I.label,
      username: I.username,
      password: I.password,
      api_key: I.api_key,
      cookie: I.cookie
    };
    try {
      I.account?.id ? await k(`/api/download_manager/file-hosting/${I.profileId}/accounts/${I.account.id}`, {
        method: "PUT",
        body: n
      }) : await k(`/api/download_manager/file-hosting/${I.profileId}/accounts`, {
        method: "POST",
        body: n
      }), te(null), await me();
    } catch (s) {
      g(s.message);
    }
  }
  async function Jt() {
    if (!D?.name) return;
    const n = {
      ...D,
      url_patterns: D.url_patterns ? String(D.url_patterns).split(`
`).map((s) => s.trim()).filter(Boolean) : D.url_patterns || []
    };
    try {
      D.id ? await k(`/api/download_manager/file-hosting/${D.id}`, { method: "PUT", body: n }) : await k("/api/download_manager/file-hosting", { method: "POST", body: n }), Q(null), await me();
    } catch (s) {
      g(s.message);
    }
  }
  const Ge = r ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200", C = r ? "text-slate-400" : "text-slate-500", P = r ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-600" : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200";
  return /* @__PURE__ */ a(Yo, { constrained: !0, children: /* @__PURE__ */ c("div", { className: `flex flex-col h-full min-h-0 ${r ? "text-slate-100" : "text-slate-900"}`, children: [
    /* @__PURE__ */ c("div", { className: `px-4 py-3 border-b flex items-center justify-between ${r ? "border-slate-700" : "border-slate-200"}`, children: [
      /* @__PURE__ */ c("div", { children: [
        /* @__PURE__ */ a("h1", { className: "text-xl font-semibold", children: t.title }),
        /* @__PURE__ */ a("p", { className: `text-sm ${C}`, children: t.subtitle })
      ] }),
      Ne && /* @__PURE__ */ c("div", { className: `text-xs px-2 py-1 rounded border ${Ne.aria2_available ? "border-emerald-500/40 text-emerald-500" : "border-amber-500/40 text-amber-500"}`, children: [
        t.aria2Status,
        ": ",
        Ne.aria2_available ? `v${Ne.version || "?"}` : Ne.message
      ] })
    ] }),
    /* @__PURE__ */ a(
      "input",
      {
        ref: st,
        type: "file",
        accept: ".torrent",
        className: "hidden",
        onChange: (n) => {
          qt(n.target.files?.[0] || null), n.target.value = "";
        }
      }
    ),
    $ && /* @__PURE__ */ c("div", { className: "mx-4 mt-2 px-3 py-2 rounded bg-red-500/10 text-red-500 text-sm flex justify-between", children: [
      /* @__PURE__ */ a("span", { children: $ }),
      /* @__PURE__ */ a("button", { type: "button", onClick: () => g(null), children: /* @__PURE__ */ a(T.X, { className: "w-4 h-4" }) })
    ] }),
    /* @__PURE__ */ a(
      Ko,
      {
        isDark: r,
        mobileTitle: t.title,
        sidebar: /* @__PURE__ */ c("aside", { className: `h-full w-52 shrink-0 border-r flex flex-col ${r ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50"}`, children: [
          /* @__PURE__ */ a("div", { className: "p-2", children: /* @__PURE__ */ a(
            "input",
            {
              className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
              placeholder: t.search,
              value: i,
              onChange: (n) => h(n.target.value)
            }
          ) }),
          /* @__PURE__ */ a("nav", { className: "flex-1 overflow-y-auto px-1", children: mr.map(({ key: n, icon: s }) => {
            const L = T[s];
            return /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                onClick: () => u(n),
                className: `w-full flex items-center gap-2 px-3 py-2 text-sm rounded mb-0.5 ${l === n ? r ? "bg-blue-600/30 text-blue-300" : "bg-blue-50 text-blue-700" : `hover:${r ? "bg-slate-800" : "bg-slate-100"}`}`,
                children: [
                  /* @__PURE__ */ a(L, { className: "w-4 h-4" }),
                  d[n]
                ]
              },
              n
            );
          }) }),
          /* @__PURE__ */ a("div", { className: `p-2 border-t ${r ? "border-slate-700" : "border-slate-200"}`, children: /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              onClick: () => {
                me(), ke(!0);
              },
              className: `w-full flex items-center justify-center gap-2 px-3 py-2 text-sm rounded border ${P}`,
              children: [
                /* @__PURE__ */ a(T.Settings, { className: "w-4 h-4" }),
                t.settings
              ]
            }
          ) })
        ] }),
        children: /* @__PURE__ */ c("div", { className: "flex-1 flex flex-col min-w-0", children: [
          /* @__PURE__ */ c("div", { className: `flex items-center gap-1 px-2 py-1.5 border-b flex-wrap ${r ? "border-slate-700" : "border-slate-200"}`, children: [
            /* @__PURE__ */ a("button", { type: "button", onClick: () => z(!0), className: `p-2 rounded border ${P}`, title: t.addUrl, children: /* @__PURE__ */ a(T.Plus, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("button", { type: "button", onClick: () => z(!0), className: `p-2 rounded border ${P}`, title: t.addUrl, children: /* @__PURE__ */ a(T.Globe, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("button", { type: "button", onClick: () => st.current?.click(), className: `p-2 rounded border ${P}`, title: t.uploadTorrent, children: /* @__PURE__ */ a(T.FileUp, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("div", { className: `w-px h-6 mx-1 ${r ? "bg-slate-700" : "bg-slate-200"}` }),
            /* @__PURE__ */ a("button", { type: "button", disabled: !x, onClick: () => Fe("resume"), className: `p-2 rounded border ${P} disabled:opacity-40`, children: /* @__PURE__ */ a(T.Play, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("button", { type: "button", disabled: !x, onClick: () => Fe("pause"), className: `p-2 rounded border ${P} disabled:opacity-40`, children: /* @__PURE__ */ a(T.Pause, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("button", { type: "button", disabled: !x, onClick: () => Fe("stop"), className: `p-2 rounded border ${P} disabled:opacity-40`, children: /* @__PURE__ */ a(T.Square, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("div", { className: `w-px h-6 mx-1 ${r ? "bg-slate-700" : "bg-slate-200"}` }),
            /* @__PURE__ */ a("button", { type: "button", disabled: !x, onClick: Vt, className: `p-2 rounded border ${P} disabled:opacity-40`, children: /* @__PURE__ */ a(T.Trash2, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ a("button", { type: "button", onClick: Yt, className: `p-2 rounded border ${P}`, children: /* @__PURE__ */ a(T.Eraser, { className: "w-4 h-4" }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex-1 overflow-auto min-h-0", children: A && b.length === 0 ? /* @__PURE__ */ a("div", { className: `p-8 text-center ${C}`, children: /* @__PURE__ */ a(T.Loader2, { className: "w-6 h-6 animate-spin mx-auto mb-2" }) }) : b.length === 0 ? /* @__PURE__ */ a("div", { className: `p-8 text-center ${C}`, children: t.noTasks }) : /* @__PURE__ */ c("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ a("thead", { className: `sticky top-0 ${r ? "bg-slate-800" : "bg-slate-100"}`, children: /* @__PURE__ */ c("tr", { children: [
              /* @__PURE__ */ a("th", { className: "w-8 p-2" }),
              /* @__PURE__ */ a("th", { className: "text-left p-2 font-medium", children: t.colName }),
              /* @__PURE__ */ a("th", { className: "text-right p-2 font-medium w-24", children: t.colSize }),
              /* @__PURE__ */ a("th", { className: "text-right p-2 font-medium w-24", children: t.colDownloaded }),
              /* @__PURE__ */ a("th", { className: "text-left p-2 font-medium w-36", children: t.colProgress }),
              /* @__PURE__ */ a("th", { className: "text-right p-2 font-medium w-28", children: t.colSpeed }),
              /* @__PURE__ */ a("th", { className: "text-right p-2 font-medium w-16", children: t.colEta }),
              /* @__PURE__ */ a("th", { className: "text-left p-2 font-medium w-28", children: t.colStatus }),
              /* @__PURE__ */ a("th", { className: "text-left p-2 font-medium", children: t.colDest })
            ] }) }),
            /* @__PURE__ */ a("tbody", { children: b.map((n) => /* @__PURE__ */ c(
              "tr",
              {
                onClick: () => f(n.id),
                className: `cursor-pointer border-b ${x === n.id ? r ? "bg-blue-900/30" : "bg-blue-50" : r ? "border-slate-800 hover:bg-slate-800/50" : "border-slate-100 hover:bg-slate-50"}`,
                children: [
                  /* @__PURE__ */ a("td", { className: "p-2", children: /* @__PURE__ */ a(br, { status: n.status }) }),
                  /* @__PURE__ */ a("td", { className: "p-2 truncate max-w-xs", title: n.name, children: n.name }),
                  /* @__PURE__ */ a("td", { className: "p-2 text-right tabular-nums", children: Te(n.total_bytes) }),
                  /* @__PURE__ */ a("td", { className: "p-2 text-right tabular-nums", children: Te(n.downloaded_bytes) }),
                  /* @__PURE__ */ a("td", { className: "p-2", children: /* @__PURE__ */ c("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ a("div", { className: `flex-1 h-2 rounded-full overflow-hidden ${r ? "bg-slate-700" : "bg-slate-200"}`, children: /* @__PURE__ */ a("div", { className: "h-full bg-blue-500 transition-all", style: { width: `${Math.min(100, n.progress || 0)}%` } }) }),
                    /* @__PURE__ */ c("span", { className: "text-xs tabular-nums w-12 text-right", children: [
                      (n.progress || 0).toFixed(1),
                      "%"
                    ] })
                  ] }) }),
                  /* @__PURE__ */ a("td", { className: "p-2 text-right tabular-nums text-xs", children: Ve(n.download_speed) }),
                  /* @__PURE__ */ a("td", { className: "p-2 text-right tabular-nums text-xs", children: Ht(n) }),
                  /* @__PURE__ */ a("td", { className: `p-2 capitalize text-xs ${gr(n.status)}`, children: n.status }),
                  /* @__PURE__ */ a("td", { className: `p-2 truncate max-w-[10rem] text-xs ${C}`, title: n.destination, children: n.destination })
                ]
              },
              n.id
            )) })
          ] }) }),
          R && /* @__PURE__ */ c("div", { className: `h-44 shrink-0 border-t ${r ? "border-slate-700 bg-slate-900/80" : "border-slate-200 bg-slate-50"}`, children: [
            /* @__PURE__ */ a("div", { className: "flex gap-4 px-4 pt-2 border-b border-transparent", children: [
              { key: "general", label: t.tabGeneral },
              { key: "transfer", label: t.tabTransfer }
            ].map(({ key: n, label: s }) => /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                onClick: () => U(n),
                className: `pb-2 text-sm border-b-2 ${E === n ? "border-blue-500 text-blue-500" : `border-transparent ${C}`}`,
                children: s
              },
              n
            )) }),
            /* @__PURE__ */ a("div", { className: "px-4 py-3 grid grid-cols-2 gap-x-8 gap-y-1 text-sm overflow-y-auto max-h-32", children: E === "general" ? /* @__PURE__ */ c(Ye, { children: [
              /* @__PURE__ */ a(B, { label: t.colName, value: R.name }),
              /* @__PURE__ */ a(B, { label: t.colDest, value: R.destination }),
              /* @__PURE__ */ a(B, { label: t.colSize, value: Te(R.total_bytes) }),
              /* @__PURE__ */ a(B, { label: "URL", value: R.source_url, mono: !0 }),
              /* @__PURE__ */ a(B, { label: "Type", value: R.source_type }),
              /* @__PURE__ */ a(B, { label: "User", value: R.created_by || "—" }),
              /* @__PURE__ */ a(B, { label: "Created", value: R.created_at }),
              R.error_message && /* @__PURE__ */ a(B, { label: "Error", value: R.error_message, error: !0 })
            ] }) : /* @__PURE__ */ c(Ye, { children: [
              /* @__PURE__ */ a(B, { label: t.colDownloaded, value: Te(R.downloaded_bytes) }),
              /* @__PURE__ */ a(B, { label: t.colSpeed, value: Ve(R.download_speed) }),
              /* @__PURE__ */ a(B, { label: "Upload", value: Ve(R.upload_speed) }),
              /* @__PURE__ */ a(B, { label: t.colProgress, value: `${(R.progress || 0).toFixed(1)}%` }),
              /* @__PURE__ */ a(B, { label: t.colStatus, value: R.status }),
              /* @__PURE__ */ a(B, { label: "Completed", value: R.completed_at || "—" })
            ] }) })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ a(We, { open: q, onClose: () => z(!1), title: t.addUrl, children: /* @__PURE__ */ c("div", { className: "p-4", children: [
      /* @__PURE__ */ a(
        "input",
        {
          className: `w-full px-3 py-2 rounded border mb-2 ${r ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
          placeholder: t.urlPlaceholder,
          value: O,
          onChange: (n) => xe(n.target.value),
          onKeyDown: (n) => {
            n.key === "Enter" && !(F?.source_type === "yt_dlp" && (!S || Y || V)) && ct();
          }
        }
      ),
      F && F.source_type !== "yt_dlp" && /* @__PURE__ */ c("p", { className: `text-xs mb-3 ${C}`, children: [
        "Detected: ",
        /* @__PURE__ */ a("span", { className: "font-medium", children: F.source_type }),
        F.file_hosting_name ? ` → ${F.file_hosting_name}` : ""
      ] }),
      F?.source_type === "yt_dlp" && /* @__PURE__ */ c("div", { className: `mb-3 rounded border p-3 ${r ? "border-slate-600 bg-slate-800/60" : "border-slate-200 bg-slate-50"}`, children: [
        V && /* @__PURE__ */ a("p", { className: `text-sm ${C}`, children: t.mediaProbe }),
        Y && /* @__PURE__ */ c("div", { className: "text-sm text-red-500 space-y-2", children: [
          /* @__PURE__ */ a("p", { children: yr(tt, Y, o) }),
          tt === "bot_check" && /* @__PURE__ */ a(
            "button",
            {
              type: "button",
              className: "px-3 py-1.5 rounded border text-sm",
              onClick: () => {
                z(!1), ke(!0), rt("ytdlp");
              },
              children: o === "vi" ? "Mở cài đặt cookies" : "Open cookie settings"
            }
          ),
          ot && /* @__PURE__ */ c("details", { className: `text-xs ${C}`, children: [
            /* @__PURE__ */ a("summary", { children: o === "vi" ? "Chi tiết lỗi" : "Error details" }),
            /* @__PURE__ */ a("pre", { className: "whitespace-pre-wrap break-words mt-1", children: ot })
          ] })
        ] }),
        S && /* @__PURE__ */ c("div", { className: "flex gap-3", children: [
          S.thumbnail ? /* @__PURE__ */ a("img", { src: S.thumbnail, alt: "", className: "w-36 h-20 object-cover rounded shrink-0" }) : null,
          /* @__PURE__ */ c("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ a("div", { className: "text-sm font-medium truncate", title: S.title, children: S.title }),
            /* @__PURE__ */ c("div", { className: `text-xs mt-1 ${C}`, children: [
              t.mediaDuration,
              ": ",
              dt(S.duration)
            ] }),
            /* @__PURE__ */ a("div", { className: `text-xs mt-1 ${C}`, children: t.mediaPlaylist })
          ] })
        ] }),
        /* @__PURE__ */ c("div", { className: "mt-3 flex gap-2", children: [
          /* @__PURE__ */ a("button", { type: "button", disabled: !S || !!Y || V, onClick: () => de("video"), className: `px-3 py-1.5 text-sm rounded border disabled:opacity-50 ${ie === "video" ? "bg-blue-600 text-white border-blue-600" : P}`, children: t.mediaVideo }),
          /* @__PURE__ */ a("button", { type: "button", disabled: !S || !!Y || V, onClick: () => de("audio"), className: `px-3 py-1.5 text-sm rounded border disabled:opacity-50 ${ie === "audio" ? "bg-blue-600 text-white border-blue-600" : P}`, children: t.mediaAudio })
        ] }),
        ie === "video" ? /* @__PURE__ */ c("label", { className: "block mt-3 text-sm", children: [
          /* @__PURE__ */ a("span", { className: C, children: t.mediaQuality }),
          /* @__PURE__ */ a("select", { disabled: !S || !!Y || V, className: `mt-1 w-full px-2 py-1.5 rounded border disabled:opacity-50 ${r ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`, value: we, onChange: (n) => he(n.target.value), children: (S?.qualities?.length ? S.qualities : ["best"]).map((n) => /* @__PURE__ */ a("option", { value: n, children: n === "best" ? t.mediaBest : n + "p" }, n)) })
        ] }) : /* @__PURE__ */ c("label", { className: "block mt-3 text-sm", children: [
          /* @__PURE__ */ a("span", { className: C, children: t.mediaBitrate }),
          /* @__PURE__ */ a("select", { disabled: !S || !!Y || V, className: `mt-1 w-full px-2 py-1.5 rounded border disabled:opacity-50 ${r ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`, value: ee, onChange: (n) => Ae(n.target.value), children: ["128", "192", "320"].map((n) => /* @__PURE__ */ c("option", { value: n, children: [
            n,
            " kbps"
          ] }, n)) }),
          S && !S.ffmpeg_available && /* @__PURE__ */ a("p", { className: "text-xs text-amber-500 mt-1", children: t.ffmpegMissing })
        ] })
      ] }),
      /* @__PURE__ */ c("div", { className: "flex justify-end gap-2", children: [
        /* @__PURE__ */ a("button", { type: "button", onClick: () => z(!1), className: `px-4 py-2 rounded border ${P}`, children: t.cancel }),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            disabled: F?.source_type === "yt_dlp" && (!S || !!Y || V),
            onClick: ct,
            className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50",
            children: t.add
          }
        )
      ] })
    ] }) }),
    $e && /* @__PURE__ */ c(We, { open: Ue, onClose: () => ke(!1), title: t.settings, maxWidth: "2xl", className: "max-w-3xl", children: [
      /* @__PURE__ */ c("div", { className: "p-4 flex gap-4 min-h-[360px]", children: [
        /* @__PURE__ */ a("div", { className: `w-44 shrink-0 border-r pr-3 ${r ? "border-slate-700" : "border-slate-200"}`, children: ["general", "location", "file-hosting", "google", "aria2", "ytdlp"].map((n) => /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            onClick: () => rt(n),
            className: `block w-full text-left px-2 py-1.5 text-sm rounded mb-1 ${K === n ? "bg-blue-600/20 text-blue-400" : C}`,
            children: n === "general" ? t.tabGeneral : n === "location" ? t.destFolder : n === "file-hosting" ? t.fileHosting : n === "ytdlp" ? t.tabYtdlp : n === "google" ? t.googleOAuth : t.aria2Rpc
          },
          n
        )) }),
        /* @__PURE__ */ c("div", { className: "flex-1 overflow-y-auto pr-2", children: [
          K === "general" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ a(H, { label: t.tempFolder, children: /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  value: j.temp_folder || "",
                  onChange: (n) => G((s) => ({ ...s, temp_folder: n.target.value }))
                }
              ),
              /* @__PURE__ */ a("button", { type: "button", onClick: () => je("temp_folder"), className: `px-3 py-1.5 text-sm rounded border ${P}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ a(H, { label: t.maxConcurrent, children: /* @__PURE__ */ a(
              "input",
              {
                type: "number",
                min: 1,
                max: 20,
                className: `w-24 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                value: j.max_concurrent ?? 3,
                onChange: (n) => G((s) => ({ ...s, max_concurrent: Number(n.target.value) }))
              }
            ) }),
            /* @__PURE__ */ a(H, { label: t.speedDown, children: /* @__PURE__ */ a(
              "input",
              {
                type: "number",
                min: 0,
                className: `w-32 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                value: j.max_download_speed_kbps ?? 0,
                onChange: (n) => G((s) => ({ ...s, max_download_speed_kbps: Number(n.target.value) }))
              }
            ) }),
            /* @__PURE__ */ a(H, { label: t.speedUp, children: /* @__PURE__ */ a(
              "input",
              {
                type: "number",
                min: 0,
                className: `w-32 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                value: j.max_upload_speed_kbps ?? 0,
                onChange: (n) => G((s) => ({ ...s, max_upload_speed_kbps: Number(n.target.value) }))
              }
            ) }),
            /* @__PURE__ */ a(H, { label: t.googleApiKey, children: /* @__PURE__ */ a(
              "input",
              {
                type: "password",
                placeholder: $e.google_api_key_set ? "••••••••" : "",
                className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                onChange: (n) => G((s) => ({ ...s, google_api_key: n.target.value }))
              }
            ) })
          ] }),
          K === "location" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ a(H, { label: t.destFolder, children: /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  value: j.destination_folder || "",
                  onChange: (n) => G((s) => ({ ...s, destination_folder: n.target.value }))
                }
              ),
              /* @__PURE__ */ a("button", { type: "button", onClick: () => je("destination_folder"), className: `px-3 py-1.5 text-sm rounded border ${P}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ a(H, { label: t.watchedFolder, children: /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  className: `flex-1 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  value: j.watched_folder || "",
                  onChange: (n) => G((s) => ({ ...s, watched_folder: n.target.value }))
                }
              ),
              /* @__PURE__ */ a("button", { type: "button", onClick: () => je("watched_folder"), className: `px-3 py-1.5 text-sm rounded border ${P}`, children: t.selectFolder })
            ] }) }),
            /* @__PURE__ */ c("label", { className: "flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "checkbox",
                  checked: !!j.watched_auto_delete,
                  onChange: (n) => G((s) => ({ ...s, watched_auto_delete: n.target.checked }))
                }
              ),
              t.watchedAutoDelete
            ] })
          ] }),
          K === "file-hosting" && /* @__PURE__ */ c("div", { className: "space-y-3", children: [
            /* @__PURE__ */ c(
              "button",
              {
                type: "button",
                onClick: () => Q({
                  name: "",
                  type: "curl",
                  url_patterns: [],
                  enabled: !0,
                  curl_template: "curl -L -o '{OUT}' -b '{COOKIE}' '{URL}'"
                }),
                className: "text-sm text-blue-500 hover:underline flex items-center gap-1",
                children: [
                  /* @__PURE__ */ a(T.Plus, { className: "w-4 h-4" }),
                  " ",
                  t.addHosting
                ]
              }
            ),
            Lt.map((n) => /* @__PURE__ */ c("div", { className: `p-3 rounded border ${Ge}`, children: [
              /* @__PURE__ */ c("div", { className: "flex justify-between items-start", children: [
                /* @__PURE__ */ c("div", { children: [
                  /* @__PURE__ */ a("div", { className: "font-medium", children: n.name }),
                  /* @__PURE__ */ c("div", { className: `text-xs ${C}`, children: [
                    n.type,
                    " · ",
                    n.url_patterns.join(", ")
                  ] })
                ] }),
                /* @__PURE__ */ a("button", { type: "button", onClick: () => Q(n), className: "text-xs text-blue-500", children: "Edit" })
              ] }),
              (n.accounts?.length || 0) > 0 && /* @__PURE__ */ c("div", { className: `mt-2 text-xs ${C}`, children: [
                t.accounts,
                ": ",
                n.accounts.map((s) => s.label).join(", ")
              ] }),
              /* @__PURE__ */ c(
                "button",
                {
                  type: "button",
                  onClick: () => te({
                    profileId: n.id,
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
            ] }, n.id)),
            I && /* @__PURE__ */ c("div", { className: `mt-4 p-4 rounded border space-y-2 ${Ge}`, children: [
              /* @__PURE__ */ a("div", { className: "text-sm font-medium", children: t.manageAccounts }),
              /* @__PURE__ */ a("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountLabel, value: I.label, onChange: (n) => te((s) => s && { ...s, label: n.target.value }) }),
              /* @__PURE__ */ a("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountUser, value: I.username, onChange: (n) => te((s) => s && { ...s, username: n.target.value }) }),
              /* @__PURE__ */ a("input", { type: "password", className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountPass, value: I.password, onChange: (n) => te((s) => s && { ...s, password: n.target.value }) }),
              /* @__PURE__ */ a("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountApiKey, value: I.api_key, onChange: (n) => te((s) => s && { ...s, api_key: n.target.value }) }),
              /* @__PURE__ */ a("textarea", { className: `w-full px-2 py-1.5 text-sm rounded border h-16 ${r ? "bg-slate-800 border-slate-600" : ""}`, placeholder: t.accountCookie, value: I.cookie, onChange: (n) => te((s) => s && { ...s, cookie: n.target.value }) }),
              /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ a("button", { type: "button", onClick: () => te(null), className: `px-3 py-1.5 text-sm rounded border ${P}`, children: t.cancel }),
                /* @__PURE__ */ a("button", { type: "button", onClick: Zt, className: "px-3 py-1.5 text-sm rounded bg-blue-600 text-white", children: t.save })
              ] })
            ] }),
            D && /* @__PURE__ */ c("div", { className: `mt-4 p-4 rounded border space-y-3 ${Ge}`, children: [
              /* @__PURE__ */ a(
                "input",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: "Name (e.g. MEGA.nz)",
                  value: D.name || "",
                  onChange: (n) => Q((s) => ({ ...s, name: n.target.value }))
                }
              ),
              /* @__PURE__ */ c(
                "select",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  value: D.type || "curl",
                  onChange: (n) => Q((s) => ({ ...s, type: n.target.value })),
                  children: [
                    /* @__PURE__ */ a("option", { value: "curl", children: "curl template" }),
                    /* @__PURE__ */ a("option", { value: "api", children: "API resolve" })
                  ]
                }
              ),
              /* @__PURE__ */ a(
                "textarea",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border h-20 ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.urlPatterns,
                  value: Array.isArray(D.url_patterns) ? D.url_patterns.join(`
`) : "",
                  onChange: (n) => Q((s) => ({
                    ...s,
                    url_patterns: n.target.value.split(`
`).map((L) => L.trim()).filter(Boolean)
                  }))
                }
              ),
              D.type === "curl" ? /* @__PURE__ */ a(
                "textarea",
                {
                  className: `w-full px-2 py-1.5 text-sm font-mono text-xs rounded border h-24 ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.curlTemplate,
                  value: D.curl_template || "",
                  onChange: (n) => Q((s) => ({ ...s, curl_template: n.target.value }))
                }
              ) : /* @__PURE__ */ a(
                "input",
                {
                  className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`,
                  placeholder: t.apiResolve,
                  value: D.api_config?.resolve_url || "",
                  onChange: (n) => Q((s) => ({
                    ...s,
                    api_config: { ...s?.api_config || { method: "POST", headers: {}, body_template: "", download_url_field: "direct_link" }, resolve_url: n.target.value }
                  }))
                }
              ),
              /* @__PURE__ */ c("p", { className: `text-xs ${C}`, children: [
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
                /* @__PURE__ */ a("button", { type: "button", onClick: () => Q(null), className: `px-3 py-1.5 text-sm rounded border ${P}`, children: t.cancel }),
                /* @__PURE__ */ a("button", { type: "button", onClick: Jt, className: "px-3 py-1.5 text-sm rounded bg-blue-600 text-white", children: t.save })
              ] })
            ] })
          ] }),
          K === "google" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ a("p", { className: `text-sm ${C}`, children: zt?.connected || $e.google_oauth_connected ? "✓ Google Drive connected" : "Connect Google account for private files and folder listing without API key." }),
            /* @__PURE__ */ a(H, { label: t.oauthClientId, children: /* @__PURE__ */ a("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, value: nt, onChange: (n) => Ft(n.target.value) }) }),
            /* @__PURE__ */ a(H, { label: t.oauthClientSecret, children: /* @__PURE__ */ a("input", { type: "password", className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, value: at, onChange: (n) => jt(n.target.value) }) }),
            /* @__PURE__ */ a(H, { label: t.oauthRedirect, children: /* @__PURE__ */ a("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, value: lt, onChange: (n) => Gt(n.target.value) }) }),
            /* @__PURE__ */ a("button", { type: "button", onClick: Qt, className: "px-4 py-2 rounded bg-blue-600 text-white text-sm", children: t.connectGoogle })
          ] }),
          K === "ytdlp" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ a("p", { className: `text-sm ${C}`, children: t.ytdlpHint }),
            /* @__PURE__ */ c("div", { className: `rounded border p-3 text-sm space-y-1 ${r ? "border-slate-600" : "border-slate-200"}`, children: [
              /* @__PURE__ */ c("div", { children: [
                t.ytdlpInstalled,
                ": ",
                /* @__PURE__ */ a("span", { className: "font-medium", children: y?.installed_version || t.ytdlpMissing })
              ] }),
              /* @__PURE__ */ c("div", { children: [
                t.ytdlpLatest,
                ": ",
                /* @__PURE__ */ a("span", { className: "font-medium", children: y?.latest_version || "—" })
              ] }),
              y?.update?.message && /* @__PURE__ */ a("div", { className: y.update.ok === !1 ? "text-red-500" : C, children: xt(y.update.message, o) })
            ] }),
            /* @__PURE__ */ a(
              "button",
              {
                type: "button",
                disabled: !!y?.update?.running,
                onClick: Bt,
                className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50",
                children: y?.update?.running ? t.ytdlpUpdating : y?.installed ? t.ytdlpUpdate : t.ytdlpInstall
              }
            ),
            /* @__PURE__ */ c("div", { className: `rounded border p-3 text-sm ${r ? "border-slate-600" : "border-slate-200"}`, children: [
              /* @__PURE__ */ a("p", { className: y?.ffmpeg_available ? "text-emerald-500" : "text-amber-500", children: y?.ffmpeg_available ? t.ffmpegOk : t.ffmpegMissing }),
              !y?.ffmpeg_available && /* @__PURE__ */ a(
                "button",
                {
                  type: "button",
                  disabled: !!y?.ffmpeg_install?.running,
                  onClick: Wt,
                  className: `mt-2 px-3 py-1.5 rounded border ${P}`,
                  children: y?.ffmpeg_install?.running ? t.ffmpegInstalling : t.ffmpegInstall
                }
              ),
              y?.ffmpeg_install?.message && /* @__PURE__ */ a("p", { className: `mt-2 text-xs ${C}`, children: xt(y.ffmpeg_install.message, o) })
            ] }),
            /* @__PURE__ */ a("div", { className: `rounded border p-3 text-sm ${r ? "border-slate-600" : "border-slate-200"}`, children: /* @__PURE__ */ a("p", { className: y?.js_runtime_used ? "text-emerald-500" : "text-amber-500", children: y?.js_runtime_used ? o === "vi" ? "Deno đã sẵn sàng cho YouTube." : "Deno is available for YouTube." : y?.node_available ? o === "vi" ? "Chưa có Deno. Máy có Node nhưng Download Manager không dùng Node vì tốn nhiều CPU và RAM hơn. Không có Deno, YouTube vẫn tải được nhưng một số định dạng có thể thiếu." : "Deno is not installed. Node is present, but Download Manager does not use Node because it costs much more CPU and RAM. Without Deno, YouTube downloads still work, but some formats may be missing." : o === "vi" ? "Chưa có Deno. Không có Deno, YouTube vẫn tải được nhưng một số định dạng có thể thiếu. Không tự cài thêm." : "Deno is not installed. Without Deno, YouTube downloads still work, but some formats may be missing. It is not installed automatically." }) }),
            /* @__PURE__ */ c("div", { id: "dm-ytdlp-cookies", className: `rounded border p-3 text-sm space-y-2 ${r ? "border-slate-600" : "border-slate-200"}`, children: [
              /* @__PURE__ */ a("div", { className: "font-medium", children: o === "vi" ? "Cookies YouTube" : "YouTube cookies" }),
              /* @__PURE__ */ a("p", { className: C, children: y?.cookies_set ? (o === "vi" ? "Đã lưu cookies" : "Cookies set") + (y.cookies_updated_at ? " · " + new Date(y.cookies_updated_at * 1e3).toLocaleString() : "") : o === "vi" ? "Chưa lưu cookies" : "No cookies saved" }),
              /* @__PURE__ */ a("p", { className: `text-xs ${C}`, children: o === "vi" ? "Nếu YouTube báo cần xác nhận không phải bot, xuất tệp cookies.txt dạng Netscape bằng tiện ích trình duyệt. Nên dùng tài khoản Google phụ hoặc tài khoản riêng. Mở cửa sổ riêng tư, đăng nhập, xuất cookies, rồi đóng cửa sổ riêng tư mà không đăng xuất để cookies không bị thu hồi. Cookies có thể hết hạn hoặc bị YouTube đổi, khi đó hãy xuất lại." : "If YouTube asks to confirm you are not a bot, export a Netscape cookies.txt with a browser extension. Use a dedicated or secondary Google account. Open a private window, sign in, export the cookies, then close the private window without signing out so the cookies are not revoked. Cookies expire or get rotated, so export them again when that happens." }),
              /* @__PURE__ */ a(
                "textarea",
                {
                  className: `w-full min-h-[90px] px-2 py-1.5 rounded border text-xs ${r ? "bg-slate-800 border-slate-600" : "bg-white border-slate-300"}`,
                  placeholder: o === "vi" ? "Dán nội dung cookies.txt vào đây" : "Paste cookies.txt here",
                  value: Re,
                  onChange: (n) => Ee(n.target.value)
                }
              ),
              /* @__PURE__ */ a(
                "input",
                {
                  type: "file",
                  accept: ".txt,text/plain",
                  onChange: (n) => {
                    const s = n.target.files && n.target.files[0];
                    s && s.text().then(Ee).catch(() => ve(o === "vi" ? "Không đọc được tệp" : "Could not read the file"));
                  }
                }
              ),
              /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    className: "px-3 py-1.5 rounded bg-blue-600 text-white disabled:opacity-50",
                    disabled: !Re.trim(),
                    onClick: async () => {
                      try {
                        await k("/api/download_manager/ytdlp/cookies", { method: "POST", body: { content: Re } }), Ee(""), ve(o === "vi" ? "Đã lưu cookies" : "Cookies saved"), await ge();
                      } catch (n) {
                        ve(n.message || String(n));
                      }
                    },
                    children: o === "vi" ? "Lưu cookies" : "Save cookies"
                  }
                ),
                y?.cookies_set && /* @__PURE__ */ a(
                  "button",
                  {
                    type: "button",
                    className: `px-3 py-1.5 rounded border ${P}`,
                    onClick: async () => {
                      try {
                        await k("/api/download_manager/ytdlp/cookies", { method: "DELETE" }), ve(o === "vi" ? "Đã xóa cookies" : "Cookies removed"), await ge();
                      } catch (n) {
                        ve(n.message || String(n));
                      }
                    },
                    children: o === "vi" ? "Xóa cookies" : "Remove cookies"
                  }
                )
              ] }),
              et && /* @__PURE__ */ a("p", { className: `text-xs ${C}`, children: et })
            ] })
          ] }),
          K === "aria2" && /* @__PURE__ */ c("div", { className: "space-y-4", children: [
            /* @__PURE__ */ c("p", { className: `text-sm ${C}`, children: [
              t.aria2AutoStartHint,
              " Log:",
              " ",
              /* @__PURE__ */ a("code", { className: "text-xs", children: "/opt/copanel/config/download_manager/aria2.log" })
            ] }),
            /* @__PURE__ */ c("label", { className: "flex items-center gap-2 text-sm cursor-pointer", children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "checkbox",
                  checked: j.aria2_auto_start !== !1,
                  onChange: (n) => G((s) => ({ ...s, aria2_auto_start: n.target.checked }))
                }
              ),
              t.aria2AutoStart
            ] }),
            /* @__PURE__ */ a(H, { label: t.aria2Host, children: /* @__PURE__ */ a("input", { className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, value: j.aria2_rpc_host || "127.0.0.1", onChange: (n) => G((s) => ({ ...s, aria2_rpc_host: n.target.value })) }) }),
            /* @__PURE__ */ a(H, { label: t.aria2Port, children: /* @__PURE__ */ a("input", { type: "number", className: `w-32 px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, value: j.aria2_rpc_port ?? 6800, onChange: (n) => G((s) => ({ ...s, aria2_rpc_port: Number(n.target.value) })) }) }),
            /* @__PURE__ */ a(H, { label: t.aria2Secret, children: /* @__PURE__ */ a("input", { type: "password", placeholder: $e.aria2_rpc_secret_set ? "••••••••" : "", className: `w-full px-2 py-1.5 text-sm rounded border ${r ? "bg-slate-800 border-slate-600" : ""}`, onChange: (n) => G((s) => ({ ...s, aria2_rpc_secret: n.target.value })) }) })
          ] })
        ] })
      ] }),
      K !== "file-hosting" && /* @__PURE__ */ c("div", { className: "flex justify-end gap-2 mt-4 pt-3 border-t border-slate-700/30", children: [
        /* @__PURE__ */ a("button", { type: "button", onClick: () => ke(!1), className: `px-4 py-2 rounded border ${P}`, children: t.cancel }),
        /* @__PURE__ */ a("button", { type: "button", onClick: Kt, className: "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700", children: t.save })
      ] })
    ] }),
    /* @__PURE__ */ a(
      We,
      {
        open: !!oe,
        onClose: () => {
          Pe(null), Oe(null);
        },
        title: t.selectFolder,
        children: oe && /* @__PURE__ */ c("div", { className: "p-4", children: [
          /* @__PURE__ */ a("div", { className: `text-xs mb-2 font-mono ${C}`, children: oe.current }),
          oe.parent && /* @__PURE__ */ c("button", { type: "button", onClick: () => ut(oe.parent), className: "text-sm text-blue-500 mb-2 flex items-center gap-1", children: [
            /* @__PURE__ */ a(T.ArrowUp, { className: "w-4 h-4" }),
            " .."
          ] }),
          /* @__PURE__ */ a("div", { className: "max-h-48 overflow-y-auto border rounded mb-3", children: oe.entries.map((n) => /* @__PURE__ */ c(
            "button",
            {
              type: "button",
              onClick: () => ut(n.path),
              className: "w-full text-left px-3 py-1.5 text-sm flex items-center gap-2 hover:bg-blue-500/10",
              children: [
                /* @__PURE__ */ a(T.Folder, { className: "w-4 h-4 text-amber-500" }),
                n.name
              ]
            },
            n.path
          )) }),
          /* @__PURE__ */ c("button", { type: "button", onClick: () => Xt(oe.current), className: "w-full py-2 rounded bg-blue-600 text-white text-sm", children: [
            t.selectFolder,
            ": ",
            oe.current
          ] })
        ] })
      }
    )
  ] }) });
}
function B({ label: e, value: o, mono: r, error: t }) {
  return /* @__PURE__ */ c("div", { className: "flex gap-2", children: [
    /* @__PURE__ */ c("span", { className: "text-slate-500 shrink-0 w-24", children: [
      e,
      ":"
    ] }),
    /* @__PURE__ */ a("span", { className: `truncate ${r ? "font-mono text-xs" : ""} ${t ? "text-red-500" : ""}`, title: o, children: o })
  ] });
}
function H({ label: e, children: o }) {
  return /* @__PURE__ */ c("div", { children: [
    /* @__PURE__ */ a("div", { className: "text-sm font-medium text-blue-500 mb-1", children: e }),
    o
  ] });
}
export {
  Cr as default
};
