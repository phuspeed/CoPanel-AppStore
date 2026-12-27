var Re = Object.defineProperty;
var je = (e, t, n) => t in e ? Re(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var P = (e, t, n) => je(e, typeof t != "symbol" ? t + "" : t, n);
import { jsx as l, jsxs as h } from "react/jsx-runtime";
import { createContext as xe, useContext as ve, Fragment as Le, useState as z, useEffect as we, useRef as ue, useMemo as $e, useCallback as Ie } from "react";
import * as T from "lucide-react";
import { useOutletContext as Fe } from "react-router-dom";
const Oe = xe(null);
function Ue() {
  return ve(Oe);
}
const We = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function ke() {
  const e = Ue(), t = Fe();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : We);
}
class pe extends Error {
  constructor(n, r, o, s) {
    super(r);
    P(this, "code");
    P(this, "status");
    P(this, "details");
    this.code = n, this.status = o, this.details = s;
  }
}
async function q(e, t = {}) {
  const n = typeof window < "u" ? localStorage.getItem("copanel_token") : null, r = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  n && (r.Authorization = `Bearer ${n}`);
  const o = {
    method: t.method || "GET",
    headers: r,
    signal: t.signal
  };
  t.body !== void 0 && (o.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const s = await fetch(e, o);
  let a = null;
  const i = await s.text();
  if (i)
    try {
      a = JSON.parse(i);
    } catch {
      a = i;
    }
  if (t.raw)
    return a;
  if (!s.ok) {
    const d = a && typeof a == "object" && a.error ? a.error : { code: `HTTP_${s.status}`, message: typeof a == "string" ? a : a?.detail || s.statusText };
    throw new pe(d.code || `HTTP_${s.status}`, d.message || "Request failed", s.status, d.details);
  }
  if (a && typeof a == "object" && "status" in a) {
    if (a.status === "success")
      return a.data !== void 0 ? a.data : a;
    if (a.status === "error" && a.error)
      throw new pe(a.error.code, a.error.message, s.status, a.error.details);
  }
  return a;
}
const Se = "copanel-session-expired", Ge = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Ve(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function De(e) {
  if (!e) return !1;
  for (const t of Ge)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Be() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Se));
}
function F() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function Ke(e) {
  const t = {};
  e && new Headers(e).forEach((o, s) => {
    t[s] = o;
  });
  const n = F();
  return n && (t.Authorization = `Bearer ${n}`), t;
}
function Ce(e, t = {}) {
  const n = Ke(t.headers);
  return fetch(e, { ...t, headers: n }).then((r) => (r.status === 401 && !De(Ve(e)) && Be(), r));
}
async function He() {
  if (!F()) return null;
  try {
    const e = await Ce("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const qe = "copanel-platform-sse-degraded", B = 2e3, Je = 6e4, Xe = 3;
async function Ye(e, t, n) {
  const r = e.getReader(), o = new TextDecoder();
  let s = "", a = "message", i = [];
  const d = () => {
    i.length && n(a, i.join(`
`)), a = "message", i = [];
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
      const { done: u, value: m } = await r.read();
      if (u) {
        if (s += o.decode(), s) {
          const f = s;
          s = "", f === "" ? d() : f.startsWith("event:") ? a = f.slice(6).trim() : f.startsWith("data:") && i.push(f.slice(5).replace(/^ /, ""));
        }
        d();
        return;
      }
      s += o.decode(m, { stream: !0 });
      const k = s.split(/\r?\n/);
      s = k.pop() ?? "";
      for (const f of k) {
        if (f === "") {
          d();
          continue;
        }
        if (!f.startsWith(":")) {
          if (f.startsWith("event:")) {
            a = f.slice(6).trim();
            continue;
          }
          f.startsWith("data:") && i.push(f.slice(5).replace(/^ /, ""));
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
class Qe {
  constructor() {
    P(this, "abort", null);
    P(this, "handlers", /* @__PURE__ */ new Map());
    P(this, "retryDelay", B);
    P(this, "retryTimer", null);
    P(this, "failureCount", 0);
    P(this, "connecting", !1);
    P(this, "streamOpen", !1);
    P(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    P(this, "gaveUp", !1);
  }
  on(t, n) {
    let r = this.handlers.get(t);
    return r || (r = /* @__PURE__ */ new Set(), this.handlers.set(t, r)), r.add(n), this.ensureConnected(), () => {
      r.delete(n), r.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, n) {
    const r = this.handlers.get(t);
    r && r.forEach((o) => {
      try {
        o(n);
      } catch (s) {
        console.error("event handler failed", t, s);
      }
    });
  }
  async buildUrl() {
    if (!F()) return null;
    const t = await He();
    return t ? `/api/platform/events?${new URLSearchParams({
      topics: "jobs,notifications",
      ticket: t
    }).toString()}` : null;
  }
  ensureConnected() {
    this.authFailed || this.gaveUp || this.streamOpen || this.connecting || typeof document < "u" && document.hidden || F() && (this.connecting = !0, this.buildUrl().then((t) => {
      if (this.connecting = !1, !(this.streamOpen || this.handlers.size === 0) && !(this.authFailed || this.gaveUp)) {
        if (!t) {
          if (!F()) {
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
      if (this.failureCount = 0, this.retryDelay = B, await Ye(r.body, n.signal, (o, s) => {
        this.onStreamMessage(), (o === "jobs" || o === "notifications") && this.parseAndEmit(o, s);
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
    if (!F()) {
      this.stopForAuthFailure();
      return;
    }
    try {
      if ((await Ce("/api/auth/me")).status === 401 || !F()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Xe;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = B;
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Je), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = B);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(qe));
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
    (this.authFailed || this.gaveUp) && !n || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = B, this.handlers.size > 0 && F() && this.ensureConnected());
  }
}
const ee = new Qe();
function Ze(e) {
  ee.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || Ze();
});
typeof window < "u" && window.addEventListener(Se, () => {
  ee.stop();
});
function Ne(e) {
  let t = e;
  const n = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (r) => {
      const o = typeof r == "function" ? r(t) : r;
      if (!o || Object.keys(o).length === 0) return;
      let s = !1;
      for (const a of Object.keys(o))
        if (t[a] !== o[a]) {
          s = !0;
          break;
        }
      s && (t = { ...t, ...o }, n.forEach((a) => a()));
    },
    subscribe: (r) => (n.add(r), () => n.delete(r))
  };
}
const Ae = Ne({ jobs: {}, order: [], lastFetch: 0 });
function et() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function he(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function U(e, t, n) {
  if (!e || typeof e != "object") return;
  const r = he(e[t], n);
  if (r) return r;
  const o = he(e[`${t}_i18n`], n);
  if (o) return o;
  const s = e[`${t}_${n}`];
  if (typeof s == "string" && s) return s;
  const a = e[`${t}_en`];
  if (typeof a == "string" && a) return a;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function tt(e) {
  const t = et(), n = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: U(e, "title", t) || U(n, "title", t) || e?.title || "",
    message: U(e, "message", t) || U(n, "message", t) || e?.message,
    error: U(e, "error", t) || U(n, "error", t) || e?.error || null
  };
}
function me(e) {
  const t = tt(e);
  Ae.setState((n) => {
    const r = { ...n.jobs, [t.id]: { ...n.jobs[t.id], ...t } };
    let o = n.order;
    return o.includes(t.id) || (o = [t.id, ...o].slice(0, 200)), { jobs: r, order: o };
  });
}
ee.on("jobs", (e) => {
  if (e?.job) {
    me(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = Ae.getState().jobs[e.job_id];
    t && me({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const se = Ne({ inbox: [], unread: 0, toasts: [] }), rt = 6e3;
function nt() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function fe(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function Q(e, t, n) {
  if (!e || typeof e != "object") return;
  const r = fe(e[t], n);
  if (r) return r;
  const o = fe(e[`${t}_i18n`], n);
  if (o) return o;
  const s = e[`${t}_${n}`];
  if (typeof s == "string" && s) return s;
  const a = e[`${t}_en`];
  if (typeof a == "string" && a) return a;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function st(e) {
  const t = nt(), n = e?.payload && typeof e.payload == "object" ? e.payload : {}, r = Q(e, "title", t) || Q(n, "title", t) || e?.title || "", o = Q(e, "body", t) || Q(n, "body", t) || e?.body || null;
  return {
    ...e,
    title: r,
    body: o
  };
}
function ot(e) {
  se.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    se.setState((t) => ({ toasts: t.toasts.filter((n) => n.id !== e.id) }));
  }, rt);
}
ee.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = st(e.notification);
    ot({ ...t, ephemeral: !0 }), se.setState((n) => ({
      inbox: [t, ...n.inbox].slice(0, 200),
      unread: n.unread + 1
    }));
  }
});
function Te(e) {
  var t, n, r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (n = Te(e[t])) && (r && (r += " "), r += n);
  } else for (n in e) e[n] && (r && (r += " "), r += n);
  return r;
}
function at() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++) (e = arguments[n]) && (t = Te(e)) && (r && (r += " "), r += t);
  return r;
}
const ae = "-", it = (e) => {
  const t = ct(e), {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: (a) => {
      const i = a.split(ae);
      return i[0] === "" && i.length !== 1 && i.shift(), _e(i, t) || lt(a);
    },
    getConflictingClassGroupIds: (a, i) => {
      const d = n[a] || [];
      return i && r[a] ? [...d, ...r[a]] : d;
    }
  };
}, _e = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const n = e[0], r = t.nextPart.get(n), o = r ? _e(e.slice(1), r) : void 0;
  if (o)
    return o;
  if (t.validators.length === 0)
    return;
  const s = e.join(ae);
  return t.validators.find(({
    validator: a
  }) => a(s))?.classGroupId;
}, ge = /^\[(.+)\]$/, lt = (e) => {
  if (ge.test(e)) {
    const t = ge.exec(e)[1], n = t?.substring(0, t.indexOf(":"));
    if (n)
      return "arbitrary.." + n;
  }
}, ct = (e) => {
  const {
    theme: t,
    prefix: n
  } = e, r = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return ut(Object.entries(e.classGroups), n).forEach(([s, a]) => {
    oe(a, r, s, t);
  }), r;
}, oe = (e, t, n, r) => {
  e.forEach((o) => {
    if (typeof o == "string") {
      const s = o === "" ? t : be(t, o);
      s.classGroupId = n;
      return;
    }
    if (typeof o == "function") {
      if (dt(o)) {
        oe(o(r), t, n, r);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: n
      });
      return;
    }
    Object.entries(o).forEach(([s, a]) => {
      oe(a, be(t, s), n, r);
    });
  });
}, be = (e, t) => {
  let n = e;
  return t.split(ae).forEach((r) => {
    n.nextPart.has(r) || n.nextPart.set(r, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), n = n.nextPart.get(r);
  }), n;
}, dt = (e) => e.isThemeGetter, ut = (e, t) => t ? e.map(([n, r]) => {
  const o = r.map((s) => typeof s == "string" ? t + s : typeof s == "object" ? Object.fromEntries(Object.entries(s).map(([a, i]) => [t + a, i])) : s);
  return [n, o];
}) : e, pt = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  const o = (s, a) => {
    n.set(s, a), t++, t > e && (t = 0, r = n, n = /* @__PURE__ */ new Map());
  };
  return {
    get(s) {
      let a = n.get(s);
      if (a !== void 0)
        return a;
      if ((a = r.get(s)) !== void 0)
        return o(s, a), a;
    },
    set(s, a) {
      n.has(s) ? n.set(s, a) : o(s, a);
    }
  };
}, Pe = "!", ht = (e) => {
  const {
    separator: t,
    experimentalParseClassName: n
  } = e, r = t.length === 1, o = t[0], s = t.length, a = (i) => {
    const d = [];
    let u = 0, m = 0, k;
    for (let g = 0; g < i.length; g++) {
      let b = i[g];
      if (u === 0) {
        if (b === o && (r || i.slice(g, g + s) === t)) {
          d.push(i.slice(m, g)), m = g + s;
          continue;
        }
        if (b === "/") {
          k = g;
          continue;
        }
      }
      b === "[" ? u++ : b === "]" && u--;
    }
    const f = d.length === 0 ? i : i.substring(m), A = f.startsWith(Pe), N = A ? f.substring(1) : f, v = k && k > m ? k - m : void 0;
    return {
      modifiers: d,
      hasImportantModifier: A,
      baseClassName: N,
      maybePostfixModifierPosition: v
    };
  };
  return n ? (i) => n({
    className: i,
    parseClassName: a
  }) : a;
}, mt = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let n = [];
  return e.forEach((r) => {
    r[0] === "[" ? (t.push(...n.sort(), r), n = []) : n.push(r);
  }), t.push(...n.sort()), t;
}, ft = (e) => ({
  cache: pt(e.cacheSize),
  parseClassName: ht(e),
  ...it(e)
}), gt = /\s+/, bt = (e, t) => {
  const {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: o
  } = t, s = [], a = e.trim().split(gt);
  let i = "";
  for (let d = a.length - 1; d >= 0; d -= 1) {
    const u = a[d], {
      modifiers: m,
      hasImportantModifier: k,
      baseClassName: f,
      maybePostfixModifierPosition: A
    } = n(u);
    let N = !!A, v = r(N ? f.substring(0, A) : f);
    if (!v) {
      if (!N) {
        i = u + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (v = r(f), !v) {
        i = u + (i.length > 0 ? " " + i : i);
        continue;
      }
      N = !1;
    }
    const g = mt(m).join(":"), b = k ? g + Pe : g, S = b + v;
    if (s.includes(S))
      continue;
    s.push(S);
    const M = o(v, N);
    for (let E = 0; E < M.length; ++E) {
      const c = M[E];
      s.push(b + c);
    }
    i = u + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function yt() {
  let e = 0, t, n, r = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (n = ze(t)) && (r && (r += " "), r += n);
  return r;
}
const ze = (e) => {
  if (typeof e == "string")
    return e;
  let t, n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = ze(e[r])) && (n && (n += " "), n += t);
  return n;
};
function xt(e, ...t) {
  let n, r, o, s = a;
  function a(d) {
    const u = t.reduce((m, k) => k(m), e());
    return n = ft(u), r = n.cache.get, o = n.cache.set, s = i, i(d);
  }
  function i(d) {
    const u = r(d);
    if (u)
      return u;
    const m = bt(d, n);
    return o(d, m), m;
  }
  return function() {
    return s(yt.apply(null, arguments));
  };
}
const y = (e) => {
  const t = (n) => n[e] || [];
  return t.isThemeGetter = !0, t;
}, Me = /^\[(?:([a-z-]+):)?(.+)\]$/i, vt = /^\d+\/\d+$/, wt = /* @__PURE__ */ new Set(["px", "full", "screen"]), kt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, St = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Ct = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Nt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, At = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, L = (e) => W(e) || wt.has(e) || vt.test(e), $ = (e) => G(e, "length", jt), W = (e) => !!e && !Number.isNaN(Number(e)), re = (e) => G(e, "number", W), K = (e) => !!e && Number.isInteger(Number(e)), Tt = (e) => e.endsWith("%") && W(e.slice(0, -1)), p = (e) => Me.test(e), I = (e) => kt.test(e), _t = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Pt = (e) => G(e, _t, Ee), zt = (e) => G(e, "position", Ee), Mt = /* @__PURE__ */ new Set(["image", "url"]), Et = (e) => G(e, Mt, $t), Rt = (e) => G(e, "", Lt), H = () => !0, G = (e, t, n) => {
  const r = Me.exec(e);
  return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1;
}, jt = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  St.test(e) && !Ct.test(e)
), Ee = () => !1, Lt = (e) => Nt.test(e), $t = (e) => At.test(e), It = () => {
  const e = y("colors"), t = y("spacing"), n = y("blur"), r = y("brightness"), o = y("borderColor"), s = y("borderRadius"), a = y("borderSpacing"), i = y("borderWidth"), d = y("contrast"), u = y("grayscale"), m = y("hueRotate"), k = y("invert"), f = y("gap"), A = y("gradientColorStops"), N = y("gradientColorStopPositions"), v = y("inset"), g = y("margin"), b = y("opacity"), S = y("padding"), M = y("saturate"), E = y("scale"), c = y("sepia"), w = y("skew"), R = y("space"), _ = y("translate"), C = () => ["auto", "contain", "none"], V = () => ["auto", "hidden", "clip", "visible", "scroll"], O = () => ["auto", p, t], x = () => [p, t], ie = () => ["", L, $], X = () => ["auto", W, p], le = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], Y = () => ["solid", "dashed", "dotted", "double", "none"], ce = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], te = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], D = () => ["", "0", p], de = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], j = () => [W, p];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [H],
      spacing: [L, $],
      blur: ["none", "", I, p],
      brightness: j(),
      borderColor: [e],
      borderRadius: ["none", "", "full", I, p],
      borderSpacing: x(),
      borderWidth: ie(),
      contrast: j(),
      grayscale: D(),
      hueRotate: j(),
      invert: D(),
      gap: x(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Tt, $],
      inset: O(),
      margin: O(),
      opacity: j(),
      padding: x(),
      saturate: j(),
      scale: j(),
      sepia: D(),
      skew: j(),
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
        columns: [I]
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
        object: [...le(), p]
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
        inset: [v]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [v]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [v]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [v]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [v]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [v]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [v]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [v]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [v]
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
        z: ["auto", K, p]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: O()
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
        grow: D()
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: D()
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: ["first", "last", "none", K, p]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [H]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", K, p]
        }, p]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": X()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": X()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [H]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [K, p]
        }, p]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": X()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": X()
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
        justify: ["normal", ...te()]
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
        content: ["normal", ...te(), "baseline"]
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
        "place-content": [...te(), "baseline"]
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
        p: [S]
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: [S]
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: [S]
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: [S]
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: [S]
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: [S]
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: [S]
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: [S]
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: [S]
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: [g]
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: [g]
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: [g]
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: [g]
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: [g]
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: [g]
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: [g]
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: [g]
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: [g]
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/space
       */
      "space-x": [{
        "space-x": [R]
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
        "space-y": [R]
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
          screen: [I]
        }, I]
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
        text: ["base", I, $]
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
        font: [H]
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
        "line-clamp": ["none", W, re]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose", L, p]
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
        "placeholder-opacity": [b]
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
        "text-opacity": [b]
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
        decoration: ["auto", "from-font", L, $]
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": ["auto", L, p]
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
        "bg-opacity": [b]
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
        bg: [...le(), zt]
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
        bg: ["auto", "cover", "contain", Pt]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Et]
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
        from: [N]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [N]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [N]
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: [A]
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: [A]
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: [A]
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
        "border-opacity": [b]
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
        "divide-opacity": [b]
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
        outline: ["", ...Y()]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [L, p]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: [L, $]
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
        ring: ie()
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
        "ring-opacity": [b]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [L, $]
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
        shadow: ["", "inner", "none", I, Rt]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [H]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [b]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ce(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ce()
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
        contrast: [d]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", I, p]
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: [u]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [m]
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
        saturate: [M]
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
        "backdrop-contrast": [d]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": [u]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [m]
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
        "backdrop-opacity": [b]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [M]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", p]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: j()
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
        delay: j()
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
        scale: [E]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [E]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [E]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [K, p]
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
        "skew-x": [w]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [w]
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
        stroke: [L, $, re]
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
}, Ft = /* @__PURE__ */ xt(It);
function Ot(...e) {
  return Ft(at(e));
}
const Ut = "copanel_mobile_desktop_site";
function Wt() {
  try {
    return localStorage.getItem(Ut) === "1";
  } catch {
    return !1;
  }
}
function Gt(e = window.innerWidth) {
  return Wt() || e >= 1024;
}
const Vt = xe(null);
function Dt() {
  return ve(Vt);
}
function Bt() {
  return Dt()?.isWindowed === !0;
}
function Kt({ children: e, className: t, constrained: n = !1 }) {
  const { theme: r } = ke(), o = Bt(), s = r === "dark", a = !o && !Gt();
  return /* @__PURE__ */ l(
    "div",
    {
      className: Ot(
        "flex flex-col transition-colors duration-200",
        o ? "h-full min-h-0" : a ? "min-h-0" : "min-h-screen",
        s ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !o && n && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
const Ht = {
  title: "CoAgent",
  subtitle: "AI SysAdmin for your VPS",
  placeholder: "Ask CoAgent… e.g. Why is my site returning 502?",
  send: "Send",
  thinking: "CoAgent is thinking…",
  empty: "Ask anything about your VPS. CoAgent can inspect metrics, logs, and propose safe fixes.",
  approve: "Approve & Run",
  cancel: "Cancel",
  actionPending: "Action requires your confirmation",
  actionRunning: "Executing…",
  actionDone: "Action completed",
  actionFailed: "Action failed",
  actionCancelled: "Action cancelled",
  settings: "Settings",
  save: "Save",
  saved: "Settings saved",
  baseUrl: "API Base URL",
  apiKey: "API Key",
  model: "Model",
  enabled: "Enable CoAgent",
  apiKeyHint: "Leave blank to keep the current key",
  apiKeySet: "API key is configured",
  apiKeyMissing: "API key not set",
  close: "Close",
  clearChat: "Clear chat",
  you: "You",
  agent: "CoAgent",
  risk: "Risk",
  command: "Command preview",
  error: "Error",
  quickTitle: "Quick prompts"
}, qt = {
  title: "CoAgent",
  subtitle: "AI SysAdmin cho VPS của bạn",
  placeholder: "Hỏi CoAgent… ví dụ: Vì sao trang web bị lỗi 502?",
  send: "Gửi",
  thinking: "CoAgent đang suy nghĩ…",
  empty: "Hỏi bất cứ điều gì về VPS. CoAgent có thể xem metrics, log và đề xuất thao tác an toàn.",
  approve: "Đồng ý thực thi",
  cancel: "Hủy bỏ",
  actionPending: "Thao tác cần bạn xác nhận",
  actionRunning: "Đang thực thi…",
  actionDone: "Thao tác hoàn tất",
  actionFailed: "Thao tác thất bại",
  actionCancelled: "Đã hủy thao tác",
  settings: "Cài đặt",
  save: "Lưu",
  saved: "Đã lưu cấu hình",
  baseUrl: "API Base URL",
  apiKey: "API Key",
  model: "Model",
  enabled: "Bật CoAgent",
  apiKeyHint: "Để trống nếu muốn giữ key hiện tại",
  apiKeySet: "Đã cấu hình API key",
  apiKeyMissing: "Chưa có API key",
  close: "Đóng",
  clearChat: "Xóa hội thoại",
  you: "Bạn",
  agent: "CoAgent",
  risk: "Mức rủi ro",
  command: "Lệnh / script sẽ chạy",
  error: "Lỗi",
  quickTitle: "Gợi ý nhanh"
}, J = { en: Ht, vi: qt }, Jt = {
  en: [
    "Check current VPS resource usage",
    "Why might the website return 502/504?",
    "Optimize RAM and clear system cache",
    "Create a reverse proxy for app.domain.com pointing to port 8000"
  ],
  vi: [
    "Kiểm tra tài nguyên VPS hiện tại",
    "Vì sao trang web bị lỗi 502/504?",
    "Tối ưu RAM và dọn cache hệ thống",
    "Tạo Reverse Proxy cho domain app.domain.com trỏ về port 8000"
  ]
};
function Xt({
  action: e,
  language: t,
  onApprove: n,
  onCancel: r
}) {
  const o = J[t], s = e.status || "pending", a = (e.risk || "medium").toLowerCase(), i = a === "high" ? "text-red-600 dark:text-red-400" : a === "low" ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400";
  return /* @__PURE__ */ l("div", { className: "mt-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 dark:bg-amber-500/10", children: /* @__PURE__ */ h("div", { className: "flex items-start gap-2", children: [
    /* @__PURE__ */ l(T.AlertTriangle, { className: "mt-0.5 h-5 w-5 shrink-0 text-amber-500" }),
    /* @__PURE__ */ h("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ l("div", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: o.actionPending }),
      /* @__PURE__ */ l("div", { className: "mt-1 text-sm text-slate-800 dark:text-slate-200", children: e.title }),
      /* @__PURE__ */ h("div", { className: `mt-1 text-xs font-medium ${i}`, children: [
        o.risk,
        ": ",
        a
      ] }),
      /* @__PURE__ */ h("div", { className: "mt-2", children: [
        /* @__PURE__ */ l("div", { className: "text-[11px] uppercase tracking-wide text-slate-500", children: o.command }),
        /* @__PURE__ */ l("pre", { className: "mt-1 overflow-x-auto rounded-lg bg-slate-900/90 p-2 text-xs text-emerald-300", children: e.command_preview })
      ] }),
      e.args && Object.keys(e.args).length > 0 && /* @__PURE__ */ l("pre", { className: "mt-2 overflow-x-auto rounded-lg bg-white/60 p-2 text-[11px] text-slate-700 dark:bg-black/30 dark:text-slate-300", children: JSON.stringify(e.args, null, 2) }),
      e.resultSummary && /* @__PURE__ */ l("div", { className: "mt-2 text-xs text-slate-700 dark:text-slate-300", children: e.resultSummary }),
      s === "pending" && /* @__PURE__ */ h("div", { className: "mt-3 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            onClick: () => n(e.action_id),
            className: "inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500",
            children: [
              /* @__PURE__ */ l(T.Check, { className: "h-3.5 w-3.5" }),
              o.approve
            ]
          }
        ),
        /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            onClick: () => r(e.action_id),
            className: "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200",
            children: [
              /* @__PURE__ */ l(T.X, { className: "h-3.5 w-3.5" }),
              o.cancel
            ]
          }
        )
      ] }),
      s === "running" && /* @__PURE__ */ h("div", { className: "mt-2 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300", children: [
        /* @__PURE__ */ l(T.Loader2, { className: "h-3.5 w-3.5 animate-spin" }),
        o.actionRunning
      ] }),
      s === "done" && /* @__PURE__ */ l("div", { className: "mt-2 text-xs font-medium text-emerald-600 dark:text-emerald-400", children: o.actionDone }),
      s === "failed" && /* @__PURE__ */ l("div", { className: "mt-2 text-xs font-medium text-red-600 dark:text-red-400", children: o.actionFailed }),
      s === "cancelled" && /* @__PURE__ */ l("div", { className: "mt-2 text-xs text-slate-500", children: o.actionCancelled })
    ] })
  ] }) });
}
function Z(e, t) {
  const n = [], r = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let o = 0, s, a = 0;
  for (; (s = r.exec(e)) !== null; ) {
    s.index > o && n.push(e.slice(o, s.index));
    const i = s[0], d = `${t}-${a++}`;
    if (i.startsWith("**") && i.endsWith("**"))
      n.push(/* @__PURE__ */ l("strong", { children: i.slice(2, -2) }, d));
    else if (i.startsWith("`") && i.endsWith("`"))
      n.push(
        /* @__PURE__ */ l("code", { className: "rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] dark:bg-slate-900", children: i.slice(1, -1) }, d)
      );
    else if (i.startsWith("*") && i.endsWith("*"))
      n.push(/* @__PURE__ */ l("em", { children: i.slice(1, -1) }, d));
    else if (i.startsWith("[")) {
      const u = i.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      u ? n.push(
        /* @__PURE__ */ l("a", { href: u[2], target: "_blank", rel: "noreferrer", className: "text-violet-600 underline dark:text-violet-300", children: u[1] }, d)
      ) : n.push(i);
    } else
      n.push(i);
    o = s.index + i.length;
  }
  return o < e.length && n.push(e.slice(o)), n;
}
function Yt({ content: e }) {
  const t = e.replace(/\r\n/g, `
`).split(`
`), n = [];
  let r = 0, o = 0;
  for (; r < t.length; ) {
    const s = t[r];
    if (s.trimStart().startsWith("```")) {
      const u = s.trimStart().slice(3).trim();
      r += 1;
      const m = [];
      for (; r < t.length && !t[r].trimStart().startsWith("```"); )
        m.push(t[r]), r += 1;
      r < t.length && (r += 1), n.push(
        /* @__PURE__ */ l(
          "pre",
          {
            className: "my-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[12px] text-slate-100",
            "data-lang": u || void 0,
            children: /* @__PURE__ */ l("code", { children: m.join(`
`) })
          },
          `b${o++}`
        )
      );
      continue;
    }
    if (!s.trim()) {
      r += 1;
      continue;
    }
    const a = s.match(/^(#{1,3})\s+(.*)$/);
    if (a) {
      const d = a[1].length, u = Z(a[2], `h${o}`);
      d === 1 ? n.push(
        /* @__PURE__ */ l("h1", { className: "mb-2 mt-3 text-base font-bold", children: u }, `b${o++}`)
      ) : d === 2 ? n.push(
        /* @__PURE__ */ l("h2", { className: "mb-2 mt-3 text-sm font-bold", children: u }, `b${o++}`)
      ) : n.push(
        /* @__PURE__ */ l("h3", { className: "mb-1 mt-2 text-sm font-semibold", children: u }, `b${o++}`)
      ), r += 1;
      continue;
    }
    if (/^\s*[-*]\s+/.test(s)) {
      const d = [];
      for (; r < t.length && /^\s*[-*]\s+/.test(t[r]); )
        d.push(t[r].replace(/^\s*[-*]\s+/, "")), r += 1;
      n.push(
        /* @__PURE__ */ l("ul", { className: "my-2 list-disc space-y-0.5 pl-5", children: d.map((u, m) => /* @__PURE__ */ l("li", { children: Z(u, `ul${o}-${m}`) }, m)) }, `b${o++}`)
      );
      continue;
    }
    if (/^\s*\d+\.\s+/.test(s)) {
      const d = [];
      for (; r < t.length && /^\s*\d+\.\s+/.test(t[r]); )
        d.push(t[r].replace(/^\s*\d+\.\s+/, "")), r += 1;
      n.push(
        /* @__PURE__ */ l("ol", { className: "my-2 list-decimal space-y-0.5 pl-5", children: d.map((u, m) => /* @__PURE__ */ l("li", { children: Z(u, `ol${o}-${m}`) }, m)) }, `b${o++}`)
      );
      continue;
    }
    const i = [s];
    for (r += 1; r < t.length && t[r].trim() && !t[r].trimStart().startsWith("```") && !/^(#{1,3})\s+/.test(t[r]) && !/^\s*[-*]\s+/.test(t[r]) && !/^\s*\d+\.\s+/.test(t[r]); )
      i.push(t[r]), r += 1;
    n.push(
      /* @__PURE__ */ l("p", { className: "my-2 whitespace-pre-wrap", children: i.map((d, u) => /* @__PURE__ */ h(Le, { children: [
        u > 0 ? `
` : null,
        Z(d, `p${o}-${u}`)
      ] }, u)) }, `b${o++}`)
    );
  }
  return /* @__PURE__ */ l("div", { className: "coagent-md text-[13px] leading-relaxed", children: n });
}
function Qt({
  message: e,
  language: t,
  onApprove: n,
  onCancel: r
}) {
  const o = J[t], s = e.role === "user";
  return /* @__PURE__ */ h("div", { className: `flex gap-2 ${s ? "justify-end" : "justify-start"}`, children: [
    !s && /* @__PURE__ */ l("div", { className: "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600/15 text-violet-600 dark:text-violet-300", children: /* @__PURE__ */ l(T.Bot, { className: "h-4 w-4" }) }),
    /* @__PURE__ */ h(
      "div",
      {
        className: `max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${s ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"}`,
        children: [
          /* @__PURE__ */ l("div", { className: `mb-1 text-[10px] font-semibold uppercase tracking-wide ${s ? "text-violet-100" : "text-slate-400"}`, children: s ? o.you : o.agent }),
          s ? /* @__PURE__ */ l("div", { className: "whitespace-pre-wrap", children: e.content }) : /* @__PURE__ */ l(Yt, { content: e.content }),
          !s && (e.pending_actions || []).map((a) => /* @__PURE__ */ l(
            Xt,
            {
              action: a,
              language: t,
              onApprove: n,
              onCancel: r
            },
            a.action_id
          ))
        ]
      }
    )
  ] });
}
function ye({
  language: e,
  disabled: t,
  onPick: n
}) {
  const r = J[e], o = Jt[e];
  return /* @__PURE__ */ h("div", { className: "space-y-2", children: [
    /* @__PURE__ */ l("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-slate-500", children: r.quickTitle }),
    /* @__PURE__ */ l("div", { className: "flex flex-wrap gap-2", children: o.map((s) => /* @__PURE__ */ l(
      "button",
      {
        type: "button",
        disabled: t,
        onClick: () => n(s),
        className: "rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left text-xs text-slate-700 hover:border-violet-400 hover:text-violet-700 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-400",
        children: s
      },
      s
    )) })
  ] });
}
function Zt({
  open: e,
  language: t,
  onClose: n
}) {
  const r = J[t], [o, s] = z(null), [a, i] = z(""), [d, u] = z(""), [m, k] = z(""), [f, A] = z(!0), [N, v] = z(!1), [g, b] = z(""), [S, M] = z("");
  if (we(() => {
    e && (b(""), M(""), u(""), (async () => {
      try {
        const c = await q("/api/coagent/config");
        s(c), i(c.base_url || ""), k(c.model || ""), A(!!c.enabled);
      } catch (c) {
        M(c?.message || String(c));
      }
    })());
  }, [e]), !e) return null;
  const E = async () => {
    v(!0), b(""), M("");
    try {
      const c = {
        base_url: a,
        model: m,
        enabled: f
      };
      d.trim() && (c.api_key = d.trim());
      const w = await q("/api/coagent/config", { method: "POST", body: c });
      s(w), u(""), b(r.saved);
    } catch (c) {
      M(c?.message || String(c));
    } finally {
      v(!1);
    }
  };
  return /* @__PURE__ */ l("div", { className: "absolute inset-0 z-20 flex justify-end bg-black/30 backdrop-blur-[1px]", children: /* @__PURE__ */ h("div", { className: "flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900", children: [
    /* @__PURE__ */ h("div", { className: "flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700", children: [
      /* @__PURE__ */ h("div", { className: "flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100", children: [
        /* @__PURE__ */ l(T.Settings, { className: "h-4 w-4" }),
        r.settings
      ] }),
      /* @__PURE__ */ l("button", { type: "button", onClick: n, className: "rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800", children: /* @__PURE__ */ l(T.X, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ h("div", { className: "flex-1 space-y-4 overflow-y-auto p-4", children: [
      /* @__PURE__ */ h("label", { className: "block space-y-1 text-sm", children: [
        /* @__PURE__ */ l("span", { className: "text-slate-600 dark:text-slate-300", children: r.baseUrl }),
        /* @__PURE__ */ l(
          "input",
          {
            value: a,
            onChange: (c) => i(c.target.value),
            className: "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800",
            placeholder: "https://api.domain.com/v1"
          }
        )
      ] }),
      /* @__PURE__ */ h("label", { className: "block space-y-1 text-sm", children: [
        /* @__PURE__ */ l("span", { className: "text-slate-600 dark:text-slate-300", children: r.apiKey }),
        /* @__PURE__ */ l(
          "input",
          {
            type: "password",
            value: d,
            onChange: (c) => u(c.target.value),
            className: "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800",
            placeholder: o?.api_key_masked || "sk-..."
          }
        ),
        /* @__PURE__ */ h("span", { className: "text-xs text-slate-500", children: [
          o?.api_key_set ? r.apiKeySet : r.apiKeyMissing,
          " — ",
          r.apiKeyHint
        ] })
      ] }),
      /* @__PURE__ */ h("label", { className: "block space-y-1 text-sm", children: [
        /* @__PURE__ */ l("span", { className: "text-slate-600 dark:text-slate-300", children: r.model }),
        /* @__PURE__ */ l(
          "input",
          {
            value: m,
            onChange: (c) => k(c.target.value),
            className: "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800",
            placeholder: "gpt-4o-mini"
          }
        )
      ] }),
      /* @__PURE__ */ h("label", { className: "flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200", children: [
        /* @__PURE__ */ l("input", { type: "checkbox", checked: f, onChange: (c) => A(c.target.checked) }),
        r.enabled
      ] }),
      g && /* @__PURE__ */ l("div", { className: "rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-300", children: g }),
      S && /* @__PURE__ */ l("div", { className: "rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300", children: S })
    ] }),
    /* @__PURE__ */ h("div", { className: "flex justify-end gap-2 border-t border-slate-200 p-4 dark:border-slate-700", children: [
      /* @__PURE__ */ l(
        "button",
        {
          type: "button",
          onClick: n,
          className: "rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-600",
          children: r.close
        }
      ),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          disabled: N,
          onClick: E,
          className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-60",
          children: [
            N ? /* @__PURE__ */ l(T.Loader2, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ l(T.Save, { className: "h-4 w-4" }),
            r.save
          ]
        }
      )
    ] })
  ] }) });
}
function ne() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
function sr() {
  const { language: e } = ke(), t = e === "vi" ? "vi" : "en", n = J[t], [r, o] = z([]), [s, a] = z(""), [i, d] = z(!1), [u, m] = z(""), [k, f] = z(!1), A = ue(null), N = ue(null);
  we(() => {
    A.current?.scrollIntoView({ behavior: "smooth" });
  }, [r, i]);
  const v = $e(
    () => r.filter((c) => c.role === "user" || c.role === "assistant").map((c) => ({ role: c.role, content: c.content })),
    [r]
  ), g = Ie(
    (c, w) => {
      o(
        (R) => R.map((_) => _.pending_actions?.length ? {
          ..._,
          pending_actions: _.pending_actions.map(
            (C) => C.action_id === c ? { ...C, ...w } : C
          )
        } : _)
      );
    },
    []
  ), b = async (c) => {
    const w = c.trim();
    if (!w || i) return;
    m("");
    const R = { id: ne(), role: "user", content: w }, _ = [...v, { role: "user", content: w }];
    o((C) => [...C, R]), a(""), d(!0);
    try {
      const C = await q("/api/coagent/chat", {
        method: "POST",
        body: { messages: _ }
      }), V = {
        id: ne(),
        role: "assistant",
        content: C.reply || "",
        pending_actions: (C.pending_actions || []).map((O) => ({
          ...O,
          status: "pending"
        }))
      };
      o((O) => [...O, V]);
    } catch (C) {
      m(C?.message || String(C));
    } finally {
      d(!1), N.current?.focus();
    }
  }, S = async (c) => {
    g(c, { status: "running" });
    try {
      const w = await q("/api/coagent/execute-action", {
        method: "POST",
        body: { action_id: c }
      }), R = !!w?.result?.ok, _ = w?.result?.summary || w?.result?.error || "";
      g(c, {
        status: R ? "done" : "failed",
        resultSummary: _
      }), o((C) => [
        ...C,
        {
          id: ne(),
          role: "assistant",
          content: R ? `✅ **${w.title || "Action"}**

${_}` : `❌ **${w.title || "Action"}**

${_ || n.actionFailed}`
        }
      ]);
    } catch (w) {
      g(c, {
        status: "failed",
        resultSummary: w?.message || String(w)
      }), m(w?.message || String(w));
    }
  }, M = async (c) => {
    try {
      await q("/api/coagent/cancel-action", {
        method: "POST",
        body: { action_id: c }
      });
    } catch {
    }
    g(c, { status: "cancelled" });
  }, E = (c) => {
    c.key === "Enter" && !c.shiftKey && (c.preventDefault(), b(s));
  };
  return /* @__PURE__ */ h(Kt, { className: "relative flex h-full min-h-0 flex-col bg-slate-50 dark:bg-slate-950", children: [
    /* @__PURE__ */ h("div", { className: "flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80", children: [
      /* @__PURE__ */ h("div", { className: "flex min-w-0 items-center gap-3", children: [
        /* @__PURE__ */ l("div", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow", children: /* @__PURE__ */ l(T.Bot, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ h("div", { className: "min-w-0", children: [
          /* @__PURE__ */ l("div", { className: "truncate text-base font-semibold text-slate-900 dark:text-slate-50", children: n.title }),
          /* @__PURE__ */ l("div", { className: "truncate text-xs text-slate-500", children: n.subtitle })
        ] })
      ] }),
      /* @__PURE__ */ h("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            title: n.clearChat,
            onClick: () => {
              o([]), m("");
            },
            className: "rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",
            children: /* @__PURE__ */ l(T.Trash2, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ l(
          "button",
          {
            type: "button",
            title: n.settings,
            onClick: () => f(!0),
            className: "rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",
            children: /* @__PURE__ */ l(T.Settings, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ h("div", { className: "flex min-h-0 flex-1 flex-col", children: [
      /* @__PURE__ */ h("div", { className: "flex-1 space-y-4 overflow-y-auto px-4 py-4", children: [
        r.length === 0 && !i && /* @__PURE__ */ h("div", { className: "mx-auto max-w-2xl space-y-4 pt-6 text-center", children: [
          /* @__PURE__ */ l("div", { className: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-600", children: /* @__PURE__ */ l(T.Sparkles, { className: "h-7 w-7" }) }),
          /* @__PURE__ */ l("p", { className: "text-sm text-slate-600 dark:text-slate-300", children: n.empty }),
          /* @__PURE__ */ l(ye, { language: t, disabled: i, onPick: (c) => void b(c) })
        ] }),
        r.map((c) => /* @__PURE__ */ l(
          Qt,
          {
            message: c,
            language: t,
            onApprove: S,
            onCancel: M
          },
          c.id
        )),
        i && /* @__PURE__ */ h("div", { className: "flex items-center gap-2 text-sm text-slate-500", children: [
          /* @__PURE__ */ l(T.Loader2, { className: "h-4 w-4 animate-spin" }),
          n.thinking
        ] }),
        u && /* @__PURE__ */ h("div", { className: "rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300", children: [
          /* @__PURE__ */ h("span", { className: "font-semibold", children: [
            n.error,
            ": "
          ] }),
          u
        ] }),
        /* @__PURE__ */ l("div", { ref: A })
      ] }),
      r.length > 0 && /* @__PURE__ */ l("div", { className: "border-t border-slate-200 px-4 py-2 dark:border-slate-800", children: /* @__PURE__ */ l(ye, { language: t, disabled: i, onPick: (c) => void b(c) }) }),
      /* @__PURE__ */ l("div", { className: "border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900", children: /* @__PURE__ */ h("div", { className: "flex items-end gap-2", children: [
        /* @__PURE__ */ l(
          "textarea",
          {
            ref: N,
            value: s,
            onChange: (c) => a(c.target.value),
            onKeyDown: E,
            rows: 2,
            disabled: i,
            placeholder: n.placeholder,
            className: "min-h-[44px] flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          }
        ),
        /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            disabled: i || !s.trim(),
            onClick: () => void b(s),
            className: "inline-flex h-11 items-center gap-1.5 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
            children: [
              /* @__PURE__ */ l(T.Send, { className: "h-4 w-4" }),
              n.send
            ]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ l(Zt, { open: k, language: t, onClose: () => f(!1) })
  ] });
}
export {
  sr as default
};
