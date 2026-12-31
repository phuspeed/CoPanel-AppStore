var je = Object.defineProperty;
var Ie = (e, t, r) => t in e ? je(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var L = (e, t, r) => Ie(e, typeof t != "symbol" ? t + "" : t, r);
import { jsx as a, jsxs as d } from "/assets/react-vendor.js";
import { createContext as ke, useContext as Se, Fragment as Fe, useState as E, useEffect as ue, useRef as le, useCallback as Oe } from "/assets/react-vendor.js";
import * as T from "/assets/lucide-vendor.js";
import { useOutletContext as Ue } from "/assets/router-vendor.js";
const We = ke(null);
function De() {
  return Se(We);
}
const Ge = {
  theme: localStorage.getItem("copanel_theme") || "light",
  setTheme: () => {
  },
  language: localStorage.getItem("copanel_lang") || "en",
  setLanguage: () => {
  }
};
function Ne() {
  const e = De(), t = Ue();
  return e || (t?.theme ? {
    theme: t.theme,
    setTheme: t.setTheme ?? (() => {
    }),
    language: t.language ?? "en",
    setLanguage: t.setLanguage ?? (() => {
    })
  } : Ge);
}
class ce extends Error {
  constructor(r, s, n, o) {
    super(s);
    L(this, "code");
    L(this, "status");
    L(this, "details");
    this.code = r, this.status = n, this.details = o;
  }
}
async function H(e, t = {}) {
  const r = typeof window < "u" ? localStorage.getItem("copanel_token") : null, s = {
    "Content-Type": "application/json",
    ...t.headers || {}
  };
  r && (s.Authorization = `Bearer ${r}`);
  const n = {
    method: t.method || "GET",
    headers: s,
    signal: t.signal
  };
  t.body !== void 0 && (n.body = typeof t.body == "string" ? t.body : JSON.stringify(t.body));
  const o = await fetch(e, n), l = await o.text();
  let i = null;
  try {
    i = l ? JSON.parse(l) : null;
  } catch {
    i = null;
  }
  if (!t.raw && (/^\s*</.test(l) || l && i === null && l.trim() !== "null")) {
    const m = typeof localStorage < "u" && localStorage.getItem("copanel_lang") === "vi" ? `Máy chủ hoặc proxy trả về phản hồi không hợp lệ (HTTP ${o.status}). Yêu cầu có thể đã bị tường lửa chặn. Hãy thử tải lại trang.` : `The server or a proxy returned an unexpected response (HTTP ${o.status}). A firewall may have blocked the request. Try reloading the page.`;
    throw new ce("INVALID_RESPONSE", m, o.status);
  }
  if (t.raw)
    return i;
  if (!o.ok) {
    const c = i && typeof i == "object" && i.error ? i.error : { code: `HTTP_${o.status}`, message: typeof i == "string" ? i : i?.detail || o.statusText };
    throw new ce(c.code || `HTTP_${o.status}`, c.message || "Request failed", o.status, c.details);
  }
  if (i && typeof i == "object" && "status" in i) {
    if (i.status === "success")
      return i.data !== void 0 ? i.data : i;
    if (i.status === "error" && i.error)
      throw new ce(i.error.code, i.error.message, o.status, i.error.details);
  }
  return i;
}
const Ce = "copanel-session-expired", Ve = /* @__PURE__ */ new Set([
  "/api/auth/login",
  "/api/panel_settings/branding/public"
]);
function Be(e) {
  try {
    const t = typeof e == "string" ? e : e instanceof URL ? e.href : String(e.url || "");
    return (t.startsWith("http://") || t.startsWith("https://") ? new URL(t) : new URL(t, "http://localhost")).pathname;
  } catch {
    return "";
  }
}
function He(e) {
  if (!e) return !1;
  for (const t of Ve)
    if (e === t || e.startsWith(`${t}/`)) return !0;
  return !1;
}
function Ke() {
  typeof window > "u" || window.dispatchEvent(new CustomEvent(Ce));
}
function G() {
  return typeof localStorage > "u" ? null : localStorage.getItem("copanel_token");
}
function qe(e) {
  const t = {};
  e && new Headers(e).forEach((n, o) => {
    t[o] = n;
  });
  const r = G();
  return r && (t.Authorization = `Bearer ${r}`), t;
}
function Ae(e, t = {}) {
  const r = qe(t.headers);
  return fetch(e, { ...t, headers: r }).then((s) => (s.status === 401 && !He(Be(e)) && Ke(), s));
}
async function Xe() {
  if (!G()) return null;
  try {
    const e = await Ae("/api/auth/stream-ticket", { method: "POST" });
    if (e.status === 401 || !e.ok) return null;
    const t = await e.json();
    return typeof t?.ticket == "string" ? t.ticket : null;
  } catch {
    return null;
  }
}
const Je = "copanel-platform-sse-degraded", Y = 2e3, Ye = 6e4, Qe = 3;
async function Ze(e, t, r) {
  const s = e.getReader(), n = new TextDecoder();
  let o = "", l = "message", i = [];
  const c = () => {
    i.length && r(l, i.join(`
`)), l = "message", i = [];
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
      const { done: u, value: m } = await s.read();
      if (u) {
        if (o += n.decode(), o) {
          const b = o;
          o = "", b === "" ? c() : b.startsWith("event:") ? l = b.slice(6).trim() : b.startsWith("data:") && i.push(b.slice(5).replace(/^ /, ""));
        }
        c();
        return;
      }
      o += n.decode(m, { stream: !0 });
      const k = o.split(/\r?\n/);
      o = k.pop() ?? "";
      for (const b of k) {
        if (b === "") {
          c();
          continue;
        }
        if (!b.startsWith(":")) {
          if (b.startsWith("event:")) {
            l = b.slice(6).trim();
            continue;
          }
          b.startsWith("data:") && i.push(b.slice(5).replace(/^ /, ""));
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
class et {
  constructor() {
    L(this, "abort", null);
    L(this, "handlers", /* @__PURE__ */ new Map());
    L(this, "retryDelay", Y);
    L(this, "retryTimer", null);
    L(this, "failureCount", 0);
    L(this, "connecting", !1);
    L(this, "streamOpen", !1);
    L(this, "authFailed", !1);
    /** After repeated stream failures (or an auth 401), stop SSE and let polling take over. */
    L(this, "gaveUp", !1);
  }
  on(t, r) {
    let s = this.handlers.get(t);
    return s || (s = /* @__PURE__ */ new Set(), this.handlers.set(t, s)), s.add(r), this.ensureConnected(), () => {
      s.delete(r), s.size === 0 && this.handlers.delete(t), this.teardownIfIdle();
    };
  }
  emit(t, r) {
    const s = this.handlers.get(t);
    s && s.forEach((n) => {
      try {
        n(r);
      } catch (o) {
        console.error("event handler failed", t, o);
      }
    });
  }
  async buildUrl() {
    if (!G()) return null;
    const t = await Xe();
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
      if (this.failureCount = 0, this.retryDelay = Y, await Ze(s.body, r.signal, (n, o) => {
        this.onStreamMessage(), (n === "jobs" || n === "notifications") && this.parseAndEmit(n, o);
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
      if ((await Ae("/api/auth/me")).status === 401 || !G()) {
        this.stopForAuthFailure();
        return;
      }
    } catch {
    }
    this.stopForDegraded();
  }
  shouldGiveUp() {
    return this.failureCount >= Qe;
  }
  onStreamMessage() {
    this.failureCount = 0, this.retryDelay = Y;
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
    this.retryDelay = Math.min(Math.round(this.retryDelay * 1.8), Ye), this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.ensureConnected();
    }, t);
  }
  closeStream() {
    this.abort && (this.abort.abort(), this.abort = null), this.streamOpen = !1, this.connecting = !1;
  }
  teardownIfIdle() {
    this.handlers.size > 0 || (this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), this.failureCount = 0, this.retryDelay = Y);
  }
  stopForAuthFailure() {
    this.authFailed = !0, this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream();
  }
  stopForDegraded() {
    this.gaveUp = !0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.closeStream(), typeof window < "u" && window.dispatchEvent(new CustomEvent(Je));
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
    (this.authFailed || this.gaveUp) && !r || (this.authFailed = !1, this.gaveUp = !1, this.closeStream(), this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = null), this.failureCount = 0, this.retryDelay = Y, this.handlers.size > 0 && G() && this.ensureConnected());
  }
}
const ie = new et();
function tt(e) {
  ie.reconnect(e);
}
typeof document < "u" && document.addEventListener("visibilitychange", () => {
  document.hidden || tt();
});
typeof window < "u" && window.addEventListener(Ce, () => {
  ie.stop();
});
function Te(e) {
  let t = e;
  const r = /* @__PURE__ */ new Set();
  return {
    getState: () => t,
    setState: (s) => {
      const n = typeof s == "function" ? s(t) : s;
      if (!n || Object.keys(n).length === 0) return;
      let o = !1;
      for (const l of Object.keys(n))
        if (t[l] !== n[l]) {
          o = !0;
          break;
        }
      o && (t = { ...t, ...n }, r.forEach((l) => l()));
    },
    subscribe: (s) => (r.add(s), () => r.delete(s))
  };
}
const _e = Te({ jobs: {}, order: [], lastFetch: 0 });
function rt() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function ge(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object") return e[t] || e.en || e.vi || e.default;
  }
}
function B(e, t, r) {
  if (!e || typeof e != "object") return;
  const s = ge(e[t], r);
  if (s) return s;
  const n = ge(e[`${t}_i18n`], r);
  if (n) return n;
  const o = e[`${t}_${r}`];
  if (typeof o == "string" && o) return o;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function st(e) {
  const t = rt(), r = e?.payload && typeof e.payload == "object" ? e.payload : {};
  return {
    ...e,
    title: B(e, "title", t) || B(r, "title", t) || e?.title || "",
    message: B(e, "message", t) || B(r, "message", t) || e?.message,
    error: B(e, "error", t) || B(r, "error", t) || e?.error || null
  };
}
function be(e) {
  const t = st(e);
  _e.setState((r) => {
    const s = { ...r.jobs, [t.id]: { ...r.jobs[t.id], ...t } };
    let n = r.order;
    return n.includes(t.id) || (n = [t.id, ...n].slice(0, 200)), { jobs: s, order: n };
  });
}
ie.on("jobs", (e) => {
  if (e?.job) {
    be(e.job);
    return;
  }
  if (e?.job_id && e?.event === "update") {
    const t = _e.getState().jobs[e.job_id];
    t && be({
      ...t,
      progress: e.progress ?? t.progress,
      message: e.message ?? t.message,
      status: e.status ?? t.status
    });
  }
});
const pe = Te({ inbox: [], unread: 0, toasts: [] }), nt = 6e3;
function ot() {
  return localStorage.getItem("copanel_lang") === "vi" ? "vi" : "en";
}
function xe(e, t) {
  if (e) {
    if (typeof e == "string") return e;
    if (typeof e == "object")
      return e[t] || e.en || e.vi || e.default;
  }
}
function se(e, t, r) {
  if (!e || typeof e != "object") return;
  const s = xe(e[t], r);
  if (s) return s;
  const n = xe(e[`${t}_i18n`], r);
  if (n) return n;
  const o = e[`${t}_${r}`];
  if (typeof o == "string" && o) return o;
  const l = e[`${t}_en`];
  if (typeof l == "string" && l) return l;
  const i = e[`${t}_vi`];
  if (typeof i == "string" && i) return i;
}
function it(e) {
  const t = ot(), r = e?.payload && typeof e.payload == "object" ? e.payload : {}, s = se(e, "title", t) || se(r, "title", t) || e?.title || "", n = se(e, "body", t) || se(r, "body", t) || e?.body || null;
  return {
    ...e,
    title: s,
    body: n
  };
}
function at(e) {
  pe.setState((t) => ({ toasts: [e, ...t.toasts].slice(0, 6) })), e.ephemeral !== !1 && setTimeout(() => {
    pe.setState((t) => ({ toasts: t.toasts.filter((r) => r.id !== e.id) }));
  }, nt);
}
ie.on("notifications", (e) => {
  if (e?.event === "new" && e.notification) {
    const t = it(e.notification);
    at({ ...t, ephemeral: !0 }), pe.setState((r) => ({
      inbox: [t, ...r.inbox].slice(0, 200),
      unread: r.unread + 1
    }));
  }
});
function Pe(e) {
  var t, r, s = "";
  if (typeof e == "string" || typeof e == "number") s += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var n = e.length;
    for (t = 0; t < n; t++) e[t] && (r = Pe(e[t])) && (s && (s += " "), s += r);
  } else for (r in e) e[r] && (s && (s += " "), s += r);
  return s;
}
function lt() {
  for (var e, t, r = 0, s = "", n = arguments.length; r < n; r++) (e = arguments[r]) && (t = Pe(e)) && (s && (s += " "), s += t);
  return s;
}
const me = "-", ct = (e) => {
  const t = ut(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: s
  } = e;
  return {
    getClassGroupId: (l) => {
      const i = l.split(me);
      return i[0] === "" && i.length !== 1 && i.shift(), Ee(i, t) || dt(l);
    },
    getConflictingClassGroupIds: (l, i) => {
      const c = r[l] || [];
      return i && s[l] ? [...c, ...s[l]] : c;
    }
  };
}, Ee = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], s = t.nextPart.get(r), n = s ? Ee(e.slice(1), s) : void 0;
  if (n)
    return n;
  if (t.validators.length === 0)
    return;
  const o = e.join(me);
  return t.validators.find(({
    validator: l
  }) => l(o))?.classGroupId;
}, ye = /^\[(.+)\]$/, dt = (e) => {
  if (ye.test(e)) {
    const t = ye.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, ut = (e) => {
  const {
    theme: t,
    prefix: r
  } = e, s = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  return ht(Object.entries(e.classGroups), r).forEach(([o, l]) => {
    he(l, s, o, t);
  }), s;
}, he = (e, t, r, s) => {
  e.forEach((n) => {
    if (typeof n == "string") {
      const o = n === "" ? t : ve(t, n);
      o.classGroupId = r;
      return;
    }
    if (typeof n == "function") {
      if (pt(n)) {
        he(n(s), t, r, s);
        return;
      }
      t.validators.push({
        validator: n,
        classGroupId: r
      });
      return;
    }
    Object.entries(n).forEach(([o, l]) => {
      he(l, ve(t, o), r, s);
    });
  });
}, ve = (e, t) => {
  let r = e;
  return t.split(me).forEach((s) => {
    r.nextPart.has(s) || r.nextPart.set(s, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(s);
  }), r;
}, pt = (e) => e.isThemeGetter, ht = (e, t) => t ? e.map(([r, s]) => {
  const n = s.map((o) => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map(([l, i]) => [t + l, i])) : o);
  return [r, n];
}) : e, mt = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  const n = (o, l) => {
    r.set(o, l), t++, t > e && (t = 0, s = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(o) {
      let l = r.get(o);
      if (l !== void 0)
        return l;
      if ((l = s.get(o)) !== void 0)
        return n(o, l), l;
    },
    set(o, l) {
      r.has(o) ? r.set(o, l) : n(o, l);
    }
  };
}, Me = "!", ft = (e) => {
  const {
    separator: t,
    experimentalParseClassName: r
  } = e, s = t.length === 1, n = t[0], o = t.length, l = (i) => {
    const c = [];
    let u = 0, m = 0, k;
    for (let x = 0; x < i.length; x++) {
      let v = i[x];
      if (u === 0) {
        if (v === n && (s || i.slice(x, x + o) === t)) {
          c.push(i.slice(m, x)), m = x + o;
          continue;
        }
        if (v === "/") {
          k = x;
          continue;
        }
      }
      v === "[" ? u++ : v === "]" && u--;
    }
    const b = c.length === 0 ? i : i.substring(m), P = b.startsWith(Me), S = P ? b.substring(1) : b, w = k && k > m ? k - m : void 0;
    return {
      modifiers: c,
      hasImportantModifier: P,
      baseClassName: S,
      maybePostfixModifierPosition: w
    };
  };
  return r ? (i) => r({
    className: i,
    parseClassName: l
  }) : l;
}, gt = (e) => {
  if (e.length <= 1)
    return e;
  const t = [];
  let r = [];
  return e.forEach((s) => {
    s[0] === "[" ? (t.push(...r.sort(), s), r = []) : r.push(s);
  }), t.push(...r.sort()), t;
}, bt = (e) => ({
  cache: mt(e.cacheSize),
  parseClassName: ft(e),
  ...ct(e)
}), xt = /\s+/, yt = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: s,
    getConflictingClassGroupIds: n
  } = t, o = [], l = e.trim().split(xt);
  let i = "";
  for (let c = l.length - 1; c >= 0; c -= 1) {
    const u = l[c], {
      modifiers: m,
      hasImportantModifier: k,
      baseClassName: b,
      maybePostfixModifierPosition: P
    } = r(u);
    let S = !!P, w = s(S ? b.substring(0, P) : b);
    if (!w) {
      if (!S) {
        i = u + (i.length > 0 ? " " + i : i);
        continue;
      }
      if (w = s(b), !w) {
        i = u + (i.length > 0 ? " " + i : i);
        continue;
      }
      S = !1;
    }
    const x = gt(m).join(":"), v = k ? x + Me : x, C = v + w;
    if (o.includes(C))
      continue;
    o.push(C);
    const M = n(w, S);
    for (let $ = 0; $ < M.length; ++$) {
      const g = M[$];
      o.push(v + g);
    }
    i = u + (i.length > 0 ? " " + i : i);
  }
  return i;
};
function vt() {
  let e = 0, t, r, s = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Le(t)) && (s && (s += " "), s += r);
  return s;
}
const Le = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let s = 0; s < e.length; s++)
    e[s] && (t = Le(e[s])) && (r && (r += " "), r += t);
  return r;
};
function wt(e, ...t) {
  let r, s, n, o = l;
  function l(c) {
    const u = t.reduce((m, k) => k(m), e());
    return r = bt(u), s = r.cache.get, n = r.cache.set, o = i, i(c);
  }
  function i(c) {
    const u = s(c);
    if (u)
      return u;
    const m = yt(c, r);
    return n(c, m), m;
  }
  return function() {
    return o(vt.apply(null, arguments));
  };
}
const y = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, $e = /^\[(?:([a-z-]+):)?(.+)\]$/i, kt = /^\d+\/\d+$/, St = /* @__PURE__ */ new Set(["px", "full", "screen"]), Nt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ct = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, At = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Tt = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, _t = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, O = (e) => K(e) || St.has(e) || kt.test(e), W = (e) => q(e, "length", jt), K = (e) => !!e && !Number.isNaN(Number(e)), de = (e) => q(e, "number", K), Q = (e) => !!e && Number.isInteger(Number(e)), Pt = (e) => e.endsWith("%") && K(e.slice(0, -1)), h = (e) => $e.test(e), D = (e) => Nt.test(e), Et = /* @__PURE__ */ new Set(["length", "size", "percentage"]), Mt = (e) => q(e, Et, Re), Lt = (e) => q(e, "position", Re), $t = /* @__PURE__ */ new Set(["image", "url"]), Rt = (e) => q(e, $t, Ft), zt = (e) => q(e, "", It), Z = () => !0, q = (e, t, r) => {
  const s = $e.exec(e);
  return s ? s[1] ? typeof t == "string" ? s[1] === t : t.has(s[1]) : r(s[2]) : !1;
}, jt = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Ct.test(e) && !At.test(e)
), Re = () => !1, It = (e) => Tt.test(e), Ft = (e) => _t.test(e), Ot = () => {
  const e = y("colors"), t = y("spacing"), r = y("blur"), s = y("brightness"), n = y("borderColor"), o = y("borderRadius"), l = y("borderSpacing"), i = y("borderWidth"), c = y("contrast"), u = y("grayscale"), m = y("hueRotate"), k = y("invert"), b = y("gap"), P = y("gradientColorStops"), S = y("gradientColorStopPositions"), w = y("inset"), x = y("margin"), v = y("opacity"), C = y("padding"), M = y("saturate"), $ = y("scale"), g = y("sepia"), I = y("skew"), te = y("space"), re = y("translate"), X = () => ["auto", "contain", "none"], j = () => ["auto", "hidden", "clip", "visible", "scroll"], f = () => ["auto", h, t], p = () => [h, t], N = () => ["", O, W], _ = () => ["auto", K, h], A = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], R = () => ["solid", "dashed", "dotted", "double", "none"], F = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], J = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], U = () => ["", "0", h], V = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], z = () => [K, h];
  return {
    cacheSize: 500,
    separator: ":",
    theme: {
      colors: [Z],
      spacing: [O, W],
      blur: ["none", "", D, h],
      brightness: z(),
      borderColor: [e],
      borderRadius: ["none", "", "full", D, h],
      borderSpacing: p(),
      borderWidth: N(),
      contrast: z(),
      grayscale: U(),
      hueRotate: z(),
      invert: U(),
      gap: p(),
      gradientColorStops: [e],
      gradientColorStopPositions: [Pt, W],
      inset: f(),
      margin: f(),
      opacity: z(),
      padding: p(),
      saturate: z(),
      scale: z(),
      sepia: U(),
      skew: z(),
      space: p(),
      translate: p()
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
        columns: [D]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": V()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": V()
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
        object: [...A(), h]
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: j()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": j()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": j()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: X()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": X()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": X()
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
        inset: [w]
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": [w]
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": [w]
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: [w]
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: [w]
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: [w]
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: [w]
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: [w]
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: [w]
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
        z: ["auto", Q, h]
      }],
      // Flexbox and Grid
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: f()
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
        order: ["first", "last", "none", Q, h]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": [Z]
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: ["auto", {
          span: ["full", Q, h]
        }, h]
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": _()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": _()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": [Z]
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: ["auto", {
          span: [Q, h]
        }, h]
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": _()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": _()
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
        justify: ["normal", ...J()]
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
        content: ["normal", ...J(), "baseline"]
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
        "place-content": [...J(), "baseline"]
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
        "space-x": [te]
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
        "space-y": [te]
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
          screen: [D]
        }, D]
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
        text: ["base", D, W]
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
        font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", de]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Z]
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
        "line-clamp": ["none", K, de]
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
        "placeholder-opacity": [v]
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
        "text-opacity": [v]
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
        decoration: [...R(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: ["auto", "from-font", O, W]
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
        indent: p()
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
        "bg-opacity": [v]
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
        bg: [...A(), Lt]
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
        bg: ["auto", "cover", "contain", Mt]
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
        }, Rt]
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
        from: [S]
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: [S]
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: [S]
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
        "border-opacity": [v]
      }],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...R(), "hidden"]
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
        "divide-opacity": [v]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/divide-style
       */
      "divide-style": [{
        divide: R()
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: [n]
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": [n]
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": [n]
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": [n]
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": [n]
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": [n]
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": [n]
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": [n]
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": [n]
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: [n]
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: ["", ...R()]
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
        outline: [O, W]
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
        ring: N()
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
        "ring-opacity": [v]
      }],
      /**
       * Ring Offset Width
       * @see https://tailwindcss.com/docs/ring-offset-width
       */
      "ring-offset-w": [{
        "ring-offset": [O, W]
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
        shadow: ["", "inner", "none", D, zt]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow-color
       */
      "shadow-color": [{
        shadow: [Z]
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [v]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...F(), "plus-lighter", "plus-darker"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": F()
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
        contrast: [c]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": ["", "none", D, h]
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
        sepia: [g]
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
        "backdrop-contrast": [c]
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
        "backdrop-opacity": [v]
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
        "backdrop-sepia": [g]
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
        transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", h]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: z()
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
        delay: z()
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
        scale: [$]
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": [$]
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": [$]
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: [Q, h]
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
        "skew-x": [I]
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": [I]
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
        "scroll-m": p()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": p()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": p()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": p()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": p()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": p()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": p()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": p()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": p()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": p()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": p()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": p()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": p()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": p()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": p()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": p()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": p()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": p()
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
        stroke: [O, W, de]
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
}, Ut = /* @__PURE__ */ wt(Ot);
function Wt(...e) {
  return Ut(lt(e));
}
const Dt = "copanel_mobile_desktop_site";
function Gt() {
  try {
    return localStorage.getItem(Dt) === "1";
  } catch {
    return !1;
  }
}
function Vt(e = window.innerWidth) {
  return Gt() || e >= 1024;
}
const Bt = ke(null);
function Ht() {
  return Se(Bt);
}
function Kt() {
  return Ht()?.isWindowed === !0;
}
function qt({ children: e, className: t, constrained: r = !1 }) {
  const { theme: s } = Ne(), n = Kt(), o = s === "dark", l = !n && !Vt();
  return /* @__PURE__ */ a(
    "div",
    {
      className: Wt(
        "flex flex-col transition-colors duration-200",
        n ? "h-full min-h-0" : l ? "min-h-0" : "min-h-screen",
        o ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900",
        !n && r && "mx-auto max-w-7xl",
        t
      ),
      children: e
    }
  );
}
const Xt = {
  title: "CoAgent",
  subtitle: "AI SysAdmin for your VPS",
  placeholder: "Ask CoAgent… e.g. Why is my site returning 502, or set up a service?",
  send: "Send",
  thinking: "CoAgent is thinking…",
  verifying: "CoAgent is verifying the result…",
  empty: "Ask anything about your VPS. CoAgent can diagnose services, logs, ports, disk/Docker, Nginx/SSL, and propose safe confirmed fixes.",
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
  riskLow: "Low",
  riskMedium: "Medium",
  riskHigh: "High",
  command: "Command preview",
  diffPreview: "File / Diff preview",
  autoBackupNote: "Existing file will be backed up (.bak) automatically before writing",
  workingDir: "Working directory",
  reason: "Reason",
  exitCode: "Exit code",
  backupSaved: "Backup saved",
  output: "Output",
  autoVerify: "Auto-verify after action",
  error: "Error",
  quickTitle: "Quick prompts"
}, Jt = {
  title: "CoAgent",
  subtitle: "AI SysAdmin cho VPS của bạn",
  placeholder: "Hỏi CoAgent… ví dụ: Kiểm tra lỗi VPS, sửa 502, hoặc thiết lập dịch vụ…",
  send: "Gửi",
  thinking: "CoAgent đang phân tích…",
  verifying: "CoAgent đang kiểm tra lại kết quả…",
  empty: "Hỏi bất cứ điều gì về VPS. CoAgent có thể chẩn đoán service, log, cổng, ổ cứng/Docker, Nginx/SSL và đề xuất thao tác sửa có xác nhận.",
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
  riskLow: "Thấp",
  riskMedium: "Trung bình",
  riskHigh: "Cao",
  command: "Lệnh / thao tác sẽ chạy",
  diffPreview: "Xem trước nội dung / Diff",
  autoBackupNote: "Tự động sao lưu file gốc (.bak) trước khi ghi đè",
  workingDir: "Thư mục chạy",
  reason: "Lý do",
  exitCode: "Mã thoát",
  backupSaved: "Đã sao lưu tại",
  output: "Kết quả lệnh",
  autoVerify: "Tự kiểm tra lại sau khi chạy",
  error: "Lỗi",
  quickTitle: "Gợi ý nhanh"
}, ee = { en: Xt, vi: Jt }, Yt = {
  en: [
    "Run a full VPS health check (failed services, CPU/RAM, listening ports)",
    "Find why disk space is filling up & check Docker Build Cache",
    "Inspect Nginx config (nginx -t) & SSL certificate expiry",
    "Check for stopped, restarting, or unhealthy Docker containers",
    "Set up an Nginx Reverse Proxy + SSL for a domain"
  ],
  vi: [
    "Kiểm tra tổng thể lỗi VPS (service lỗi, CPU/RAM, cổng đang nghe)",
    "Tìm nguyên nhân đầy ổ cứng & Docker Build Cache",
    "Kiểm tra Nginx & chứng chỉ SSL",
    "Kiểm tra container Docker bị lỗi / restart",
    "Hướng dẫn & thiết lập Reverse Proxy + SSL cho domain"
  ]
};
function Qt(e) {
  return e.split(`
`).map((r, s) => {
    let n = "text-slate-200";
    return r.startsWith("+++") || r.startsWith("---") ? n = "text-slate-400 font-semibold" : r.startsWith("@@") ? n = "text-sky-300" : r.startsWith("+") ? n = "bg-emerald-500/15 text-emerald-300" : r.startsWith("-") && (n = "bg-red-500/15 text-red-300"), /* @__PURE__ */ a("div", { className: `px-1.5 whitespace-pre ${n}`, children: r || " " }, s);
  });
}
function Zt({
  action: e,
  language: t,
  onApprove: r,
  onCancel: s
}) {
  const n = ee[t], o = e.status || "pending", l = (e.risk || "medium").toLowerCase(), i = l === "high" ? {
    label: n.riskHigh,
    cls: "border-red-500/40 bg-red-500/15 text-red-700 dark:text-red-300"
  } : l === "low" ? {
    label: n.riskLow,
    cls: "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
  } : {
    label: n.riskMedium,
    cls: "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
  }, c = l === "high" ? "border-red-500/40 bg-red-500/5" : l === "low" ? "border-emerald-500/40 bg-emerald-500/5" : "border-amber-500/40 bg-amber-500/10", m = e.tool === "write_or_edit_file" || e.tool === "run_shell_command" || !e.args || Object.keys(e.args).length === 0;
  return /* @__PURE__ */ a("div", { className: `mt-3 rounded-xl border p-3 ${c}`, children: /* @__PURE__ */ d("div", { className: "flex items-start gap-2.5", children: [
    /* @__PURE__ */ a(
      T.ShieldAlert,
      {
        className: `mt-0.5 h-5 w-5 shrink-0 ${l === "high" ? "text-red-500" : l === "low" ? "text-emerald-500" : "text-amber-500"}`
      }
    ),
    /* @__PURE__ */ d("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ d("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ a("div", { className: "text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300", children: n.actionPending }),
        /* @__PURE__ */ d(
          "span",
          {
            className: `inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${i.cls}`,
            children: [
              n.risk,
              ": ",
              i.label
            ]
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: "mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100", children: e.title }),
      (e.working_directory || e.reason) && /* @__PURE__ */ d("div", { className: "mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-300", children: [
        e.working_directory && /* @__PURE__ */ d("div", { children: [
          /* @__PURE__ */ d("span", { className: "font-medium", children: [
            n.workingDir,
            ":"
          ] }),
          " ",
          /* @__PURE__ */ a("code", { className: "rounded bg-black/10 px-1 py-0.5 dark:bg-white/10", children: e.working_directory })
        ] }),
        e.reason && /* @__PURE__ */ d("div", { children: [
          /* @__PURE__ */ d("span", { className: "font-medium", children: [
            n.reason,
            ":"
          ] }),
          " ",
          e.reason
        ] })
      ] }),
      e.auto_backup && /* @__PURE__ */ d("div", { className: "mt-2 inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-700 dark:text-sky-300", children: [
        /* @__PURE__ */ a(T.Archive, { className: "h-3.5 w-3.5 shrink-0" }),
        n.autoBackupNote
      ] }),
      /* @__PURE__ */ d("div", { className: "mt-2", children: [
        /* @__PURE__ */ a("div", { className: "text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400", children: n.command }),
        /* @__PURE__ */ a("pre", { className: "mt-1 overflow-x-auto rounded-lg bg-slate-950 p-2.5 font-mono text-xs text-emerald-300", children: e.command_preview })
      ] }),
      e.diff_preview && /* @__PURE__ */ d("div", { className: "mt-2", children: [
        /* @__PURE__ */ a("div", { className: "text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400", children: n.diffPreview }),
        /* @__PURE__ */ a("div", { className: "mt-1 max-h-64 overflow-auto rounded-lg bg-slate-950 py-2 font-mono text-[11px] leading-relaxed", children: Qt(e.diff_preview) })
      ] }),
      !m && /* @__PURE__ */ a("pre", { className: "mt-2 overflow-x-auto rounded-lg bg-white/60 p-2 text-[11px] text-slate-700 dark:bg-black/30 dark:text-slate-300", children: JSON.stringify(e.args, null, 2) }),
      e.resultSummary && /* @__PURE__ */ d("div", { className: "mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-200", children: [
        /* @__PURE__ */ a("div", { children: e.resultSummary }),
        typeof e.exitCode == "number" && /* @__PURE__ */ d("div", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: [
          n.exitCode,
          ": ",
          /* @__PURE__ */ a("code", { className: "font-mono", children: e.exitCode })
        ] }),
        e.backupPath && /* @__PURE__ */ d("div", { className: "text-[11px] text-sky-700 dark:text-sky-300", children: [
          n.backupSaved,
          ": ",
          /* @__PURE__ */ a("code", { className: "font-mono", children: e.backupPath })
        ] }),
        e.resultOutput && /* @__PURE__ */ d("div", { className: "mt-1", children: [
          /* @__PURE__ */ a("div", { className: "text-[11px] font-medium uppercase tracking-wide text-slate-500", children: n.output }),
          /* @__PURE__ */ a("pre", { className: "mt-1 max-h-48 overflow-auto rounded-lg bg-slate-950/95 p-2 font-mono text-[11px] text-slate-200", children: e.resultOutput })
        ] })
      ] }),
      o === "pending" && /* @__PURE__ */ d("div", { className: "mt-3 flex flex-wrap gap-2", children: [
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            onClick: () => r(e.action_id),
            className: "inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500",
            children: [
              /* @__PURE__ */ a(T.Check, { className: "h-3.5 w-3.5" }),
              n.approve
            ]
          }
        ),
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            onClick: () => s(e.action_id),
            className: "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200",
            children: [
              /* @__PURE__ */ a(T.X, { className: "h-3.5 w-3.5" }),
              n.cancel
            ]
          }
        )
      ] }),
      o === "running" && /* @__PURE__ */ d("div", { className: "mt-2 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300", children: [
        /* @__PURE__ */ a(T.Loader2, { className: "h-3.5 w-3.5 animate-spin" }),
        n.actionRunning
      ] }),
      o === "done" && /* @__PURE__ */ d("div", { className: "mt-2 flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400", children: [
        /* @__PURE__ */ a(T.CheckCircle2, { className: "h-3.5 w-3.5" }),
        n.actionDone
      ] }),
      o === "failed" && /* @__PURE__ */ d("div", { className: "mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400", children: [
        /* @__PURE__ */ a(T.XCircle, { className: "h-3.5 w-3.5" }),
        n.actionFailed
      ] }),
      o === "cancelled" && /* @__PURE__ */ a("div", { className: "mt-2 text-xs text-slate-500", children: n.actionCancelled })
    ] })
  ] }) });
}
function ne(e, t) {
  const r = [], s = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let n = 0, o, l = 0;
  for (; (o = s.exec(e)) !== null; ) {
    o.index > n && r.push(e.slice(n, o.index));
    const i = o[0], c = `${t}-${l++}`;
    if (i.startsWith("**") && i.endsWith("**"))
      r.push(/* @__PURE__ */ a("strong", { children: i.slice(2, -2) }, c));
    else if (i.startsWith("`") && i.endsWith("`"))
      r.push(
        /* @__PURE__ */ a("code", { className: "rounded bg-slate-100 px-1 py-0.5 font-mono text-[12px] dark:bg-slate-900", children: i.slice(1, -1) }, c)
      );
    else if (i.startsWith("*") && i.endsWith("*"))
      r.push(/* @__PURE__ */ a("em", { children: i.slice(1, -1) }, c));
    else if (i.startsWith("[")) {
      const u = i.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      u ? r.push(
        /* @__PURE__ */ a("a", { href: u[2], target: "_blank", rel: "noreferrer", className: "text-violet-600 underline dark:text-violet-300", children: u[1] }, c)
      ) : r.push(i);
    } else
      r.push(i);
    n = o.index + i.length;
  }
  return n < e.length && r.push(e.slice(n)), r;
}
function er({ content: e }) {
  const t = e.replace(/\r\n/g, `
`).split(`
`), r = [];
  let s = 0, n = 0;
  for (; s < t.length; ) {
    const o = t[s];
    if (o.trimStart().startsWith("```")) {
      const u = o.trimStart().slice(3).trim();
      s += 1;
      const m = [];
      for (; s < t.length && !t[s].trimStart().startsWith("```"); )
        m.push(t[s]), s += 1;
      s < t.length && (s += 1), r.push(
        /* @__PURE__ */ a(
          "pre",
          {
            className: "my-2 overflow-x-auto rounded-lg bg-slate-900 p-3 text-[12px] text-slate-100",
            "data-lang": u || void 0,
            children: /* @__PURE__ */ a("code", { children: m.join(`
`) })
          },
          `b${n++}`
        )
      );
      continue;
    }
    if (!o.trim()) {
      s += 1;
      continue;
    }
    const l = o.match(/^(#{1,3})\s+(.*)$/);
    if (l) {
      const c = l[1].length, u = ne(l[2], `h${n}`);
      c === 1 ? r.push(
        /* @__PURE__ */ a("h1", { className: "mb-2 mt-3 text-base font-bold", children: u }, `b${n++}`)
      ) : c === 2 ? r.push(
        /* @__PURE__ */ a("h2", { className: "mb-2 mt-3 text-sm font-bold", children: u }, `b${n++}`)
      ) : r.push(
        /* @__PURE__ */ a("h3", { className: "mb-1 mt-2 text-sm font-semibold", children: u }, `b${n++}`)
      ), s += 1;
      continue;
    }
    if (/^\s*[-*]\s+/.test(o)) {
      const c = [];
      for (; s < t.length && /^\s*[-*]\s+/.test(t[s]); )
        c.push(t[s].replace(/^\s*[-*]\s+/, "")), s += 1;
      r.push(
        /* @__PURE__ */ a("ul", { className: "my-2 list-disc space-y-0.5 pl-5", children: c.map((u, m) => /* @__PURE__ */ a("li", { children: ne(u, `ul${n}-${m}`) }, m)) }, `b${n++}`)
      );
      continue;
    }
    if (/^\s*\d+\.\s+/.test(o)) {
      const c = [];
      for (; s < t.length && /^\s*\d+\.\s+/.test(t[s]); )
        c.push(t[s].replace(/^\s*\d+\.\s+/, "")), s += 1;
      r.push(
        /* @__PURE__ */ a("ol", { className: "my-2 list-decimal space-y-0.5 pl-5", children: c.map((u, m) => /* @__PURE__ */ a("li", { children: ne(u, `ol${n}-${m}`) }, m)) }, `b${n++}`)
      );
      continue;
    }
    const i = [o];
    for (s += 1; s < t.length && t[s].trim() && !t[s].trimStart().startsWith("```") && !/^(#{1,3})\s+/.test(t[s]) && !/^\s*[-*]\s+/.test(t[s]) && !/^\s*\d+\.\s+/.test(t[s]); )
      i.push(t[s]), s += 1;
    r.push(
      /* @__PURE__ */ a("p", { className: "my-2 whitespace-pre-wrap", children: i.map((c, u) => /* @__PURE__ */ d(Fe, { children: [
        u > 0 ? `
` : null,
        ne(c, `p${n}-${u}`)
      ] }, u)) }, `b${n++}`)
    );
  }
  return /* @__PURE__ */ a("div", { className: "coagent-md text-[13px] leading-relaxed", children: r });
}
function tr({
  message: e,
  language: t,
  onApprove: r,
  onCancel: s
}) {
  const n = ee[t], o = e.role === "user";
  return /* @__PURE__ */ d("div", { className: `flex gap-2 ${o ? "justify-end" : "justify-start"}`, children: [
    !o && /* @__PURE__ */ a("div", { className: "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600/15 text-violet-600 dark:text-violet-300", children: /* @__PURE__ */ a(T.Bot, { className: "h-4 w-4" }) }),
    /* @__PURE__ */ d(
      "div",
      {
        className: `max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${o ? "bg-violet-600 text-white" : "border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"}`,
        children: [
          /* @__PURE__ */ a("div", { className: `mb-1 text-[10px] font-semibold uppercase tracking-wide ${o ? "text-violet-100" : "text-slate-400"}`, children: o ? n.you : n.agent }),
          o ? /* @__PURE__ */ a("div", { className: "whitespace-pre-wrap", children: e.content }) : /* @__PURE__ */ a(er, { content: e.content }),
          !o && (e.pending_actions || []).map((l) => /* @__PURE__ */ a(
            Zt,
            {
              action: l,
              language: t,
              onApprove: r,
              onCancel: s
            },
            l.action_id
          ))
        ]
      }
    )
  ] });
}
function we({
  language: e,
  disabled: t,
  onPick: r
}) {
  const s = ee[e], n = Yt[e];
  return /* @__PURE__ */ d("div", { className: "space-y-2", children: [
    /* @__PURE__ */ a("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-slate-500", children: s.quickTitle }),
    /* @__PURE__ */ a("div", { className: "flex flex-wrap gap-2", children: n.map((o) => /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        disabled: t,
        onClick: () => r(o),
        className: "rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left text-xs text-slate-700 hover:border-violet-400 hover:text-violet-700 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-violet-400",
        children: o
      },
      o
    )) })
  ] });
}
function rr({
  open: e,
  language: t,
  onClose: r
}) {
  const s = ee[t], [n, o] = E(null), [l, i] = E(""), [c, u] = E(""), [m, k] = E(""), [b, P] = E(!0), [S, w] = E(!1), [x, v] = E(""), [C, M] = E("");
  if (ue(() => {
    e && (v(""), M(""), u(""), (async () => {
      try {
        const g = await H("/api/coagent/config");
        o(g), i(g.base_url || ""), k(g.model || ""), P(!!g.enabled);
      } catch (g) {
        M(g?.message || String(g));
      }
    })());
  }, [e]), !e) return null;
  const $ = async () => {
    w(!0), v(""), M("");
    try {
      const g = {
        base_url: l,
        model: m,
        enabled: b
      };
      c.trim() && (g.api_key = c.trim());
      const I = await H("/api/coagent/config", { method: "POST", body: g });
      o(I), u(""), v(s.saved);
    } catch (g) {
      M(g?.message || String(g));
    } finally {
      w(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "absolute inset-0 z-20 flex justify-end bg-black/30 backdrop-blur-[1px]", children: /* @__PURE__ */ d("div", { className: "flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900", children: [
    /* @__PURE__ */ d("div", { className: "flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700", children: [
      /* @__PURE__ */ d("div", { className: "flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100", children: [
        /* @__PURE__ */ a(T.Settings, { className: "h-4 w-4" }),
        s.settings
      ] }),
      /* @__PURE__ */ a("button", { type: "button", onClick: r, className: "rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800", children: /* @__PURE__ */ a(T.X, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ d("div", { className: "flex-1 space-y-4 overflow-y-auto p-4", children: [
      /* @__PURE__ */ d("label", { className: "block space-y-1 text-sm", children: [
        /* @__PURE__ */ a("span", { className: "text-slate-600 dark:text-slate-300", children: s.baseUrl }),
        /* @__PURE__ */ a(
          "input",
          {
            value: l,
            onChange: (g) => i(g.target.value),
            className: "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800",
            placeholder: "https://api.domain.com/v1"
          }
        )
      ] }),
      /* @__PURE__ */ d("label", { className: "block space-y-1 text-sm", children: [
        /* @__PURE__ */ a("span", { className: "text-slate-600 dark:text-slate-300", children: s.apiKey }),
        /* @__PURE__ */ a(
          "input",
          {
            type: "password",
            value: c,
            onChange: (g) => u(g.target.value),
            className: "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800",
            placeholder: n?.api_key_masked || "sk-..."
          }
        ),
        /* @__PURE__ */ d("span", { className: "text-xs text-slate-500", children: [
          n?.api_key_set ? s.apiKeySet : s.apiKeyMissing,
          " — ",
          s.apiKeyHint
        ] })
      ] }),
      /* @__PURE__ */ d("label", { className: "block space-y-1 text-sm", children: [
        /* @__PURE__ */ a("span", { className: "text-slate-600 dark:text-slate-300", children: s.model }),
        /* @__PURE__ */ a(
          "input",
          {
            value: m,
            onChange: (g) => k(g.target.value),
            className: "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800",
            placeholder: "gpt-4o-mini"
          }
        )
      ] }),
      /* @__PURE__ */ d("label", { className: "flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200", children: [
        /* @__PURE__ */ a("input", { type: "checkbox", checked: b, onChange: (g) => P(g.target.checked) }),
        s.enabled
      ] }),
      x && /* @__PURE__ */ a("div", { className: "rounded-lg bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-300", children: x }),
      C && /* @__PURE__ */ a("div", { className: "rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300", children: C })
    ] }),
    /* @__PURE__ */ d("div", { className: "flex justify-end gap-2 border-t border-slate-200 p-4 dark:border-slate-700", children: [
      /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          onClick: r,
          className: "rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-600",
          children: s.close
        }
      ),
      /* @__PURE__ */ d(
        "button",
        {
          type: "button",
          disabled: S,
          onClick: $,
          className: "inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-60",
          children: [
            S ? /* @__PURE__ */ a(T.Loader2, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ a(T.Save, { className: "h-4 w-4" }),
            s.save
          ]
        }
      )
    ] })
  ] }) });
}
function oe() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
function ar() {
  const { language: e } = Ne(), t = e === "vi" ? "vi" : "en", r = ee[t], [s, n] = E([]), [o, l] = E(""), [i, c] = E(!1), [u, m] = E(!1), [k, b] = E(!0), [P, S] = E(""), [w, x] = E(!1), v = le(null), C = le(null), M = le([]);
  ue(() => {
    M.current = s;
  }, [s]), ue(() => {
    v.current?.scrollIntoView({ behavior: "smooth" });
  }, [s, i, u]);
  const $ = (f) => f.filter((p) => p.role === "user" || p.role === "assistant").map((p) => ({ role: p.role, content: p.content })), g = Oe(
    (f, p) => {
      n(
        (N) => N.map((_) => _.pending_actions?.length ? {
          ..._,
          pending_actions: _.pending_actions.map(
            (A) => A.action_id === f ? { ...A, ...p } : A
          )
        } : _)
      );
    },
    []
  ), I = async (f) => {
    const p = f.trim();
    if (!p || i || u) return;
    S("");
    const N = { id: oe(), role: "user", content: p }, _ = [...$(M.current), { role: "user", content: p }];
    n((A) => [...A, N]), l(""), c(!0);
    try {
      const A = await H("/api/coagent/chat", {
        method: "POST",
        body: { messages: _ }
      }), R = {
        id: oe(),
        role: "assistant",
        content: A.reply || "",
        pending_actions: (A.pending_actions || []).map((F) => ({
          ...F,
          status: "pending"
        }))
      };
      n((F) => [...F, R]);
    } catch (A) {
      S(A?.message || String(A));
    } finally {
      c(!1), C.current?.focus();
    }
  }, te = async (f) => {
    g(f, { status: "running" }), S("");
    try {
      const p = await H("/api/coagent/execute-action", {
        method: "POST",
        body: { action_id: f }
      }), N = p?.result || {}, _ = !!N.ok, A = N.summary || N.error || "", R = [N.stdout, N.stderr].filter(Boolean).join(`
`).trim();
      g(f, {
        status: _ ? "done" : "failed",
        resultSummary: A,
        resultOutput: R ? R.slice(0, 4e3) : void 0,
        backupPath: N.backup_path || void 0,
        exitCode: typeof N.exit_code == "number" ? N.exit_code : void 0
      });
      const F = [
        _ ? `✅ **${p.title || "Action"}**` : `❌ **${p.title || "Action"}**`,
        A || (_ ? r.actionDone : r.actionFailed)
      ];
      N.backup_path && F.push(`${r.backupSaved}: \`${N.backup_path}\``);
      const J = {
        id: oe(),
        role: "assistant",
        content: F.join(`

`)
      }, U = [...M.current, J];
      if (n(U), k) {
        m(!0);
        try {
          const V = [
            "[Action Execution Result]",
            `Tool: ${p.tool || "unknown"}`,
            `Title: ${p.title || ""}`,
            `Status: ${_ ? "SUCCESS" : "FAILED"} (exit_code=${N.exit_code ?? "n/a"})`,
            N.backup_path ? `Backup: ${N.backup_path}` : "",
            `Summary: ${A}`,
            R ? `Output:
${R.slice(0, 3e3)}` : "",
            "",
            t === "vi" ? "Hãy kiểm tra lại trạng thái sau khi chạy thao tác trên (dùng tool chỉ đọc nếu cần) và báo ngắn gọn kết quả hoặc bước tiếp theo." : "Please verify the system state after this action (using read-only tools if appropriate) and briefly report whether everything is healthy or what next step is needed."
          ].filter(Boolean).join(`
`), z = [
            ...$(U),
            { role: "user", content: V }
          ], fe = await H("/api/coagent/chat", {
            method: "POST",
            body: { messages: z }
          }), ze = {
            id: oe(),
            role: "assistant",
            content: fe.reply || "",
            pending_actions: (fe.pending_actions || []).map((ae) => ({
              ...ae,
              status: "pending"
            }))
          };
          n((ae) => [...ae, ze]);
        } catch (V) {
          S(V?.message || String(V));
        } finally {
          m(!1);
        }
      }
    } catch (p) {
      g(f, {
        status: "failed",
        resultSummary: p?.message || String(p)
      }), S(p?.message || String(p));
    }
  }, re = async (f) => {
    try {
      await H("/api/coagent/cancel-action", {
        method: "POST",
        body: { action_id: f }
      });
    } catch {
    }
    g(f, { status: "cancelled" });
  }, X = (f) => {
    f.key === "Enter" && !f.shiftKey && (f.preventDefault(), I(o));
  }, j = i || u;
  return /* @__PURE__ */ d(qt, { className: "relative flex h-full min-h-0 flex-col bg-slate-50 dark:bg-slate-950", children: [
    /* @__PURE__ */ d("div", { className: "flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80", children: [
      /* @__PURE__ */ d("div", { className: "flex min-w-0 items-center gap-3", children: [
        /* @__PURE__ */ a("div", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow", children: /* @__PURE__ */ a(T.Bot, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ d("div", { className: "min-w-0", children: [
          /* @__PURE__ */ a("div", { className: "truncate text-base font-semibold text-slate-900 dark:text-slate-50", children: r.title }),
          /* @__PURE__ */ a("div", { className: "truncate text-xs text-slate-500", children: r.subtitle })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ d(
          "label",
          {
            className: "hidden cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600 select-none sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
            title: r.autoVerify,
            children: [
              /* @__PURE__ */ a(
                "input",
                {
                  type: "checkbox",
                  checked: k,
                  onChange: (f) => b(f.target.checked),
                  className: "h-3.5 w-3.5 accent-violet-600"
                }
              ),
              /* @__PURE__ */ a("span", { children: r.autoVerify })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            title: r.clearChat,
            onClick: () => {
              n([]), S("");
            },
            className: "rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",
            children: /* @__PURE__ */ a(T.Trash2, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            type: "button",
            title: r.settings,
            onClick: () => x(!0),
            className: "rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",
            children: /* @__PURE__ */ a(T.Settings, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ d("div", { className: "flex min-h-0 flex-1 flex-col", children: [
      /* @__PURE__ */ d("div", { className: "flex-1 space-y-4 overflow-y-auto px-4 py-4", children: [
        s.length === 0 && !j && /* @__PURE__ */ d("div", { className: "mx-auto max-w-2xl space-y-4 pt-6 text-center", children: [
          /* @__PURE__ */ a("div", { className: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-600", children: /* @__PURE__ */ a(T.Sparkles, { className: "h-7 w-7" }) }),
          /* @__PURE__ */ a("p", { className: "text-sm text-slate-600 dark:text-slate-300", children: r.empty }),
          /* @__PURE__ */ a(we, { language: t, disabled: j, onPick: (f) => void I(f) })
        ] }),
        s.map((f) => /* @__PURE__ */ a(
          tr,
          {
            message: f,
            language: t,
            onApprove: te,
            onCancel: re
          },
          f.id
        )),
        j && /* @__PURE__ */ d("div", { className: "flex items-center gap-2 text-sm text-slate-500", children: [
          /* @__PURE__ */ a(T.Loader2, { className: "h-4 w-4 animate-spin" }),
          u ? r.verifying : r.thinking
        ] }),
        P && /* @__PURE__ */ d("div", { className: "rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300", children: [
          /* @__PURE__ */ d("span", { className: "font-semibold", children: [
            r.error,
            ": "
          ] }),
          P
        ] }),
        /* @__PURE__ */ a("div", { ref: v })
      ] }),
      s.length > 0 && /* @__PURE__ */ a("div", { className: "border-t border-slate-200 px-4 py-2 dark:border-slate-800", children: /* @__PURE__ */ a(we, { language: t, disabled: j, onPick: (f) => void I(f) }) }),
      /* @__PURE__ */ a("div", { className: "border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900", children: /* @__PURE__ */ d("div", { className: "flex items-end gap-2", children: [
        /* @__PURE__ */ a(
          "textarea",
          {
            ref: C,
            value: o,
            onChange: (f) => l(f.target.value),
            onKeyDown: X,
            rows: 2,
            disabled: j,
            placeholder: r.placeholder,
            className: "min-h-[44px] flex-1 resize-none rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          }
        ),
        /* @__PURE__ */ d(
          "button",
          {
            type: "button",
            disabled: j || !o.trim(),
            onClick: () => void I(o),
            className: "inline-flex h-11 items-center gap-1.5 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500 disabled:opacity-50",
            children: [
              /* @__PURE__ */ a(T.Send, { className: "h-4 w-4" }),
              r.send
            ]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ a(rr, { open: w, language: t, onClose: () => x(!1) })
  ] });
}
export {
  ar as default
};
