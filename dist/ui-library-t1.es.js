import Sr, { useCallback as Bt, forwardRef as Dt, useEffect as De, Children as Me, isValidElement as $t } from "react";
var Pe = { exports: {} }, Ee = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ft;
function Ar() {
  if (ft) return Ee;
  ft = 1;
  var e = Symbol.for("react.transitional.element"), t = Symbol.for("react.fragment");
  function r(n, o, a) {
    var s = null;
    if (a !== void 0 && (s = "" + a), o.key !== void 0 && (s = "" + o.key), "key" in o) {
      a = {};
      for (var i in o)
        i !== "key" && (a[i] = o[i]);
    } else a = o;
    return o = a.ref, {
      $$typeof: e,
      type: n,
      key: s,
      ref: o !== void 0 ? o : null,
      props: a
    };
  }
  return Ee.Fragment = t, Ee.jsx = r, Ee.jsxs = r, Ee;
}
var ve = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mt;
function Tr() {
  return mt || (mt = 1, process.env.NODE_ENV !== "production" && (function() {
    function e(f) {
      if (f == null) return null;
      if (typeof f == "function")
        return f.$$typeof === se ? null : f.displayName || f.name || null;
      if (typeof f == "string") return f;
      switch (f) {
        case p:
          return "Fragment";
        case F:
          return "Profiler";
        case N:
          return "StrictMode";
        case B:
          return "Suspense";
        case U:
          return "SuspenseList";
        case oe:
          return "Activity";
      }
      if (typeof f == "object")
        switch (typeof f.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), f.$$typeof) {
          case b:
            return "Portal";
          case _:
            return f.displayName || "Context";
          case P:
            return (f._context.displayName || "Context") + ".Consumer";
          case M:
            var x = f.render;
            return f = f.displayName, f || (f = x.displayName || x.name || "", f = f !== "" ? "ForwardRef(" + f + ")" : "ForwardRef"), f;
          case E:
            return x = f.displayName || null, x !== null ? x : e(f.type) || "Memo";
          case I:
            x = f._payload, f = f._init;
            try {
              return e(f(x));
            } catch {
            }
        }
      return null;
    }
    function t(f) {
      return "" + f;
    }
    function r(f) {
      try {
        t(f);
        var x = !1;
      } catch {
        x = !0;
      }
      if (x) {
        x = console;
        var v = x.error, T = typeof Symbol == "function" && Symbol.toStringTag && f[Symbol.toStringTag] || f.constructor.name || "Object";
        return v.call(
          x,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          T
        ), t(f);
      }
    }
    function n(f) {
      if (f === p) return "<>";
      if (typeof f == "object" && f !== null && f.$$typeof === I)
        return "<...>";
      try {
        var x = e(f);
        return x ? "<" + x + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function o() {
      var f = V.A;
      return f === null ? null : f.getOwner();
    }
    function a() {
      return Error("react-stack-top-frame");
    }
    function s(f) {
      if (Y.call(f, "key")) {
        var x = Object.getOwnPropertyDescriptor(f, "key").get;
        if (x && x.isReactWarning) return !1;
      }
      return f.key !== void 0;
    }
    function i(f, x) {
      function v() {
        j || (j = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          x
        ));
      }
      v.isReactWarning = !0, Object.defineProperty(f, "key", {
        get: v,
        configurable: !0
      });
    }
    function d() {
      var f = e(this.type);
      return G[f] || (G[f] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), f = this.props.ref, f !== void 0 ? f : null;
    }
    function u(f, x, v, T, J, fe) {
      var O = v.ref;
      return f = {
        $$typeof: m,
        type: f,
        key: x,
        props: v,
        _owner: T
      }, (O !== void 0 ? O : null) !== null ? Object.defineProperty(f, "ref", {
        enumerable: !1,
        get: d
      }) : Object.defineProperty(f, "ref", { enumerable: !1, value: null }), f._store = {}, Object.defineProperty(f._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(f, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(f, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: J
      }), Object.defineProperty(f, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: fe
      }), Object.freeze && (Object.freeze(f.props), Object.freeze(f)), f;
    }
    function c(f, x, v, T, J, fe) {
      var O = x.children;
      if (O !== void 0)
        if (T)
          if (H(O)) {
            for (T = 0; T < O.length; T++)
              h(O[T]);
            Object.freeze && Object.freeze(O);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else h(O);
      if (Y.call(x, "key")) {
        O = e(f);
        var Q = Object.keys(x).filter(function(me) {
          return me !== "key";
        });
        T = 0 < Q.length ? "{key: someKey, " + Q.join(": ..., ") + ": ...}" : "{key: someKey}", ae[O + T] || (Q = 0 < Q.length ? "{" + Q.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          T,
          O,
          Q,
          O
        ), ae[O + T] = !0);
      }
      if (O = null, v !== void 0 && (r(v), O = "" + v), s(x) && (r(x.key), O = "" + x.key), "key" in x) {
        v = {};
        for (var re in x)
          re !== "key" && (v[re] = x[re]);
      } else v = x;
      return O && i(
        v,
        typeof f == "function" ? f.displayName || f.name || "Unknown" : f
      ), u(
        f,
        O,
        v,
        o(),
        J,
        fe
      );
    }
    function h(f) {
      k(f) ? f._store && (f._store.validated = 1) : typeof f == "object" && f !== null && f.$$typeof === I && (f._payload.status === "fulfilled" ? k(f._payload.value) && f._payload.value._store && (f._payload.value._store.validated = 1) : f._store && (f._store.validated = 1));
    }
    function k(f) {
      return typeof f == "object" && f !== null && f.$$typeof === m;
    }
    var C = Sr, m = Symbol.for("react.transitional.element"), b = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), N = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), P = Symbol.for("react.consumer"), _ = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), B = Symbol.for("react.suspense"), U = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), I = Symbol.for("react.lazy"), oe = Symbol.for("react.activity"), se = Symbol.for("react.client.reference"), V = C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Y = Object.prototype.hasOwnProperty, H = Array.isArray, W = console.createTask ? console.createTask : function() {
      return null;
    };
    C = {
      react_stack_bottom_frame: function(f) {
        return f();
      }
    };
    var j, G = {}, w = C.react_stack_bottom_frame.bind(
      C,
      a
    )(), te = W(n(a)), ae = {};
    ve.Fragment = p, ve.jsx = function(f, x, v) {
      var T = 1e4 > V.recentlyCreatedOwnerStacks++;
      return c(
        f,
        x,
        v,
        !1,
        T ? Error("react-stack-top-frame") : w,
        T ? W(n(f)) : te
      );
    }, ve.jsxs = function(f, x, v) {
      var T = 1e4 > V.recentlyCreatedOwnerStacks++;
      return c(
        f,
        x,
        v,
        !0,
        T ? Error("react-stack-top-frame") : w,
        T ? W(n(f)) : te
      );
    };
  })()), ve;
}
var pt;
function Or() {
  return pt || (pt = 1, process.env.NODE_ENV === "production" ? Pe.exports = Ar() : Pe.exports = Tr()), Pe.exports;
}
var S = Or();
function qt(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (r = qt(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function he() {
  for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = qt(e)) && (n && (n += " "), n += t);
  return n;
}
const ht = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, bt = he, Cr = (e, t) => (r) => {
  var n;
  if (t?.variants == null) return bt(e, r?.class, r?.className);
  const { variants: o, defaultVariants: a } = t, s = Object.keys(o).map((u) => {
    const c = r?.[u], h = a?.[u];
    if (c === null) return null;
    const k = ht(c) || ht(h);
    return o[u][k];
  }), i = r && Object.entries(r).reduce((u, c) => {
    let [h, k] = c;
    return k === void 0 || (u[h] = k), u;
  }, {}), d = t == null || (n = t.compoundVariants) === null || n === void 0 ? void 0 : n.reduce((u, c) => {
    let { class: h, className: k, ...C } = c;
    return Object.entries(C).every((m) => {
      let [b, p] = m;
      return Array.isArray(p) ? p.includes({
        ...a,
        ...i
      }[b]) : {
        ...a,
        ...i
      }[b] === p;
    }) ? [
      ...u,
      h,
      k
    ] : u;
  }, []);
  return bt(e, s, d, r?.class, r?.className);
}, lt = "-", Nr = (e) => {
  const t = _r(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: n
  } = e;
  return {
    getClassGroupId: (s) => {
      const i = s.split(lt);
      return i[0] === "" && i.length !== 1 && i.shift(), Vt(i, t) || Pr(s);
    },
    getConflictingClassGroupIds: (s, i) => {
      const d = r[s] || [];
      return i && n[s] ? [...d, ...n[s]] : d;
    }
  };
}, Vt = (e, t) => {
  if (e.length === 0)
    return t.classGroupId;
  const r = e[0], n = t.nextPart.get(r), o = n ? Vt(e.slice(1), n) : void 0;
  if (o)
    return o;
  if (t.validators.length === 0)
    return;
  const a = e.join(lt);
  return t.validators.find(({
    validator: s
  }) => s(a))?.classGroupId;
}, gt = /^\[(.+)\]$/, Pr = (e) => {
  if (gt.test(e)) {
    const t = gt.exec(e)[1], r = t?.substring(0, t.indexOf(":"));
    if (r)
      return "arbitrary.." + r;
  }
}, _r = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e, n = {
    nextPart: /* @__PURE__ */ new Map(),
    validators: []
  };
  for (const o in r)
    et(r[o], n, o, t);
  return n;
}, et = (e, t, r, n) => {
  e.forEach((o) => {
    if (typeof o == "string") {
      const a = o === "" ? t : yt(t, o);
      a.classGroupId = r;
      return;
    }
    if (typeof o == "function") {
      if (jr(o)) {
        et(o(n), t, r, n);
        return;
      }
      t.validators.push({
        validator: o,
        classGroupId: r
      });
      return;
    }
    Object.entries(o).forEach(([a, s]) => {
      et(s, yt(t, a), r, n);
    });
  });
}, yt = (e, t) => {
  let r = e;
  return t.split(lt).forEach((n) => {
    r.nextPart.has(n) || r.nextPart.set(n, {
      nextPart: /* @__PURE__ */ new Map(),
      validators: []
    }), r = r.nextPart.get(n);
  }), r;
}, jr = (e) => e.isThemeGetter, Fr = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  const o = (a, s) => {
    r.set(a, s), t++, t > e && (t = 0, n = r, r = /* @__PURE__ */ new Map());
  };
  return {
    get(a) {
      let s = r.get(a);
      if (s !== void 0)
        return s;
      if ((s = n.get(a)) !== void 0)
        return o(a, s), s;
    },
    set(a, s) {
      r.has(a) ? r.set(a, s) : o(a, s);
    }
  };
}, tt = "!", rt = ":", Lr = rt.length, Mr = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let n = (o) => {
    const a = [];
    let s = 0, i = 0, d = 0, u;
    for (let m = 0; m < o.length; m++) {
      let b = o[m];
      if (s === 0 && i === 0) {
        if (b === rt) {
          a.push(o.slice(d, m)), d = m + Lr;
          continue;
        }
        if (b === "/") {
          u = m;
          continue;
        }
      }
      b === "[" ? s++ : b === "]" ? s-- : b === "(" ? i++ : b === ")" && i--;
    }
    const c = a.length === 0 ? o : o.substring(d), h = Ur(c), k = h !== c, C = u && u > d ? u - d : void 0;
    return {
      modifiers: a,
      hasImportantModifier: k,
      baseClassName: h,
      maybePostfixModifierPosition: C
    };
  };
  if (t) {
    const o = t + rt, a = n;
    n = (s) => s.startsWith(o) ? a(s.substring(o.length)) : {
      isExternal: !0,
      modifiers: [],
      hasImportantModifier: !1,
      baseClassName: s,
      maybePostfixModifierPosition: void 0
    };
  }
  if (r) {
    const o = n;
    n = (a) => r({
      className: a,
      parseClassName: o
    });
  }
  return n;
}, Ur = (e) => e.endsWith(tt) ? e.substring(0, e.length - 1) : e.startsWith(tt) ? e.substring(1) : e, zr = (e) => {
  const t = Object.fromEntries(e.orderSensitiveModifiers.map((n) => [n, !0]));
  return (n) => {
    if (n.length <= 1)
      return n;
    const o = [];
    let a = [];
    return n.forEach((s) => {
      s[0] === "[" || t[s] ? (o.push(...a.sort(), s), a = []) : a.push(s);
    }), o.push(...a.sort()), o;
  };
}, Ir = (e) => ({
  cache: Fr(e.cacheSize),
  parseClassName: Mr(e),
  sortModifiers: zr(e),
  ...Nr(e)
}), Br = /\s+/, Dr = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: n,
    getConflictingClassGroupIds: o,
    sortModifiers: a
  } = t, s = [], i = e.trim().split(Br);
  let d = "";
  for (let u = i.length - 1; u >= 0; u -= 1) {
    const c = i[u], {
      isExternal: h,
      modifiers: k,
      hasImportantModifier: C,
      baseClassName: m,
      maybePostfixModifierPosition: b
    } = r(c);
    if (h) {
      d = c + (d.length > 0 ? " " + d : d);
      continue;
    }
    let p = !!b, N = n(p ? m.substring(0, b) : m);
    if (!N) {
      if (!p) {
        d = c + (d.length > 0 ? " " + d : d);
        continue;
      }
      if (N = n(m), !N) {
        d = c + (d.length > 0 ? " " + d : d);
        continue;
      }
      p = !1;
    }
    const F = a(k).join(":"), P = C ? F + tt : F, _ = P + N;
    if (s.includes(_))
      continue;
    s.push(_);
    const M = o(N, p);
    for (let B = 0; B < M.length; ++B) {
      const U = M[B];
      s.push(P + U);
    }
    d = c + (d.length > 0 ? " " + d : d);
  }
  return d;
};
function $r() {
  let e = 0, t, r, n = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (r = Ht(t)) && (n && (n += " "), n += r);
  return n;
}
const Ht = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let n = 0; n < e.length; n++)
    e[n] && (t = Ht(e[n])) && (r && (r += " "), r += t);
  return r;
};
function qr(e, ...t) {
  let r, n, o, a = s;
  function s(d) {
    const u = t.reduce((c, h) => h(c), e());
    return r = Ir(u), n = r.cache.get, o = r.cache.set, a = i, i(d);
  }
  function i(d) {
    const u = n(d);
    if (u)
      return u;
    const c = Dr(d, r);
    return o(d, c), c;
  }
  return function() {
    return a($r.apply(null, arguments));
  };
}
const z = (e) => {
  const t = (r) => r[e] || [];
  return t.isThemeGetter = !0, t;
}, Wt = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Gt = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Vr = /^\d+\/\d+$/, Hr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Wr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Gr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Jr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Yr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, pe = (e) => Vr.test(e), A = (e) => !!e && !Number.isNaN(Number(e)), ne = (e) => !!e && Number.isInteger(Number(e)), Ye = (e) => e.endsWith("%") && A(e.slice(0, -1)), ee = (e) => Hr.test(e), Kr = () => !0, Xr = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Wr.test(e) && !Gr.test(e)
), Jt = () => !1, Zr = (e) => Jr.test(e), Qr = (e) => Yr.test(e), en = (e) => !g(e) && !y(e), tn = (e) => ye(e, Xt, Jt), g = (e) => Wt.test(e), ie = (e) => ye(e, Zt, Xr), Ke = (e) => ye(e, an, A), wt = (e) => ye(e, Yt, Jt), rn = (e) => ye(e, Kt, Qr), _e = (e) => ye(e, Qt, Zr), y = (e) => Gt.test(e), Re = (e) => we(e, Zt), nn = (e) => we(e, ln), xt = (e) => we(e, Yt), on = (e) => we(e, Xt), sn = (e) => we(e, Kt), je = (e) => we(e, Qt, !0), ye = (e, t, r) => {
  const n = Wt.exec(e);
  return n ? n[1] ? t(n[1]) : r(n[2]) : !1;
}, we = (e, t, r = !1) => {
  const n = Gt.exec(e);
  return n ? n[1] ? t(n[1]) : r : !1;
}, Yt = (e) => e === "position" || e === "percentage", Kt = (e) => e === "image" || e === "url", Xt = (e) => e === "length" || e === "size" || e === "bg-size", Zt = (e) => e === "length", an = (e) => e === "number", ln = (e) => e === "family-name", Qt = (e) => e === "shadow", cn = () => {
  const e = z("color"), t = z("font"), r = z("text"), n = z("font-weight"), o = z("tracking"), a = z("leading"), s = z("breakpoint"), i = z("container"), d = z("spacing"), u = z("radius"), c = z("shadow"), h = z("inset-shadow"), k = z("text-shadow"), C = z("drop-shadow"), m = z("blur"), b = z("perspective"), p = z("aspect"), N = z("ease"), F = z("animate"), P = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], _ = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], M = () => [..._(), y, g], B = () => ["auto", "hidden", "clip", "visible", "scroll"], U = () => ["auto", "contain", "none"], E = () => [y, g, d], I = () => [pe, "full", "auto", ...E()], oe = () => [ne, "none", "subgrid", y, g], se = () => ["auto", {
    span: ["full", ne, y, g]
  }, ne, y, g], V = () => [ne, "auto", y, g], Y = () => ["auto", "min", "max", "fr", y, g], H = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], j = () => ["auto", ...E()], G = () => [pe, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...E()], w = () => [e, y, g], te = () => [..._(), xt, wt, {
    position: [y, g]
  }], ae = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], f = () => ["auto", "cover", "contain", on, tn, {
    size: [y, g]
  }], x = () => [Ye, Re, ie], v = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    u,
    y,
    g
  ], T = () => ["", A, Re, ie], J = () => ["solid", "dashed", "dotted", "double"], fe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], O = () => [A, Ye, xt, wt], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    m,
    y,
    g
  ], re = () => ["none", A, y, g], me = () => ["none", A, y, g], Je = () => [A, y, g], Ne = () => [pe, "full", ...E()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ee],
      breakpoint: [ee],
      color: [Kr],
      container: [ee],
      "drop-shadow": [ee],
      ease: ["in", "out", "in-out"],
      font: [en],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ee],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ee],
      shadow: [ee],
      spacing: ["px", A],
      text: [ee],
      "text-shadow": [ee],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", pe, g, y, p]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [A, g, y, i]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": P()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": P()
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
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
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
        object: M()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: B()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": B()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": B()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: U()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": U()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": U()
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
        inset: I()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": I()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": I()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: I()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: I()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: I()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: I()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: I()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: I()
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
        z: [ne, "auto", y, g]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [pe, "full", "auto", i, ...E()]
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
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [A, pe, "auto", "initial", "none", g]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", A, y, g]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", A, y, g]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [ne, "first", "last", "none", y, g]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": oe()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: se()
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
        "grid-rows": oe()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: se()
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
        "auto-cols": Y()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Y()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: E()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": E()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": E()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...H(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...W(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...W()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...H()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...W(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...W(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": H()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...W(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...W()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: E()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: E()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: E()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: E()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: E()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: E()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: E()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: E()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: E()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: j()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: j()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: j()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: j()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: j()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: j()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: j()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: j()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: j()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": E()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": E()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: G()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [i, "screen", ...G()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          i,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...G()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          i,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [s]
          },
          ...G()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...G()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...G()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...G()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, Re, ie]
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
        font: [n, y, Ke]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Ye, g]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [nn, g, t]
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
        tracking: [o, y, g]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [A, "none", y, Ke]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          a,
          ...E()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", y, g]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", y, g]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: w()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: w()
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
        decoration: [...J(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [A, "from-font", "auto", y, ie]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: w()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [A, "auto", y, g]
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
        indent: E()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", y, g]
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
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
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
        content: ["none", y, g]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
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
        bg: te()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ae()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: f()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, ne, y, g],
          radial: ["", y, g],
          conic: [ne, y, g]
        }, sn, rn]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: w()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: x()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: x()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: x()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: w()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: w()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: w()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: v()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": v()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": v()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": v()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": v()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": v()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": v()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": v()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": v()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": v()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": v()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": v()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": v()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": v()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": v()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: T()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": T()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": T()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": T()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": T()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": T()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": T()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": T()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": T()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": T()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": T()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...J(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...J(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: w()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": w()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": w()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": w()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": w()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": w()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": w()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": w()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": w()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: w()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...J(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [A, y, g]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", A, Re, ie]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: w()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          c,
          je,
          _e
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: w()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", h, je, _e]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": w()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: T()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: w()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [A, ie]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": w()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": T()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": w()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", k, je, _e]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": w()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [A, y, g]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...fe(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": fe()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [A]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": O()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": O()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": w()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": w()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": O()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": O()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": w()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": w()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": O()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": O()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": w()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": w()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": O()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": O()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": w()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": w()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": O()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": O()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": w()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": w()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": O()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": O()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": w()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": w()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": O()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": O()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": w()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": w()
      }],
      "mask-image-radial": [{
        "mask-radial": [y, g]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": O()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": O()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": w()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": w()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": _()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [A]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": O()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": O()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": w()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": w()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: te()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ae()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: f()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", y, g]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          y,
          g
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Q()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [A, y, g]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [A, y, g]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          C,
          je,
          _e
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": w()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", A, y, g]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [A, y, g]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", A, y, g]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [A, y, g]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", A, y, g]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          y,
          g
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Q()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [A, y, g]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [A, y, g]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", A, y, g]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [A, y, g]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", A, y, g]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [A, y, g]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [A, y, g]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", A, y, g]
      }],
      // --------------
      // --- Tables ---
      // --------------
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
        "border-spacing": E()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": E()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": E()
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
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", y, g]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [A, "initial", y, g]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", N, y, g]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [A, y, g]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", F, y, g]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [b, y, g]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": M()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: re()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": re()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": re()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": re()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: me()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": me()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": me()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": me()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: Je()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Je()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Je()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [y, g, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: M()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Ne()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Ne()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Ne()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Ne()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: w()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: w()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", y, g]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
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
        "scroll-m": E()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": E()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": E()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": E()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": E()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": E()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": E()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": E()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": E()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": E()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": E()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": E()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": E()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": E()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": E()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": E()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": E()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": E()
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
        "will-change": ["auto", "scroll", "contents", "transform", y, g]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...w()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [A, Re, ie, Ke]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...w()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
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
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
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
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, un = /* @__PURE__ */ qr(cn);
function K(...e) {
  return un(he(e));
}
function er(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: dn } = Object.prototype, { getPrototypeOf: ct } = Object, { iterator: $e, toStringTag: tr } = Symbol, qe = /* @__PURE__ */ ((e) => (t) => {
  const r = dn.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), X = (e) => (e = e.toLowerCase(), (t) => qe(t) === e), Ve = (e) => (t) => typeof t === e, { isArray: xe } = Array, be = Ve("undefined");
function Ae(e) {
  return e !== null && !be(e) && e.constructor !== null && !be(e.constructor) && $(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const rr = X("ArrayBuffer");
function fn(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && rr(e.buffer), t;
}
const mn = Ve("string"), $ = Ve("function"), nr = Ve("number"), Te = (e) => e !== null && typeof e == "object", pn = (e) => e === !0 || e === !1, Ue = (e) => {
  if (qe(e) !== "object")
    return !1;
  const t = ct(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(tr in e) && !($e in e);
}, hn = (e) => {
  if (!Te(e) || Ae(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, bn = X("Date"), gn = X("File"), yn = X("Blob"), wn = X("FileList"), xn = (e) => Te(e) && $(e.pipe), kn = (e) => {
  let t;
  return e && (typeof FormData == "function" && e instanceof FormData || $(e.append) && ((t = qe(e)) === "formdata" || // detect form-data instance
  t === "object" && $(e.toString) && e.toString() === "[object FormData]"));
}, En = X("URLSearchParams"), [vn, Rn, Sn, An] = ["ReadableStream", "Request", "Response", "Headers"].map(X), Tn = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Oe(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), xe(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (Ae(e))
      return;
    const a = r ? Object.getOwnPropertyNames(e) : Object.keys(e), s = a.length;
    let i;
    for (n = 0; n < s; n++)
      i = a[n], t.call(null, e[i], i, e);
  }
}
function or(e, t) {
  if (Ae(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const ce = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, sr = (e) => !be(e) && e !== ce;
function nt() {
  const { caseless: e, skipUndefined: t } = sr(this) && this || {}, r = {}, n = (o, a) => {
    const s = e && or(r, a) || a;
    Ue(r[s]) && Ue(o) ? r[s] = nt(r[s], o) : Ue(o) ? r[s] = nt({}, o) : xe(o) ? r[s] = o.slice() : (!t || !be(o)) && (r[s] = o);
  };
  for (let o = 0, a = arguments.length; o < a; o++)
    arguments[o] && Oe(arguments[o], n);
  return r;
}
const On = (e, t, r, { allOwnKeys: n } = {}) => (Oe(t, (o, a) => {
  r && $(o) ? e[a] = er(o, r) : e[a] = o;
}, { allOwnKeys: n }), e), Cn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Nn = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), e.prototype.constructor = e, Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, Pn = (e, t, r, n) => {
  let o, a, s;
  const i = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), a = o.length; a-- > 0; )
      s = o[a], (!n || n(s, e, t)) && !i[s] && (t[s] = e[s], i[s] = !0);
    e = r !== !1 && ct(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, _n = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, jn = (e) => {
  if (!e) return null;
  if (xe(e)) return e;
  let t = e.length;
  if (!nr(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, Fn = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ct(Uint8Array)), Ln = (e, t) => {
  const n = (e && e[$e]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const a = o.value;
    t.call(e, a[0], a[1]);
  }
}, Mn = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Un = X("HTMLFormElement"), zn = (e) => e.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(r, n, o) {
    return n.toUpperCase() + o;
  }
), kt = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), In = X("RegExp"), ar = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  Oe(r, (o, a) => {
    let s;
    (s = t(o, a, e)) !== !1 && (n[a] = s || o);
  }), Object.defineProperties(e, n);
}, Bn = (e) => {
  ar(e, (t, r) => {
    if ($(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if ($(n)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, Dn = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((a) => {
      r[a] = !0;
    });
  };
  return xe(e) ? n(e) : n(String(e).split(t)), r;
}, $n = () => {
}, qn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Vn(e) {
  return !!(e && $(e.append) && e[tr] === "FormData" && e[$e]);
}
const Hn = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (Te(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (Ae(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const a = xe(n) ? [] : {};
        return Oe(n, (s, i) => {
          const d = r(s, o + 1);
          !be(d) && (a[i] = d);
        }), t[o] = void 0, a;
      }
    }
    return n;
  };
  return r(e, 0);
}, Wn = X("AsyncFunction"), Gn = (e) => e && (Te(e) || $(e)) && $(e.then) && $(e.catch), ir = ((e, t) => e ? setImmediate : t ? ((r, n) => (ce.addEventListener("message", ({ source: o, data: a }) => {
  o === ce && a === r && n.length && n.shift()();
}, !1), (o) => {
  n.push(o), ce.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(
  typeof setImmediate == "function",
  $(ce.postMessage)
), Jn = typeof queueMicrotask < "u" ? queueMicrotask.bind(ce) : typeof process < "u" && process.nextTick || ir, Yn = (e) => e != null && $(e[$e]), l = {
  isArray: xe,
  isArrayBuffer: rr,
  isBuffer: Ae,
  isFormData: kn,
  isArrayBufferView: fn,
  isString: mn,
  isNumber: nr,
  isBoolean: pn,
  isObject: Te,
  isPlainObject: Ue,
  isEmptyObject: hn,
  isReadableStream: vn,
  isRequest: Rn,
  isResponse: Sn,
  isHeaders: An,
  isUndefined: be,
  isDate: bn,
  isFile: gn,
  isBlob: yn,
  isRegExp: In,
  isFunction: $,
  isStream: xn,
  isURLSearchParams: En,
  isTypedArray: Fn,
  isFileList: wn,
  forEach: Oe,
  merge: nt,
  extend: On,
  trim: Tn,
  stripBOM: Cn,
  inherits: Nn,
  toFlatObject: Pn,
  kindOf: qe,
  kindOfTest: X,
  endsWith: _n,
  toArray: jn,
  forEachEntry: Ln,
  matchAll: Mn,
  isHTMLForm: Un,
  hasOwnProperty: kt,
  hasOwnProp: kt,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: ar,
  freezeMethods: Bn,
  toObjectSet: Dn,
  toCamelCase: zn,
  noop: $n,
  toFiniteNumber: qn,
  findKey: or,
  global: ce,
  isContextDefined: sr,
  isSpecCompliantForm: Vn,
  toJSONObject: Hn,
  isAsyncFn: Wn,
  isThenable: Gn,
  setImmediate: ir,
  asap: Jn,
  isIterable: Yn
};
function R(e, t, r, n, o) {
  Error.call(this), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack, this.message = e, this.name = "AxiosError", t && (this.code = t), r && (this.config = r), n && (this.request = n), o && (this.response = o, this.status = o.status ? o.status : null);
}
l.inherits(R, Error, {
  toJSON: function() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: l.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
});
const lr = R.prototype, cr = {};
[
  "ERR_BAD_OPTION_VALUE",
  "ERR_BAD_OPTION",
  "ECONNABORTED",
  "ETIMEDOUT",
  "ERR_NETWORK",
  "ERR_FR_TOO_MANY_REDIRECTS",
  "ERR_DEPRECATED",
  "ERR_BAD_RESPONSE",
  "ERR_BAD_REQUEST",
  "ERR_CANCELED",
  "ERR_NOT_SUPPORT",
  "ERR_INVALID_URL"
  // eslint-disable-next-line func-names
].forEach((e) => {
  cr[e] = { value: e };
});
Object.defineProperties(R, cr);
Object.defineProperty(lr, "isAxiosError", { value: !0 });
R.from = (e, t, r, n, o, a) => {
  const s = Object.create(lr);
  l.toFlatObject(e, s, function(c) {
    return c !== Error.prototype;
  }, (u) => u !== "isAxiosError");
  const i = e && e.message ? e.message : "Error", d = t == null && e ? e.code : t;
  return R.call(s, i, d, r, n, o), e && s.cause == null && Object.defineProperty(s, "cause", { value: e, configurable: !0 }), s.name = e && e.name || "Error", a && Object.assign(s, a), s;
};
const Kn = null;
function ot(e) {
  return l.isPlainObject(e) || l.isArray(e);
}
function ur(e) {
  return l.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Et(e, t, r) {
  return e ? e.concat(t).map(function(o, a) {
    return o = ur(o), !r && a ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Xn(e) {
  return l.isArray(e) && !e.some(ot);
}
const Zn = l.toFlatObject(l, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function He(e, t, r) {
  if (!l.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = l.toFlatObject(r, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(b, p) {
    return !l.isUndefined(p[b]);
  });
  const n = r.metaTokens, o = r.visitor || c, a = r.dots, s = r.indexes, d = (r.Blob || typeof Blob < "u" && Blob) && l.isSpecCompliantForm(t);
  if (!l.isFunction(o))
    throw new TypeError("visitor must be a function");
  function u(m) {
    if (m === null) return "";
    if (l.isDate(m))
      return m.toISOString();
    if (l.isBoolean(m))
      return m.toString();
    if (!d && l.isBlob(m))
      throw new R("Blob is not supported. Use a Buffer instead.");
    return l.isArrayBuffer(m) || l.isTypedArray(m) ? d && typeof Blob == "function" ? new Blob([m]) : Buffer.from(m) : m;
  }
  function c(m, b, p) {
    let N = m;
    if (m && !p && typeof m == "object") {
      if (l.endsWith(b, "{}"))
        b = n ? b : b.slice(0, -2), m = JSON.stringify(m);
      else if (l.isArray(m) && Xn(m) || (l.isFileList(m) || l.endsWith(b, "[]")) && (N = l.toArray(m)))
        return b = ur(b), N.forEach(function(P, _) {
          !(l.isUndefined(P) || P === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? Et([b], _, a) : s === null ? b : b + "[]",
            u(P)
          );
        }), !1;
    }
    return ot(m) ? !0 : (t.append(Et(p, b, a), u(m)), !1);
  }
  const h = [], k = Object.assign(Zn, {
    defaultVisitor: c,
    convertValue: u,
    isVisitable: ot
  });
  function C(m, b) {
    if (!l.isUndefined(m)) {
      if (h.indexOf(m) !== -1)
        throw Error("Circular reference detected in " + b.join("."));
      h.push(m), l.forEach(m, function(N, F) {
        (!(l.isUndefined(N) || N === null) && o.call(
          t,
          N,
          l.isString(F) ? F.trim() : F,
          b,
          k
        )) === !0 && C(N, b ? b.concat(F) : [F]);
      }), h.pop();
    }
  }
  if (!l.isObject(e))
    throw new TypeError("data must be an object");
  return C(e), t;
}
function vt(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(n) {
    return t[n];
  });
}
function ut(e, t) {
  this._pairs = [], e && He(e, this, t);
}
const dr = ut.prototype;
dr.append = function(t, r) {
  this._pairs.push([t, r]);
};
dr.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, vt);
  } : vt;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function Qn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function fr(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || Qn;
  l.isFunction(r) && (r = {
    serialize: r
  });
  const o = r && r.serialize;
  let a;
  if (o ? a = o(t, r) : a = l.isURLSearchParams(t) ? t.toString() : new ut(t, r).toString(n), a) {
    const s = e.indexOf("#");
    s !== -1 && (e = e.slice(0, s)), e += (e.indexOf("?") === -1 ? "?" : "&") + a;
  }
  return e;
}
class Rt {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, r, n) {
    return this.handlers.push({
      fulfilled: t,
      rejected: r,
      synchronous: n ? n.synchronous : !1,
      runWhen: n ? n.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {Boolean} `true` if the interceptor was removed, `false` otherwise
   */
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    l.forEach(this.handlers, function(n) {
      n !== null && t(n);
    });
  }
}
const mr = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, eo = typeof URLSearchParams < "u" ? URLSearchParams : ut, to = typeof FormData < "u" ? FormData : null, ro = typeof Blob < "u" ? Blob : null, no = {
  isBrowser: !0,
  classes: {
    URLSearchParams: eo,
    FormData: to,
    Blob: ro
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, dt = typeof window < "u" && typeof document < "u", st = typeof navigator == "object" && navigator || void 0, oo = dt && (!st || ["ReactNative", "NativeScript", "NS"].indexOf(st.product) < 0), so = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ao = dt && window.location.href || "http://localhost", io = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: dt,
  hasStandardBrowserEnv: oo,
  hasStandardBrowserWebWorkerEnv: so,
  navigator: st,
  origin: ao
}, Symbol.toStringTag, { value: "Module" })), D = {
  ...io,
  ...no
};
function lo(e, t) {
  return He(e, new D.classes.URLSearchParams(), {
    visitor: function(r, n, o, a) {
      return D.isNode && l.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : a.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function co(e) {
  return l.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function uo(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let a;
  for (n = 0; n < o; n++)
    a = r[n], t[a] = e[a];
  return t;
}
function pr(e) {
  function t(r, n, o, a) {
    let s = r[a++];
    if (s === "__proto__") return !0;
    const i = Number.isFinite(+s), d = a >= r.length;
    return s = !s && l.isArray(o) ? o.length : s, d ? (l.hasOwnProp(o, s) ? o[s] = [o[s], n] : o[s] = n, !i) : ((!o[s] || !l.isObject(o[s])) && (o[s] = []), t(r, n, o[s], a) && l.isArray(o[s]) && (o[s] = uo(o[s])), !i);
  }
  if (l.isFormData(e) && l.isFunction(e.entries)) {
    const r = {};
    return l.forEachEntry(e, (n, o) => {
      t(co(n), o, r, 0);
    }), r;
  }
  return null;
}
function fo(e, t, r) {
  if (l.isString(e))
    try {
      return (t || JSON.parse)(e), l.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const Ce = {
  transitional: mr,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(t, r) {
    const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, a = l.isObject(t);
    if (a && l.isHTMLForm(t) && (t = new FormData(t)), l.isFormData(t))
      return o ? JSON.stringify(pr(t)) : t;
    if (l.isArrayBuffer(t) || l.isBuffer(t) || l.isStream(t) || l.isFile(t) || l.isBlob(t) || l.isReadableStream(t))
      return t;
    if (l.isArrayBufferView(t))
      return t.buffer;
    if (l.isURLSearchParams(t))
      return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
    let i;
    if (a) {
      if (n.indexOf("application/x-www-form-urlencoded") > -1)
        return lo(t, this.formSerializer).toString();
      if ((i = l.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
        const d = this.env && this.env.FormData;
        return He(
          i ? { "files[]": t } : t,
          d && new d(),
          this.formSerializer
        );
      }
    }
    return a || o ? (r.setContentType("application/json", !1), fo(t)) : t;
  }],
  transformResponse: [function(t) {
    const r = this.transitional || Ce.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
    if (l.isResponse(t) || l.isReadableStream(t))
      return t;
    if (t && l.isString(t) && (n && !this.responseType || o)) {
      const s = !(r && r.silentJSONParsing) && o;
      try {
        return JSON.parse(t, this.parseReviver);
      } catch (i) {
        if (s)
          throw i.name === "SyntaxError" ? R.from(i, R.ERR_BAD_RESPONSE, this, null, this.response) : i;
      }
    }
    return t;
  }],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: D.classes.FormData,
    Blob: D.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
l.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  Ce.headers[e] = {};
});
const mo = l.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), po = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(s) {
    o = s.indexOf(":"), r = s.substring(0, o).trim().toLowerCase(), n = s.substring(o + 1).trim(), !(!r || t[r] && mo[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, St = Symbol("internals");
function Se(e) {
  return e && String(e).trim().toLowerCase();
}
function ze(e) {
  return e === !1 || e == null ? e : l.isArray(e) ? e.map(ze) : String(e);
}
function ho(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const bo = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Xe(e, t, r, n, o) {
  if (l.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!l.isString(t)) {
    if (l.isString(n))
      return t.indexOf(n) !== -1;
    if (l.isRegExp(n))
      return n.test(t);
  }
}
function go(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function yo(e, t) {
  const r = l.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((n) => {
    Object.defineProperty(e, n + r, {
      value: function(o, a, s) {
        return this[n].call(this, t, o, a, s);
      },
      configurable: !0
    });
  });
}
let q = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function a(i, d, u) {
      const c = Se(d);
      if (!c)
        throw new Error("header name must be a non-empty string");
      const h = l.findKey(o, c);
      (!h || o[h] === void 0 || u === !0 || u === void 0 && o[h] !== !1) && (o[h || d] = ze(i));
    }
    const s = (i, d) => l.forEach(i, (u, c) => a(u, c, d));
    if (l.isPlainObject(t) || t instanceof this.constructor)
      s(t, r);
    else if (l.isString(t) && (t = t.trim()) && !bo(t))
      s(po(t), r);
    else if (l.isObject(t) && l.isIterable(t)) {
      let i = {}, d, u;
      for (const c of t) {
        if (!l.isArray(c))
          throw TypeError("Object iterator must return a key-value pair");
        i[u = c[0]] = (d = i[u]) ? l.isArray(d) ? [...d, c[1]] : [d, c[1]] : c[1];
      }
      s(i, r);
    } else
      t != null && a(r, t, n);
    return this;
  }
  get(t, r) {
    if (t = Se(t), t) {
      const n = l.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return ho(o);
        if (l.isFunction(r))
          return r.call(this, o, n);
        if (l.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Se(t), t) {
      const n = l.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || Xe(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function a(s) {
      if (s = Se(s), s) {
        const i = l.findKey(n, s);
        i && (!r || Xe(n, n[i], i, r)) && (delete n[i], o = !0);
      }
    }
    return l.isArray(t) ? t.forEach(a) : a(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const a = r[n];
      (!t || Xe(this, this[a], a, t, !0)) && (delete this[a], o = !0);
    }
    return o;
  }
  normalize(t) {
    const r = this, n = {};
    return l.forEach(this, (o, a) => {
      const s = l.findKey(n, a);
      if (s) {
        r[s] = ze(o), delete r[a];
        return;
      }
      const i = t ? go(a) : String(a).trim();
      i !== a && delete r[a], r[i] = ze(o), n[i] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const r = /* @__PURE__ */ Object.create(null);
    return l.forEach(this, (n, o) => {
      n != null && n !== !1 && (r[o] = t && l.isArray(n) ? n.join(", ") : n);
    }), r;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, r]) => t + ": " + r).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...r) {
    const n = new this(t);
    return r.forEach((o) => n.set(o)), n;
  }
  static accessor(t) {
    const n = (this[St] = this[St] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function a(s) {
      const i = Se(s);
      n[i] || (yo(o, s), n[i] = !0);
    }
    return l.isArray(t) ? t.forEach(a) : a(t), this;
  }
};
q.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
l.reduceDescriptors(q.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
l.freezeMethods(q);
function Ze(e, t) {
  const r = this || Ce, n = t || r, o = q.from(n.headers);
  let a = n.data;
  return l.forEach(e, function(i) {
    a = i.call(r, a, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), a;
}
function hr(e) {
  return !!(e && e.__CANCEL__);
}
function ke(e, t, r) {
  R.call(this, e ?? "canceled", R.ERR_CANCELED, t, r), this.name = "CanceledError";
}
l.inherits(ke, R, {
  __CANCEL__: !0
});
function br(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(new R(
    "Request failed with status code " + r.status,
    [R.ERR_BAD_REQUEST, R.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
    r.config,
    r.request,
    r
  ));
}
function wo(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function xo(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, a = 0, s;
  return t = t !== void 0 ? t : 1e3, function(d) {
    const u = Date.now(), c = n[a];
    s || (s = u), r[o] = d, n[o] = u;
    let h = a, k = 0;
    for (; h !== o; )
      k += r[h++], h = h % e;
    if (o = (o + 1) % e, o === a && (a = (a + 1) % e), u - s < t)
      return;
    const C = c && u - c;
    return C ? Math.round(k * 1e3 / C) : void 0;
  };
}
function ko(e, t) {
  let r = 0, n = 1e3 / t, o, a;
  const s = (u, c = Date.now()) => {
    r = c, o = null, a && (clearTimeout(a), a = null), e(...u);
  };
  return [(...u) => {
    const c = Date.now(), h = c - r;
    h >= n ? s(u, c) : (o = u, a || (a = setTimeout(() => {
      a = null, s(o);
    }, n - h)));
  }, () => o && s(o)];
}
const Be = (e, t, r = 3) => {
  let n = 0;
  const o = xo(50, 250);
  return ko((a) => {
    const s = a.loaded, i = a.lengthComputable ? a.total : void 0, d = s - n, u = o(d), c = s <= i;
    n = s;
    const h = {
      loaded: s,
      total: i,
      progress: i ? s / i : void 0,
      bytes: d,
      rate: u || void 0,
      estimated: u && i && c ? (i - s) / u : void 0,
      event: a,
      lengthComputable: i != null,
      [t ? "download" : "upload"]: !0
    };
    e(h);
  }, r);
}, At = (e, t) => {
  const r = e != null;
  return [(n) => t[0]({
    lengthComputable: r,
    total: e,
    loaded: n
  }), t[1]];
}, Tt = (e) => (...t) => l.asap(() => e(...t)), Eo = D.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, D.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(D.origin),
  D.navigator && /(msie|trident)/i.test(D.navigator.userAgent)
) : () => !0, vo = D.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, r, n, o, a) {
      const s = [e + "=" + encodeURIComponent(t)];
      l.isNumber(r) && s.push("expires=" + new Date(r).toGMTString()), l.isString(n) && s.push("path=" + n), l.isString(o) && s.push("domain=" + o), a === !0 && s.push("secure"), document.cookie = s.join("; ");
    },
    read(e) {
      const t = document.cookie.match(new RegExp("(^|;\\s*)(" + e + ")=([^;]*)"));
      return t ? decodeURIComponent(t[3]) : null;
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5);
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function Ro(e) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function So(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function gr(e, t, r) {
  let n = !Ro(t);
  return e && (n || r == !1) ? So(e, t) : t;
}
const Ot = (e) => e instanceof q ? { ...e } : e;
function de(e, t) {
  t = t || {};
  const r = {};
  function n(u, c, h, k) {
    return l.isPlainObject(u) && l.isPlainObject(c) ? l.merge.call({ caseless: k }, u, c) : l.isPlainObject(c) ? l.merge({}, c) : l.isArray(c) ? c.slice() : c;
  }
  function o(u, c, h, k) {
    if (l.isUndefined(c)) {
      if (!l.isUndefined(u))
        return n(void 0, u, h, k);
    } else return n(u, c, h, k);
  }
  function a(u, c) {
    if (!l.isUndefined(c))
      return n(void 0, c);
  }
  function s(u, c) {
    if (l.isUndefined(c)) {
      if (!l.isUndefined(u))
        return n(void 0, u);
    } else return n(void 0, c);
  }
  function i(u, c, h) {
    if (h in t)
      return n(u, c);
    if (h in e)
      return n(void 0, u);
  }
  const d = {
    url: a,
    method: a,
    data: a,
    baseURL: s,
    transformRequest: s,
    transformResponse: s,
    paramsSerializer: s,
    timeout: s,
    timeoutMessage: s,
    withCredentials: s,
    withXSRFToken: s,
    adapter: s,
    responseType: s,
    xsrfCookieName: s,
    xsrfHeaderName: s,
    onUploadProgress: s,
    onDownloadProgress: s,
    decompress: s,
    maxContentLength: s,
    maxBodyLength: s,
    beforeRedirect: s,
    transport: s,
    httpAgent: s,
    httpsAgent: s,
    cancelToken: s,
    socketPath: s,
    responseEncoding: s,
    validateStatus: i,
    headers: (u, c, h) => o(Ot(u), Ot(c), h, !0)
  };
  return l.forEach(Object.keys({ ...e, ...t }), function(c) {
    const h = d[c] || o, k = h(e[c], t[c], c);
    l.isUndefined(k) && h !== i || (r[c] = k);
  }), r;
}
const yr = (e) => {
  const t = de({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: a, headers: s, auth: i } = t;
  if (t.headers = s = q.from(s), t.url = fr(gr(t.baseURL, t.url, t.allowAbsoluteUrls), e.params, e.paramsSerializer), i && s.set(
    "Authorization",
    "Basic " + btoa((i.username || "") + ":" + (i.password ? unescape(encodeURIComponent(i.password)) : ""))
  ), l.isFormData(r)) {
    if (D.hasStandardBrowserEnv || D.hasStandardBrowserWebWorkerEnv)
      s.setContentType(void 0);
    else if (l.isFunction(r.getHeaders)) {
      const d = r.getHeaders(), u = ["content-type", "content-length"];
      Object.entries(d).forEach(([c, h]) => {
        u.includes(c.toLowerCase()) && s.set(c, h);
      });
    }
  }
  if (D.hasStandardBrowserEnv && (n && l.isFunction(n) && (n = n(t)), n || n !== !1 && Eo(t.url))) {
    const d = o && a && vo.read(a);
    d && s.set(o, d);
  }
  return t;
}, Ao = typeof XMLHttpRequest < "u", To = Ao && function(e) {
  return new Promise(function(r, n) {
    const o = yr(e);
    let a = o.data;
    const s = q.from(o.headers).normalize();
    let { responseType: i, onUploadProgress: d, onDownloadProgress: u } = o, c, h, k, C, m;
    function b() {
      C && C(), m && m(), o.cancelToken && o.cancelToken.unsubscribe(c), o.signal && o.signal.removeEventListener("abort", c);
    }
    let p = new XMLHttpRequest();
    p.open(o.method.toUpperCase(), o.url, !0), p.timeout = o.timeout;
    function N() {
      if (!p)
        return;
      const P = q.from(
        "getAllResponseHeaders" in p && p.getAllResponseHeaders()
      ), M = {
        data: !i || i === "text" || i === "json" ? p.responseText : p.response,
        status: p.status,
        statusText: p.statusText,
        headers: P,
        config: e,
        request: p
      };
      br(function(U) {
        r(U), b();
      }, function(U) {
        n(U), b();
      }, M), p = null;
    }
    "onloadend" in p ? p.onloadend = N : p.onreadystatechange = function() {
      !p || p.readyState !== 4 || p.status === 0 && !(p.responseURL && p.responseURL.indexOf("file:") === 0) || setTimeout(N);
    }, p.onabort = function() {
      p && (n(new R("Request aborted", R.ECONNABORTED, e, p)), p = null);
    }, p.onerror = function(_) {
      const M = _ && _.message ? _.message : "Network Error", B = new R(M, R.ERR_NETWORK, e, p);
      B.event = _ || null, n(B), p = null;
    }, p.ontimeout = function() {
      let _ = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const M = o.transitional || mr;
      o.timeoutErrorMessage && (_ = o.timeoutErrorMessage), n(new R(
        _,
        M.clarifyTimeoutError ? R.ETIMEDOUT : R.ECONNABORTED,
        e,
        p
      )), p = null;
    }, a === void 0 && s.setContentType(null), "setRequestHeader" in p && l.forEach(s.toJSON(), function(_, M) {
      p.setRequestHeader(M, _);
    }), l.isUndefined(o.withCredentials) || (p.withCredentials = !!o.withCredentials), i && i !== "json" && (p.responseType = o.responseType), u && ([k, m] = Be(u, !0), p.addEventListener("progress", k)), d && p.upload && ([h, C] = Be(d), p.upload.addEventListener("progress", h), p.upload.addEventListener("loadend", C)), (o.cancelToken || o.signal) && (c = (P) => {
      p && (n(!P || P.type ? new ke(null, e, p) : P), p.abort(), p = null);
    }, o.cancelToken && o.cancelToken.subscribe(c), o.signal && (o.signal.aborted ? c() : o.signal.addEventListener("abort", c)));
    const F = wo(o.url);
    if (F && D.protocols.indexOf(F) === -1) {
      n(new R("Unsupported protocol " + F + ":", R.ERR_BAD_REQUEST, e));
      return;
    }
    p.send(a || null);
  });
}, Oo = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const a = function(u) {
      if (!o) {
        o = !0, i();
        const c = u instanceof Error ? u : this.reason;
        n.abort(c instanceof R ? c : new ke(c instanceof Error ? c.message : c));
      }
    };
    let s = t && setTimeout(() => {
      s = null, a(new R(`timeout ${t} of ms exceeded`, R.ETIMEDOUT));
    }, t);
    const i = () => {
      e && (s && clearTimeout(s), s = null, e.forEach((u) => {
        u.unsubscribe ? u.unsubscribe(a) : u.removeEventListener("abort", a);
      }), e = null);
    };
    e.forEach((u) => u.addEventListener("abort", a));
    const { signal: d } = n;
    return d.unsubscribe = () => l.asap(i), d;
  }
}, Co = function* (e, t) {
  let r = e.byteLength;
  if (r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, No = async function* (e, t) {
  for await (const r of Po(e))
    yield* Co(r, t);
}, Po = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: r, value: n } = await t.read();
      if (r)
        break;
      yield n;
    }
  } finally {
    await t.cancel();
  }
}, Ct = (e, t, r, n) => {
  const o = No(e, t);
  let a = 0, s, i = (d) => {
    s || (s = !0, n && n(d));
  };
  return new ReadableStream({
    async pull(d) {
      try {
        const { done: u, value: c } = await o.next();
        if (u) {
          i(), d.close();
          return;
        }
        let h = c.byteLength;
        if (r) {
          let k = a += h;
          r(k);
        }
        d.enqueue(new Uint8Array(c));
      } catch (u) {
        throw i(u), u;
      }
    },
    cancel(d) {
      return i(d), o.return();
    }
  }, {
    highWaterMark: 2
  });
}, Nt = 64 * 1024, { isFunction: Fe } = l, _o = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(l.global), {
  ReadableStream: Pt,
  TextEncoder: _t
} = l.global, jt = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, jo = (e) => {
  e = l.merge.call({
    skipUndefined: !0
  }, _o, e);
  const { fetch: t, Request: r, Response: n } = e, o = t ? Fe(t) : typeof fetch == "function", a = Fe(r), s = Fe(n);
  if (!o)
    return !1;
  const i = o && Fe(Pt), d = o && (typeof _t == "function" ? /* @__PURE__ */ ((m) => (b) => m.encode(b))(new _t()) : async (m) => new Uint8Array(await new r(m).arrayBuffer())), u = a && i && jt(() => {
    let m = !1;
    const b = new r(D.origin, {
      body: new Pt(),
      method: "POST",
      get duplex() {
        return m = !0, "half";
      }
    }).headers.has("Content-Type");
    return m && !b;
  }), c = s && i && jt(() => l.isReadableStream(new n("").body)), h = {
    stream: c && ((m) => m.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((m) => {
    !h[m] && (h[m] = (b, p) => {
      let N = b && b[m];
      if (N)
        return N.call(b);
      throw new R(`Response type '${m}' is not supported`, R.ERR_NOT_SUPPORT, p);
    });
  });
  const k = async (m) => {
    if (m == null)
      return 0;
    if (l.isBlob(m))
      return m.size;
    if (l.isSpecCompliantForm(m))
      return (await new r(D.origin, {
        method: "POST",
        body: m
      }).arrayBuffer()).byteLength;
    if (l.isArrayBufferView(m) || l.isArrayBuffer(m))
      return m.byteLength;
    if (l.isURLSearchParams(m) && (m = m + ""), l.isString(m))
      return (await d(m)).byteLength;
  }, C = async (m, b) => {
    const p = l.toFiniteNumber(m.getContentLength());
    return p ?? k(b);
  };
  return async (m) => {
    let {
      url: b,
      method: p,
      data: N,
      signal: F,
      cancelToken: P,
      timeout: _,
      onDownloadProgress: M,
      onUploadProgress: B,
      responseType: U,
      headers: E,
      withCredentials: I = "same-origin",
      fetchOptions: oe
    } = yr(m), se = t || fetch;
    U = U ? (U + "").toLowerCase() : "text";
    let V = Oo([F, P && P.toAbortSignal()], _), Y = null;
    const H = V && V.unsubscribe && (() => {
      V.unsubscribe();
    });
    let W;
    try {
      if (B && u && p !== "get" && p !== "head" && (W = await C(E, N)) !== 0) {
        let f = new r(b, {
          method: "POST",
          body: N,
          duplex: "half"
        }), x;
        if (l.isFormData(N) && (x = f.headers.get("content-type")) && E.setContentType(x), f.body) {
          const [v, T] = At(
            W,
            Be(Tt(B))
          );
          N = Ct(f.body, Nt, v, T);
        }
      }
      l.isString(I) || (I = I ? "include" : "omit");
      const j = a && "credentials" in r.prototype, G = {
        ...oe,
        signal: V,
        method: p.toUpperCase(),
        headers: E.normalize().toJSON(),
        body: N,
        duplex: "half",
        credentials: j ? I : void 0
      };
      Y = a && new r(b, G);
      let w = await (a ? se(Y, oe) : se(b, G));
      const te = c && (U === "stream" || U === "response");
      if (c && (M || te && H)) {
        const f = {};
        ["status", "statusText", "headers"].forEach((J) => {
          f[J] = w[J];
        });
        const x = l.toFiniteNumber(w.headers.get("content-length")), [v, T] = M && At(
          x,
          Be(Tt(M), !0)
        ) || [];
        w = new n(
          Ct(w.body, Nt, v, () => {
            T && T(), H && H();
          }),
          f
        );
      }
      U = U || "text";
      let ae = await h[l.findKey(h, U) || "text"](w, m);
      return !te && H && H(), await new Promise((f, x) => {
        br(f, x, {
          data: ae,
          headers: q.from(w.headers),
          status: w.status,
          statusText: w.statusText,
          config: m,
          request: Y
        });
      });
    } catch (j) {
      throw H && H(), j && j.name === "TypeError" && /Load failed|fetch/i.test(j.message) ? Object.assign(
        new R("Network Error", R.ERR_NETWORK, m, Y),
        {
          cause: j.cause || j
        }
      ) : R.from(j, j && j.code, m, Y);
    }
  };
}, Fo = /* @__PURE__ */ new Map(), wr = (e) => {
  let t = e ? e.env : {};
  const { fetch: r, Request: n, Response: o } = t, a = [
    n,
    o,
    r
  ];
  let s = a.length, i = s, d, u, c = Fo;
  for (; i--; )
    d = a[i], u = c.get(d), u === void 0 && c.set(d, u = i ? /* @__PURE__ */ new Map() : jo(t)), c = u;
  return u;
};
wr();
const at = {
  http: Kn,
  xhr: To,
  fetch: {
    get: wr
  }
};
l.forEach(at, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Ft = (e) => `- ${e}`, Lo = (e) => l.isFunction(e) || e === null || e === !1, xr = {
  getAdapter: (e, t) => {
    e = l.isArray(e) ? e : [e];
    const { length: r } = e;
    let n, o;
    const a = {};
    for (let s = 0; s < r; s++) {
      n = e[s];
      let i;
      if (o = n, !Lo(n) && (o = at[(i = String(n)).toLowerCase()], o === void 0))
        throw new R(`Unknown adapter '${i}'`);
      if (o && (l.isFunction(o) || (o = o.get(t))))
        break;
      a[i || "#" + s] = o;
    }
    if (!o) {
      const s = Object.entries(a).map(
        ([d, u]) => `adapter ${d} ` + (u === !1 ? "is not supported by the environment" : "is not available in the build")
      );
      let i = r ? s.length > 1 ? `since :
` + s.map(Ft).join(`
`) : " " + Ft(s[0]) : "as no adapter specified";
      throw new R(
        "There is no suitable adapter to dispatch the request " + i,
        "ERR_NOT_SUPPORT"
      );
    }
    return o;
  },
  adapters: at
};
function Qe(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ke(null, e);
}
function Lt(e) {
  return Qe(e), e.headers = q.from(e.headers), e.data = Ze.call(
    e,
    e.transformRequest
  ), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), xr.getAdapter(e.adapter || Ce.adapter, e)(e).then(function(n) {
    return Qe(e), n.data = Ze.call(
      e,
      e.transformResponse,
      n
    ), n.headers = q.from(n.headers), n;
  }, function(n) {
    return hr(n) || (Qe(e), n && n.response && (n.response.data = Ze.call(
      e,
      e.transformResponse,
      n.response
    ), n.response.headers = q.from(n.response.headers))), Promise.reject(n);
  });
}
const kr = "1.12.2", We = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  We[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Mt = {};
We.transitional = function(t, r, n) {
  function o(a, s) {
    return "[Axios v" + kr + "] Transitional option '" + a + "'" + s + (n ? ". " + n : "");
  }
  return (a, s, i) => {
    if (t === !1)
      throw new R(
        o(s, " has been removed" + (r ? " in " + r : "")),
        R.ERR_DEPRECATED
      );
    return r && !Mt[s] && (Mt[s] = !0, console.warn(
      o(
        s,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(a, s, i) : !0;
  };
};
We.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function Mo(e, t, r) {
  if (typeof e != "object")
    throw new R("options must be an object", R.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const a = n[o], s = t[a];
    if (s) {
      const i = e[a], d = i === void 0 || s(i, a, e);
      if (d !== !0)
        throw new R("option " + a + " must be " + d, R.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (r !== !0)
      throw new R("Unknown option " + a, R.ERR_BAD_OPTION);
  }
}
const Ie = {
  assertOptions: Mo,
  validators: We
}, Z = Ie.validators;
let ue = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Rt(),
      response: new Rt()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, r) {
    try {
      return await this._request(t, r);
    } catch (n) {
      if (n instanceof Error) {
        let o = {};
        Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
        const a = o.stack ? o.stack.replace(/^.+\n/, "") : "";
        try {
          n.stack ? a && !String(n.stack).endsWith(a.replace(/^.+\n.+\n/, "")) && (n.stack += `
` + a) : n.stack = a;
        } catch {
        }
      }
      throw n;
    }
  }
  _request(t, r) {
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = de(this.defaults, r);
    const { transitional: n, paramsSerializer: o, headers: a } = r;
    n !== void 0 && Ie.assertOptions(n, {
      silentJSONParsing: Z.transitional(Z.boolean),
      forcedJSONParsing: Z.transitional(Z.boolean),
      clarifyTimeoutError: Z.transitional(Z.boolean)
    }, !1), o != null && (l.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : Ie.assertOptions(o, {
      encode: Z.function,
      serialize: Z.function
    }, !0)), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), Ie.assertOptions(r, {
      baseUrl: Z.spelling("baseURL"),
      withXsrfToken: Z.spelling("withXSRFToken")
    }, !0), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let s = a && l.merge(
      a.common,
      a[r.method]
    );
    a && l.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (m) => {
        delete a[m];
      }
    ), r.headers = q.concat(s, a);
    const i = [];
    let d = !0;
    this.interceptors.request.forEach(function(b) {
      typeof b.runWhen == "function" && b.runWhen(r) === !1 || (d = d && b.synchronous, i.unshift(b.fulfilled, b.rejected));
    });
    const u = [];
    this.interceptors.response.forEach(function(b) {
      u.push(b.fulfilled, b.rejected);
    });
    let c, h = 0, k;
    if (!d) {
      const m = [Lt.bind(this), void 0];
      for (m.unshift(...i), m.push(...u), k = m.length, c = Promise.resolve(r); h < k; )
        c = c.then(m[h++], m[h++]);
      return c;
    }
    k = i.length;
    let C = r;
    for (; h < k; ) {
      const m = i[h++], b = i[h++];
      try {
        C = m(C);
      } catch (p) {
        b.call(this, p);
        break;
      }
    }
    try {
      c = Lt.call(this, C);
    } catch (m) {
      return Promise.reject(m);
    }
    for (h = 0, k = u.length; h < k; )
      c = c.then(u[h++], u[h++]);
    return c;
  }
  getUri(t) {
    t = de(this.defaults, t);
    const r = gr(t.baseURL, t.url, t.allowAbsoluteUrls);
    return fr(r, t.params, t.paramsSerializer);
  }
};
l.forEach(["delete", "get", "head", "options"], function(t) {
  ue.prototype[t] = function(r, n) {
    return this.request(de(n || {}, {
      method: t,
      url: r,
      data: (n || {}).data
    }));
  };
});
l.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(a, s, i) {
      return this.request(de(i || {}, {
        method: t,
        headers: n ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: a,
        data: s
      }));
    };
  }
  ue.prototype[t] = r(), ue.prototype[t + "Form"] = r(!0);
});
let Uo = class Er {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function(a) {
      r = a;
    });
    const n = this;
    this.promise.then((o) => {
      if (!n._listeners) return;
      let a = n._listeners.length;
      for (; a-- > 0; )
        n._listeners[a](o);
      n._listeners = null;
    }), this.promise.then = (o) => {
      let a;
      const s = new Promise((i) => {
        n.subscribe(i), a = i;
      }).then(o);
      return s.cancel = function() {
        n.unsubscribe(a);
      }, s;
    }, t(function(a, s, i) {
      n.reason || (n.reason = new ke(a, s, i), r(n.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const r = this._listeners.indexOf(t);
    r !== -1 && this._listeners.splice(r, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), r = (n) => {
      t.abort(n);
    };
    return this.subscribe(r), t.signal.unsubscribe = () => this.unsubscribe(r), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new Er(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function zo(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function Io(e) {
  return l.isObject(e) && e.isAxiosError === !0;
}
const it = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511
};
Object.entries(it).forEach(([e, t]) => {
  it[t] = e;
});
function vr(e) {
  const t = new ue(e), r = er(ue.prototype.request, t);
  return l.extend(r, ue.prototype, t, { allOwnKeys: !0 }), l.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return vr(de(e, o));
  }, r;
}
const L = vr(Ce);
L.Axios = ue;
L.CanceledError = ke;
L.CancelToken = Uo;
L.isCancel = hr;
L.VERSION = kr;
L.toFormData = He;
L.AxiosError = R;
L.Cancel = L.CanceledError;
L.all = function(t) {
  return Promise.all(t);
};
L.spread = zo;
L.isAxiosError = Io;
L.mergeConfig = de;
L.AxiosHeaders = q;
L.formToJSON = (e) => pr(l.isHTMLForm(e) ? new FormData(e) : e);
L.getAdapter = xr.getAdapter;
L.HttpStatusCode = it;
L.default = L;
const {
  Axios: ss,
  AxiosError: as,
  CanceledError: is,
  isCancel: ls,
  CancelToken: cs,
  VERSION: us,
  all: ds,
  Cancel: fs,
  isAxiosError: ms,
  spread: ps,
  toFormData: hs,
  AxiosHeaders: bs,
  HttpStatusCode: gs,
  formToJSON: ys,
  getAdapter: ws,
  mergeConfig: xs
} = L, Bo = L.create({
  baseURL: "http://localhost:4000/api/",
  timeout: 1e3
  //   headers: {'X-Custom-Header': 'foobar'}
}), Ge = () => Bt(async (e) => {
  try {
    await Bo.post("/components/track", {
      event: {
        name: e.name,
        variant: e.variant,
        action: e.action,
        metadata: {
          triggerAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      }
    });
  } catch (t) {
    console.warn("Tracking failed:", t);
  }
}, []), ge = {
  CLICK: "click",
  USE: "use",
  FOCUS: "focus"
}, Do = {
  default: "bg-gray-500 text-white font-bold hover:bg-gray-500/80",
  primary: "bg-blue-500 text-white font-bold hover:bg-blue-500/80",
  secondary: "bg-green-500 text-white font-bold hover:bg-green-500/80",
  danger: "bg-red-600 text-white font-bold hover:bg-red-600/80"
}, $o = {
  basic: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-2xl",
  full: "rounded-full"
}, qo = {
  default: "h-10 px-4 py-2",
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-8 text-md",
  lg: "h-14 px-12 text-lg"
}, Vo = Cr("inline-flex shadow-xs hover:shadow-lg justify-center text-black px-5 py-3 text-sm font-medium", {
  variants: {
    variant: Do,
    outline: {
      true: "border border-input bg-transparent text-slate-600 hover:bg-slate-400 hover:text-white"
    },
    rounded: $o,
    size: qo,
    full: {
      true: "w-full"
    },
    disabled: {
      true: "!cursor-not-allowed"
    },
    loading: {
      true: "!cursor-progress opacity-75"
    }
  },
  compoundVariants: [
    { variant: "primary", outline: !0, className: "border-blue-500 text-blue-500 hover:bg-blue-500" },
    { variant: "secondary", outline: !0, className: "border-green-500 text-green-500 hover:bg-green-500" },
    { variant: "default", outline: !0, className: "border-gray-600 text-gray-600 hover:bg-gray-600" },
    { variant: "danger", outline: !0, className: "border-red-600 text-red-600 hover:bg-red-600" },
    { disabled: !0, class: "!border-gray-400 !cursor-not-allowed hover:!bg-gray-400" }
  ],
  defaultVariants: {
    variant: "outline",
    rounded: "md",
    size: "md",
    disabled: !1,
    loading: !1
  }
}), Ho = () => [".".repeat(4)].map((e) => /* @__PURE__ */ S.jsx("span", { className: "animate-ping delay-200", children: e })), Ut = "Button", ks = Dt(
  ({ children: e, variant: t, outline: r, className: n, size: o, full: a, rounded: s, disabled: i, leftIcon: d, rightIcon: u, loading: c, loadingMessage: h, ...k }, C) => {
    const m = Ge();
    De(() => {
      m({
        name: Ut,
        action: ge.USE,
        variant: t || "default"
      });
    }, []);
    const b = (p) => (m({
      name: Ut,
      action: ge.CLICK,
      variant: t
    }), k.onClick && k.onClick(p), p);
    return /* @__PURE__ */ S.jsxs(
      "button",
      {
        ref: C,
        disabled: i || c,
        className: K(Vo({ variant: t, outline: r, className: n, size: o, full: a, rounded: s, disabled: i, loading: c })),
        onClick: b,
        ...k,
        children: [
          d && !c && /* @__PURE__ */ S.jsx("span", { className: "mr-2 flex items-center", children: d }),
          c ? h || /* @__PURE__ */ S.jsxs("span", { className: "gap-2", children: [
            "Loading",
            Ho()
          ] }) : e,
          u && !c && /* @__PURE__ */ S.jsx("span", { className: "ml-2 flex items-center", children: u })
        ]
      }
    );
  }
), Wo = {
  solid: "!border-solid",
  dotted: "!border-dotted",
  dashed: "!border-dashed",
  default: ""
}, Go = ({ children: e, className: t, separator: r }) => /* @__PURE__ */ S.jsxs("div", { className: K("mb-2 font-bold text-lg", t), children: [
  /* @__PURE__ */ S.jsx("h2", { children: e }),
  r ? /* @__PURE__ */ S.jsx("hr", { className: "mt-3 mb-3" }) : null
] }), Jo = ({ children: e, className: t }) => /* @__PURE__ */ S.jsx("div", { className: K("text-gray-700 ", t), children: e }), Yo = ({ children: e, separator: t, className: r }) => /* @__PURE__ */ S.jsxs("div", { className: K("mt-4 justify-end space-x-2 text-right", r), children: [
  t ? /* @__PURE__ */ S.jsx("hr", { className: "mt-3 mb-3" }) : null,
  e
] }), Rr = ({ src: e, alt: t = "", className: r }) => /* @__PURE__ */ S.jsx("div", { className: K(r), children: /* @__PURE__ */ S.jsx("img", { src: e, alt: t, className: "w-full object-cover" }) }), Le = (e, t) => Me.toArray(e).filter(
  (r) => $t(r) && r.type === t
), Ko = ({ children: e, border: t, rounded: r, borderType: n }) => {
  const o = {
    image: Le(e, Rr),
    header: Le(e, Go),
    content: Le(e, Jo),
    footer: Le(e, Yo)
  };
  return o.image && o.image.length === 1 ? "image-only" : o.header && o.header.length === 1 ? "with-header" : o.footer && o.footer.length === 1 ? "with-footer" : o.content && o.content.length === 1 ? "only-content" : o.content && o.image ? "with-image-embedded" : o.footer && o.header ? "with-header-and-footer" : t && r ? "border-rounded" : t && n && n !== "default" ? `border-${n}` : t ? "border-solid" : r ? "rounded" : "default";
}, Xo = "Card", Es = ({ border: e, rounded: t, borderType: r, children: n, className: o, ...a }) => {
  const s = Me.toArray(n).some(
    (d) => $t(d) && d.type === Rr
  ) && Me.toArray(n).length === 1, i = Ge();
  return De(() => {
    i({
      name: Xo,
      action: ge.USE,
      variant: Ko({
        children: Me.toArray(n),
        border: e,
        rounded: t,
        borderType: r
      }) || "default"
    });
  }, []), /* @__PURE__ */ S.jsx("div", { className: K(
    "w-full max-w-md bg-white gap-1 p-7 border-none shadow-md duration-300 ease-in-out hover:-translate-y-1.5 hover:shadow-xl",
    Wo[r || "default"],
    {
      "!border-2 border-solid": e,
      "rounded-2xl": t,
      "!p-0": s
    },
    o
  ), ...a, children: n });
}, Zo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, le = {
  default: "default",
  rounded: "rounded",
  disabled: "disabled",
  error: "error",
  success: "success",
  full: "full",
  label: "label"
}, zt = (e) => e.error ? le.error : e.success ? le.success : e.disabled ? le.disabled : e.rounded ? le.rounded : e.full ? le.full : e.label ? le.label : le.default, It = "Input", vs = Dt(
  ({ type: e, error: t, name: r, success: n, message: o, disabled: a, placeholder: s, full: i, rounded: d, label: u, value: c, className: h, ...k }, C) => {
    De(() => {
      p({
        name: It,
        action: ge.USE,
        variant: zt({
          rounded: d,
          success: n,
          error: t,
          disabled: a,
          full: i,
          label: u
        })
      });
    }, []);
    const m = e === "email" ? Zo.test(c || "") : !1, b = {
      "rounded-lg": d,
      "!border-gray-600 opacity-75 cursor-not-allowed": a,
      "border-red-500": t,
      "border-green-500": n || m
    }, p = Ge(), N = Bt((F) => (p({
      name: It,
      action: ge.FOCUS,
      variant: zt({
        rounded: d,
        success: n,
        error: t,
        disabled: a,
        full: i,
        label: u
      })
    }), F), [p, d, n, t, a, i, u]);
    return /* @__PURE__ */ S.jsxs("div", { className: he("flex flex-col items-start gap-1", { "w-full": i }), children: [
      u && /* @__PURE__ */ S.jsx("label", { htmlFor: r, className: he("ml-1"), children: u }),
      /* @__PURE__ */ S.jsxs("div", { className: he("flex flex-row items-center", { "w-full": i }), children: [
        /* @__PURE__ */ S.jsx(
          "input",
          {
            ref: C,
            id: r,
            name: r,
            type: e ?? "text",
            placeholder: s,
            disabled: a,
            value: c,
            onFocus: N,
            className: K({ "w-full": i }, "border-1 py-1 px-4 hover:shadow-md hover:border-blue-500", b, h),
            ...k
          }
        ),
        (n || m) && /* @__PURE__ */ S.jsx("span", { className: "text-green-500 ml-2 animate-bounce", children: /* @__PURE__ */ S.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "icon icon-tabler icons-tabler-outline icon-tabler-check", children: [
          /* @__PURE__ */ S.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
          /* @__PURE__ */ S.jsx("path", { d: "M5 12l5 5l10 -10" })
        ] }) })
      ] }),
      o && /* @__PURE__ */ S.jsx("p", { className: he("ml-1", { "text-red-500": t, "text-blue-500": o }), children: m ? "Invalid email" : o })
    ] });
  }
), Qo = "Modal", es = ({ children: e, onClose: t, separator: r, className: n }) => /* @__PURE__ */ S.jsx(S.Fragment, { children: /* @__PURE__ */ S.jsxs("div", { className: K(
  "flex flex-row justify-between items-center w-full p-4",
  { "border-b border-gray-500/50": r },
  n
), children: [
  /* @__PURE__ */ S.jsx("h2", { className: "text-lg font-bold", children: e }),
  /* @__PURE__ */ S.jsx("button", { onClick: t, className: "flex justify-end", "aria-label": "Close modal", children: /* @__PURE__ */ S.jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "icon icon-tabler icons-tabler-outline icon-tabler-x", children: [
    /* @__PURE__ */ S.jsx("path", { stroke: "none", d: "M0 0h24v24H0z", fill: "none" }),
    /* @__PURE__ */ S.jsx("path", { d: "M18 6l-12 12" }),
    /* @__PURE__ */ S.jsx("path", { d: "M6 6l12 12" })
  ] }) })
] }) }), Rs = ({ children: e, className: t }) => /* @__PURE__ */ S.jsx("div", { className: K("p-6 mb-4 text-gray-700", t), children: e }), Ss = ({ children: e, className: t, separator: r = !1 }) => /* @__PURE__ */ S.jsx(S.Fragment, { children: /* @__PURE__ */ S.jsx("div", { className: K("p-4 flex justify-end gap-2", { "border-t border-gray-500/50": r }, t), children: e }) }), ts = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg"
}, As = ({ isOpen: e, onClose: t, header: r, children: n, separator: o = !1, size: a = "md", className: s }) => {
  const i = Ge();
  if (De(() => {
    i({
      name: Qo,
      action: ge.USE,
      variant: a
    });
  }, []), !e) return null;
  const d = ts[a];
  return /* @__PURE__ */ S.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center", children: [
    /* @__PURE__ */ S.jsx("div", { className: "absolute inset-0 bg-black/90 contrast-50" }),
    /* @__PURE__ */ S.jsxs(
      "div",
      {
        className: K(
          "relative bg-white rounded-lg shadow-lg z-50 w-full",
          d,
          s
        ),
        children: [
          /* @__PURE__ */ S.jsx(es, { onClose: t, separator: o, children: r }),
          n
        ]
      }
    )
  ] });
};
export {
  ks as Button,
  Es as Card,
  Jo as CardContent,
  Yo as CardFooter,
  Go as CardHeader,
  Rr as CardImage,
  vs as Input,
  As as Modal,
  Rs as ModalContent,
  Ss as ModalFooter,
  es as ModalHeader
};
