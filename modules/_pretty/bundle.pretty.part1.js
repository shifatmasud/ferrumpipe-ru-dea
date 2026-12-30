/*! For license information please see bundle.js.LICENSE.txt */
(() => {
  var t = {
    2454(t, e, n) {
      var i, r;
      ((i = function () {
        "use strict";
        var t = function () {
          r.log(
            2,
            "(COMPATIBILITY NOTICE) -> As of ScrollMagic 2.0.0 you need to use 'new ScrollMagic.Controller()' to create a new controller instance. Use 'new ScrollMagic.Scene()' to instance a scene.",
          );
        };
        ((t.version = "2.0.6"), window.addEventListener("mousewheel", function () {}));
        var e = "data-scrollmagic-pin-spacer";
        t.Controller = function (i) {
          var o,
            s,
            a = "ScrollMagic.Controller",
            l = "REVERSE",
            c = "PAUSED",
            u = n.defaults,
            h = this,
            p = r.extend({}, u, i),
            f = [],
            d = !1,
            g = 0,
            m = c,
            v = !0,
            y = 0,
            w = !0,
            _ = function () {
              p.refreshInterval > 0 && (s = window.setTimeout(k, p.refreshInterval));
            },
            b = function () {
              return p.vertical ? r.get.scrollTop(p.container) : r.get.scrollLeft(p.container);
            },
            x = function () {
              return p.vertical
                ? document.documentElement.clientHeight
                : document.documentElement.clientWidth;
            },
            T = (this._setScrollPos = function (t) {
              p.vertical
                ? v
                  ? window.scrollTo(r.get.scrollLeft(), t)
                  : (p.container.scrollTop = t)
                : v
                  ? window.scrollTo(t, r.get.scrollTop())
                  : (p.container.scrollLeft = t);
            }),
            S = function () {
              if (w && d) {
                var t = r.type.Array(d) ? d : f.slice(0);
                d = !1;
                var e = g,
                  n = (g = h.scrollPos()) - e;
                (0 !== n && (m = n > 0 ? "FORWARD" : l),
                  m === l && t.reverse(),
                  t.forEach(function (e, n) {
                    (O(3, "updating Scene " + (n + 1) + "/" + t.length + " (" + f.length + " total)"),
                      e.update(!0));
                  }),
                  0 === t.length &&
                    p.loglevel >= 3 &&
                    O(3, "updating 0 Scenes (nothing added to controller)"));
              }
            },
            E = function () {
              o = r.rAF(S);
            },
            C = function (t) {
              (O(3, "event fired causing an update:", t.type),
                "resize" == t.type && ((y = x()), (m = c)),
                !0 !== d && ((d = !0), E()));
            },
            k = function () {
              if (!v && y != x()) {
                var t;
                try {
                  t = new Event("resize", { bubbles: !1, cancelable: !1 });
                } catch (e) {
                  (t = document.createEvent("Event")).initEvent("resize", !1, !1);
                }
                p.container.dispatchEvent(t);
              }
              (f.forEach(function (t, e) {
                t.refresh();
              }),
                _());
            };
          this.refresh = k;
          var O = (this._log = function (t, e) {
            p.loglevel >= t &&
              (Array.prototype.splice.call(arguments, 1, 0, "(" + a + ") ->"),
              r.log.apply(window, arguments));
          });
          this._options = p;
          var A = function (t) {
            if (t.length <= 1) return t;
            var e = t.slice(0);
            return (
              e.sort(function (t, e) {
                return t.scrollOffset() > e.scrollOffset() ? 1 : -1;
              }),
              e
            );
          };
          return (
            (this.addScene = function (e) {
              if (r.type.Array(e))
                e.forEach(function (t, e) {
                  h.addScene(t);
                });
              else if (e instanceof t.Scene) {
                if (e.controller() !== h) e.addTo(h);
                else if (f.indexOf(e) < 0) {
                  for (var n in (f.push(e),
                  (f = A(f)),
                  e.on("shift.controller_sort", function () {
                    f = A(f);
                  }),
                  p.globalSceneOptions))
                    e[n] && e[n].call(e, p.globalSceneOptions[n]);
                  O(3, "adding Scene (now " + f.length + " total)");
                }
              } else O(1, "ERROR: invalid argument supplied for '.addScene()'");
              return h;
            }),
            (this.removeScene = function (t) {
              if (r.type.Array(t))
                t.forEach(function (t, e) {
                  h.removeScene(t);
                });
              else {
                var e = f.indexOf(t);
                e > -1 &&
                  (t.off("shift.controller_sort"),
                  f.splice(e, 1),
                  O(3, "removing Scene (now " + f.length + " left)"),
                  t.remove());
              }
              return h;
            }),
            (this.updateScene = function (e, n) {
              return (
                r.type.Array(e)
                  ? e.forEach(function (t, e) {
                      h.updateScene(t, n);
                    })
                  : n
                    ? e.update(!0)
                    : !0 !== d &&
                      e instanceof t.Scene &&
                      (-1 == (d = d || []).indexOf(e) && d.push(e), (d = A(d)), E()),
                h
              );
            }),
            (this.update = function (t) {
              return (C({ type: "resize" }), t && S(), h);
            }),
            (this.scrollTo = function (n, i) {
              if (r.type.Number(n)) T.call(p.container, n, i);
              else if (n instanceof t.Scene)
                n.controller() === h
                  ? h.scrollTo(n.scrollOffset(), i)
                  : O(
                      2,
                      "scrollTo(): The supplied scene does not belong to this controller. Scroll cancelled.",
                      n,
                    );
              else if (r.type.Function(n)) T = n;
              else {
                var o = r.get.elements(n)[0];
                if (o) {
                  for (; o.parentNode.hasAttribute(e);) o = o.parentNode;
                  var s = p.vertical ? "top" : "left",
                    a = r.get.offset(p.container),
                    l = r.get.offset(o);
                  (v || (a[s] -= h.scrollPos()), h.scrollTo(l[s] - a[s], i));
                } else O(2, "scrollTo(): The supplied argument is invalid. Scroll cancelled.", n);
              }
              return h;
            }),
            (this.scrollPos = function (t) {
              return arguments.length
                ? (r.type.Function(t)
                    ? (b = t)
                    : O(
                        2,
                        "Provided value for method 'scrollPos' is not a function. To change the current scroll position use 'scrollTo()'.",
                      ),
                  h)
                : b.call(h);
            }),
            (this.info = function (t) {
              var e = {
                size: y,
                vertical: p.vertical,
                scrollPos: g,
                scrollDirection: m,
                container: p.container,
                isDocument: v,
              };
              return arguments.length
                ? void 0 !== e[t]
                  ? e[t]
                  : void O(1, 'ERROR: option "' + t + '" is not available')
                : e;
            }),
            (this.loglevel = function (t) {
              return arguments.length ? (p.loglevel != t && (p.loglevel = t), h) : p.loglevel;
            }),
            (this.enabled = function (t) {
              return arguments.length ? (w != t && ((w = !!t), h.updateScene(f, !0)), h) : w;
            }),
            (this.destroy = function (t) {
              window.clearTimeout(s);
              for (var e = f.length; e--;) f[e].destroy(t);
              return (
                p.container.removeEventListener("resize", C),
                p.container.removeEventListener("scroll", C),
                r.cAF(o),
                O(3, "destroyed " + a + " (reset: " + (t ? "true" : "false") + ")"),
                null
              );
            }),
            (function () {
              for (var e in p)
                u.hasOwnProperty(e) || (O(2, 'WARNING: Unknown option "' + e + '"'), delete p[e]);
              if (((p.container = r.get.elements(p.container)[0]), !p.container))
                throw (
                  O(1, "ERROR creating object " + a + ": No valid scroll container supplied"),
                  a + " init failed."
                );
              ((v =
                p.container === window ||
                p.container === document.body ||
                !document.body.contains(p.container)) && (p.container = window),
                (y = x()),
                p.container.addEventListener("resize", C),
                p.container.addEventListener("scroll", C));
              var n = parseInt(p.refreshInterval, 10);
              ((p.refreshInterval = r.type.Number(n) ? n : u.refreshInterval),
                _(),
                O(3, "added new " + a + " controller (v" + t.version + ")"));
            })(),
            h
          );
        };
        var n = {
          defaults: {
            container: window,
            vertical: !0,
            globalSceneOptions: {},
            loglevel: 2,
            refreshInterval: 100,
          },
        };
        ((t.Controller.addOption = function (t, e) {
          n.defaults[t] = e;
        }),
          (t.Controller.extend = function (e) {
            var n = this;
            ((t.Controller = function () {
              return (
                n.apply(this, arguments),
                (this.$super = r.extend({}, this)),
                e.apply(this, arguments) || this
              );
            }),
              r.extend(t.Controller, n),
              (t.Controller.prototype = n.prototype),
              (t.Controller.prototype.constructor = t.Controller));
          }),
          (t.Scene = function (n) {
            var o,
              s,
              a = "ScrollMagic.Scene",
              l = "BEFORE",
              c = "DURING",
              u = "AFTER",
              h = i.defaults,
              p = this,
              f = r.extend({}, h, n),
              d = l,
              g = 0,
              m = { start: 0, end: 0 },
              v = 0,
              y = !0,
              w = {};
            ((this.on = function (t, e) {
              return (
                r.type.Function(e)
                  ? (t = t.trim().split(" ")).forEach(function (t) {
                      var n = t.split("."),
                        i = n[0],
                        r = n[1];
                      "*" != i && (w[i] || (w[i] = []), w[i].push({ namespace: r || "", callback: e }));
                    })
                  : _(
                      1,
                      "ERROR when calling '.on()': Supplied callback for '" +
                        t +
                        "' is not a valid function!",
                    ),
                p
              );
            }),
              (this.off = function (t, e) {
                return t
                  ? ((t = t.trim().split(" ")).forEach(function (t, n) {
                      var i = t.split("."),
                        r = i[0],
                        o = i[1] || "";
                      ("*" === r ? Object.keys(w) : [r]).forEach(function (t) {
                        for (var n = w[t] || [], i = n.length; i--;) {
                          var r = n[i];
                          !r || (o !== r.namespace && "*" !== o) || (e && e != r.callback) || n.splice(i, 1);
                        }
                        n.length || delete w[t];
                      });
                    }),
                    p)
                  : (_(1, "ERROR: Invalid event name supplied."), p);
              }),
              (this.trigger = function (e, n) {
                if (e) {
                  var i = e.trim().split("."),
                    r = i[0],
                    o = i[1],
                    s = w[r];
                  (_(3, "event fired:", r, n ? "->" : "", n || ""),
                    s &&
                      s.forEach(function (e, i) {
                        (o && o !== e.namespace) || e.callback.call(p, new t.Event(r, e.namespace, p, n));
                      }));
                } else _(1, "ERROR: Invalid event name supplied.");
                return p;
              }),
              p
                .on("change.internal", function (t) {
                  "loglevel" !== t.what &&
                    "tweenChanges" !== t.what &&
                    ("triggerElement" === t.what ? E() : "reverse" === t.what && p.update());
                })
                .on("shift.internal", function (t) {
                  (T(), p.update());
                }));
            var _ = (this._log = function (t, e) {
              f.loglevel >= t &&
                (Array.prototype.splice.call(arguments, 1, 0, "(" + a + ") ->"),
                r.log.apply(window, arguments));
            });
            ((this.addTo = function (e) {
              return (
                e instanceof t.Controller
                  ? s != e &&
                    (s && s.removeScene(p),
                    (s = e),
                    O(),
                    S(!0),
                    E(!0),
                    T(),
                    s.info("container").addEventListener("resize", C),
                    e.addScene(p),
                    p.trigger("add", { controller: s }),
                    _(3, "added " + a + " to controller"),
                    p.update())
                  : _(1, "ERROR: supplied argument of 'addTo()' is not a valid ScrollMagic Controller"),
                p
              );
            }),
              (this.enabled = function (t) {
                return arguments.length ? (y != t && ((y = !!t), p.update(!0)), p) : y;
              }),
              (this.remove = function () {
                if (s) {
                  s.info("container").removeEventListener("resize", C);
                  var t = s;
                  ((s = void 0),
                    t.removeScene(p),
                    p.trigger("remove"),
                    _(3, "removed " + a + " from controller"));
                }
                return p;
              }),
              (this.destroy = function (t) {
                return (
                  p.trigger("destroy", { reset: t }),
                  p.remove(),
                  p.off("*.*"),
                  _(3, "destroyed " + a + " (reset: " + (t ? "true" : "false") + ")"),
                  null
                );
              }),
              (this.update = function (t) {
                if (s)
                  if (t)
                    if (s.enabled() && y) {
                      var e,
                        n = s.info("scrollPos");
                      ((e = f.duration > 0 ? (n - m.start) / (m.end - m.start) : n >= m.start ? 1 : 0),
                        p.trigger("update", { startPos: m.start, endPos: m.end, scrollPos: n }),
                        p.progress(e));
                    } else b && d === c && M(!0);
                  else s.updateScene(p, !1);
                return p;
              }),
              (this.refresh = function () {
                return (S(), E(), p);
              }),
              (this.progress = function (t) {
                if (arguments.length) {
                  var e = !1,
                    n = d,
                    i = s ? s.info("scrollDirection") : "PAUSED",
                    r = f.reverse || t >= g;
                  if (
                    (0 === f.duration
                      ? ((e = g != t), (d = 0 == (g = t < 1 && r ? 0 : 1) ? l : c))
                      : t < 0 && d !== l && r
                        ? ((g = 0), (d = l), (e = !0))
                        : t >= 0 && t < 1 && r
                          ? ((g = t), (d = c), (e = !0))
                          : t >= 1 && d !== u
                            ? ((g = 1), (d = u), (e = !0))
                            : d !== c || r || M(),
                    e)
                  ) {
                    var o = { progress: g, state: d, scrollDirection: i },
                      a = d != n,
                      h = function (t) {
                        p.trigger(t, o);
                      };
                    (a && n !== c && (h("enter"), h(n === l ? "start" : "end")),
                      h("progress"),
                      a && d !== c && (h(d === l ? "start" : "end"), h("leave")));
                  }
                  return p;
                }
                return g;
              }));
            var b,
              x,
              T = function () {
                ((m = { start: v + f.offset }),
                  s && f.triggerElement && (m.start -= s.info("size") * f.triggerHook),
                  (m.end = m.start + f.duration));
              },
              S = function (t) {
                if (o) {
                  var e = "duration";
                  A(e, o.call(p)) &&
                    !t &&
                    (p.trigger("change", { what: e, newval: f[e] }), p.trigger("shift", { reason: e }));
                }
              },
              E = function (t) {
                var n = 0,
                  i = f.triggerElement;
                if (s && (i || v > 0)) {
                  if (i)
                    if (i.parentNode) {
                      for (
                        var o = s.info(), a = r.get.offset(o.container), l = o.vertical ? "top" : "left";
                        i.parentNode.hasAttribute(e);
                      )
                        i = i.parentNode;
                      var c = r.get.offset(i);
                      (o.isDocument || (a[l] -= s.scrollPos()), (n = c[l] - a[l]));
                    } else
                      (_(2, "WARNING: triggerElement was removed from DOM and will be reset to", void 0),
                        p.triggerElement(void 0));
                  var u = n != v;
                  ((v = n), u && !t && p.trigger("shift", { reason: "triggerElementPosition" }));
                }
              },
              C = function (t) {
                f.triggerHook > 0 && p.trigger("shift", { reason: "containerResize" });
              },
              k = r.extend(i.validate, {
                duration: function (t) {
                  if (r.type.String(t) && t.match(/^(\.|\d)*\d+%$/)) {
                    var e = parseFloat(t) / 100;
                    t = function () {
                      return s ? s.info("size") * e : 0;
                    };
                  }
                  if (r.type.Function(t)) {
                    o = t;
                    try {
                      t = parseFloat(o());
                    } catch (e) {
                      t = -1;
                    }
                  }
                  if (((t = parseFloat(t)), !r.type.Number(t) || t < 0))
                    throw o
                      ? ((o = void 0),
                        ['Invalid return value of supplied function for option "duration":', t])
                      : ['Invalid value for option "duration":', t];
                  return t;
                },
              }),
              O = function (t) {
                (t = arguments.length ? [t] : Object.keys(k)).forEach(function (t, e) {
                  var n;
                  if (k[t])
                    try {
                      n = k[t](f[t]);
                    } catch (e) {
                      n = h[t];
                      var i = r.type.String(e) ? [e] : e;
                      r.type.Array(i)
                        ? ((i[0] = "ERROR: " + i[0]), i.unshift(1), _.apply(this, i))
                        : _(
                            1,
                            "ERROR: Problem executing validation callback for option '" + t + "':",
                            e.message,
                          );
                    } finally {
                      f[t] = n;
                    }
                });
              },
              A = function (t, e) {
                var n = !1,
                  i = f[t];
                return (f[t] != e && ((f[t] = e), O(t), (n = i != f[t])), n);
              },
              P = function (t) {
                p[t] ||
                  (p[t] = function (e) {
                    return arguments.length
                      ? ("duration" === t && (o = void 0),
                        A(t, e) &&
                          (p.trigger("change", { what: t, newval: f[t] }),
                          i.shifts.indexOf(t) > -1 && p.trigger("shift", { reason: t })),
                        p)
                      : f[t];
                  });
              };
            ((this.controller = function () {
              return s;
            }),
              (this.state = function () {
                return d;
              }),
              (this.scrollOffset = function () {
                return m.start;
              }),
              (this.triggerPosition = function () {
                var t = f.offset;
                return (s && (f.triggerElement ? (t += v) : (t += s.info("size") * p.triggerHook())), t);
              }),
              p
                .on("shift.internal", function (t) {
                  var e = "duration" === t.reason;
                  (((d === u && e) || (d === c && 0 === f.duration)) && M(), e && D());
                })
                .on("progress.internal", function (t) {
                  M();
                })
                .on("add.internal", function (t) {
                  D();
                })
                .on("destroy.internal", function (t) {
                  p.removePin(t.reset);
                }));
            var M = function (t) {
                if (b && s) {
                  var e = s.info(),
                    n = x.element;
                  if (t || d !== c) {
                    var i = { position: x.inFlow ? "relative" : "absolute", top: 0, left: 0 },
                      o = r.css(n, "position") != i.position;
                    (x.pushFollowers
                      ? f.duration > 0 &&
                        ((d === u && 0 === parseFloat(r.css(x.spacer, "padding-top"))) ||
                          (d === l && 0 === parseFloat(r.css(x.spacer, "padding-bottom")))) &&
                        (o = !0)
                      : (i[e.vertical ? "top" : "left"] = f.duration * g),
                      r.css(n, i),
                      o && D());
                  } else {
                    "fixed" != r.css(n, "position") && (r.css(n, { position: "fixed" }), D());
                    var a = r.get.offset(x.spacer, !0),
                      h =
                        f.reverse || 0 === f.duration
                          ? e.scrollPos - m.start
                          : Math.round(g * f.duration * 10) / 10;
                    ((a[e.vertical ? "top" : "left"] += h), r.css(x.element, { top: a.top, left: a.left }));
                  }
                }
              },
              D = function () {
                if (b && s && x.inFlow) {
                  var t = d === c,
                    e = s.info("vertical"),
                    n = x.element,
                    i = r.isMarginCollapseType(r.css(x.spacer, "display")),
                    o = {};
                  (x.relSize.width || x.relSize.autoFullWidth
                    ? t
                      ? r.css(b, { width: r.get.width(x.spacer) })
                      : r.css(b, { width: "100%" })
                    : ((o["min-width"] = r.get.width(e ? b : n, !0, !0)),
                      (o.width = t ? o["min-width"] : "auto")),
                    x.relSize.height
                      ? t
                        ? r.css(b, { height: r.get.height(x.spacer) - (x.pushFollowers ? f.duration : 0) })
                        : r.css(b, { height: "100%" })
                      : ((o["min-height"] = r.get.height(e ? n : b, !0, !i)),
                        (o.height = t ? o["min-height"] : "auto")),
                    x.pushFollowers &&
                      ((o["padding" + (e ? "Top" : "Left")] = f.duration * g),
                      (o["padding" + (e ? "Bottom" : "Right")] = f.duration * (1 - g))),
                    r.css(x.spacer, o));
                }
              },
              z = function () {
                s && b && d === c && !s.info("isDocument") && M();
              },
              j = function () {
                s &&
                  b &&
                  d === c &&
                  (((x.relSize.width || x.relSize.autoFullWidth) &&
                    r.get.width(window) != r.get.width(x.spacer.parentNode)) ||
                    (x.relSize.height && r.get.height(window) != r.get.height(x.spacer.parentNode))) &&
                  D();
              },
              R = function (t) {};
            ((this.setPin = function (t, n) {
              if (
                ((n = r.extend({}, { pushFollowers: !0, spacerClass: "scrollmagic-pin-spacer" }, n)),
                !(t = r.get.elements(t)[0]))
              )
                return (_(1, "ERROR calling method 'setPin()': Invalid pin element supplied."), p);
              if ("fixed" === r.css(t, "position"))
                return (
                  _(
                    1,
                    "ERROR calling method 'setPin()': Pin does not work with elements that are positioned 'fixed'.",
                  ),
                  p
                );
              if (b) {
                if (b === t) return p;
                p.removePin();
              }
              var i = (b = t).parentNode.style.display,
                o = [
                  "top",
                  "left",
                  "bottom",
                  "right",
                  "margin",
                  "marginLeft",
                  "marginRight",
                  "marginTop",
                  "marginBottom",
                ];
              b.parentNode.style.display = "none";
              var s = "absolute" != r.css(b, "position"),
                a = r.css(b, o.concat(["display"])),
                l = r.css(b, ["width", "height"]);
              ((b.parentNode.style.display = i),
                !s &&
                  n.pushFollowers &&
                  (_(
                    2,
                    "WARNING: If the pinned element is positioned absolutely pushFollowers will be disabled.",
                  ),
                  (n.pushFollowers = !1)),
                window.setTimeout(function () {
                  b &&
                    0 === f.duration &&
                    n.pushFollowers &&
                    _(2, "WARNING: pushFollowers =", !0, "has no effect, when scene duration is 0.");
                }, 0));
              var c = b.parentNode.insertBefore(document.createElement("div"), b),
                u = r.extend(a, {
                  position: s ? "relative" : "absolute",
                  boxSizing: "content-box",
                  mozBoxSizing: "content-box",
                  webkitBoxSizing: "content-box",
                });
              if (
                (s || r.extend(u, r.css(b, ["width", "height"])),
                r.css(c, u),
                c.setAttribute(e, ""),
                r.addClass(c, n.spacerClass),
                (x = {
                  spacer: c,
                  element: b,
                  relSize: {
                    width: "%" === l.width.slice(-1),
                    height: "%" === l.height.slice(-1),
                    autoFullWidth: "auto" === l.width && s && r.isMarginCollapseType(a.display),
                  },
                  pushFollowers: n.pushFollowers,
                  inFlow: s,
                }),
                !b.___origStyle)
              ) {
                b.___origStyle = {};
                var h = b.style;
                o.concat([
                  "width",
                  "height",
                  "position",
                  "boxSizing",
                  "mozBoxSizing",
                  "webkitBoxSizing",
                ]).forEach(function (t) {
                  b.___origStyle[t] = h[t] || "";
                });
              }
              return (
                x.relSize.width && r.css(c, { width: l.width }),
                x.relSize.height && r.css(c, { height: l.height }),
                c.appendChild(b),
                r.css(b, {
                  position: s ? "relative" : "absolute",
                  margin: "auto",
                  top: "auto",
                  left: "auto",
                  bottom: "auto",
                  right: "auto",
                }),
                (x.relSize.width || x.relSize.autoFullWidth) &&
                  r.css(b, {
                    boxSizing: "border-box",
                    mozBoxSizing: "border-box",
                    webkitBoxSizing: "border-box",
                  }),
                window.addEventListener("scroll", z),
                window.addEventListener("resize", z),
                window.addEventListener("resize", j),
                b.addEventListener("mousewheel", R),
                b.addEventListener("DOMMouseScroll", R),
                _(3, "added pin"),
                M(),
                p
              );
            }),
              (this.removePin = function (t) {
                if (b) {
                  if ((d === c && M(!0), t || !s)) {
                    var n = x.element;
                    if (n.hasAttribute(e)) {
                      var i = x.spacer.style,
                        o = {};
                      (["margin", "marginLeft", "marginRight", "marginTop", "marginBottom"].forEach(
                        function (t) {
                          o[t] = i[t] || "";
                        },
                      ),
                        r.css(n, o));
                    }
                    (x.spacer.parentNode.insertBefore(n, x.spacer),
                      x.spacer.parentNode.removeChild(x.spacer),
                      b.parentNode.hasAttribute(e) || (r.css(b, b.___origStyle), delete b.___origStyle));
                  }
                  (window.removeEventListener("scroll", z),
                    window.removeEventListener("resize", z),
                    window.removeEventListener("resize", j),
                    b.removeEventListener("mousewheel", R),
                    b.removeEventListener("DOMMouseScroll", R),
                    (b = void 0),
                    _(3, "removed pin (reset: " + (t ? "true" : "false") + ")"));
                }
                return p;
              }));
            var I,
              L = [];
            return (
              p.on("destroy.internal", function (t) {
                p.removeClassToggle(t.reset);
              }),
              (this.setClassToggle = function (t, e) {
                var n = r.get.elements(t);
                return 0 !== n.length && r.type.String(e)
                  ? (L.length > 0 && p.removeClassToggle(),
                    (I = e),
                    (L = n),
                    p.on("enter.internal_class leave.internal_class", function (t) {
                      var e = "enter" === t.type ? r.addClass : r.removeClass;
                      L.forEach(function (t, n) {
                        e(t, I);
                      });
                    }),
                    p)
                  : (_(
                      1,
                      "ERROR calling method 'setClassToggle()': Invalid " +
                        (0 === n.length ? "element" : "classes") +
                        " supplied.",
                    ),
                    p);
              }),
              (this.removeClassToggle = function (t) {
                return (
                  t &&
                    L.forEach(function (t, e) {
                      r.removeClass(t, I);
                    }),
                  p.off("start.internal_class end.internal_class"),
                  (I = void 0),
                  (L = []),
                  p
                );
              }),
              (function () {
                for (var t in f)
                  h.hasOwnProperty(t) || (_(2, 'WARNING: Unknown option "' + t + '"'), delete f[t]);
                for (var e in h) P(e);
                O();
              })(),
              p
            );
          }));
        var i = {
          defaults: {
            duration: 0,
            offset: 0,
            triggerElement: void 0,
            triggerHook: 0.5,
            reverse: !0,
            loglevel: 2,
          },
          validate: {
            offset: function (t) {
              if (((t = parseFloat(t)), !r.type.Number(t))) throw ['Invalid value for option "offset":', t];
              return t;
            },
            triggerElement: function (t) {
              if ((t = t || void 0)) {
                var e = r.get.elements(t)[0];
                if (!e || !e.parentNode)
                  throw ['Element defined in option "triggerElement" was not found:', t];
                t = e;
              }
              return t;
            },
            triggerHook: function (t) {
              var e = { onCenter: 0.5, onEnter: 1, onLeave: 0 };
              if (r.type.Number(t)) t = Math.max(0, Math.min(parseFloat(t), 1));
              else {
                if (!(t in e)) throw ['Invalid value for option "triggerHook": ', t];
                t = e[t];
              }
              return t;
            },
            reverse: function (t) {
              return !!t;
            },
            loglevel: function (t) {
              if (((t = parseInt(t)), !r.type.Number(t) || t < 0 || t > 3))
                throw ['Invalid value for option "loglevel":', t];
              return t;
            },
          },
          shifts: ["duration", "offset", "triggerHook"],
        };
        ((t.Scene.addOption = function (e, n, r, o) {
          e in i.defaults
            ? t._util.log(
                1,
                "[static] ScrollMagic.Scene -> Cannot add Scene option '" +
                  e +
                  "', because it already exists.",
              )
            : ((i.defaults[e] = n), (i.validate[e] = r), o && i.shifts.push(e));
        }),
          (t.Scene.extend = function (e) {
            var n = this;
            ((t.Scene = function () {
              return (
                n.apply(this, arguments),
                (this.$super = r.extend({}, this)),
                e.apply(this, arguments) || this
              );
            }),
              r.extend(t.Scene, n),
              (t.Scene.prototype = n.prototype),
              (t.Scene.prototype.constructor = t.Scene));
          }),
          (t.Event = function (t, e, n, i) {
            for (var r in (i = i || {})) this[r] = i[r];
            return (
              (this.type = t),
              (this.target = this.currentTarget = n),
              (this.namespace = e || ""),
              (this.timeStamp = this.timestamp = Date.now()),
              this
            );
          }));
        var r = (t._util = (function (t) {
          var e,
            n = {},
            i = function (t) {
              return parseFloat(t) || 0;
            },
            r = function (e) {
              return e.currentStyle ? e.currentStyle : t.getComputedStyle(e);
            },
            o = function (e, n, o, s) {
              if ((n = n === document ? t : n) === t) s = !1;
              else if (!d.DomElement(n)) return 0;
              e = e.charAt(0).toUpperCase() + e.substr(1).toLowerCase();
              var a = (o ? n["offset" + e] || n["outer" + e] : n["client" + e] || n["inner" + e]) || 0;
              if (o && s) {
                var l = r(n);
                a += "Height" === e ? i(l.marginTop) + i(l.marginBottom) : i(l.marginLeft) + i(l.marginRight);
              }
              return a;
            },
            s = function (t) {
              return t.replace(/^[^a-z]+([a-z])/g, "$1").replace(/-([a-z])/g, function (t) {
                return t[1].toUpperCase();
              });
            };
          ((n.extend = function (t) {
            for (t = t || {}, e = 1; e < arguments.length; e++)
              if (arguments[e])
                for (var n in arguments[e]) arguments[e].hasOwnProperty(n) && (t[n] = arguments[e][n]);
            return t;
          }),
            (n.isMarginCollapseType = function (t) {
              return ["block", "flex", "list-item", "table", "-webkit-box"].indexOf(t) > -1;
            }));
          var a = 0,
            l = ["ms", "moz", "webkit", "o"],
            c = t.requestAnimationFrame,
            u = t.cancelAnimationFrame;
          for (e = 0; !c && e < l.length; ++e)
            ((c = t[l[e] + "RequestAnimationFrame"]),
              (u = t[l[e] + "CancelAnimationFrame"] || t[l[e] + "CancelRequestAnimationFrame"]));
          (c ||
            (c = function (e) {
              var n = new Date().getTime(),
                i = Math.max(0, 16 - (n - a)),
                r = t.setTimeout(function () {
                  e(n + i);
                }, i);
              return ((a = n + i), r);
            }),
            u ||
              (u = function (e) {
                t.clearTimeout(e);
              }),
            (n.rAF = c.bind(t)),
            (n.cAF = u.bind(t)));
          var h = ["error", "warn", "log"],
            p = t.console || {};
          for (p.log = p.log || function () {}, e = 0; e < h.length; e++) {
            var f = h[e];
            p[f] || (p[f] = p.log);
          }
          n.log = function (t) {
            (t > h.length || t <= 0) && (t = h.length);
            var e = new Date(),
              n =
                ("0" + e.getHours()).slice(-2) +
                ":" +
                ("0" + e.getMinutes()).slice(-2) +
                ":" +
                ("0" + e.getSeconds()).slice(-2) +
                ":" +
                ("00" + e.getMilliseconds()).slice(-3),
              i = h[t - 1],
              r = Array.prototype.splice.call(arguments, 1),
              o = Function.prototype.bind.call(p[i], p);
            (r.unshift(n), o.apply(p, r));
          };
          var d = (n.type = function (t) {
            return Object.prototype.toString
              .call(t)
              .replace(/^\[object (.+)\]$/, "$1")
              .toLowerCase();
          });
          ((d.String = function (t) {
            return "string" === d(t);
          }),
            (d.Function = function (t) {
              return "function" === d(t);
            }),
            (d.Array = function (t) {
              return Array.isArray(t);
            }),
            (d.Number = function (t) {
              return !d.Array(t) && t - parseFloat(t) + 1 >= 0;
            }),
            (d.DomElement = function (t) {
              return "object" == typeof HTMLElement
                ? t instanceof HTMLElement
                : t &&
                    "object" == typeof t &&
                    null !== t &&
                    1 === t.nodeType &&
                    "string" == typeof t.nodeName;
            }));
          var g = (n.get = {});
          return (
            (g.elements = function (e) {
              var n = [];
              if (d.String(e))
                try {
                  e = document.querySelectorAll(e);
                } catch (t) {
                  return n;
                }
              if ("nodelist" === d(e) || d.Array(e))
                for (var i = 0, r = (n.length = e.length); i < r; i++) {
                  var o = e[i];
                  n[i] = d.DomElement(o) ? o : g.elements(o);
                }
              else (d.DomElement(e) || e === document || e === t) && (n = [e]);
              return n;
            }),
            (g.scrollTop = function (e) {
              return e && "number" == typeof e.scrollTop ? e.scrollTop : t.pageYOffset || 0;
            }),
            (g.scrollLeft = function (e) {
              return e && "number" == typeof e.scrollLeft ? e.scrollLeft : t.pageXOffset || 0;
            }),
            (g.width = function (t, e, n) {
              return o("width", t, e, n);
            }),
            (g.height = function (t, e, n) {
              return o("height", t, e, n);
            }),
            (g.offset = function (t, e) {
              var n = { top: 0, left: 0 };
              if (t && t.getBoundingClientRect) {
                var i = t.getBoundingClientRect();
                ((n.top = i.top),
                  (n.left = i.left),
                  e || ((n.top += g.scrollTop()), (n.left += g.scrollLeft())));
              }
              return n;
            }),
            (n.addClass = function (t, e) {
              e && (t.classList ? t.classList.add(e) : (t.className += " " + e));
            }),
            (n.removeClass = function (t, e) {
              e &&
                (t.classList
                  ? t.classList.remove(e)
                  : (t.className = t.className.replace(
                      new RegExp("(^|\\b)" + e.split(" ").join("|") + "(\\b|$)", "gi"),
                      " ",
                    )));
            }),
            (n.css = function (t, e) {
              if (d.String(e)) return r(t)[s(e)];
              if (d.Array(e)) {
                var n = {},
                  i = r(t);
                return (
                  e.forEach(function (t, e) {
                    n[t] = i[s(t)];
                  }),
                  n
                );
              }
              for (var o in e) {
                var a = e[o];
                (a == parseFloat(a) && (a += "px"), (t.style[s(o)] = a));
              }
            }),
            n
          );
        })(window || {}));
        return (
          (t.Scene.prototype.addIndicators = function () {
            return (
              t._util.log(
                1,
                "(ScrollMagic.Scene) -> ERROR calling addIndicators() due to missing Plugin 'debug.addIndicators'. Please make sure to include plugins/debug.addIndicators.js",
              ),
              this
            );
          }),
          (t.Scene.prototype.removeIndicators = function () {
            return (
              t._util.log(
                1,
                "(ScrollMagic.Scene) -> ERROR calling removeIndicators() due to missing Plugin 'debug.addIndicators'. Please make sure to include plugins/debug.addIndicators.js",
              ),
              this
            );
          }),
          (t.Scene.prototype.setTween = function () {
            return (
              t._util.log(
                1,
                "(ScrollMagic.Scene) -> ERROR calling setTween() due to missing Plugin 'animation.gsap'. Please make sure to include plugins/animation.gsap.js",
              ),
              this
            );
          }),
          (t.Scene.prototype.removeTween = function () {
            return (
              t._util.log(
                1,
                "(ScrollMagic.Scene) -> ERROR calling removeTween() due to missing Plugin 'animation.gsap'. Please make sure to include plugins/animation.gsap.js",
              ),
              this
            );
          }),
          (t.Scene.prototype.setVelocity = function () {
            return (
              t._util.log(
                1,
                "(ScrollMagic.Scene) -> ERROR calling setVelocity() due to missing Plugin 'animation.velocity'. Please make sure to include plugins/animation.velocity.js",
              ),
              this
            );
          }),
          (t.Scene.prototype.removeVelocity = function () {
            return (
              t._util.log(
                1,
                "(ScrollMagic.Scene) -> ERROR calling removeVelocity() due to missing Plugin 'animation.velocity'. Please make sure to include plugins/animation.velocity.js",
              ),
              this
            );
          }),
          t
        );
      }),
        void 0 === (r = i.call(e, n, e, t)) || (t.exports = r));
    },
    4692(t, e) {
      var n;
      !(function (e, n) {
        "use strict";
        "object" == typeof t.exports
          ? (t.exports = e.document
              ? n(e, !0)
              : function (t) {
                  if (!t.document) throw new Error("jQuery requires a window with a document");
                  return n(t);
                })
          : n(e);
      })("undefined" != typeof window ? window : this, function (i, r) {
        "use strict";
        var o = [],
          s = i.document,
          a = Object.getPrototypeOf,
          l = o.slice,
          c = o.concat,
          u = o.push,
          h = o.indexOf,
          p = {},
          f = p.toString,
          d = p.hasOwnProperty,
          g = d.toString,
          m = g.call(Object),
          v = {},
          y = function (t) {
            return "function" == typeof t && "number" != typeof t.nodeType;
          },
          w = function (t) {
            return null != t && t === t.window;
          },
          _ = { type: !0, src: !0, nonce: !0, noModule: !0 };
        function b(t, e, n) {
          var i,
            r,
            o = (n = n || s).createElement("script");
          if (((o.text = t), e))
            for (i in _) (r = e[i] || (e.getAttribute && e.getAttribute(i))) && o.setAttribute(i, r);
          n.head.appendChild(o).parentNode.removeChild(o);
        }
        function x(t) {
          return null == t
            ? t + ""
            : "object" == typeof t || "function" == typeof t
              ? p[f.call(t)] || "object"
              : typeof t;
        }
        var T = "3.4.1",
          S = function (t, e) {
            return new S.fn.init(t, e);
          },
          E = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;
        function C(t) {
          var e = !!t && "length" in t && t.length,
            n = x(t);
          return (
            !y(t) && !w(t) && ("array" === n || 0 === e || ("number" == typeof e && e > 0 && e - 1 in t))
          );
        }
        ((S.fn = S.prototype =
          {
            jquery: T,
            constructor: S,
            length: 0,
            toArray: function () {
              return l.call(this);
            },
            get: function (t) {
              return null == t ? l.call(this) : t < 0 ? this[t + this.length] : this[t];
            },
            pushStack: function (t) {
              var e = S.merge(this.constructor(), t);
              return ((e.prevObject = this), e);
            },
            each: function (t) {
              return S.each(this, t);
            },
            map: function (t) {
              return this.pushStack(
                S.map(this, function (e, n) {
                  return t.call(e, n, e);
                }),
              );
            },
            slice: function () {
              return this.pushStack(l.apply(this, arguments));
            },
            first: function () {
              return this.eq(0);
            },
            last: function () {
              return this.eq(-1);
            },
            eq: function (t) {
              var e = this.length,
                n = +t + (t < 0 ? e : 0);
              return this.pushStack(n >= 0 && n < e ? [this[n]] : []);
            },
            end: function () {
              return this.prevObject || this.constructor();
            },
            push: u,
            sort: o.sort,
            splice: o.splice,
          }),
          (S.extend = S.fn.extend =
            function () {
              var t,
                e,
                n,
                i,
                r,
                o,
                s = arguments[0] || {},
                a = 1,
                l = arguments.length,
                c = !1;
              for (
                "boolean" == typeof s && ((c = s), (s = arguments[a] || {}), a++),
                  "object" == typeof s || y(s) || (s = {}),
                  a === l && ((s = this), a--);
                a < l;
                a++
              )
                if (null != (t = arguments[a]))
                  for (e in t)
                    ((i = t[e]),
                      "__proto__" !== e &&
                        s !== i &&
                        (c && i && (S.isPlainObject(i) || (r = Array.isArray(i)))
                          ? ((n = s[e]),
                            (o = r && !Array.isArray(n) ? [] : r || S.isPlainObject(n) ? n : {}),
                            (r = !1),
                            (s[e] = S.extend(c, o, i)))
                          : void 0 !== i && (s[e] = i)));
              return s;
            }),
          S.extend({
            expando: "jQuery" + (T + Math.random()).replace(/\D/g, ""),
            isReady: !0,
            error: function (t) {
              throw new Error(t);
            },
            noop: function () {},
            isPlainObject: function (t) {
              var e, n;
              return !(
                !t ||
                "[object Object]" !== f.call(t) ||
                ((e = a(t)) &&
                  ("function" != typeof (n = d.call(e, "constructor") && e.constructor) || g.call(n) !== m))
              );
            },
            isEmptyObject: function (t) {
              var e;
              for (e in t) return !1;
              return !0;
            },
            globalEval: function (t, e) {
              b(t, { nonce: e && e.nonce });
            },
            each: function (t, e) {
              var n,
                i = 0;
              if (C(t)) for (n = t.length; i < n && !1 !== e.call(t[i], i, t[i]); i++);
              else for (i in t) if (!1 === e.call(t[i], i, t[i])) break;
              return t;
            },
            trim: function (t) {
              return null == t ? "" : (t + "").replace(E, "");
            },
            makeArray: function (t, e) {
              var n = e || [];
              return (
                null != t && (C(Object(t)) ? S.merge(n, "string" == typeof t ? [t] : t) : u.call(n, t)),
                n
              );
            },
            inArray: function (t, e, n) {
              return null == e ? -1 : h.call(e, t, n);
            },
            merge: function (t, e) {
              for (var n = +e.length, i = 0, r = t.length; i < n; i++) t[r++] = e[i];
              return ((t.length = r), t);
            },
            grep: function (t, e, n) {
              for (var i = [], r = 0, o = t.length, s = !n; r < o; r++) !e(t[r], r) !== s && i.push(t[r]);
              return i;
            },
            map: function (t, e, n) {
              var i,
                r,
                o = 0,
                s = [];
              if (C(t)) for (i = t.length; o < i; o++) null != (r = e(t[o], o, n)) && s.push(r);
              else for (o in t) null != (r = e(t[o], o, n)) && s.push(r);
              return c.apply([], s);
            },
            guid: 1,
            support: v,
          }),
          "function" == typeof Symbol && (S.fn[Symbol.iterator] = o[Symbol.iterator]),
          S.each(
            "Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),
            function (t, e) {
              p["[object " + e + "]"] = e.toLowerCase();
            },
          ));
        var k = (function (t) {
          var e,
            n,
            i,
            r,
            o,
            s,
            a,
            l,
            c,
            u,
            h,
            p,
            f,
            d,
            g,
            m,
            v,
            y,
            w,
            _ = "sizzle" + 1 * new Date(),
            b = t.document,
            x = 0,
            T = 0,
            S = lt(),
            E = lt(),
            C = lt(),
            k = lt(),
            O = function (t, e) {
              return (t === e && (h = !0), 0);
            },
            A = {}.hasOwnProperty,
            P = [],
            M = P.pop,
            D = P.push,
            z = P.push,
            j = P.slice,
            R = function (t, e) {
              for (var n = 0, i = t.length; n < i; n++) if (t[n] === e) return n;
              return -1;
            },
            I =
              "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",
            L = "[\\x20\\t\\r\\n\\f]",
            N = "(?:\\\\.|[\\w-]|[^\0-\\xa0])+",
            H =
              "\\[" +
              L +
              "*(" +
              N +
              ")(?:" +
              L +
              "*([*^$|!~]?=)" +
              L +
              "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" +
              N +
              "))|)" +
              L +
              "*\\]",
            F =
              ":(" +
              N +
              ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" +
              H +
              ")*)|.*)\\)|)",
            q = new RegExp(L + "+", "g"),
            B = new RegExp("^" + L + "+|((?:^|[^\\\\])(?:\\\\.)*)" + L + "+$", "g"),
            $ = new RegExp("^" + L + "*," + L + "*"),
            W = new RegExp("^" + L + "*([>+~]|" + L + ")" + L + "*"),
            U = new RegExp(L + "|>"),
            X = new RegExp(F),
            V = new RegExp("^" + N + "$"),
            Y = {
              ID: new RegExp("^#(" + N + ")"),
              CLASS: new RegExp("^\\.(" + N + ")"),
              TAG: new RegExp("^(" + N + "|[*])"),
              ATTR: new RegExp("^" + H),
              PSEUDO: new RegExp("^" + F),
              CHILD: new RegExp(
                "^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" +
                  L +
                  "*(even|odd|(([+-]|)(\\d*)n|)" +
                  L +
                  "*(?:([+-]|)" +
                  L +
                  "*(\\d+)|))" +
                  L +
                  "*\\)|)",
                "i",
              ),
              bool: new RegExp("^(?:" + I + ")$", "i"),
              needsContext: new RegExp(
                "^" +
                  L +
                  "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" +
                  L +
                  "*((?:-\\d)?\\d*)" +
                  L +
                  "*\\)|)(?=[^-]|$)",
                "i",
              ),
            },
            G = /HTML$/i,
            Z = /^(?:input|select|textarea|button)$/i,
            Q = /^h\d$/i,
            K = /^[^{]+\{\s*\[native \w/,
            J = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
            tt = /[+~]/,
            et = new RegExp("\\\\([\\da-f]{1,6}" + L + "?|(" + L + ")|.)", "ig"),
            nt = function (t, e, n) {
              var i = "0x" + e - 65536;
              return i != i || n
                ? e
                : i < 0
                  ? String.fromCharCode(i + 65536)
                  : String.fromCharCode((i >> 10) | 55296, (1023 & i) | 56320);
            },
            it = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,
            rt = function (t, e) {
              return e
                ? "\0" === t
                  ? "�"
                  : t.slice(0, -1) + "\\" + t.charCodeAt(t.length - 1).toString(16) + " "
                : "\\" + t;
            },
            ot = function () {
              p();
            },
            st = _t(
              function (t) {
                return !0 === t.disabled && "fieldset" === t.nodeName.toLowerCase();
              },
              { dir: "parentNode", next: "legend" },
            );
          try {
            (z.apply((P = j.call(b.childNodes)), b.childNodes), P[b.childNodes.length].nodeType);
          } catch (t) {
            z = {
              apply: P.length
                ? function (t, e) {
                    D.apply(t, j.call(e));
                  }
                : function (t, e) {
                    for (var n = t.length, i = 0; (t[n++] = e[i++]););
                    t.length = n - 1;
                  },
            };
          }
          function at(t, e, i, r) {
            var o,
              a,
              c,
              u,
              h,
              d,
              v,
              y = e && e.ownerDocument,
              x = e ? e.nodeType : 9;
            if (((i = i || []), "string" != typeof t || !t || (1 !== x && 9 !== x && 11 !== x))) return i;
            if (!r && ((e ? e.ownerDocument || e : b) !== f && p(e), (e = e || f), g)) {
              if (11 !== x && (h = J.exec(t)))
                if ((o = h[1])) {
                  if (9 === x) {
                    if (!(c = e.getElementById(o))) return i;
                    if (c.id === o) return (i.push(c), i);
                  } else if (y && (c = y.getElementById(o)) && w(e, c) && c.id === o) return (i.push(c), i);
                } else {
                  if (h[2]) return (z.apply(i, e.getElementsByTagName(t)), i);
                  if ((o = h[3]) && n.getElementsByClassName && e.getElementsByClassName)
                    return (z.apply(i, e.getElementsByClassName(o)), i);
                }
              if (
                n.qsa &&
                !k[t + " "] &&
                (!m || !m.test(t)) &&
                (1 !== x || "object" !== e.nodeName.toLowerCase())
              ) {
                if (((v = t), (y = e), 1 === x && U.test(t))) {
                  for (
                    (u = e.getAttribute("id")) ? (u = u.replace(it, rt)) : e.setAttribute("id", (u = _)),
                      a = (d = s(t)).length;
                    a--;
                  )
                    d[a] = "#" + u + " " + wt(d[a]);
                  ((v = d.join(",")), (y = (tt.test(t) && vt(e.parentNode)) || e));
                }
                try {
                  return (z.apply(i, y.querySelectorAll(v)), i);
                } catch (e) {
                  k(t, !0);
                } finally {
                  u === _ && e.removeAttribute("id");
                }
              }
            }
            return l(t.replace(B, "$1"), e, i, r);
          }
          function lt() {
            var t = [];
            return function e(n, r) {
              return (t.push(n + " ") > i.cacheLength && delete e[t.shift()], (e[n + " "] = r));
            };
          }
          function ct(t) {
            return ((t[_] = !0), t);
          }
          function ut(t) {
            var e = f.createElement("fieldset");
            try {
              return !!t(e);
            } catch (t) {
              return !1;
            } finally {
              (e.parentNode && e.parentNode.removeChild(e), (e = null));
            }
          }
          function ht(t, e) {
            for (var n = t.split("|"), r = n.length; r--;) i.attrHandle[n[r]] = e;
          }
          function pt(t, e) {
            var n = e && t,
              i = n && 1 === t.nodeType && 1 === e.nodeType && t.sourceIndex - e.sourceIndex;
            if (i) return i;
            if (n) for (; (n = n.nextSibling);) if (n === e) return -1;
            return t ? 1 : -1;
          }
          function ft(t) {
            return function (e) {
              return "input" === e.nodeName.toLowerCase() && e.type === t;
            };
          }
          function dt(t) {
            return function (e) {
              var n = e.nodeName.toLowerCase();
              return ("input" === n || "button" === n) && e.type === t;
            };
          }
          function gt(t) {
            return function (e) {
              return "form" in e
                ? e.parentNode && !1 === e.disabled
                  ? "label" in e
                    ? "label" in e.parentNode
                      ? e.parentNode.disabled === t
                      : e.disabled === t
                    : e.isDisabled === t || (e.isDisabled !== !t && st(e) === t)
                  : e.disabled === t
                : "label" in e && e.disabled === t;
            };
          }
          function mt(t) {
            return ct(function (e) {
              return (
                (e = +e),
                ct(function (n, i) {
                  for (var r, o = t([], n.length, e), s = o.length; s--;)
                    n[(r = o[s])] && (n[r] = !(i[r] = n[r]));
                })
              );
            });
          }
          function vt(t) {
            return t && void 0 !== t.getElementsByTagName && t;
          }
          for (e in ((n = at.support = {}),
          (o = at.isXML =
            function (t) {
              var e = t.namespaceURI,
                n = (t.ownerDocument || t).documentElement;
              return !G.test(e || (n && n.nodeName) || "HTML");
            }),
          (p = at.setDocument =
            function (t) {
              var e,
                r,
                s = t ? t.ownerDocument || t : b;
              return s !== f && 9 === s.nodeType && s.documentElement
                ? ((d = (f = s).documentElement),
                  (g = !o(f)),
                  b !== f &&
                    (r = f.defaultView) &&
                    r.top !== r &&
                    (r.addEventListener
                      ? r.addEventListener("unload", ot, !1)
                      : r.attachEvent && r.attachEvent("onunload", ot)),
                  (n.attributes = ut(function (t) {
                    return ((t.className = "i"), !t.getAttribute("className"));
                  })),
                  (n.getElementsByTagName = ut(function (t) {
                    return (t.appendChild(f.createComment("")), !t.getElementsByTagName("*").length);
                  })),
                  (n.getElementsByClassName = K.test(f.getElementsByClassName)),
                  (n.getById = ut(function (t) {
                    return (
                      (d.appendChild(t).id = _),
                      !f.getElementsByName || !f.getElementsByName(_).length
                    );
                  })),
                  n.getById
                    ? ((i.filter.ID = function (t) {
                        var e = t.replace(et, nt);
                        return function (t) {
                          return t.getAttribute("id") === e;
                        };
                      }),
                      (i.find.ID = function (t, e) {
                        if (void 0 !== e.getElementById && g) {
                          var n = e.getElementById(t);
                          return n ? [n] : [];
                        }
                      }))
                    : ((i.filter.ID = function (t) {
                        var e = t.replace(et, nt);
                        return function (t) {
                          var n = void 0 !== t.getAttributeNode && t.getAttributeNode("id");
                          return n && n.value === e;
                        };
                      }),
                      (i.find.ID = function (t, e) {
                        if (void 0 !== e.getElementById && g) {
                          var n,
                            i,
                            r,
                            o = e.getElementById(t);
                          if (o) {
                            if ((n = o.getAttributeNode("id")) && n.value === t) return [o];
                            for (r = e.getElementsByName(t), i = 0; (o = r[i++]);)
                              if ((n = o.getAttributeNode("id")) && n.value === t) return [o];
                          }
                          return [];
                        }
                      })),
                  (i.find.TAG = n.getElementsByTagName
                    ? function (t, e) {
                        return void 0 !== e.getElementsByTagName
                          ? e.getElementsByTagName(t)
                          : n.qsa
                            ? e.querySelectorAll(t)
                            : void 0;
                      }
                    : function (t, e) {
                        var n,
                          i = [],
                          r = 0,
                          o = e.getElementsByTagName(t);
                        if ("*" === t) {
                          for (; (n = o[r++]);) 1 === n.nodeType && i.push(n);
                          return i;
                        }
                        return o;
                      }),
                  (i.find.CLASS =
                    n.getElementsByClassName &&
                    function (t, e) {
                      if (void 0 !== e.getElementsByClassName && g) return e.getElementsByClassName(t);
                    }),
                  (v = []),
                  (m = []),
                  (n.qsa = K.test(f.querySelectorAll)) &&
                    (ut(function (t) {
                      ((d.appendChild(t).innerHTML =
                        "<a id='" +
                        _ +
                        "'></a><select id='" +
                        _ +
                        "-\r\\' msallowcapture=''><option selected=''></option></select>"),
                        t.querySelectorAll("[msallowcapture^='']").length &&
                          m.push("[*^$]=" + L + "*(?:''|\"\")"),
                        t.querySelectorAll("[selected]").length || m.push("\\[" + L + "*(?:value|" + I + ")"),
                        t.querySelectorAll("[id~=" + _ + "-]").length || m.push("~="),
                        t.querySelectorAll(":checked").length || m.push(":checked"),
                        t.querySelectorAll("a#" + _ + "+*").length || m.push(".#.+[+~]"));
                    }),
                    ut(function (t) {
                      t.innerHTML =
                        "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";
                      var e = f.createElement("input");
                      (e.setAttribute("type", "hidden"),
                        t.appendChild(e).setAttribute("name", "D"),
                        t.querySelectorAll("[name=d]").length && m.push("name" + L + "*[*^$|!~]?="),
                        2 !== t.querySelectorAll(":enabled").length && m.push(":enabled", ":disabled"),
                        (d.appendChild(t).disabled = !0),
                        2 !== t.querySelectorAll(":disabled").length && m.push(":enabled", ":disabled"),
                        t.querySelectorAll("*,:x"),
                        m.push(",.*:"));
                    })),
                  (n.matchesSelector = K.test(
                    (y =
                      d.matches ||
                      d.webkitMatchesSelector ||
                      d.mozMatchesSelector ||
                      d.oMatchesSelector ||
                      d.msMatchesSelector),
                  )) &&
                    ut(function (t) {
                      ((n.disconnectedMatch = y.call(t, "*")), y.call(t, "[s!='']:x"), v.push("!=", F));
                    }),
                  (m = m.length && new RegExp(m.join("|"))),
                  (v = v.length && new RegExp(v.join("|"))),
                  (e = K.test(d.compareDocumentPosition)),
                  (w =
                    e || K.test(d.contains)
                      ? function (t, e) {
                          var n = 9 === t.nodeType ? t.documentElement : t,
                            i = e && e.parentNode;
                          return (
                            t === i ||
                            !(
                              !i ||
                              1 !== i.nodeType ||
                              !(n.contains
                                ? n.contains(i)
                                : t.compareDocumentPosition && 16 & t.compareDocumentPosition(i))
                            )
                          );
                        }
                      : function (t, e) {
                          if (e) for (; (e = e.parentNode);) if (e === t) return !0;
                          return !1;
                        }),
                  (O = e
                    ? function (t, e) {
                        if (t === e) return ((h = !0), 0);
                        var i = !t.compareDocumentPosition - !e.compareDocumentPosition;
                        return (
                          i ||
                          (1 &
                            (i =
                              (t.ownerDocument || t) === (e.ownerDocument || e)
                                ? t.compareDocumentPosition(e)
                                : 1) ||
                          (!n.sortDetached && e.compareDocumentPosition(t) === i)
                            ? t === f || (t.ownerDocument === b && w(b, t))
                              ? -1
                              : e === f || (e.ownerDocument === b && w(b, e))
                                ? 1
                                : u
                                  ? R(u, t) - R(u, e)
                                  : 0
                            : 4 & i
                              ? -1
                              : 1)
                        );
                      }
                    : function (t, e) {
                        if (t === e) return ((h = !0), 0);
                        var n,
                          i = 0,
                          r = t.parentNode,
                          o = e.parentNode,
                          s = [t],
                          a = [e];
                        if (!r || !o)
                          return t === f ? -1 : e === f ? 1 : r ? -1 : o ? 1 : u ? R(u, t) - R(u, e) : 0;
                        if (r === o) return pt(t, e);
                        for (n = t; (n = n.parentNode);) s.unshift(n);
                        for (n = e; (n = n.parentNode);) a.unshift(n);
                        for (; s[i] === a[i];) i++;
                        return i ? pt(s[i], a[i]) : s[i] === b ? -1 : a[i] === b ? 1 : 0;
                      }),
                  f)
                : f;
            }),
          (at.matches = function (t, e) {
            return at(t, null, null, e);
          }),
          (at.matchesSelector = function (t, e) {
            if (
              ((t.ownerDocument || t) !== f && p(t),
              n.matchesSelector && g && !k[e + " "] && (!v || !v.test(e)) && (!m || !m.test(e)))
            )
              try {
                var i = y.call(t, e);
                if (i || n.disconnectedMatch || (t.document && 11 !== t.document.nodeType)) return i;
              } catch (t) {
                k(e, !0);
              }
            return at(e, f, null, [t]).length > 0;
          }),
          (at.contains = function (t, e) {
            return ((t.ownerDocument || t) !== f && p(t), w(t, e));
          }),
          (at.attr = function (t, e) {
            (t.ownerDocument || t) !== f && p(t);
            var r = i.attrHandle[e.toLowerCase()],
              o = r && A.call(i.attrHandle, e.toLowerCase()) ? r(t, e, !g) : void 0;
            return void 0 !== o
              ? o
              : n.attributes || !g
                ? t.getAttribute(e)
                : (o = t.getAttributeNode(e)) && o.specified
                  ? o.value
                  : null;
          }),
          (at.escape = function (t) {
            return (t + "").replace(it, rt);
          }),
          (at.error = function (t) {
            throw new Error("Syntax error, unrecognized expression: " + t);
          }),
          (at.uniqueSort = function (t) {
            var e,
              i = [],
              r = 0,
              o = 0;
            if (((h = !n.detectDuplicates), (u = !n.sortStable && t.slice(0)), t.sort(O), h)) {
              for (; (e = t[o++]);) e === t[o] && (r = i.push(o));
              for (; r--;) t.splice(i[r], 1);
            }
            return ((u = null), t);
          }),
          (r = at.getText =
            function (t) {
              var e,
                n = "",
                i = 0,
                o = t.nodeType;
              if (o) {
                if (1 === o || 9 === o || 11 === o) {
                  if ("string" == typeof t.textContent) return t.textContent;
                  for (t = t.firstChild; t; t = t.nextSibling) n += r(t);
                } else if (3 === o || 4 === o) return t.nodeValue;
              } else for (; (e = t[i++]);) n += r(e);
              return n;
            }),
          (i = at.selectors =
            {
              cacheLength: 50,
              createPseudo: ct,
              match: Y,
              attrHandle: {},
              find: {},
              relative: {
                ">": { dir: "parentNode", first: !0 },
                " ": { dir: "parentNode" },
                "+": { dir: "previousSibling", first: !0 },
                "~": { dir: "previousSibling" },
              },
              preFilter: {
                ATTR: function (t) {
                  return (
                    (t[1] = t[1].replace(et, nt)),
                    (t[3] = (t[3] || t[4] || t[5] || "").replace(et, nt)),
                    "~=" === t[2] && (t[3] = " " + t[3] + " "),
                    t.slice(0, 4)
                  );
                },
                CHILD: function (t) {
                  return (
                    (t[1] = t[1].toLowerCase()),
                    "nth" === t[1].slice(0, 3)
                      ? (t[3] || at.error(t[0]),
                        (t[4] = +(t[4] ? t[5] + (t[6] || 1) : 2 * ("even" === t[3] || "odd" === t[3]))),
                        (t[5] = +(t[7] + t[8] || "odd" === t[3])))
                      : t[3] && at.error(t[0]),
                    t
                  );
                },
                PSEUDO: function (t) {
                  var e,
                    n = !t[6] && t[2];
                  return Y.CHILD.test(t[0])
                    ? null
                    : (t[3]
                        ? (t[2] = t[4] || t[5] || "")
                        : n &&
                          X.test(n) &&
                          (e = s(n, !0)) &&
                          (e = n.indexOf(")", n.length - e) - n.length) &&
                          ((t[0] = t[0].slice(0, e)), (t[2] = n.slice(0, e))),
                      t.slice(0, 3));
                },
              },
              filter: {
                TAG: function (t) {
                  var e = t.replace(et, nt).toLowerCase();
                  return "*" === t
                    ? function () {
                        return !0;
                      }
                    : function (t) {
                        return t.nodeName && t.nodeName.toLowerCase() === e;
                      };
                },
                CLASS: function (t) {
                  var e = S[t + " "];
                  return (
                    e ||
                    ((e = new RegExp("(^|" + L + ")" + t + "(" + L + "|$)")) &&
                      S(t, function (t) {
                        return e.test(
                          ("string" == typeof t.className && t.className) ||
                            (void 0 !== t.getAttribute && t.getAttribute("class")) ||
                            "",
                        );
                      }))
                  );
                },
                ATTR: function (t, e, n) {
                  return function (i) {
                    var r = at.attr(i, t);
                    return null == r
                      ? "!=" === e
                      : !e ||
                          ((r += ""),
                          "=" === e
                            ? r === n
                            : "!=" === e
                              ? r !== n
                              : "^=" === e
                                ? n && 0 === r.indexOf(n)
                                : "*=" === e
                                  ? n && r.indexOf(n) > -1
                                  : "$=" === e
                                    ? n && r.slice(-n.length) === n
                                    : "~=" === e
                                      ? (" " + r.replace(q, " ") + " ").indexOf(n) > -1
                                      : "|=" === e && (r === n || r.slice(0, n.length + 1) === n + "-"));
                  };
                },
                CHILD: function (t, e, n, i, r) {
                  var o = "nth" !== t.slice(0, 3),
                    s = "last" !== t.slice(-4),
                    a = "of-type" === e;
                  return 1 === i && 0 === r
                    ? function (t) {
                        return !!t.parentNode;
                      }
                    : function (e, n, l) {
                        var c,
                          u,
                          h,
                          p,
                          f,
                          d,
                          g = o !== s ? "nextSibling" : "previousSibling",
                          m = e.parentNode,
                          v = a && e.nodeName.toLowerCase(),
                          y = !l && !a,
                          w = !1;
                        if (m) {
                          if (o) {
                            for (; g;) {
                              for (p = e; (p = p[g]);)
                                if (a ? p.nodeName.toLowerCase() === v : 1 === p.nodeType) return !1;
                              d = g = "only" === t && !d && "nextSibling";
                            }
                            return !0;
                          }
                          if (((d = [s ? m.firstChild : m.lastChild]), s && y)) {
                            for (
                              w =
                                (f =
                                  (c =
                                    (u = (h = (p = m)[_] || (p[_] = {}))[p.uniqueID] || (h[p.uniqueID] = {}))[
                                      t
                                    ] || [])[0] === x && c[1]) && c[2],
                                p = f && m.childNodes[f];
                              (p = (++f && p && p[g]) || (w = f = 0) || d.pop());
                            )
                              if (1 === p.nodeType && ++w && p === e) {
                                u[t] = [x, f, w];
                                break;
                              }
                          } else if (
                            (y &&
                              (w = f =
                                (c =
                                  (u = (h = (p = e)[_] || (p[_] = {}))[p.uniqueID] || (h[p.uniqueID] = {}))[
                                    t
                                  ] || [])[0] === x && c[1]),
                            !1 === w)
                          )
                            for (
                              ;
                              (p = (++f && p && p[g]) || (w = f = 0) || d.pop()) &&
                              ((a ? p.nodeName.toLowerCase() !== v : 1 !== p.nodeType) ||
                                !++w ||
                                (y &&
                                  ((u = (h = p[_] || (p[_] = {}))[p.uniqueID] || (h[p.uniqueID] = {}))[t] = [
                                    x,
                                    w,
                                  ]),
                                p !== e));
                            );
                          return (w -= r) === i || (w % i === 0 && w / i >= 0);
                        }
                      };
                },
                PSEUDO: function (t, e) {
                  var n,
                    r = i.pseudos[t] || i.setFilters[t.toLowerCase()] || at.error("unsupported pseudo: " + t);
                  return r[_]
                    ? r(e)
                    : r.length > 1
                      ? ((n = [t, t, "", e]),
                        i.setFilters.hasOwnProperty(t.toLowerCase())
                          ? ct(function (t, n) {
                              for (var i, o = r(t, e), s = o.length; s--;)
                                t[(i = R(t, o[s]))] = !(n[i] = o[s]);
                            })
                          : function (t) {
                              return r(t, 0, n);
                            })
                      : r;
                },
              },
              pseudos: {
                not: ct(function (t) {
                  var e = [],
                    n = [],
                    i = a(t.replace(B, "$1"));
                  return i[_]
                    ? ct(function (t, e, n, r) {
                        for (var o, s = i(t, null, r, []), a = t.length; a--;)
                          (o = s[a]) && (t[a] = !(e[a] = o));
                      })
                    : function (t, r, o) {
                        return ((e[0] = t), i(e, null, o, n), (e[0] = null), !n.pop());
                      };
                }),
                has: ct(function (t) {
                  return function (e) {
                    return at(t, e).length > 0;
                  };
                }),
                contains: ct(function (t) {
                  return (
                    (t = t.replace(et, nt)),
                    function (e) {
                      return (e.textContent || r(e)).indexOf(t) > -1;
                    }
                  );
                }),
                lang: ct(function (t) {
                  return (
                    V.test(t || "") || at.error("unsupported lang: " + t),
                    (t = t.replace(et, nt).toLowerCase()),
                    function (e) {
                      var n;
                      do {
                        if ((n = g ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang")))
                          return (n = n.toLowerCase()) === t || 0 === n.indexOf(t + "-");
                      } while ((e = e.parentNode) && 1 === e.nodeType);
                      return !1;
                    }
                  );
                }),
                target: function (e) {
                  var n = t.location && t.location.hash;
                  return n && n.slice(1) === e.id;
                },
                root: function (t) {
                  return t === d;
                },
                focus: function (t) {
                  return (
                    t === f.activeElement &&
                    (!f.hasFocus || f.hasFocus()) &&
                    !!(t.type || t.href || ~t.tabIndex)
                  );
                },
                enabled: gt(!1),
                disabled: gt(!0),
                checked: function (t) {
                  var e = t.nodeName.toLowerCase();
                  return ("input" === e && !!t.checked) || ("option" === e && !!t.selected);
                },
                selected: function (t) {
                  return (t.parentNode && t.parentNode.selectedIndex, !0 === t.selected);
                },
                empty: function (t) {
                  for (t = t.firstChild; t; t = t.nextSibling) if (t.nodeType < 6) return !1;
                  return !0;
                },
                parent: function (t) {
                  return !i.pseudos.empty(t);
                },
                header: function (t) {
                  return Q.test(t.nodeName);
                },
                input: function (t) {
                  return Z.test(t.nodeName);
                },
                button: function (t) {
                  var e = t.nodeName.toLowerCase();
                  return ("input" === e && "button" === t.type) || "button" === e;
                },
                text: function (t) {
                  var e;
                  return (
                    "input" === t.nodeName.toLowerCase() &&
                    "text" === t.type &&
                    (null == (e = t.getAttribute("type")) || "text" === e.toLowerCase())
                  );
                },
                first: mt(function () {
                  return [0];
                }),
                last: mt(function (t, e) {
                  return [e - 1];
                }),
                eq: mt(function (t, e, n) {
                  return [n < 0 ? n + e : n];
                }),
                even: mt(function (t, e) {
                  for (var n = 0; n < e; n += 2) t.push(n);
                  return t;
                }),
                odd: mt(function (t, e) {
                  for (var n = 1; n < e; n += 2) t.push(n);
                  return t;
                }),
                lt: mt(function (t, e, n) {
                  for (var i = n < 0 ? n + e : n > e ? e : n; --i >= 0;) t.push(i);
                  return t;
                }),
                gt: mt(function (t, e, n) {
                  for (var i = n < 0 ? n + e : n; ++i < e;) t.push(i);
                  return t;
                }),
              },
            }),
          (i.pseudos.nth = i.pseudos.eq),
          { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 }))
            i.pseudos[e] = ft(e);
          for (e in { submit: !0, reset: !0 }) i.pseudos[e] = dt(e);
          function yt() {}
          function wt(t) {
            for (var e = 0, n = t.length, i = ""; e < n; e++) i += t[e].value;
            return i;
          }
          function _t(t, e, n) {
            var i = e.dir,
              r = e.next,
              o = r || i,
              s = n && "parentNode" === o,
              a = T++;
            return e.first
              ? function (e, n, r) {
                  for (; (e = e[i]);) if (1 === e.nodeType || s) return t(e, n, r);
                  return !1;
                }
              : function (e, n, l) {
                  var c,
                    u,
                    h,
                    p = [x, a];
                  if (l) {
                    for (; (e = e[i]);) if ((1 === e.nodeType || s) && t(e, n, l)) return !0;
                  } else
                    for (; (e = e[i]);)
                      if (1 === e.nodeType || s)
                        if (
                          ((u = (h = e[_] || (e[_] = {}))[e.uniqueID] || (h[e.uniqueID] = {})),
                          r && r === e.nodeName.toLowerCase())
                        )
                          e = e[i] || e;
                        else {
                          if ((c = u[o]) && c[0] === x && c[1] === a) return (p[2] = c[2]);
                          if (((u[o] = p), (p[2] = t(e, n, l)))) return !0;
                        }
                  return !1;
                };
          }
          function bt(t) {
            return t.length > 1
              ? function (e, n, i) {
                  for (var r = t.length; r--;) if (!t[r](e, n, i)) return !1;
                  return !0;
                }
              : t[0];
          }
          function xt(t, e, n, i, r) {
            for (var o, s = [], a = 0, l = t.length, c = null != e; a < l; a++)
              (o = t[a]) && ((n && !n(o, i, r)) || (s.push(o), c && e.push(a)));
            return s;
          }
          function Tt(t, e, n, i, r, o) {
            return (
              i && !i[_] && (i = Tt(i)),
              r && !r[_] && (r = Tt(r, o)),
              ct(function (o, s, a, l) {
                var c,
                  u,
                  h,
                  p = [],
                  f = [],
                  d = s.length,
                  g =
                    o ||
                    (function (t, e, n) {
                      for (var i = 0, r = e.length; i < r; i++) at(t, e[i], n);
                      return n;
                    })(e || "*", a.nodeType ? [a] : a, []),
                  m = !t || (!o && e) ? g : xt(g, p, t, a, l),
                  v = n ? (r || (o ? t : d || i) ? [] : s) : m;
                if ((n && n(m, v, a, l), i))
                  for (c = xt(v, f), i(c, [], a, l), u = c.length; u--;)
                    (h = c[u]) && (v[f[u]] = !(m[f[u]] = h));
                if (o) {
                  if (r || t) {
                    if (r) {
                      for (c = [], u = v.length; u--;) (h = v[u]) && c.push((m[u] = h));
                      r(null, (v = []), c, l);
                    }
                    for (u = v.length; u--;)
                      (h = v[u]) && (c = r ? R(o, h) : p[u]) > -1 && (o[c] = !(s[c] = h));
                  }
                } else ((v = xt(v === s ? v.splice(d, v.length) : v)), r ? r(null, s, v, l) : z.apply(s, v));
              })
            );
          }
          function St(t) {
            for (
              var e,
                n,
                r,
                o = t.length,
                s = i.relative[t[0].type],
                a = s || i.relative[" "],
                l = s ? 1 : 0,
                u = _t(
                  function (t) {
                    return t === e;
                  },
                  a,
                  !0,
                ),
                h = _t(
                  function (t) {
                    return R(e, t) > -1;
                  },
                  a,
                  !0,
                ),
                p = [
                  function (t, n, i) {
                    var r = (!s && (i || n !== c)) || ((e = n).nodeType ? u(t, n, i) : h(t, n, i));
                    return ((e = null), r);
                  },
                ];
              l < o;
              l++
            )
              if ((n = i.relative[t[l].type])) p = [_t(bt(p), n)];
              else {
                if ((n = i.filter[t[l].type].apply(null, t[l].matches))[_]) {
                  for (r = ++l; r < o && !i.relative[t[r].type]; r++);
                  return Tt(
                    l > 1 && bt(p),
                    l > 1 &&
                      wt(t.slice(0, l - 1).concat({ value: " " === t[l - 2].type ? "*" : "" })).replace(
                        B,
                        "$1",
                      ),
                    n,
                    l < r && St(t.slice(l, r)),
                    r < o && St((t = t.slice(r))),
                    r < o && wt(t),
                  );
                }
                p.push(n);
              }
            return bt(p);
          }
          return (
            (yt.prototype = i.filters = i.pseudos),
            (i.setFilters = new yt()),
            (s = at.tokenize =
              function (t, e) {
                var n,
                  r,
                  o,
                  s,
                  a,
                  l,
                  c,
                  u = E[t + " "];
                if (u) return e ? 0 : u.slice(0);
                for (a = t, l = [], c = i.preFilter; a;) {
                  for (s in ((n && !(r = $.exec(a))) ||
                    (r && (a = a.slice(r[0].length) || a), l.push((o = []))),
                  (n = !1),
                  (r = W.exec(a)) &&
                    ((n = r.shift()),
                    o.push({ value: n, type: r[0].replace(B, " ") }),
                    (a = a.slice(n.length))),
                  i.filter))
                    !(r = Y[s].exec(a)) ||
                      (c[s] && !(r = c[s](r))) ||
                      ((n = r.shift()), o.push({ value: n, type: s, matches: r }), (a = a.slice(n.length)));
                  if (!n) break;
                }
                return e ? a.length : a ? at.error(t) : E(t, l).slice(0);
              }),
            (a = at.compile =
              function (t, e) {
                var n,
                  r = [],
                  o = [],
                  a = C[t + " "];
                if (!a) {
                  for (e || (e = s(t)), n = e.length; n--;) (a = St(e[n]))[_] ? r.push(a) : o.push(a);
                  ((a = C(
                    t,
                    (function (t, e) {
                      var n = e.length > 0,
                        r = t.length > 0,
                        o = function (o, s, a, l, u) {
                          var h,
                            d,
                            m,
                            v = 0,
                            y = "0",
                            w = o && [],
                            _ = [],
                            b = c,
                            T = o || (r && i.find.TAG("*", u)),
                            S = (x += null == b ? 1 : Math.random() || 0.1),
                            E = T.length;
                          for (u && (c = s === f || s || u); y !== E && null != (h = T[y]); y++) {
                            if (r && h) {
                              for (d = 0, s || h.ownerDocument === f || (p(h), (a = !g)); (m = t[d++]);)
                                if (m(h, s || f, a)) {
                                  l.push(h);
                                  break;
                                }
                              u && (x = S);
                            }
                            n && ((h = !m && h) && v--, o && w.push(h));
                          }
                          if (((v += y), n && y !== v)) {
                            for (d = 0; (m = e[d++]);) m(w, _, s, a);
                            if (o) {
                              if (v > 0) for (; y--;) w[y] || _[y] || (_[y] = M.call(l));
                              _ = xt(_);
                            }
                            (z.apply(l, _), u && !o && _.length > 0 && v + e.length > 1 && at.uniqueSort(l));
                          }
                          return (u && ((x = S), (c = b)), w);
                        };
                      return n ? ct(o) : o;
                    })(o, r),
                  )),
                    (a.selector = t));
                }
                return a;
              }),
            (l = at.select =
              function (t, e, n, r) {
                var o,
                  l,
                  c,
                  u,
                  h,
                  p = "function" == typeof t && t,
                  f = !r && s((t = p.selector || t));
                if (((n = n || []), 1 === f.length)) {
                  if (
                    (l = f[0] = f[0].slice(0)).length > 2 &&
                    "ID" === (c = l[0]).type &&
                    9 === e.nodeType &&
                    g &&
                    i.relative[l[1].type]
                  ) {
                    if (!(e = (i.find.ID(c.matches[0].replace(et, nt), e) || [])[0])) return n;
                    (p && (e = e.parentNode), (t = t.slice(l.shift().value.length)));
                  }
                  for (
                    o = Y.needsContext.test(t) ? 0 : l.length;
                    o-- && ((c = l[o]), !i.relative[(u = c.type)]);
                  )
                    if (
                      (h = i.find[u]) &&
                      (r = h(c.matches[0].replace(et, nt), (tt.test(l[0].type) && vt(e.parentNode)) || e))
                    ) {
                      if ((l.splice(o, 1), !(t = r.length && wt(l)))) return (z.apply(n, r), n);
                      break;
                    }
                }
                return ((p || a(t, f))(r, e, !g, n, !e || (tt.test(t) && vt(e.parentNode)) || e), n);
              }),
            (n.sortStable = _.split("").sort(O).join("") === _),
            (n.detectDuplicates = !!h),
            p(),
            (n.sortDetached = ut(function (t) {
              return 1 & t.compareDocumentPosition(f.createElement("fieldset"));
            })),
            ut(function (t) {
              return ((t.innerHTML = "<a href='#'></a>"), "#" === t.firstChild.getAttribute("href"));
            }) ||
              ht("type|href|height|width", function (t, e, n) {
                if (!n) return t.getAttribute(e, "type" === e.toLowerCase() ? 1 : 2);
              }),
            (n.attributes &&
              ut(function (t) {
                return (
                  (t.innerHTML = "<input/>"),
                  t.firstChild.setAttribute("value", ""),
                  "" === t.firstChild.getAttribute("value")
                );
              })) ||
              ht("value", function (t, e, n) {
                if (!n && "input" === t.nodeName.toLowerCase()) return t.defaultValue;
              }),
            ut(function (t) {
              return null == t.getAttribute("disabled");
            }) ||
              ht(I, function (t, e, n) {
                var i;
                if (!n)
                  return !0 === t[e]
                    ? e.toLowerCase()
                    : (i = t.getAttributeNode(e)) && i.specified
                      ? i.value
                      : null;
              }),
            at
          );
        })(i);
        ((S.find = k),
          (S.expr = k.selectors),
          (S.expr[":"] = S.expr.pseudos),
          (S.uniqueSort = S.unique = k.uniqueSort),
          (S.text = k.getText),
          (S.isXMLDoc = k.isXML),
          (S.contains = k.contains),
          (S.escapeSelector = k.escape));
        var O = function (t, e, n) {
            for (var i = [], r = void 0 !== n; (t = t[e]) && 9 !== t.nodeType;)
              if (1 === t.nodeType) {
                if (r && S(t).is(n)) break;
                i.push(t);
              }
            return i;
          },
          A = function (t, e) {
            for (var n = []; t; t = t.nextSibling) 1 === t.nodeType && t !== e && n.push(t);
            return n;
          },
          P = S.expr.match.needsContext;
        function M(t, e) {
          return t.nodeName && t.nodeName.toLowerCase() === e.toLowerCase();
        }
        var D = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
        function z(t, e, n) {
          return y(e)
            ? S.grep(t, function (t, i) {
                return !!e.call(t, i, t) !== n;
              })
            : e.nodeType
              ? S.grep(t, function (t) {
                  return (t === e) !== n;
                })
              : "string" != typeof e
                ? S.grep(t, function (t) {
                    return h.call(e, t) > -1 !== n;
                  })
                : S.filter(e, t, n);
        }
        ((S.filter = function (t, e, n) {
          var i = e[0];
          return (
            n && (t = ":not(" + t + ")"),
            1 === e.length && 1 === i.nodeType
              ? S.find.matchesSelector(i, t)
                ? [i]
                : []
              : S.find.matches(
                  t,
                  S.grep(e, function (t) {
                    return 1 === t.nodeType;
                  }),
                )
          );
        }),
          S.fn.extend({
            find: function (t) {
              var e,
                n,
                i = this.length,
                r = this;
              if ("string" != typeof t)
                return this.pushStack(
                  S(t).filter(function () {
                    for (e = 0; e < i; e++) if (S.contains(r[e], this)) return !0;
                  }),
                );
              for (n = this.pushStack([]), e = 0; e < i; e++) S.find(t, r[e], n);
              return i > 1 ? S.uniqueSort(n) : n;
            },
            filter: function (t) {
              return this.pushStack(z(this, t || [], !1));
            },
            not: function (t) {
              return this.pushStack(z(this, t || [], !0));
            },
            is: function (t) {
              return !!z(this, "string" == typeof t && P.test(t) ? S(t) : t || [], !1).length;
            },
          }));
        var j,
          R = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
        (((S.fn.init = function (t, e, n) {
          var i, r;
          if (!t) return this;
          if (((n = n || j), "string" == typeof t)) {
            if (
              !(i = "<" === t[0] && ">" === t[t.length - 1] && t.length >= 3 ? [null, t, null] : R.exec(t)) ||
              (!i[1] && e)
            )
              return !e || e.jquery ? (e || n).find(t) : this.constructor(e).find(t);
            if (i[1]) {
              if (
                ((e = e instanceof S ? e[0] : e),
                S.merge(this, S.parseHTML(i[1], e && e.nodeType ? e.ownerDocument || e : s, !0)),
                D.test(i[1]) && S.isPlainObject(e))
              )
                for (i in e) y(this[i]) ? this[i](e[i]) : this.attr(i, e[i]);
              return this;
            }
            return ((r = s.getElementById(i[2])) && ((this[0] = r), (this.length = 1)), this);
          }
          return t.nodeType
            ? ((this[0] = t), (this.length = 1), this)
            : y(t)
              ? void 0 !== n.ready
                ? n.ready(t)
                : t(S)
              : S.makeArray(t, this);
        }).prototype = S.fn),
          (j = S(s)));
        var I = /^(?:parents|prev(?:Until|All))/,
          L = { children: !0, contents: !0, next: !0, prev: !0 };
        function N(t, e) {
          for (; (t = t[e]) && 1 !== t.nodeType;);
          return t;
        }
        (S.fn.extend({
          has: function (t) {
            var e = S(t, this),
              n = e.length;
            return this.filter(function () {
              for (var t = 0; t < n; t++) if (S.contains(this, e[t])) return !0;
            });
          },
          closest: function (t, e) {
            var n,
              i = 0,
              r = this.length,
              o = [],
              s = "string" != typeof t && S(t);
            if (!P.test(t))
              for (; i < r; i++)
                for (n = this[i]; n && n !== e; n = n.parentNode)
                  if (
                    n.nodeType < 11 &&
                    (s ? s.index(n) > -1 : 1 === n.nodeType && S.find.matchesSelector(n, t))
                  ) {
                    o.push(n);
                    break;
                  }
            return this.pushStack(o.length > 1 ? S.uniqueSort(o) : o);
          },
          index: function (t) {
            return t
              ? "string" == typeof t
                ? h.call(S(t), this[0])
                : h.call(this, t.jquery ? t[0] : t)
              : this[0] && this[0].parentNode
                ? this.first().prevAll().length
                : -1;
          },
          add: function (t, e) {
            return this.pushStack(S.uniqueSort(S.merge(this.get(), S(t, e))));
          },
          addBack: function (t) {
            return this.add(null == t ? this.prevObject : this.prevObject.filter(t));
          },
        }),
          S.each(
            {
              parent: function (t) {
                var e = t.parentNode;
                return e && 11 !== e.nodeType ? e : null;
              },
              parents: function (t) {
                return O(t, "parentNode");
              },
              parentsUntil: function (t, e, n) {
                return O(t, "parentNode", n);
              },
              next: function (t) {
                return N(t, "nextSibling");
              },
              prev: function (t) {
                return N(t, "previousSibling");
              },
              nextAll: function (t) {
                return O(t, "nextSibling");
              },
              prevAll: function (t) {
                return O(t, "previousSibling");
              },
              nextUntil: function (t, e, n) {
                return O(t, "nextSibling", n);
              },
              prevUntil: function (t, e, n) {
                return O(t, "previousSibling", n);
              },
              siblings: function (t) {
                return A((t.parentNode || {}).firstChild, t);
              },
              children: function (t) {
                return A(t.firstChild);
              },
              contents: function (t) {
                return void 0 !== t.contentDocument
                  ? t.contentDocument
                  : (M(t, "template") && (t = t.content || t), S.merge([], t.childNodes));
              },
            },
            function (t, e) {
              S.fn[t] = function (n, i) {
                var r = S.map(this, e, n);
                return (
                  "Until" !== t.slice(-5) && (i = n),
                  i && "string" == typeof i && (r = S.filter(i, r)),
                  this.length > 1 && (L[t] || S.uniqueSort(r), I.test(t) && r.reverse()),
                  this.pushStack(r)
                );
              };
            },
          ));
        var H = /[^\x20\t\r\n\f]+/g;
        function F(t) {
          return t;
        }
        function q(t) {
          throw t;
        }
        function B(t, e, n, i) {
          var r;
          try {
            t && y((r = t.promise))
              ? r.call(t).done(e).fail(n)
              : t && y((r = t.then))
                ? r.call(t, e, n)
                : e.apply(void 0, [t].slice(i));
          } catch (t) {
            n.apply(void 0, [t]);
          }
        }
        ((S.Callbacks = function (t) {
          t =
            "string" == typeof t
              ? (function (t) {
                  var e = {};
                  return (
                    S.each(t.match(H) || [], function (t, n) {
                      e[n] = !0;
                    }),
                    e
                  );
                })(t)
              : S.extend({}, t);
          var e,
            n,
            i,
            r,
            o = [],
            s = [],
            a = -1,
            l = function () {
              for (r = r || t.once, i = e = !0; s.length; a = -1)
                for (n = s.shift(); ++a < o.length;)
                  !1 === o[a].apply(n[0], n[1]) && t.stopOnFalse && ((a = o.length), (n = !1));
              (t.memory || (n = !1), (e = !1), r && (o = n ? [] : ""));
            },
            c = {
              add: function () {
                return (
                  o &&
                    (n && !e && ((a = o.length - 1), s.push(n)),
                    (function e(n) {
                      S.each(n, function (n, i) {
                        y(i)
                          ? (t.unique && c.has(i)) || o.push(i)
                          : i && i.length && "string" !== x(i) && e(i);
                      });
                    })(arguments),
                    n && !e && l()),
                  this
                );
              },
              remove: function () {
                return (
                  S.each(arguments, function (t, e) {
                    for (var n; (n = S.inArray(e, o, n)) > -1;) (o.splice(n, 1), n <= a && a--);
                  }),
                  this
                );
              },
              has: function (t) {
                return t ? S.inArray(t, o) > -1 : o.length > 0;
              },
              empty: function () {
                return (o && (o = []), this);
              },
              disable: function () {
                return ((r = s = []), (o = n = ""), this);
              },
              disabled: function () {
                return !o;
              },
              lock: function () {
                return ((r = s = []), n || e || (o = n = ""), this);
              },
              locked: function () {
                return !!r;
              },
              fireWith: function (t, n) {
                return (r || ((n = [t, (n = n || []).slice ? n.slice() : n]), s.push(n), e || l()), this);
              },
              fire: function () {
                return (c.fireWith(this, arguments), this);
              },
              fired: function () {
                return !!i;
              },
            };
          return c;
        }),
          S.extend({
            Deferred: function (t) {
              var e = [
                  ["notify", "progress", S.Callbacks("memory"), S.Callbacks("memory"), 2],
                  ["resolve", "done", S.Callbacks("once memory"), S.Callbacks("once memory"), 0, "resolved"],
                  ["reject", "fail", S.Callbacks("once memory"), S.Callbacks("once memory"), 1, "rejected"],
                ],
                n = "pending",
                r = {
                  state: function () {
                    return n;
                  },
                  always: function () {
                    return (o.done(arguments).fail(arguments), this);
                  },
                  catch: function (t) {
                    return r.then(null, t);
                  },
                  pipe: function () {
                    var t = arguments;
                    return S.Deferred(function (n) {
                      (S.each(e, function (e, i) {
                        var r = y(t[i[4]]) && t[i[4]];
                        o[i[1]](function () {
                          var t = r && r.apply(this, arguments);
                          t && y(t.promise)
                            ? t.promise().progress(n.notify).done(n.resolve).fail(n.reject)
                            : n[i[0] + "With"](this, r ? [t] : arguments);
                        });
                      }),
                        (t = null));
                    }).promise();
                  },
                  then: function (t, n, r) {
                    var o = 0;
                    function s(t, e, n, r) {
                      return function () {
                        var a = this,
                          l = arguments,
                          c = function () {
                            var i, c;
                            if (!(t < o)) {
                              if ((i = n.apply(a, l)) === e.promise())
                                throw new TypeError("Thenable self-resolution");
                              ((c = i && ("object" == typeof i || "function" == typeof i) && i.then),
                                y(c)
                                  ? r
                                    ? c.call(i, s(o, e, F, r), s(o, e, q, r))
                                    : (o++, c.call(i, s(o, e, F, r), s(o, e, q, r), s(o, e, F, e.notifyWith)))
                                  : (n !== F && ((a = void 0), (l = [i])), (r || e.resolveWith)(a, l)));
                            }
                          },
                          u = r
                            ? c
                            : function () {
                                try {
                                  c();
                                } catch (i) {
                                  (S.Deferred.exceptionHook && S.Deferred.exceptionHook(i, u.stackTrace),
                                    t + 1 >= o && (n !== q && ((a = void 0), (l = [i])), e.rejectWith(a, l)));
                                }
                              };
                        t
                          ? u()
                          : (S.Deferred.getStackHook && (u.stackTrace = S.Deferred.getStackHook()),
                            i.setTimeout(u));
                      };
                    }
                    return S.Deferred(function (i) {
                      (e[0][3].add(s(0, i, y(r) ? r : F, i.notifyWith)),
                        e[1][3].add(s(0, i, y(t) ? t : F)),
                        e[2][3].add(s(0, i, y(n) ? n : q)));
                    }).promise();
                  },
                  promise: function (t) {
                    return null != t ? S.extend(t, r) : r;
                  },
                },
                o = {};
              return (
                S.each(e, function (t, i) {
                  var s = i[2],
                    a = i[5];
                  ((r[i[1]] = s.add),
                    a &&
                      s.add(
                        function () {
                          n = a;
                        },
                        e[3 - t][2].disable,
                        e[3 - t][3].disable,
                        e[0][2].lock,
                        e[0][3].lock,
                      ),
                    s.add(i[3].fire),
                    (o[i[0]] = function () {
                      return (o[i[0] + "With"](this === o ? void 0 : this, arguments), this);
                    }),
                    (o[i[0] + "With"] = s.fireWith));
                }),
                r.promise(o),
                t && t.call(o, o),
                o
              );
            },
            when: function (t) {
              var e = arguments.length,
                n = e,
                i = Array(n),
                r = l.call(arguments),
                o = S.Deferred(),
                s = function (t) {
                  return function (n) {
                    ((i[t] = this),
                      (r[t] = arguments.length > 1 ? l.call(arguments) : n),
                      --e || o.resolveWith(i, r));
                  };
                };
              if (
                e <= 1 &&
                (B(t, o.done(s(n)).resolve, o.reject, !e), "pending" === o.state() || y(r[n] && r[n].then))
              )
                return o.then();
              for (; n--;) B(r[n], s(n), o.reject);
              return o.promise();
            },
          }));
        var $ = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
        ((S.Deferred.exceptionHook = function (t, e) {
          i.console &&
            i.console.warn &&
            t &&
            $.test(t.name) &&
            i.console.warn("jQuery.Deferred exception: " + t.message, t.stack, e);
        }),
          (S.readyException = function (t) {
            i.setTimeout(function () {
              throw t;
            });
          }));
        var W = S.Deferred();
        function U() {
          (s.removeEventListener("DOMContentLoaded", U), i.removeEventListener("load", U), S.ready());
        }
        ((S.fn.ready = function (t) {
          return (
            W.then(t).catch(function (t) {
              S.readyException(t);
            }),
            this
          );
        }),
          S.extend({
            isReady: !1,
            readyWait: 1,
            ready: function (t) {
              (!0 === t ? --S.readyWait : S.isReady) ||
                ((S.isReady = !0), (!0 !== t && --S.readyWait > 0) || W.resolveWith(s, [S]));
            },
          }),
          (S.ready.then = W.then),
          "complete" === s.readyState || ("loading" !== s.readyState && !s.documentElement.doScroll)
            ? i.setTimeout(S.ready)
            : (s.addEventListener("DOMContentLoaded", U), i.addEventListener("load", U)));
        var X = function (t, e, n, i, r, o, s) {
            var a = 0,
              l = t.length,
              c = null == n;
            if ("object" === x(n)) for (a in ((r = !0), n)) X(t, e, a, n[a], !0, o, s);
            else if (
              void 0 !== i &&
              ((r = !0),
              y(i) || (s = !0),
              c &&
                (s
                  ? (e.call(t, i), (e = null))
                  : ((c = e),
                    (e = function (t, e, n) {
                      return c.call(S(t), n);
                    }))),
              e)
            )
              for (; a < l; a++) e(t[a], n, s ? i : i.call(t[a], a, e(t[a], n)));
            return r ? t : c ? e.call(t) : l ? e(t[0], n) : o;
          },
          V = /^-ms-/,
          Y = /-([a-z])/g;
        function G(t, e) {
          return e.toUpperCase();
        }
        function Z(t) {
          return t.replace(V, "ms-").replace(Y, G);
        }
        var Q = function (t) {
          return 1 === t.nodeType || 9 === t.nodeType || !+t.nodeType;
        };
        function K() {
          this.expando = S.expando + K.uid++;
        }
        ((K.uid = 1),
          (K.prototype = {
            cache: function (t) {
              var e = t[this.expando];
              return (
                e ||
                  ((e = {}),
                  Q(t) &&
                    (t.nodeType
                      ? (t[this.expando] = e)
                      : Object.defineProperty(t, this.expando, { value: e, configurable: !0 }))),
                e
              );
            },
            set: function (t, e, n) {
              var i,
                r = this.cache(t);
              if ("string" == typeof e) r[Z(e)] = n;
              else for (i in e) r[Z(i)] = e[i];
              return r;
            },
            get: function (t, e) {
              return void 0 === e ? this.cache(t) : t[this.expando] && t[this.expando][Z(e)];
            },
            access: function (t, e, n) {
              return void 0 === e || (e && "string" == typeof e && void 0 === n)
                ? this.get(t, e)
                : (this.set(t, e, n), void 0 !== n ? n : e);
            },
            remove: function (t, e) {
              var n,
                i = t[this.expando];
              if (void 0 !== i) {
                if (void 0 !== e) {
                  n = (e = Array.isArray(e) ? e.map(Z) : (e = Z(e)) in i ? [e] : e.match(H) || []).length;
                  for (; n--;) delete i[e[n]];
                }
                (void 0 === e || S.isEmptyObject(i)) &&
                  (t.nodeType ? (t[this.expando] = void 0) : delete t[this.expando]);
              }
            },
            hasData: function (t) {
              var e = t[this.expando];
              return void 0 !== e && !S.isEmptyObject(e);
            },
          }));
        var J = new K(),
          tt = new K(),
          et = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
          nt = /[A-Z]/g;
        function it(t, e, n) {
          var i;
          if (void 0 === n && 1 === t.nodeType)
            if (
              ((i = "data-" + e.replace(nt, "-$&").toLowerCase()), "string" == typeof (n = t.getAttribute(i)))
            ) {
              try {
                n = (function (t) {
                  return (
                    "true" === t ||
                    ("false" !== t &&
                      ("null" === t ? null : t === +t + "" ? +t : et.test(t) ? JSON.parse(t) : t))
                  );
                })(n);
              } catch (t) {}
              tt.set(t, e, n);
            } else n = void 0;
          return n;
        }
        (S.extend({
          hasData: function (t) {
            return tt.hasData(t) || J.hasData(t);
          },
          data: function (t, e, n) {
            return tt.access(t, e, n);
          },
          removeData: function (t, e) {
            tt.remove(t, e);
          },
          _data: function (t, e, n) {
            return J.access(t, e, n);
          },
          _removeData: function (t, e) {
            J.remove(t, e);
          },
        }),
          S.fn.extend({
            data: function (t, e) {
              var n,
                i,
                r,
                o = this[0],
                s = o && o.attributes;
              if (void 0 === t) {
                if (this.length && ((r = tt.get(o)), 1 === o.nodeType && !J.get(o, "hasDataAttrs"))) {
                  for (n = s.length; n--;)
                    s[n] && 0 === (i = s[n].name).indexOf("data-") && ((i = Z(i.slice(5))), it(o, i, r[i]));
                  J.set(o, "hasDataAttrs", !0);
                }
                return r;
              }
              return "object" == typeof t
                ? this.each(function () {
                    tt.set(this, t);
                  })
                : X(
                    this,
                    function (e) {
                      var n;
                      if (o && void 0 === e)
                        return void 0 !== (n = tt.get(o, t)) || void 0 !== (n = it(o, t)) ? n : void 0;
                      this.each(function () {
                        tt.set(this, t, e);
                      });
                    },
                    null,
                    e,
                    arguments.length > 1,
                    null,
                    !0,
                  );
            },
            removeData: function (t) {
              return this.each(function () {
                tt.remove(this, t);
              });
            },
          }),
          S.extend({
            queue: function (t, e, n) {
              var i;
              if (t)
                return (
                  (e = (e || "fx") + "queue"),
                  (i = J.get(t, e)),
                  n && (!i || Array.isArray(n) ? (i = J.access(t, e, S.makeArray(n))) : i.push(n)),
                  i || []
                );
            },
            dequeue: function (t, e) {
              e = e || "fx";
              var n = S.queue(t, e),
                i = n.length,
                r = n.shift(),
                o = S._queueHooks(t, e);
              ("inprogress" === r && ((r = n.shift()), i--),
                r &&
                  ("fx" === e && n.unshift("inprogress"),
                  delete o.stop,
                  r.call(
                    t,
                    function () {
                      S.dequeue(t, e);
                    },
                    o,
                  )),
                !i && o && o.empty.fire());
            },
            _queueHooks: function (t, e) {
              var n = e + "queueHooks";
              return (
                J.get(t, n) ||
                J.access(t, n, {
                  empty: S.Callbacks("once memory").add(function () {
                    J.remove(t, [e + "queue", n]);
                  }),
                })
              );
            },
          }),
          S.fn.extend({
            queue: function (t, e) {
              var n = 2;
              return (
                "string" != typeof t && ((e = t), (t = "fx"), n--),
                arguments.length < n
                  ? S.queue(this[0], t)
                  : void 0 === e
                    ? this
                    : this.each(function () {
                        var n = S.queue(this, t, e);
                        (S._queueHooks(this, t), "fx" === t && "inprogress" !== n[0] && S.dequeue(this, t));
                      })
              );
            },
            dequeue: function (t) {
              return this.each(function () {
                S.dequeue(this, t);
              });
            },
            clearQueue: function (t) {
              return this.queue(t || "fx", []);
            },
            promise: function (t, e) {
              var n,
                i = 1,
                r = S.Deferred(),
                o = this,
                s = this.length,
                a = function () {
                  --i || r.resolveWith(o, [o]);
                };
              for ("string" != typeof t && ((e = t), (t = void 0)), t = t || "fx"; s--;)
                (n = J.get(o[s], t + "queueHooks")) && n.empty && (i++, n.empty.add(a));
              return (a(), r.promise(e));
            },
          }));
        var rt = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,
          ot = new RegExp("^(?:([+-])=|)(" + rt + ")([a-z%]*)$", "i"),
          st = ["Top", "Right", "Bottom", "Left"],
          at = s.documentElement,
          lt = function (t) {
            return S.contains(t.ownerDocument, t);
          },
          ct = { composed: !0 };
        at.getRootNode &&
          (lt = function (t) {
            return S.contains(t.ownerDocument, t) || t.getRootNode(ct) === t.ownerDocument;
          });
        var ut = function (t, e) {
            return (
              "none" === (t = e || t).style.display ||
              ("" === t.style.display && lt(t) && "none" === S.css(t, "display"))
            );
          },
          ht = function (t, e, n, i) {
            var r,
              o,
              s = {};
            for (o in e) ((s[o] = t.style[o]), (t.style[o] = e[o]));
            for (o in ((r = n.apply(t, i || [])), e)) t.style[o] = s[o];
            return r;
          };
        function pt(t, e, n, i) {
          var r,
            o,
            s = 20,
            a = i
              ? function () {
                  return i.cur();
                }
              : function () {
                  return S.css(t, e, "");
                },
            l = a(),
            c = (n && n[3]) || (S.cssNumber[e] ? "" : "px"),
            u = t.nodeType && (S.cssNumber[e] || ("px" !== c && +l)) && ot.exec(S.css(t, e));
          if (u && u[3] !== c) {
            for (l /= 2, c = c || u[3], u = +l || 1; s--;)
              (S.style(t, e, u + c), (1 - o) * (1 - (o = a() / l || 0.5)) <= 0 && (s = 0), (u /= o));
            ((u *= 2), S.style(t, e, u + c), (n = n || []));
          }
          return (
            n &&
              ((u = +u || +l || 0),
              (r = n[1] ? u + (n[1] + 1) * n[2] : +n[2]),
              i && ((i.unit = c), (i.start = u), (i.end = r))),
            r
          );
        }
        var ft = {};
        function dt(t) {
          var e,
            n = t.ownerDocument,
            i = t.nodeName,
            r = ft[i];
          return (
            r ||
            ((e = n.body.appendChild(n.createElement(i))),
            (r = S.css(e, "display")),
            e.parentNode.removeChild(e),
            "none" === r && (r = "block"),
            (ft[i] = r),
            r)
          );
        }
        function gt(t, e) {
          for (var n, i, r = [], o = 0, s = t.length; o < s; o++)
            (i = t[o]).style &&
              ((n = i.style.display),
              e
                ? ("none" === n && ((r[o] = J.get(i, "display") || null), r[o] || (i.style.display = "")),
                  "" === i.style.display && ut(i) && (r[o] = dt(i)))
                : "none" !== n && ((r[o] = "none"), J.set(i, "display", n)));
          for (o = 0; o < s; o++) null != r[o] && (t[o].style.display = r[o]);
          return t;
        }
        S.fn.extend({
          show: function () {
            return gt(this, !0);
          },
          hide: function () {
            return gt(this);
          },
          toggle: function (t) {
            return "boolean" == typeof t
              ? t
                ? this.show()
                : this.hide()
              : this.each(function () {
                  ut(this) ? S(this).show() : S(this).hide();
                });
          },
        });
        var mt = /^(?:checkbox|radio)$/i,
          vt = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i,
          yt = /^$|^module$|\/(?:java|ecma)script/i,
          wt = {
            option: [1, "<select multiple='multiple'>", "</select>"],
            thead: [1, "<table>", "</table>"],
            col: [2, "<table><colgroup>", "</colgroup></table>"],
            tr: [2, "<table><tbody>", "</tbody></table>"],
            td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
            _default: [0, "", ""],
          };
        function _t(t, e) {
          var n;
          return (
            (n =
              void 0 !== t.getElementsByTagName
                ? t.getElementsByTagName(e || "*")
                : void 0 !== t.querySelectorAll
                  ? t.querySelectorAll(e || "*")
                  : []),
            void 0 === e || (e && M(t, e)) ? S.merge([t], n) : n
          );
        }
        function bt(t, e) {
          for (var n = 0, i = t.length; n < i; n++)
            J.set(t[n], "globalEval", !e || J.get(e[n], "globalEval"));
        }
        ((wt.optgroup = wt.option),
          (wt.tbody = wt.tfoot = wt.colgroup = wt.caption = wt.thead),
          (wt.th = wt.td));
        var xt,
          Tt,
          St = /<|&#?\w+;/;
        function Et(t, e, n, i, r) {
          for (var o, s, a, l, c, u, h = e.createDocumentFragment(), p = [], f = 0, d = t.length; f < d; f++)
            if ((o = t[f]) || 0 === o)
              if ("object" === x(o)) S.merge(p, o.nodeType ? [o] : o);
              else if (St.test(o)) {
                for (
                  s = s || h.appendChild(e.createElement("div")),
                    a = (vt.exec(o) || ["", ""])[1].toLowerCase(),
                    l = wt[a] || wt._default,
                    s.innerHTML = l[1] + S.htmlPrefilter(o) + l[2],
                    u = l[0];
                  u--;
                )
                  s = s.lastChild;
                (S.merge(p, s.childNodes), ((s = h.firstChild).textContent = ""));
              } else p.push(e.createTextNode(o));
          for (h.textContent = "", f = 0; (o = p[f++]);)
            if (i && S.inArray(o, i) > -1) r && r.push(o);
            else if (((c = lt(o)), (s = _t(h.appendChild(o), "script")), c && bt(s), n))
              for (u = 0; (o = s[u++]);) yt.test(o.type || "") && n.push(o);
          return h;
        }
        ((xt = s.createDocumentFragment().appendChild(s.createElement("div"))),
          (Tt = s.createElement("input")).setAttribute("type", "radio"),
          Tt.setAttribute("checked", "checked"),
          Tt.setAttribute("name", "t"),
          xt.appendChild(Tt),
          (v.checkClone = xt.cloneNode(!0).cloneNode(!0).lastChild.checked),
          (xt.innerHTML = "<textarea>x</textarea>"),
          (v.noCloneChecked = !!xt.cloneNode(!0).lastChild.defaultValue));
        var Ct = /^key/,
          kt = /^(?:mouse|pointer|contextmenu|drag|drop)|click/,
          Ot = /^([^.]*)(?:\.(.+)|)/;
        function At() {
          return !0;
        }
        function Pt() {
          return !1;
        }
        function Mt(t, e) {
          return (
            (t ===
              (function () {
                try {
                  return s.activeElement;
                } catch (t) {}
              })()) ==
            ("focus" === e)
          );
        }
        function Dt(t, e, n, i, r, o) {
          var s, a;
          if ("object" == typeof e) {
            for (a in ("string" != typeof n && ((i = i || n), (n = void 0)), e)) Dt(t, a, n, i, e[a], o);
            return t;
          }
          if (
            (null == i && null == r
              ? ((r = n), (i = n = void 0))
              : null == r &&
                ("string" == typeof n ? ((r = i), (i = void 0)) : ((r = i), (i = n), (n = void 0))),
            !1 === r)
          )
            r = Pt;
          else if (!r) return t;
          return (
            1 === o &&
              ((s = r),
              (r = function (t) {
                return (S().off(t), s.apply(this, arguments));
              }),
              (r.guid = s.guid || (s.guid = S.guid++))),
            t.each(function () {
              S.event.add(this, e, r, i, n);
            })
          );
        }
        function zt(t, e, n) {
          n
            ? (J.set(t, e, !1),
              S.event.add(t, e, {
                namespace: !1,
                handler: function (t) {
                  var i,
                    r,
                    o = J.get(this, e);
                  if (1 & t.isTrigger && this[e]) {
                    if (o.length) (S.event.special[e] || {}).delegateType && t.stopPropagation();
                    else if (
                      ((o = l.call(arguments)),
                      J.set(this, e, o),
                      (i = n(this, e)),
                      this[e](),
                      o !== (r = J.get(this, e)) || i ? J.set(this, e, !1) : (r = {}),
                      o !== r)
                    )
                      return (t.stopImmediatePropagation(), t.preventDefault(), r.value);
                  } else
                    o.length &&
                      (J.set(this, e, {
                        value: S.event.trigger(S.extend(o[0], S.Event.prototype), o.slice(1), this),
                      }),
                      t.stopImmediatePropagation());
                },
              }))
            : void 0 === J.get(t, e) && S.event.add(t, e, At);
        }
        ((S.event = {
          global: {},
          add: function (t, e, n, i, r) {
            var o,
              s,
              a,
              l,
              c,
              u,
              h,
              p,
              f,
              d,
              g,
              m = J.get(t);
            if (m)
              for (
                n.handler && ((n = (o = n).handler), (r = o.selector)),
                  r && S.find.matchesSelector(at, r),
                  n.guid || (n.guid = S.guid++),
                  (l = m.events) || (l = m.events = {}),
                  (s = m.handle) ||
                    (s = m.handle =
                      function (e) {
                        return void 0 !== S && S.event.triggered !== e.type
                          ? S.event.dispatch.apply(t, arguments)
                          : void 0;
                      }),
                  c = (e = (e || "").match(H) || [""]).length;
                c--;
              )
                ((f = g = (a = Ot.exec(e[c]) || [])[1]),
                  (d = (a[2] || "").split(".").sort()),
                  f &&
                    ((h = S.event.special[f] || {}),
                    (f = (r ? h.delegateType : h.bindType) || f),
                    (h = S.event.special[f] || {}),
                    (u = S.extend(
                      {
                        type: f,
                        origType: g,
                        data: i,
                        handler: n,
                        guid: n.guid,
                        selector: r,
                        needsContext: r && S.expr.match.needsContext.test(r),
                        namespace: d.join("."),
                      },
                      o,
                    )),
                    (p = l[f]) ||
                      (((p = l[f] = []).delegateCount = 0),
                      (h.setup && !1 !== h.setup.call(t, i, d, s)) ||
                        (t.addEventListener && t.addEventListener(f, s))),
                    h.add && (h.add.call(t, u), u.handler.guid || (u.handler.guid = n.guid)),
                    r ? p.splice(p.delegateCount++, 0, u) : p.push(u),
                    (S.event.global[f] = !0)));
          },
          remove: function (t, e, n, i, r) {
            var o,
              s,
              a,
              l,
              c,
              u,
              h,
              p,
              f,
              d,
              g,
              m = J.hasData(t) && J.get(t);
            if (m && (l = m.events)) {
              for (c = (e = (e || "").match(H) || [""]).length; c--;)
                if (((f = g = (a = Ot.exec(e[c]) || [])[1]), (d = (a[2] || "").split(".").sort()), f)) {
                  for (
                    h = S.event.special[f] || {},
                      p = l[(f = (i ? h.delegateType : h.bindType) || f)] || [],
                      a = a[2] && new RegExp("(^|\\.)" + d.join("\\.(?:.*\\.|)") + "(\\.|$)"),
                      s = o = p.length;
                    o--;
                  )
                    ((u = p[o]),
                      (!r && g !== u.origType) ||
                        (n && n.guid !== u.guid) ||
                        (a && !a.test(u.namespace)) ||
                        (i && i !== u.selector && ("**" !== i || !u.selector)) ||
                        (p.splice(o, 1), u.selector && p.delegateCount--, h.remove && h.remove.call(t, u)));
                  s &&
                    !p.length &&
                    ((h.teardown && !1 !== h.teardown.call(t, d, m.handle)) || S.removeEvent(t, f, m.handle),
                    delete l[f]);
                } else for (f in l) S.event.remove(t, f + e[c], n, i, !0);
              S.isEmptyObject(l) && J.remove(t, "handle events");
            }
          },
          dispatch: function (t) {
            var e,
              n,
              i,
              r,
              o,
              s,
              a = S.event.fix(t),
              l = new Array(arguments.length),
              c = (J.get(this, "events") || {})[a.type] || [],
              u = S.event.special[a.type] || {};
            for (l[0] = a, e = 1; e < arguments.length; e++) l[e] = arguments[e];
            if (((a.delegateTarget = this), !u.preDispatch || !1 !== u.preDispatch.call(this, a))) {
              for (s = S.event.handlers.call(this, a, c), e = 0; (r = s[e++]) && !a.isPropagationStopped();)
                for (
                  a.currentTarget = r.elem, n = 0;
                  (o = r.handlers[n++]) && !a.isImmediatePropagationStopped();
                )
                  (a.rnamespace && !1 !== o.namespace && !a.rnamespace.test(o.namespace)) ||
                    ((a.handleObj = o),
                    (a.data = o.data),
                    void 0 !==
                      (i = ((S.event.special[o.origType] || {}).handle || o.handler).apply(r.elem, l)) &&
                      !1 === (a.result = i) &&
                      (a.preventDefault(), a.stopPropagation()));
              return (u.postDispatch && u.postDispatch.call(this, a), a.result);
            }
          },
          handlers: function (t, e) {
            var n,
              i,
              r,
              o,
              s,
              a = [],
              l = e.delegateCount,
              c = t.target;
            if (l && c.nodeType && !("click" === t.type && t.button >= 1))
              for (; c !== this; c = c.parentNode || this)
                if (1 === c.nodeType && ("click" !== t.type || !0 !== c.disabled)) {
                  for (o = [], s = {}, n = 0; n < l; n++)
                    (void 0 === s[(r = (i = e[n]).selector + " ")] &&
                      (s[r] = i.needsContext ? S(r, this).index(c) > -1 : S.find(r, this, null, [c]).length),
                      s[r] && o.push(i));
                  o.length && a.push({ elem: c, handlers: o });
                }
            return ((c = this), l < e.length && a.push({ elem: c, handlers: e.slice(l) }), a);
          },
          addProp: function (t, e) {
            Object.defineProperty(S.Event.prototype, t, {
              enumerable: !0,
              configurable: !0,
              get: y(e)
                ? function () {
                    if (this.originalEvent) return e(this.originalEvent);
                  }
                : function () {
                    if (this.originalEvent) return this.originalEvent[t];
                  },
              set: function (e) {
                Object.defineProperty(this, t, { enumerable: !0, configurable: !0, writable: !0, value: e });
              },
            });
          },
          fix: function (t) {
            return t[S.expando] ? t : new S.Event(t);
          },
          special: {
            load: { noBubble: !0 },
            click: {
              setup: function (t) {
                var e = this || t;
                return (mt.test(e.type) && e.click && M(e, "input") && zt(e, "click", At), !1);
              },
              trigger: function (t) {
                var e = this || t;
                return (mt.test(e.type) && e.click && M(e, "input") && zt(e, "click"), !0);
              },
              _default: function (t) {
                var e = t.target;
                return (mt.test(e.type) && e.click && M(e, "input") && J.get(e, "click")) || M(e, "a");
              },
            },
            beforeunload: {
              postDispatch: function (t) {
                void 0 !== t.result && t.originalEvent && (t.originalEvent.returnValue = t.result);
              },
            },
          },
        }),
          (S.removeEvent = function (t, e, n) {
            t.removeEventListener && t.removeEventListener(e, n);
          }),
          (S.Event = function (t, e) {
            if (!(this instanceof S.Event)) return new S.Event(t, e);
            (t && t.type
              ? ((this.originalEvent = t),
                (this.type = t.type),
                (this.isDefaultPrevented =
                  t.defaultPrevented || (void 0 === t.defaultPrevented && !1 === t.returnValue) ? At : Pt),
                (this.target = t.target && 3 === t.target.nodeType ? t.target.parentNode : t.target),
                (this.currentTarget = t.currentTarget),
                (this.relatedTarget = t.relatedTarget))
              : (this.type = t),
              e && S.extend(this, e),
              (this.timeStamp = (t && t.timeStamp) || Date.now()),
              (this[S.expando] = !0));
          }),
          (S.Event.prototype = {
            constructor: S.Event,
            isDefaultPrevented: Pt,
            isPropagationStopped: Pt,
            isImmediatePropagationStopped: Pt,
            isSimulated: !1,
            preventDefault: function () {
              var t = this.originalEvent;
              ((this.isDefaultPrevented = At), t && !this.isSimulated && t.preventDefault());
            },
            stopPropagation: function () {
              var t = this.originalEvent;
              ((this.isPropagationStopped = At), t && !this.isSimulated && t.stopPropagation());
            },
            stopImmediatePropagation: function () {
              var t = this.originalEvent;
              ((this.isImmediatePropagationStopped = At),
                t && !this.isSimulated && t.stopImmediatePropagation(),
                this.stopPropagation());
            },
          }),
          S.each(
            {
              altKey: !0,
              bubbles: !0,
              cancelable: !0,
              changedTouches: !0,
              ctrlKey: !0,
              detail: !0,
              eventPhase: !0,
              metaKey: !0,
              pageX: !0,
              pageY: !0,
              shiftKey: !0,
              view: !0,
              char: !0,
              code: !0,
              charCode: !0,
              key: !0,
              keyCode: !0,
              button: !0,
              buttons: !0,
              clientX: !0,
              clientY: !0,
              offsetX: !0,
              offsetY: !0,
              pointerId: !0,
              pointerType: !0,
              screenX: !0,
              screenY: !0,
              targetTouches: !0,
              toElement: !0,
              touches: !0,
              which: function (t) {
                var e = t.button;
                return null == t.which && Ct.test(t.type)
                  ? null != t.charCode
                    ? t.charCode
                    : t.keyCode
                  : !t.which && void 0 !== e && kt.test(t.type)
                    ? 1 & e
                      ? 1
                      : 2 & e
                        ? 3
                        : 4 & e
                          ? 2
                          : 0
                    : t.which;
              },
            },
            S.event.addProp,
          ),
          S.each({ focus: "focusin", blur: "focusout" }, function (t, e) {
            S.event.special[t] = {
              setup: function () {
                return (zt(this, t, Mt), !1);
              },
              trigger: function () {
                return (zt(this, t), !0);
              },
              delegateType: e,
            };
          }),
          S.each(
            {
              mouseenter: "mouseover",
              mouseleave: "mouseout",
              pointerenter: "pointerover",
              pointerleave: "pointerout",
            },
            function (t, e) {
              S.event.special[t] = {
                delegateType: e,
                bindType: e,
                handle: function (t) {
                  var n,
                    i = t.relatedTarget,
                    r = t.handleObj;
                  return (
                    (i && (i === this || S.contains(this, i))) ||
                      ((t.type = r.origType), (n = r.handler.apply(this, arguments)), (t.type = e)),
                    n
                  );
                },
              };
            },
          ),
          S.fn.extend({
            on: function (t, e, n, i) {
              return Dt(this, t, e, n, i);
            },
            one: function (t, e, n, i) {
              return Dt(this, t, e, n, i, 1);
            },
            off: function (t, e, n) {
              var i, r;
              if (t && t.preventDefault && t.handleObj)
                return (
                  (i = t.handleObj),
                  S(t.delegateTarget).off(
                    i.namespace ? i.origType + "." + i.namespace : i.origType,
                    i.selector,
                    i.handler,
                  ),
                  this
                );
              if ("object" == typeof t) {
                for (r in t) this.off(r, e, t[r]);
                return this;
              }
              return (
                (!1 !== e && "function" != typeof e) || ((n = e), (e = void 0)),
                !1 === n && (n = Pt),
                this.each(function () {
                  S.event.remove(this, t, n, e);
                })
              );
            },
          }));
        var jt =
            /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi,
          Rt = /<script|<style|<link/i,
          It = /checked\s*(?:[^=]|=\s*.checked.)/i,
          Lt = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;
        function Nt(t, e) {
          return (
            (M(t, "table") && M(11 !== e.nodeType ? e : e.firstChild, "tr") && S(t).children("tbody")[0]) || t
          );
        }
        function Ht(t) {
          return ((t.type = (null !== t.getAttribute("type")) + "/" + t.type), t);
        }
        function Ft(t) {
          return (
            "true/" === (t.type || "").slice(0, 5) ? (t.type = t.type.slice(5)) : t.removeAttribute("type"),
            t
          );
        }
        function qt(t, e) {
          var n, i, r, o, s, a, l, c;
          if (1 === e.nodeType) {
            if (J.hasData(t) && ((o = J.access(t)), (s = J.set(e, o)), (c = o.events)))
              for (r in (delete s.handle, (s.events = {}), c))
                for (n = 0, i = c[r].length; n < i; n++) S.event.add(e, r, c[r][n]);
            tt.hasData(t) && ((a = tt.access(t)), (l = S.extend({}, a)), tt.set(e, l));
          }
        }
        function Bt(t, e) {
          var n = e.nodeName.toLowerCase();
          "input" === n && mt.test(t.type)
            ? (e.checked = t.checked)
            : ("input" !== n && "textarea" !== n) || (e.defaultValue = t.defaultValue);
        }
        function $t(t, e, n, i) {
          e = c.apply([], e);
          var r,
            o,
            s,
            a,
            l,
            u,
            h = 0,
            p = t.length,
            f = p - 1,
            d = e[0],
            g = y(d);
          if (g || (p > 1 && "string" == typeof d && !v.checkClone && It.test(d)))
            return t.each(function (r) {
              var o = t.eq(r);
              (g && (e[0] = d.call(this, r, o.html())), $t(o, e, n, i));
            });
          if (
            p &&
            ((o = (r = Et(e, t[0].ownerDocument, !1, t, i)).firstChild),
            1 === r.childNodes.length && (r = o),
            o || i)
          ) {
            for (a = (s = S.map(_t(r, "script"), Ht)).length; h < p; h++)
              ((l = r),
                h !== f && ((l = S.clone(l, !0, !0)), a && S.merge(s, _t(l, "script"))),
                n.call(t[h], l, h));
            if (a)
              for (u = s[s.length - 1].ownerDocument, S.map(s, Ft), h = 0; h < a; h++)
                ((l = s[h]),
                  yt.test(l.type || "") &&
                    !J.access(l, "globalEval") &&
                    S.contains(u, l) &&
                    (l.src && "module" !== (l.type || "").toLowerCase()
                      ? S._evalUrl &&
                        !l.noModule &&
                        S._evalUrl(l.src, { nonce: l.nonce || l.getAttribute("nonce") })
                      : b(l.textContent.replace(Lt, ""), l, u)));
          }
          return t;
        }
        function Wt(t, e, n) {
          for (var i, r = e ? S.filter(e, t) : t, o = 0; null != (i = r[o]); o++)
            (n || 1 !== i.nodeType || S.cleanData(_t(i)),
              i.parentNode && (n && lt(i) && bt(_t(i, "script")), i.parentNode.removeChild(i)));
          return t;
        }
        (S.extend({
          htmlPrefilter: function (t) {
            return t.replace(jt, "<$1></$2>");
          },
          clone: function (t, e, n) {
            var i,
              r,
              o,
              s,
              a = t.cloneNode(!0),
              l = lt(t);
            if (!(v.noCloneChecked || (1 !== t.nodeType && 11 !== t.nodeType) || S.isXMLDoc(t)))
              for (s = _t(a), i = 0, r = (o = _t(t)).length; i < r; i++) Bt(o[i], s[i]);
            if (e)
              if (n) for (o = o || _t(t), s = s || _t(a), i = 0, r = o.length; i < r; i++) qt(o[i], s[i]);
              else qt(t, a);
            return ((s = _t(a, "script")).length > 0 && bt(s, !l && _t(t, "script")), a);
          },
          cleanData: function (t) {
            for (var e, n, i, r = S.event.special, o = 0; void 0 !== (n = t[o]); o++)
              if (Q(n)) {
                if ((e = n[J.expando])) {
                  if (e.events)
                    for (i in e.events) r[i] ? S.event.remove(n, i) : S.removeEvent(n, i, e.handle);
                  n[J.expando] = void 0;
                }
                n[tt.expando] && (n[tt.expando] = void 0);
              }
          },
        }),
          S.fn.extend({
            detach: function (t) {
              return Wt(this, t, !0);
            },
            remove: function (t) {
              return Wt(this, t);
            },
            text: function (t) {
              return X(
                this,
                function (t) {
                  return void 0 === t
                    ? S.text(this)
                    : this.empty().each(function () {
                        (1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType) ||
                          (this.textContent = t);
                      });
                },
                null,
                t,
                arguments.length,
              );
            },
            append: function () {
              return $t(this, arguments, function (t) {
                (1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType) ||
                  Nt(this, t).appendChild(t);
              });
            },
            prepend: function () {
              return $t(this, arguments, function (t) {
                if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) {
                  var e = Nt(this, t);
                  e.insertBefore(t, e.firstChild);
                }
              });
            },
            before: function () {
              return $t(this, arguments, function (t) {
                this.parentNode && this.parentNode.insertBefore(t, this);
              });
            },
            after: function () {
              return $t(this, arguments, function (t) {
                this.parentNode && this.parentNode.insertBefore(t, this.nextSibling);
              });
            },
            empty: function () {
              for (var t, e = 0; null != (t = this[e]); e++)
                1 === t.nodeType && (S.cleanData(_t(t, !1)), (t.textContent = ""));
              return this;
            },
            clone: function (t, e) {
              return (
                (t = t ?? !1),
                (e = e ?? t),
                this.map(function () {
                  return S.clone(this, t, e);
                })
              );
            },
            html: function (t) {
              return X(
                this,
                function (t) {
                  var e = this[0] || {},
                    n = 0,
                    i = this.length;
                  if (void 0 === t && 1 === e.nodeType) return e.innerHTML;
                  if ("string" == typeof t && !Rt.test(t) && !wt[(vt.exec(t) || ["", ""])[1].toLowerCase()]) {
                    t = S.htmlPrefilter(t);
                    try {
                      for (; n < i; n++)
                        1 === (e = this[n] || {}).nodeType && (S.cleanData(_t(e, !1)), (e.innerHTML = t));
                      e = 0;
                    } catch (t) {}
                  }
                  e && this.empty().append(t);
                },
                null,
                t,
                arguments.length,
              );
            },
            replaceWith: function () {
              var t = [];
              return $t(
                this,
                arguments,
                function (e) {
                  var n = this.parentNode;
                  S.inArray(this, t) < 0 && (S.cleanData(_t(this)), n && n.replaceChild(e, this));
                },
                t,
              );
            },
          }),
          S.each(
            {
              appendTo: "append",
              prependTo: "prepend",
              insertBefore: "before",
              insertAfter: "after",
              replaceAll: "replaceWith",
            },
            function (t, e) {
              S.fn[t] = function (t) {
                for (var n, i = [], r = S(t), o = r.length - 1, s = 0; s <= o; s++)
                  ((n = s === o ? this : this.clone(!0)), S(r[s])[e](n), u.apply(i, n.get()));
                return this.pushStack(i);
              };
            },
          ));
        var Ut = new RegExp("^(" + rt + ")(?!px)[a-z%]+$", "i"),
          Xt = function (t) {
            var e = t.ownerDocument.defaultView;
            return ((e && e.opener) || (e = i), e.getComputedStyle(t));
          },
          Vt = new RegExp(st.join("|"), "i");
        function Yt(t, e, n) {
          var i,
            r,
            o,
            s,
            a = t.style;
          return (
            (n = n || Xt(t)) &&
              ("" !== (s = n.getPropertyValue(e) || n[e]) || lt(t) || (s = S.style(t, e)),
              !v.pixelBoxStyles() &&
                Ut.test(s) &&
                Vt.test(e) &&
                ((i = a.width),
                (r = a.minWidth),
                (o = a.maxWidth),
                (a.minWidth = a.maxWidth = a.width = s),
                (s = n.width),
                (a.width = i),
                (a.minWidth = r),
                (a.maxWidth = o))),
            void 0 !== s ? s + "" : s
          );
        }
        function Gt(t, e) {
          return {
            get: function () {
              if (!t()) return (this.get = e).apply(this, arguments);
              delete this.get;
            },
          };
        }
        !(function () {
          function t() {
            if (u) {
              ((c.style.cssText =
                "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0"),
                (u.style.cssText =
                  "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%"),
                at.appendChild(c).appendChild(u));
              var t = i.getComputedStyle(u);
              ((n = "1%" !== t.top),
                (l = 12 === e(t.marginLeft)),
                (u.style.right = "60%"),
                (a = 36 === e(t.right)),
                (r = 36 === e(t.width)),
                (u.style.position = "absolute"),
                (o = 12 === e(u.offsetWidth / 3)),
                at.removeChild(c),
                (u = null));
            }
          }
          function e(t) {
            return Math.round(parseFloat(t));
          }
          var n,
            r,
            o,
            a,
            l,
            c = s.createElement("div"),
            u = s.createElement("div");
          u.style &&
            ((u.style.backgroundClip = "content-box"),
            (u.cloneNode(!0).style.backgroundClip = ""),
            (v.clearCloneStyle = "content-box" === u.style.backgroundClip),
            S.extend(v, {
              boxSizingReliable: function () {
                return (t(), r);
              },
              pixelBoxStyles: function () {
                return (t(), a);
              },
              pixelPosition: function () {
                return (t(), n);
              },
              reliableMarginLeft: function () {
                return (t(), l);
              },
              scrollboxSize: function () {
                return (t(), o);
              },
            }));
        })();
        var Zt = ["Webkit", "Moz", "ms"],
          Qt = s.createElement("div").style,
          Kt = {};
        function Jt(t) {
          return (
            S.cssProps[t] ||
            Kt[t] ||
            (t in Qt
              ? t
              : (Kt[t] =
                  (function (t) {
                    for (var e = t[0].toUpperCase() + t.slice(1), n = Zt.length; n--;)
                      if ((t = Zt[n] + e) in Qt) return t;
                  })(t) || t))
          );
        }
        var te = /^(none|table(?!-c[ea]).+)/,
          ee = /^--/,
          ne = { position: "absolute", visibility: "hidden", display: "block" },
          ie = { letterSpacing: "0", fontWeight: "400" };
        function re(t, e, n) {
          var i = ot.exec(e);
          return i ? Math.max(0, i[2] - (n || 0)) + (i[3] || "px") : e;
        }
        function oe(t, e, n, i, r, o) {
          var s = "width" === e ? 1 : 0,
            a = 0,
            l = 0;
          if (n === (i ? "border" : "content")) return 0;
          for (; s < 4; s += 2)
            ("margin" === n && (l += S.css(t, n + st[s], !0, r)),
              i
                ? ("content" === n && (l -= S.css(t, "padding" + st[s], !0, r)),
                  "margin" !== n && (l -= S.css(t, "border" + st[s] + "Width", !0, r)))
                : ((l += S.css(t, "padding" + st[s], !0, r)),
                  "padding" !== n
                    ? (l += S.css(t, "border" + st[s] + "Width", !0, r))
                    : (a += S.css(t, "border" + st[s] + "Width", !0, r))));
          return (
            !i &&
              o >= 0 &&
              (l +=
                Math.max(0, Math.ceil(t["offset" + e[0].toUpperCase() + e.slice(1)] - o - l - a - 0.5)) || 0),
            l
          );
        }
        function se(t, e, n) {
          var i = Xt(t),
            r = (!v.boxSizingReliable() || n) && "border-box" === S.css(t, "boxSizing", !1, i),
            o = r,
            s = Yt(t, e, i),
            a = "offset" + e[0].toUpperCase() + e.slice(1);
          if (Ut.test(s)) {
            if (!n) return s;
            s = "auto";
          }
          return (
            ((!v.boxSizingReliable() && r) ||
              "auto" === s ||
              (!parseFloat(s) && "inline" === S.css(t, "display", !1, i))) &&
              t.getClientRects().length &&
              ((r = "border-box" === S.css(t, "boxSizing", !1, i)), (o = a in t) && (s = t[a])),
            (s = parseFloat(s) || 0) + oe(t, e, n || (r ? "border" : "content"), o, i, s) + "px"
          );
        }
        function ae(t, e, n, i, r) {
          return new ae.prototype.init(t, e, n, i, r);
        }
        (S.extend({
          cssHooks: {
            opacity: {
              get: function (t, e) {
                if (e) {
                  var n = Yt(t, "opacity");
                  return "" === n ? "1" : n;
                }
              },
            },
          },
          cssNumber: {
            animationIterationCount: !0,
            columnCount: !0,
            fillOpacity: !0,
            flexGrow: !0,
            flexShrink: !0,
            fontWeight: !0,
            gridArea: !0,
            gridColumn: !0,
            gridColumnEnd: !0,
            gridColumnStart: !0,
            gridRow: !0,
            gridRowEnd: !0,
            gridRowStart: !0,
            lineHeight: !0,
            opacity: !0,
            order: !0,
            orphans: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0,
          },
          cssProps: {},
          style: function (t, e, n, i) {
            if (t && 3 !== t.nodeType && 8 !== t.nodeType && t.style) {
              var r,
                o,
                s,
                a = Z(e),
                l = ee.test(e),
                c = t.style;
              if ((l || (e = Jt(a)), (s = S.cssHooks[e] || S.cssHooks[a]), void 0 === n))
                return s && "get" in s && void 0 !== (r = s.get(t, !1, i)) ? r : c[e];
              ("string" == (o = typeof n) && (r = ot.exec(n)) && r[1] && ((n = pt(t, e, r)), (o = "number")),
                null != n &&
                  n == n &&
                  ("number" !== o || l || (n += (r && r[3]) || (S.cssNumber[a] ? "" : "px")),
                  v.clearCloneStyle || "" !== n || 0 !== e.indexOf("background") || (c[e] = "inherit"),
                  (s && "set" in s && void 0 === (n = s.set(t, n, i))) ||
                    (l ? c.setProperty(e, n) : (c[e] = n))));
            }
          },
          css: function (t, e, n, i) {
            var r,
              o,
              s,
              a = Z(e);
            return (
              ee.test(e) || (e = Jt(a)),
              (s = S.cssHooks[e] || S.cssHooks[a]) && "get" in s && (r = s.get(t, !0, n)),
              void 0 === r && (r = Yt(t, e, i)),
              "normal" === r && e in ie && (r = ie[e]),
              "" === n || n ? ((o = parseFloat(r)), !0 === n || isFinite(o) ? o || 0 : r) : r
            );
          },
        }),
          S.each(["height", "width"], function (t, e) {
            S.cssHooks[e] = {
              get: function (t, n, i) {
                if (n)
                  return !te.test(S.css(t, "display")) ||
                    (t.getClientRects().length && t.getBoundingClientRect().width)
                    ? se(t, e, i)
                    : ht(t, ne, function () {
                        return se(t, e, i);
                      });
              },
              set: function (t, n, i) {
                var r,
                  o = Xt(t),
                  s = !v.scrollboxSize() && "absolute" === o.position,
                  a = (s || i) && "border-box" === S.css(t, "boxSizing", !1, o),
                  l = i ? oe(t, e, i, a, o) : 0;
                return (
                  a &&
                    s &&
                    (l -= Math.ceil(
                      t["offset" + e[0].toUpperCase() + e.slice(1)] -
                        parseFloat(o[e]) -
                        oe(t, e, "border", !1, o) -
                        0.5,
                    )),
                  l && (r = ot.exec(n)) && "px" !== (r[3] || "px") && ((t.style[e] = n), (n = S.css(t, e))),
                  re(0, n, l)
                );
              },
            };
          }),
          (S.cssHooks.marginLeft = Gt(v.reliableMarginLeft, function (t, e) {
            if (e)
              return (
                (parseFloat(Yt(t, "marginLeft")) ||
                  t.getBoundingClientRect().left -
                    ht(t, { marginLeft: 0 }, function () {
                      return t.getBoundingClientRect().left;
                    })) + "px"
              );
          })),
          S.each({ margin: "", padding: "", border: "Width" }, function (t, e) {
            ((S.cssHooks[t + e] = {
              expand: function (n) {
                for (var i = 0, r = {}, o = "string" == typeof n ? n.split(" ") : [n]; i < 4; i++)
                  r[t + st[i] + e] = o[i] || o[i - 2] || o[0];
                return r;
              },
            }),
              "margin" !== t && (S.cssHooks[t + e].set = re));
          }),
          S.fn.extend({
            css: function (t, e) {
              return X(
                this,
                function (t, e, n) {
                  var i,
                    r,
                    o = {},
                    s = 0;
                  if (Array.isArray(e)) {
                    for (i = Xt(t), r = e.length; s < r; s++) o[e[s]] = S.css(t, e[s], !1, i);
                    return o;
                  }
                  return void 0 !== n ? S.style(t, e, n) : S.css(t, e);
                },
                t,
                e,
                arguments.length > 1,
              );
            },
          }),
          (S.Tween = ae),
          (ae.prototype = {
            constructor: ae,
            init: function (t, e, n, i, r, o) {
              ((this.elem = t),
                (this.prop = n),
                (this.easing = r || S.easing._default),
                (this.options = e),
                (this.start = this.now = this.cur()),
                (this.end = i),
                (this.unit = o || (S.cssNumber[n] ? "" : "px")));
            },
            cur: function () {
              var t = ae.propHooks[this.prop];
              return t && t.get ? t.get(this) : ae.propHooks._default.get(this);
            },
            run: function (t) {
              var e,
                n = ae.propHooks[this.prop];
              return (
                this.options.duration
                  ? (this.pos = e =
                      S.easing[this.easing](t, this.options.duration * t, 0, 1, this.options.duration))
                  : (this.pos = e = t),
                (this.now = (this.end - this.start) * e + this.start),
                this.options.step && this.options.step.call(this.elem, this.now, this),
                n && n.set ? n.set(this) : ae.propHooks._default.set(this),
                this
              );
            },
          }),
          (ae.prototype.init.prototype = ae.prototype),
          (ae.propHooks = {
            _default: {
              get: function (t) {
                var e;
                return 1 !== t.elem.nodeType || (null != t.elem[t.prop] && null == t.elem.style[t.prop])
                  ? t.elem[t.prop]
                  : (e = S.css(t.elem, t.prop, "")) && "auto" !== e
                    ? e
                    : 0;
              },
              set: function (t) {
                S.fx.step[t.prop]
                  ? S.fx.step[t.prop](t)
                  : 1 !== t.elem.nodeType || (!S.cssHooks[t.prop] && null == t.elem.style[Jt(t.prop)])
                    ? (t.elem[t.prop] = t.now)
                    : S.style(t.elem, t.prop, t.now + t.unit);
              },
            },
          }),
          (ae.propHooks.scrollTop = ae.propHooks.scrollLeft =
            {
              set: function (t) {
                t.elem.nodeType && t.elem.parentNode && (t.elem[t.prop] = t.now);
              },
            }),
          (S.easing = {
            linear: function (t) {
              return t;
            },
            swing: function (t) {
              return 0.5 - Math.cos(t * Math.PI) / 2;
            },
            _default: "swing",
          }),
          (S.fx = ae.prototype.init),
          (S.fx.step = {}));
        var le,
          ce,
          ue = /^(?:toggle|show|hide)$/,
          he = /queueHooks$/;
        function pe() {
          ce &&
            (!1 === s.hidden && i.requestAnimationFrame
              ? i.requestAnimationFrame(pe)
              : i.setTimeout(pe, S.fx.interval),
            S.fx.tick());
        }
        function fe() {
          return (
            i.setTimeout(function () {
              le = void 0;
            }),
            (le = Date.now())
          );
        }
        function de(t, e) {
          var n,
            i = 0,
            r = { height: t };
          for (e = e ? 1 : 0; i < 4; i += 2 - e) r["margin" + (n = st[i])] = r["padding" + n] = t;
          return (e && (r.opacity = r.width = t), r);
        }
        function ge(t, e, n) {
          for (var i, r = (me.tweeners[e] || []).concat(me.tweeners["*"]), o = 0, s = r.length; o < s; o++)
            if ((i = r[o].call(n, e, t))) return i;
        }
        function me(t, e, n) {
          var i,
            r,
            o = 0,
            s = me.prefilters.length,
            a = S.Deferred().always(function () {
              delete l.elem;
            }),
            l = function () {
              if (r) return !1;
              for (
                var e = le || fe(),
                  n = Math.max(0, c.startTime + c.duration - e),
                  i = 1 - (n / c.duration || 0),
                  o = 0,
                  s = c.tweens.length;
                o < s;
                o++
              )
                c.tweens[o].run(i);
              return (
                a.notifyWith(t, [c, i, n]),
                i < 1 && s ? n : (s || a.notifyWith(t, [c, 1, 0]), a.resolveWith(t, [c]), !1)
              );
            },
            c = a.promise({
              elem: t,
              props: S.extend({}, e),
              opts: S.extend(!0, { specialEasing: {}, easing: S.easing._default }, n),
              originalProperties: e,
              originalOptions: n,
              startTime: le || fe(),
              duration: n.duration,
              tweens: [],
              createTween: function (e, n) {
                var i = S.Tween(t, c.opts, e, n, c.opts.specialEasing[e] || c.opts.easing);
                return (c.tweens.push(i), i);
              },
              stop: function (e) {
                var n = 0,
                  i = e ? c.tweens.length : 0;
                if (r) return this;
                for (r = !0; n < i; n++) c.tweens[n].run(1);
                return (
                  e ? (a.notifyWith(t, [c, 1, 0]), a.resolveWith(t, [c, e])) : a.rejectWith(t, [c, e]),
                  this
                );
              },
            }),
            u = c.props;
          for (
            (function (t, e) {
              var n, i, r, o, s;
              for (n in t)
                if (
                  ((r = e[(i = Z(n))]),
                  (o = t[n]),
                  Array.isArray(o) && ((r = o[1]), (o = t[n] = o[0])),
                  n !== i && ((t[i] = o), delete t[n]),
                  (s = S.cssHooks[i]) && ("expand" in s))
                )
                  for (n in ((o = s.expand(o)), delete t[i], o)) (n in t) || ((t[n] = o[n]), (e[n] = r));
                else e[i] = r;
            })(u, c.opts.specialEasing);
            o < s;
            o++
          )
            if ((i = me.prefilters[o].call(c, t, u, c.opts)))
              return (y(i.stop) && (S._queueHooks(c.elem, c.opts.queue).stop = i.stop.bind(i)), i);
          return (
            S.map(u, ge, c),
            y(c.opts.start) && c.opts.start.call(t, c),
            c
              .progress(c.opts.progress)
              .done(c.opts.done, c.opts.complete)
              .fail(c.opts.fail)
              .always(c.opts.always),
            S.fx.timer(S.extend(l, { elem: t, anim: c, queue: c.opts.queue })),
            c
          );
        }
        ((S.Animation = S.extend(me, {
          tweeners: {
            "*": [
              function (t, e) {
                var n = this.createTween(t, e);
                return (pt(n.elem, t, ot.exec(e), n), n);
              },
            ],
          },
          tweener: function (t, e) {
            y(t) ? ((e = t), (t = ["*"])) : (t = t.match(H));
            for (var n, i = 0, r = t.length; i < r; i++)
              ((n = t[i]), (me.tweeners[n] = me.tweeners[n] || []), me.tweeners[n].unshift(e));
          },
          prefilters: [
            function (t, e, n) {
              var i,
                r,
                o,
                s,
                a,
                l,
                c,
                u,
                h = "width" in e || "height" in e,
                p = this,
                f = {},
                d = t.style,
                g = t.nodeType && ut(t),
                m = J.get(t, "fxshow");
              for (i in (n.queue ||
                (null == (s = S._queueHooks(t, "fx")).unqueued &&
                  ((s.unqueued = 0),
                  (a = s.empty.fire),
                  (s.empty.fire = function () {
                    s.unqueued || a();
                  })),
                s.unqueued++,
                p.always(function () {
                  p.always(function () {
                    (s.unqueued--, S.queue(t, "fx").length || s.empty.fire());
                  });
                })),
              e))
                if (((r = e[i]), ue.test(r))) {
                  if ((delete e[i], (o = o || "toggle" === r), r === (g ? "hide" : "show"))) {
                    if ("show" !== r || !m || void 0 === m[i]) continue;
                    g = !0;
                  }
                  f[i] = (m && m[i]) || S.style(t, i);
                }
              if ((l = !S.isEmptyObject(e)) || !S.isEmptyObject(f))
                for (i in (h &&
                  1 === t.nodeType &&
                  ((n.overflow = [d.overflow, d.overflowX, d.overflowY]),
                  null == (c = m && m.display) && (c = J.get(t, "display")),
                  "none" === (u = S.css(t, "display")) &&
                    (c
                      ? (u = c)
                      : (gt([t], !0), (c = t.style.display || c), (u = S.css(t, "display")), gt([t]))),
                  ("inline" === u || ("inline-block" === u && null != c)) &&
                    "none" === S.css(t, "float") &&
                    (l ||
                      (p.done(function () {
                        d.display = c;
                      }),
                      null == c && ((u = d.display), (c = "none" === u ? "" : u))),
                    (d.display = "inline-block"))),
                n.overflow &&
                  ((d.overflow = "hidden"),
                  p.always(function () {
                    ((d.overflow = n.overflow[0]),
                      (d.overflowX = n.overflow[1]),
                      (d.overflowY = n.overflow[2]));
                  })),
                (l = !1),
                f))
                  (l ||
                    (m ? "hidden" in m && (g = m.hidden) : (m = J.access(t, "fxshow", { display: c })),
                    o && (m.hidden = !g),
                    g && gt([t], !0),
                    p.done(function () {
                      for (i in (g || gt([t]), J.remove(t, "fxshow"), f)) S.style(t, i, f[i]);
                    })),
                    (l = ge(g ? m[i] : 0, i, p)),
                    i in m || ((m[i] = l.start), g && ((l.end = l.start), (l.start = 0))));
            },
          ],
          prefilter: function (t, e) {
            e ? me.prefilters.unshift(t) : me.prefilters.push(t);
          },
        })),
          (S.speed = function (t, e, n) {
            var i =
              t && "object" == typeof t
                ? S.extend({}, t)
                : {
                    complete: n || (!n && e) || (y(t) && t),
                    duration: t,
                    easing: (n && e) || (e && !y(e) && e),
                  };
            return (
              S.fx.off
                ? (i.duration = 0)
                : "number" != typeof i.duration &&
                  (i.duration in S.fx.speeds
                    ? (i.duration = S.fx.speeds[i.duration])
                    : (i.duration = S.fx.speeds._default)),
              (null != i.queue && !0 !== i.queue) || (i.queue = "fx"),
              (i.old = i.complete),
              (i.complete = function () {
                (y(i.old) && i.old.call(this), i.queue && S.dequeue(this, i.queue));
              }),
              i
            );
          }),
          S.fn.extend({
            fadeTo: function (t, e, n, i) {
              return this.filter(ut).css("opacity", 0).show().end().animate({ opacity: e }, t, n, i);
            },
            animate: function (t, e, n, i) {
              var r = S.isEmptyObject(t),
                o = S.speed(e, n, i),
                s = function () {
                  var e = me(this, S.extend({}, t), o);
                  (r || J.get(this, "finish")) && e.stop(!0);
                };
              return ((s.finish = s), r || !1 === o.queue ? this.each(s) : this.queue(o.queue, s));
            },
            stop: function (t, e, n) {
              var i = function (t) {
                var e = t.stop;
                (delete t.stop, e(n));
              };
              return (
                "string" != typeof t && ((n = e), (e = t), (t = void 0)),
                e && !1 !== t && this.queue(t || "fx", []),
                this.each(function () {
                  var e = !0,
                    r = null != t && t + "queueHooks",
                    o = S.timers,
                    s = J.get(this);
                  if (r) s[r] && s[r].stop && i(s[r]);
                  else for (r in s) s[r] && s[r].stop && he.test(r) && i(s[r]);
                  for (r = o.length; r--;)
                    o[r].elem !== this ||
                      (null != t && o[r].queue !== t) ||
                      (o[r].anim.stop(n), (e = !1), o.splice(r, 1));
                  (!e && n) || S.dequeue(this, t);
                })
              );
            },
            finish: function (t) {
              return (
                !1 !== t && (t = t || "fx"),
                this.each(function () {
                  var e,
                    n = J.get(this),
                    i = n[t + "queue"],
                    r = n[t + "queueHooks"],
                    o = S.timers,
                    s = i ? i.length : 0;
                  for (
                    n.finish = !0, S.queue(this, t, []), r && r.stop && r.stop.call(this, !0), e = o.length;
                    e--;
                  )
                    o[e].elem === this && o[e].queue === t && (o[e].anim.stop(!0), o.splice(e, 1));
                  for (e = 0; e < s; e++) i[e] && i[e].finish && i[e].finish.call(this);
                  delete n.finish;
                })
              );
            },
          }),
          S.each(["toggle", "show", "hide"], function (t, e) {
            var n = S.fn[e];
            S.fn[e] = function (t, i, r) {
              return null == t || "boolean" == typeof t
                ? n.apply(this, arguments)
                : this.animate(de(e, !0), t, i, r);
            };
          }),
          S.each(
            {
              slideDown: de("show"),
              slideUp: de("hide"),
              slideToggle: de("toggle"),
              fadeIn: { opacity: "show" },
              fadeOut: { opacity: "hide" },
              fadeToggle: { opacity: "toggle" },
            },
            function (t, e) {
              S.fn[t] = function (t, n, i) {
                return this.animate(e, t, n, i);
              };
            },
          ),
          (S.timers = []),
          (S.fx.tick = function () {
            var t,
              e = 0,
              n = S.timers;
            for (le = Date.now(); e < n.length; e++) (t = n[e])() || n[e] !== t || n.splice(e--, 1);
            (n.length || S.fx.stop(), (le = void 0));
          }),
          (S.fx.timer = function (t) {
            (S.timers.push(t), S.fx.start());
          }),
          (S.fx.interval = 13),
          (S.fx.start = function () {
            ce || ((ce = !0), pe());
          }),
          (S.fx.stop = function () {
            ce = null;
          }),
          (S.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
          (S.fn.delay = function (t, e) {
            return (
              (t = (S.fx && S.fx.speeds[t]) || t),
              (e = e || "fx"),
              this.queue(e, function (e, n) {
                var r = i.setTimeout(e, t);
                n.stop = function () {
                  i.clearTimeout(r);
                };
              })
            );
          }),
          (function () {
            var t = s.createElement("input"),
              e = s.createElement("select").appendChild(s.createElement("option"));
            ((t.type = "checkbox"),
              (v.checkOn = "" !== t.value),
              (v.optSelected = e.selected),
              ((t = s.createElement("input")).value = "t"),
              (t.type = "radio"),
              (v.radioValue = "t" === t.value));
          })());
        var ve,
          ye = S.expr.attrHandle;
        (S.fn.extend({
          attr: function (t, e) {
            return X(this, S.attr, t, e, arguments.length > 1);
          },
          removeAttr: function (t) {
            return this.each(function () {
              S.removeAttr(this, t);
            });
          },
        }),
          S.extend({
            attr: function (t, e, n) {
              var i,
                r,
                o = t.nodeType;
              if (3 !== o && 8 !== o && 2 !== o)
                return void 0 === t.getAttribute
                  ? S.prop(t, e, n)
                  : ((1 === o && S.isXMLDoc(t)) ||
                      (r = S.attrHooks[e.toLowerCase()] || (S.expr.match.bool.test(e) ? ve : void 0)),
                    void 0 !== n
                      ? null === n
                        ? void S.removeAttr(t, e)
                        : r && "set" in r && void 0 !== (i = r.set(t, n, e))
                          ? i
                          : (t.setAttribute(e, n + ""), n)
                      : r && "get" in r && null !== (i = r.get(t, e))
                        ? i
                        : ((i = S.find.attr(t, e)) ?? void 0));
            },
            attrHooks: {
              type: {
                set: function (t, e) {
                  if (!v.radioValue && "radio" === e && M(t, "input")) {
                    var n = t.value;
                    return (t.setAttribute("type", e), n && (t.value = n), e);
                  }
                },
              },
            },
            removeAttr: function (t, e) {
              var n,
                i = 0,
                r = e && e.match(H);
              if (r && 1 === t.nodeType) for (; (n = r[i++]);) t.removeAttribute(n);
            },
          }),
          (ve = {
            set: function (t, e, n) {
              return (!1 === e ? S.removeAttr(t, n) : t.setAttribute(n, n), n);
            },
          }),
          S.each(S.expr.match.bool.source.match(/\w+/g), function (t, e) {
            var n = ye[e] || S.find.attr;
            ye[e] = function (t, e, i) {
              var r,
                o,
                s = e.toLowerCase();
              return (i || ((o = ye[s]), (ye[s] = r), (r = null != n(t, e, i) ? s : null), (ye[s] = o)), r);
            };
          }));
        var we = /^(?:input|select|textarea|button)$/i,
          _e = /^(?:a|area)$/i;
        function be(t) {
          return (t.match(H) || []).join(" ");
        }
        function xe(t) {
          return (t.getAttribute && t.getAttribute("class")) || "";
        }
        function Te(t) {
          return Array.isArray(t) ? t : ("string" == typeof t && t.match(H)) || [];
        }
        (S.fn.extend({
          prop: function (t, e) {
            return X(this, S.prop, t, e, arguments.length > 1);
          },
          removeProp: function (t) {
            return this.each(function () {
              delete this[S.propFix[t] || t];
            });
          },
        }),
          S.extend({
            prop: function (t, e, n) {
              var i,
                r,
                o = t.nodeType;
              if (3 !== o && 8 !== o && 2 !== o)
                return (
                  (1 === o && S.isXMLDoc(t)) || ((e = S.propFix[e] || e), (r = S.propHooks[e])),
                  void 0 !== n
                    ? r && "set" in r && void 0 !== (i = r.set(t, n, e))
                      ? i
                      : (t[e] = n)
                    : r && "get" in r && null !== (i = r.get(t, e))
                      ? i
                      : t[e]
                );
            },
            propHooks: {
              tabIndex: {
                get: function (t) {
                  var e = S.find.attr(t, "tabindex");
                  return e
                    ? parseInt(e, 10)
                    : we.test(t.nodeName) || (_e.test(t.nodeName) && t.href)
                      ? 0
                      : -1;
                },
              },
            },
            propFix: { for: "htmlFor", class: "className" },
          }),
          v.optSelected ||
            (S.propHooks.selected = {
              get: function (t) {
                var e = t.parentNode;
                return (e && e.parentNode && e.parentNode.selectedIndex, null);
              },
              set: function (t) {
                var e = t.parentNode;
                e && (e.selectedIndex, e.parentNode && e.parentNode.selectedIndex);
              },
            }),
          S.each(
            [
              "tabIndex",
              "readOnly",
              "maxLength",
              "cellSpacing",
              "cellPadding",
              "rowSpan",
              "colSpan",
              "useMap",
              "frameBorder",
              "contentEditable",
            ],
            function () {
              S.propFix[this.toLowerCase()] = this;
            },
          ),
          S.fn.extend({
            addClass: function (t) {
              var e,
                n,
                i,
                r,
                o,
                s,
                a,
                l = 0;
              if (y(t))
                return this.each(function (e) {
                  S(this).addClass(t.call(this, e, xe(this)));
                });
              if ((e = Te(t)).length)
                for (; (n = this[l++]);)
                  if (((r = xe(n)), (i = 1 === n.nodeType && " " + be(r) + " "))) {
                    for (s = 0; (o = e[s++]);) i.indexOf(" " + o + " ") < 0 && (i += o + " ");
                    r !== (a = be(i)) && n.setAttribute("class", a);
                  }
              return this;
            },
            removeClass: function (t) {
              var e,
                n,
                i,
                r,
                o,
                s,
                a,
                l = 0;
              if (y(t))
                return this.each(function (e) {
                  S(this).removeClass(t.call(this, e, xe(this)));
                });
              if (!arguments.length) return this.attr("class", "");
              if ((e = Te(t)).length)
                for (; (n = this[l++]);)
                  if (((r = xe(n)), (i = 1 === n.nodeType && " " + be(r) + " "))) {
                    for (s = 0; (o = e[s++]);)
                      for (; i.indexOf(" " + o + " ") > -1;) i = i.replace(" " + o + " ", " ");
                    r !== (a = be(i)) && n.setAttribute("class", a);
                  }
              return this;
            },
            toggleClass: function (t, e) {
              var n = typeof t,
                i = "string" === n || Array.isArray(t);
              return "boolean" == typeof e && i
                ? e
                  ? this.addClass(t)
                  : this.removeClass(t)
                : y(t)
                  ? this.each(function (n) {
                      S(this).toggleClass(t.call(this, n, xe(this), e), e);
                    })
                  : this.each(function () {
                      var e, r, o, s;
                      if (i)
                        for (r = 0, o = S(this), s = Te(t); (e = s[r++]);)
                          o.hasClass(e) ? o.removeClass(e) : o.addClass(e);
                      else
                        (void 0 !== t && "boolean" !== n) ||
                          ((e = xe(this)) && J.set(this, "__className__", e),
                          this.setAttribute &&
                            this.setAttribute(
                              "class",
                              e || !1 === t ? "" : J.get(this, "__className__") || "",
                            ));
                    });
            },
            hasClass: function (t) {
              var e,
                n,
                i = 0;
              for (e = " " + t + " "; (n = this[i++]);)
                if (1 === n.nodeType && (" " + be(xe(n)) + " ").indexOf(e) > -1) return !0;
              return !1;
            },
          }));
        var Se = /\r/g;
        (S.fn.extend({
          val: function (t) {
            var e,
              n,
              i,
              r = this[0];
            return arguments.length
              ? ((i = y(t)),
                this.each(function (n) {
                  var r;
                  1 === this.nodeType &&
                    (null == (r = i ? t.call(this, n, S(this).val()) : t)
                      ? (r = "")
                      : "number" == typeof r
                        ? (r += "")
                        : Array.isArray(r) &&
                          (r = S.map(r, function (t) {
                            return null == t ? "" : t + "";
                          })),
                    ((e = S.valHooks[this.type] || S.valHooks[this.nodeName.toLowerCase()]) &&
                      "set" in e &&
                      void 0 !== e.set(this, r, "value")) ||
                      (this.value = r));
                }))
              : r
                ? (e = S.valHooks[r.type] || S.valHooks[r.nodeName.toLowerCase()]) &&
                  "get" in e &&
                  void 0 !== (n = e.get(r, "value"))
                  ? n
                  : "string" == typeof (n = r.value)
                    ? n.replace(Se, "")
                    : (n ?? "")
                : void 0;
          },
        }),
          S.extend({
            valHooks: {
              option: {
                get: function (t) {
                  var e = S.find.attr(t, "value");
                  return null != e ? e : be(S.text(t));
                },
              },
              select: {
                get: function (t) {
                  var e,
                    n,
                    i,
                    r = t.options,
                    o = t.selectedIndex,
                    s = "select-one" === t.type,
                    a = s ? null : [],
                    l = s ? o + 1 : r.length;
                  for (i = o < 0 ? l : s ? o : 0; i < l; i++)
                    if (
                      ((n = r[i]).selected || i === o) &&
                      !n.disabled &&
                      (!n.parentNode.disabled || !M(n.parentNode, "optgroup"))
                    ) {
                      if (((e = S(n).val()), s)) return e;
                      a.push(e);
                    }
                  return a;
                },
                set: function (t, e) {
                  for (var n, i, r = t.options, o = S.makeArray(e), s = r.length; s--;)
                    ((i = r[s]).selected = S.inArray(S.valHooks.option.get(i), o) > -1) && (n = !0);
                  return (n || (t.selectedIndex = -1), o);
                },
              },
            },
          }),
          S.each(["radio", "checkbox"], function () {
            ((S.valHooks[this] = {
              set: function (t, e) {
                if (Array.isArray(e)) return (t.checked = S.inArray(S(t).val(), e) > -1);
              },
            }),
              v.checkOn ||
                (S.valHooks[this].get = function (t) {
                  return null === t.getAttribute("value") ? "on" : t.value;
                }));
          }),
          (v.focusin = "onfocusin" in i));
        var Ee = /^(?:focusinfocus|focusoutblur)$/,
          Ce = function (t) {
            t.stopPropagation();
          };
        (S.extend(S.event, {
          trigger: function (t, e, n, r) {
            var o,
              a,
              l,
              c,
              u,
              h,
              p,
              f,
              g = [n || s],
              m = d.call(t, "type") ? t.type : t,
              v = d.call(t, "namespace") ? t.namespace.split(".") : [];
            if (
              ((a = f = l = n = n || s),
              3 !== n.nodeType &&
                8 !== n.nodeType &&
                !Ee.test(m + S.event.triggered) &&
                (m.indexOf(".") > -1 && ((v = m.split(".")), (m = v.shift()), v.sort()),
                (u = m.indexOf(":") < 0 && "on" + m),
                ((t = t[S.expando] ? t : new S.Event(m, "object" == typeof t && t)).isTrigger = r ? 2 : 3),
                (t.namespace = v.join(".")),
                (t.rnamespace = t.namespace
                  ? new RegExp("(^|\\.)" + v.join("\\.(?:.*\\.|)") + "(\\.|$)")
                  : null),
                (t.result = void 0),
                t.target || (t.target = n),
                (e = null == e ? [t] : S.makeArray(e, [t])),
                (p = S.event.special[m] || {}),
                r || !p.trigger || !1 !== p.trigger.apply(n, e)))
            ) {
              if (!r && !p.noBubble && !w(n)) {
                for (c = p.delegateType || m, Ee.test(c + m) || (a = a.parentNode); a; a = a.parentNode)
                  (g.push(a), (l = a));
                l === (n.ownerDocument || s) && g.push(l.defaultView || l.parentWindow || i);
              }
              for (o = 0; (a = g[o++]) && !t.isPropagationStopped();)
                ((f = a),
                  (t.type = o > 1 ? c : p.bindType || m),
                  (h = (J.get(a, "events") || {})[t.type] && J.get(a, "handle")) && h.apply(a, e),
                  (h = u && a[u]) &&
                    h.apply &&
                    Q(a) &&
                    ((t.result = h.apply(a, e)), !1 === t.result && t.preventDefault()));
              return (
                (t.type = m),
                r ||
                  t.isDefaultPrevented() ||
                  (p._default && !1 !== p._default.apply(g.pop(), e)) ||
                  !Q(n) ||
                  (u &&
                    y(n[m]) &&
                    !w(n) &&
                    ((l = n[u]) && (n[u] = null),
                    (S.event.triggered = m),
                    t.isPropagationStopped() && f.addEventListener(m, Ce),
                    n[m](),
                    t.isPropagationStopped() && f.removeEventListener(m, Ce),
                    (S.event.triggered = void 0),
                    l && (n[u] = l))),
                t.result
              );
            }
          },
          simulate: function (t, e, n) {
            var i = S.extend(new S.Event(), n, { type: t, isSimulated: !0 });
            S.event.trigger(i, null, e);
          },
        }),
          S.fn.extend({
            trigger: function (t, e) {
              return this.each(function () {
                S.event.trigger(t, e, this);
              });
            },
            triggerHandler: function (t, e) {
              var n = this[0];
              if (n) return S.event.trigger(t, e, n, !0);
            },
          }),
          v.focusin ||
            S.each({ focus: "focusin", blur: "focusout" }, function (t, e) {
              var n = function (t) {
                S.event.simulate(e, t.target, S.event.fix(t));
              };
              S.event.special[e] = {
                setup: function () {
                  var i = this.ownerDocument || this,
                    r = J.access(i, e);
                  (r || i.addEventListener(t, n, !0), J.access(i, e, (r || 0) + 1));
                },
                teardown: function () {
                  var i = this.ownerDocument || this,
                    r = J.access(i, e) - 1;
                  r ? J.access(i, e, r) : (i.removeEventListener(t, n, !0), J.remove(i, e));
                },
              };
            }));
        var ke = i.location,
          Oe = Date.now(),
          Ae = /\?/;
        S.parseXML = function (t) {
          var e;
          if (!t || "string" != typeof t) return null;
          try {
            e = new i.DOMParser().parseFromString(t, "text/xml");
          } catch (t) {
            e = void 0;
          }
          return ((e && !e.getElementsByTagName("parsererror").length) || S.error("Invalid XML: " + t), e);
        };
        var Pe = /\[\]$/,
          Me = /\r?\n/g,
          De = /^(?:submit|button|image|reset|file)$/i,
          ze = /^(?:input|select|textarea|keygen)/i;
        function je(t, e, n, i) {
          var r;
          if (Array.isArray(e))
            S.each(e, function (e, r) {
              n || Pe.test(t)
                ? i(t, r)
                : je(t + "[" + ("object" == typeof r && null != r ? e : "") + "]", r, n, i);
            });
          else if (n || "object" !== x(e)) i(t, e);
          else for (r in e) je(t + "[" + r + "]", e[r], n, i);
        }
        ((S.param = function (t, e) {
          var n,
            i = [],
            r = function (t, e) {
              var n = y(e) ? e() : e;
              i[i.length] = encodeURIComponent(t) + "=" + encodeURIComponent(n ?? "");
            };
          if (null == t) return "";
          if (Array.isArray(t) || (t.jquery && !S.isPlainObject(t)))
            S.each(t, function () {
              r(this.name, this.value);
            });
          else for (n in t) je(n, t[n], e, r);
          return i.join("&");
        }),
          S.fn.extend({
            serialize: function () {
              return S.param(this.serializeArray());
            },
            serializeArray: function () {
              return this.map(function () {
                var t = S.prop(this, "elements");
                return t ? S.makeArray(t) : this;
              })
                .filter(function () {
                  var t = this.type;
                  return (
                    this.name &&
                    !S(this).is(":disabled") &&
                    ze.test(this.nodeName) &&
                    !De.test(t) &&
                    (this.checked || !mt.test(t))
                  );
                })
                .map(function (t, e) {
                  var n = S(this).val();
                  return null == n
                    ? null
                    : Array.isArray(n)
                      ? S.map(n, function (t) {
                          return { name: e.name, value: t.replace(Me, "\r\n") };
                        })
                      : { name: e.name, value: n.replace(Me, "\r\n") };
                })
                .get();
            },
          }));
        var Re = /%20/g,
          Ie = /#.*$/,
          Le = /([?&])_=[^&]*/,
          Ne = /^(.*?):[ \t]*([^\r\n]*)$/gm,
          He = /^(?:GET|HEAD)$/,
          Fe = /^\/\//,
          qe = {},
          Be = {},
          $e = "*/".concat("*"),
          We = s.createElement("a");
        function Ue(t) {
          return function (e, n) {
            "string" != typeof e && ((n = e), (e = "*"));
            var i,
              r = 0,
              o = e.toLowerCase().match(H) || [];
            if (y(n))
              for (; (i = o[r++]);)
                "+" === i[0]
                  ? ((i = i.slice(1) || "*"), (t[i] = t[i] || []).unshift(n))
                  : (t[i] = t[i] || []).push(n);
          };
        }
        function Xe(t, e, n, i) {
          var r = {},
            o = t === Be;
          function s(a) {
            var l;
            return (
              (r[a] = !0),
              S.each(t[a] || [], function (t, a) {
                var c = a(e, n, i);
                return "string" != typeof c || o || r[c]
                  ? o
                    ? !(l = c)
                    : void 0
                  : (e.dataTypes.unshift(c), s(c), !1);
              }),
              l
            );
          }
          return s(e.dataTypes[0]) || (!r["*"] && s("*"));
        }
        function Ve(t, e) {
          var n,
            i,
            r = S.ajaxSettings.flatOptions || {};
          for (n in e) void 0 !== e[n] && ((r[n] ? t : i || (i = {}))[n] = e[n]);
          return (i && S.extend(!0, t, i), t);
        }
        ((We.href = ke.href),
          S.extend({
            active: 0,
            lastModified: {},
            etag: {},
            ajaxSettings: {
              url: ke.href,
              type: "GET",
              isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(ke.protocol),
              global: !0,
              processData: !0,
              async: !0,
              contentType: "application/x-www-form-urlencoded; charset=UTF-8",
              accepts: {
                "*": $e,
                text: "text/plain",
                html: "text/html",
                xml: "application/xml, text/xml",
                json: "application/json, text/javascript",
              },
              contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ },
              responseFields: { xml: "responseXML", text: "responseText", json: "responseJSON" },
              converters: {
                "* text": String,
                "text html": !0,
                "text json": JSON.parse,
                "text xml": S.parseXML,
              },
              flatOptions: { url: !0, context: !0 },
            },
            ajaxSetup: function (t, e) {
              return e ? Ve(Ve(t, S.ajaxSettings), e) : Ve(S.ajaxSettings, t);
            },
            ajaxPrefilter: Ue(qe),
            ajaxTransport: Ue(Be),
            ajax: function (t, e) {
              ("object" == typeof t && ((e = t), (t = void 0)), (e = e || {}));
              var n,
                r,
                o,
                a,
                l,
                c,
                u,
                h,
                p,
                f,
                d = S.ajaxSetup({}, e),
                g = d.context || d,
                m = d.context && (g.nodeType || g.jquery) ? S(g) : S.event,
                v = S.Deferred(),
                y = S.Callbacks("once memory"),
                w = d.statusCode || {},
                _ = {},
                b = {},
                x = "canceled",
                T = {
                  readyState: 0,
                  getResponseHeader: function (t) {
                    var e;
                    if (u) {
                      if (!a)
                        for (a = {}; (e = Ne.exec(o));)
                          a[e[1].toLowerCase() + " "] = (a[e[1].toLowerCase() + " "] || []).concat(e[2]);
                      e = a[t.toLowerCase() + " "];
                    }
                    return null == e ? null : e.join(", ");
                  },
                  getAllResponseHeaders: function () {
                    return u ? o : null;
                  },
                  setRequestHeader: function (t, e) {
                    return (
                      null == u && ((t = b[t.toLowerCase()] = b[t.toLowerCase()] || t), (_[t] = e)),
                      this
                    );
                  },
                  overrideMimeType: function (t) {
                    return (null == u && (d.mimeType = t), this);
                  },
                  statusCode: function (t) {
                    var e;
                    if (t)
                      if (u) T.always(t[T.status]);
                      else for (e in t) w[e] = [w[e], t[e]];
                    return this;
                  },
                  abort: function (t) {
                    var e = t || x;
                    return (n && n.abort(e), E(0, e), this);
                  },
                };
              if (
                (v.promise(T),
                (d.url = ((t || d.url || ke.href) + "").replace(Fe, ke.protocol + "//")),
                (d.type = e.method || e.type || d.method || d.type),
                (d.dataTypes = (d.dataType || "*").toLowerCase().match(H) || [""]),
                null == d.crossDomain)
              ) {
                c = s.createElement("a");
                try {
                  ((c.href = d.url),
                    (c.href = c.href),
                    (d.crossDomain = We.protocol + "//" + We.host != c.protocol + "//" + c.host));
                } catch (t) {
                  d.crossDomain = !0;
                }
              }
              if (
                (d.data &&
                  d.processData &&
                  "string" != typeof d.data &&
                  (d.data = S.param(d.data, d.traditional)),
                Xe(qe, d, e, T),
                u)
              )
                return T;
              for (p in ((h = S.event && d.global) && 0 === S.active++ && S.event.trigger("ajaxStart"),
              (d.type = d.type.toUpperCase()),
              (d.hasContent = !He.test(d.type)),
              (r = d.url.replace(Ie, "")),
              d.hasContent
                ? d.data &&
                  d.processData &&
                  0 === (d.contentType || "").indexOf("application/x-www-form-urlencoded") &&
                  (d.data = d.data.replace(Re, "+"))
                : ((f = d.url.slice(r.length)),
                  d.data &&
                    (d.processData || "string" == typeof d.data) &&
                    ((r += (Ae.test(r) ? "&" : "?") + d.data), delete d.data),
                  !1 === d.cache &&
                    ((r = r.replace(Le, "$1")), (f = (Ae.test(r) ? "&" : "?") + "_=" + Oe++ + f)),
                  (d.url = r + f)),
              d.ifModified &&
                (S.lastModified[r] && T.setRequestHeader("If-Modified-Since", S.lastModified[r]),
                S.etag[r] && T.setRequestHeader("If-None-Match", S.etag[r])),
              ((d.data && d.hasContent && !1 !== d.contentType) || e.contentType) &&
                T.setRequestHeader("Content-Type", d.contentType),
              T.setRequestHeader(
                "Accept",
                d.dataTypes[0] && d.accepts[d.dataTypes[0]]
                  ? d.accepts[d.dataTypes[0]] + ("*" !== d.dataTypes[0] ? ", " + $e + "; q=0.01" : "")
                  : d.accepts["*"],
              ),
              d.headers))
                T.setRequestHeader(p, d.headers[p]);
              if (d.beforeSend && (!1 === d.beforeSend.call(g, T, d) || u)) return T.abort();
              if (
                ((x = "abort"), y.add(d.complete), T.done(d.success), T.fail(d.error), (n = Xe(Be, d, e, T)))
              ) {
                if (((T.readyState = 1), h && m.trigger("ajaxSend", [T, d]), u)) return T;
                d.async &&
                  d.timeout > 0 &&
                  (l = i.setTimeout(function () {
                    T.abort("timeout");
                  }, d.timeout));
                try {
                  ((u = !1), n.send(_, E));
                } catch (t) {
                  if (u) throw t;
                  E(-1, t);
                }
              } else E(-1, "No Transport");
              function E(t, e, s, a) {
                var c,
                  p,
                  f,
                  _,
                  b,
                  x = e;
                u ||
                  ((u = !0),
                  l && i.clearTimeout(l),
                  (n = void 0),
                  (o = a || ""),
                  (T.readyState = t > 0 ? 4 : 0),
                  (c = (t >= 200 && t < 300) || 304 === t),
                  s &&
                    (_ = (function (t, e, n) {
                      for (var i, r, o, s, a = t.contents, l = t.dataTypes; "*" === l[0];)
                        (l.shift(), void 0 === i && (i = t.mimeType || e.getResponseHeader("Content-Type")));
                      if (i)
                        for (r in a)
                          if (a[r] && a[r].test(i)) {
                            l.unshift(r);
                            break;
                          }
                      if (l[0] in n) o = l[0];
                      else {
                        for (r in n) {
                          if (!l[0] || t.converters[r + " " + l[0]]) {
                            o = r;
                            break;
                          }
                          s || (s = r);
                        }
                        o = o || s;
                      }
                      if (o) return (o !== l[0] && l.unshift(o), n[o]);
                    })(d, T, s)),
                  (_ = (function (t, e, n, i) {
                    var r,
                      o,
                      s,
                      a,
                      l,
                      c = {},
                      u = t.dataTypes.slice();
                    if (u[1]) for (s in t.converters) c[s.toLowerCase()] = t.converters[s];
                    for (o = u.shift(); o;)
                      if (
                        (t.responseFields[o] && (n[t.responseFields[o]] = e),
                        !l && i && t.dataFilter && (e = t.dataFilter(e, t.dataType)),
                        (l = o),
                        (o = u.shift()))
                      )
                        if ("*" === o) o = l;
                        else if ("*" !== l && l !== o) {
                          if (!(s = c[l + " " + o] || c["* " + o]))
                            for (r in c)
                              if ((a = r.split(" "))[1] === o && (s = c[l + " " + a[0]] || c["* " + a[0]])) {
                                !0 === s ? (s = c[r]) : !0 !== c[r] && ((o = a[0]), u.unshift(a[1]));
                                break;
                              }
                          if (!0 !== s)
                            if (s && t.throws) e = s(e);
                            else
                              try {
                                e = s(e);
                              } catch (t) {
                                return {
                                  state: "parsererror",
                                  error: s ? t : "No conversion from " + l + " to " + o,
                                };
                              }
                        }
                    return { state: "success", data: e };
                  })(d, _, T, c)),
                  c
                    ? (d.ifModified &&
                        ((b = T.getResponseHeader("Last-Modified")) && (S.lastModified[r] = b),
                        (b = T.getResponseHeader("etag")) && (S.etag[r] = b)),
                      204 === t || "HEAD" === d.type
                        ? (x = "nocontent")
                        : 304 === t
                          ? (x = "notmodified")
                          : ((x = _.state), (p = _.data), (c = !(f = _.error))))
                    : ((f = x), (!t && x) || ((x = "error"), t < 0 && (t = 0))),
                  (T.status = t),
                  (T.statusText = (e || x) + ""),
                  c ? v.resolveWith(g, [p, x, T]) : v.rejectWith(g, [T, x, f]),
                  T.statusCode(w),
                  (w = void 0),
                  h && m.trigger(c ? "ajaxSuccess" : "ajaxError", [T, d, c ? p : f]),
                  y.fireWith(g, [T, x]),
                  h && (m.trigger("ajaxComplete", [T, d]), --S.active || S.event.trigger("ajaxStop")));
              }
              return T;
            },
            getJSON: function (t, e, n) {
              return S.get(t, e, n, "json");
            },
            getScript: function (t, e) {
              return S.get(t, void 0, e, "script");
            },
          }),
          S.each(["get", "post"], function (t, e) {
            S[e] = function (t, n, i, r) {
              return (
                y(n) && ((r = r || i), (i = n), (n = void 0)),
                S.ajax(
                  S.extend({ url: t, type: e, dataType: r, data: n, success: i }, S.isPlainObject(t) && t),
                )
              );
            };
          }),
          (S._evalUrl = function (t, e) {
            return S.ajax({
              url: t,
              type: "GET",
              dataType: "script",
              cache: !0,
              async: !1,
              global: !1,
              converters: { "text script": function () {} },
              dataFilter: function (t) {
                S.globalEval(t, e);
              },
            });
          }),
          S.fn.extend({
            wrapAll: function (t) {
              var e;
              return (
                this[0] &&
                  (y(t) && (t = t.call(this[0])),
                  (e = S(t, this[0].ownerDocument).eq(0).clone(!0)),
                  this[0].parentNode && e.insertBefore(this[0]),
                  e
                    .map(function () {
                      for (var t = this; t.firstElementChild;) t = t.firstElementChild;
                      return t;
                    })
                    .append(this)),
                this
              );
            },
            wrapInner: function (t) {
              return y(t)
                ? this.each(function (e) {
                    S(this).wrapInner(t.call(this, e));
                  })
                : this.each(function () {
                    var e = S(this),
                      n = e.contents();
                    n.length ? n.wrapAll(t) : e.append(t);
                  });
            },
            wrap: function (t) {
              var e = y(t);
              return this.each(function (n) {
                S(this).wrapAll(e ? t.call(this, n) : t);
              });
            },
            unwrap: function (t) {
              return (
                this.parent(t)
                  .not("body")
                  .each(function () {
                    S(this).replaceWith(this.childNodes);
                  }),
                this
              );
            },
          }),
          (S.expr.pseudos.hidden = function (t) {
            return !S.expr.pseudos.visible(t);
          }),
          (S.expr.pseudos.visible = function (t) {
            return !!(t.offsetWidth || t.offsetHeight || t.getClientRects().length);
          }),
          (S.ajaxSettings.xhr = function () {
            try {
              return new i.XMLHttpRequest();
            } catch (t) {}
          }));
        var Ye = { 0: 200, 1223: 204 },
          Ge = S.ajaxSettings.xhr();
        ((v.cors = !!Ge && "withCredentials" in Ge),
          (v.ajax = Ge = !!Ge),
          S.ajaxTransport(function (t) {
            var e, n;
            if (v.cors || (Ge && !t.crossDomain))
              return {
                send: function (r, o) {
                  var s,
                    a = t.xhr();
                  if ((a.open(t.type, t.url, t.async, t.username, t.password), t.xhrFields))
                    for (s in t.xhrFields) a[s] = t.xhrFields[s];
                  for (s in (t.mimeType && a.overrideMimeType && a.overrideMimeType(t.mimeType),
                  t.crossDomain || r["X-Requested-With"] || (r["X-Requested-With"] = "XMLHttpRequest"),
                  r))
                    a.setRequestHeader(s, r[s]);
                  ((e = function (t) {
                    return function () {
                      e &&
                        ((e =
                          n =
                          a.onload =
                          a.onerror =
                          a.onabort =
                          a.ontimeout =
                          a.onreadystatechange =
                            null),
                        "abort" === t
                          ? a.abort()
                          : "error" === t
                            ? "number" != typeof a.status
                              ? o(0, "error")
                              : o(a.status, a.statusText)
                            : o(
                                Ye[a.status] || a.status,
                                a.statusText,
                                "text" !== (a.responseType || "text") || "string" != typeof a.responseText
                                  ? { binary: a.response }
                                  : { text: a.responseText },
                                a.getAllResponseHeaders(),
                              ));
                    };
                  }),
                    (a.onload = e()),
                    (n = a.onerror = a.ontimeout = e("error")),
                    void 0 !== a.onabort
                      ? (a.onabort = n)
                      : (a.onreadystatechange = function () {
                          4 === a.readyState &&
                            i.setTimeout(function () {
                              e && n();
                            });
                        }),
                    (e = e("abort")));
                  try {
                    a.send((t.hasContent && t.data) || null);
                  } catch (t) {
                    if (e) throw t;
                  }
                },
                abort: function () {
                  e && e();
                },
              };
          }),
          S.ajaxPrefilter(function (t) {
            t.crossDomain && (t.contents.script = !1);
          }),
          S.ajaxSetup({
            accepts: {
              script:
                "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript",
            },
            contents: { script: /\b(?:java|ecma)script\b/ },
            converters: {
              "text script": function (t) {
                return (S.globalEval(t), t);
              },
            },
          }),
          S.ajaxPrefilter("script", function (t) {
            (void 0 === t.cache && (t.cache = !1), t.crossDomain && (t.type = "GET"));
          }),
          S.ajaxTransport("script", function (t) {
            var e, n;
            if (t.crossDomain || t.scriptAttrs)
              return {
                send: function (i, r) {
                  ((e = S("<script>")
                    .attr(t.scriptAttrs || {})
                    .prop({ charset: t.scriptCharset, src: t.url })
                    .on(
                      "load error",
                      (n = function (t) {
                        (e.remove(), (n = null), t && r("error" === t.type ? 404 : 200, t.type));
                      }),
                    )),
                    s.head.appendChild(e[0]));
                },
                abort: function () {
                  n && n();
                },
              };
          }));
        var Ze,
          Qe = [],
          Ke = /(=)\?(?=&|$)|\?\?/;
        (S.ajaxSetup({
          jsonp: "callback",
          jsonpCallback: function () {
            var t = Qe.pop() || S.expando + "_" + Oe++;
            return ((this[t] = !0), t);
          },
        }),
          S.ajaxPrefilter("json jsonp", function (t, e, n) {
            var r,
              o,
              s,
              a =
                !1 !== t.jsonp &&
                (Ke.test(t.url)
                  ? "url"
                  : "string" == typeof t.data &&
                    0 === (t.contentType || "").indexOf("application/x-www-form-urlencoded") &&
                    Ke.test(t.data) &&
                    "data");
            if (a || "jsonp" === t.dataTypes[0])
              return (
                (r = t.jsonpCallback = y(t.jsonpCallback) ? t.jsonpCallback() : t.jsonpCallback),
                a
                  ? (t[a] = t[a].replace(Ke, "$1" + r))
                  : !1 !== t.jsonp && (t.url += (Ae.test(t.url) ? "&" : "?") + t.jsonp + "=" + r),
                (t.converters["script json"] = function () {
                  return (s || S.error(r + " was not called"), s[0]);
                }),
                (t.dataTypes[0] = "json"),
                (o = i[r]),
                (i[r] = function () {
                  s = arguments;
                }),
                n.always(function () {
                  (void 0 === o ? S(i).removeProp(r) : (i[r] = o),
                    t[r] && ((t.jsonpCallback = e.jsonpCallback), Qe.push(r)),
                    s && y(o) && o(s[0]),
                    (s = o = void 0));
                }),
                "script"
              );
          }),
          (v.createHTMLDocument =
            (((Ze = s.implementation.createHTMLDocument("").body).innerHTML = "<form></form><form></form>"),
            2 === Ze.childNodes.length)),
          (S.parseHTML = function (t, e, n) {
            return "string" != typeof t
              ? []
              : ("boolean" == typeof e && ((n = e), (e = !1)),
                e ||
                  (v.createHTMLDocument
                    ? (((i = (e = s.implementation.createHTMLDocument("")).createElement("base")).href =
                        s.location.href),
                      e.head.appendChild(i))
                    : (e = s)),
                (o = !n && []),
                (r = D.exec(t))
                  ? [e.createElement(r[1])]
                  : ((r = Et([t], e, o)), o && o.length && S(o).remove(), S.merge([], r.childNodes)));
            var i, r, o;
          }),
          (S.fn.load = function (t, e, n) {
            var i,
              r,
              o,
              s = this,
              a = t.indexOf(" ");
            return (
              a > -1 && ((i = be(t.slice(a))), (t = t.slice(0, a))),
              y(e) ? ((n = e), (e = void 0)) : e && "object" == typeof e && (r = "POST"),
              s.length > 0 &&
                S.ajax({ url: t, type: r || "GET", dataType: "html", data: e })
                  .done(function (t) {
                    ((o = arguments), s.html(i ? S("<div>").append(S.parseHTML(t)).find(i) : t));
                  })
                  .always(
                    n &&
                      function (t, e) {
                        s.each(function () {
                          n.apply(this, o || [t.responseText, e, t]);
                        });
                      },
                  ),
              this
            );
          }),
          S.each(
            ["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"],
            function (t, e) {
              S.fn[e] = function (t) {
                return this.on(e, t);
              };
            },
          ),
          (S.expr.pseudos.animated = function (t) {
            return S.grep(S.timers, function (e) {
              return t === e.elem;
            }).length;
          }),
          (S.offset = {
            setOffset: function (t, e, n) {
              var i,
                r,
                o,
                s,
                a,
                l,
                c = S.css(t, "position"),
                u = S(t),
                h = {};
              ("static" === c && (t.style.position = "relative"),
                (a = u.offset()),
                (o = S.css(t, "top")),
                (l = S.css(t, "left")),
                ("absolute" === c || "fixed" === c) && (o + l).indexOf("auto") > -1
                  ? ((s = (i = u.position()).top), (r = i.left))
                  : ((s = parseFloat(o) || 0), (r = parseFloat(l) || 0)),
                y(e) && (e = e.call(t, n, S.extend({}, a))),
                null != e.top && (h.top = e.top - a.top + s),
                null != e.left && (h.left = e.left - a.left + r),
                "using" in e ? e.using.call(t, h) : u.css(h));
            },
          }),
          S.fn.extend({
            offset: function (t) {
              if (arguments.length)
                return void 0 === t
                  ? this
                  : this.each(function (e) {
                      S.offset.setOffset(this, t, e);
                    });
              var e,
                n,
                i = this[0];
              return i
                ? i.getClientRects().length
                  ? ((e = i.getBoundingClientRect()),
                    (n = i.ownerDocument.defaultView),
                    { top: e.top + n.pageYOffset, left: e.left + n.pageXOffset })
                  : { top: 0, left: 0 }
                : void 0;
            },
            position: function () {
              if (this[0]) {
                var t,
                  e,
                  n,
                  i = this[0],
                  r = { top: 0, left: 0 };
                if ("fixed" === S.css(i, "position")) e = i.getBoundingClientRect();
                else {
                  for (
                    e = this.offset(), n = i.ownerDocument, t = i.offsetParent || n.documentElement;
                    t && (t === n.body || t === n.documentElement) && "static" === S.css(t, "position");
                  )
                    t = t.parentNode;
                  t &&
                    t !== i &&
                    1 === t.nodeType &&
                    (((r = S(t).offset()).top += S.css(t, "borderTopWidth", !0)),
                    (r.left += S.css(t, "borderLeftWidth", !0)));
                }
                return {
                  top: e.top - r.top - S.css(i, "marginTop", !0),
                  left: e.left - r.left - S.css(i, "marginLeft", !0),
                };
              }
            },
            offsetParent: function () {
              return this.map(function () {
                for (var t = this.offsetParent; t && "static" === S.css(t, "position");) t = t.offsetParent;
                return t || at;
              });
            },
          }),
          S.each({ scrollLeft: "pageXOffset", scrollTop: "pageYOffset" }, function (t, e) {
            var n = "pageYOffset" === e;
            S.fn[t] = function (i) {
              return X(
                this,
                function (t, i, r) {
                  var o;
                  if ((w(t) ? (o = t) : 9 === t.nodeType && (o = t.defaultView), void 0 === r))
                    return o ? o[e] : t[i];
                  o ? o.scrollTo(n ? o.pageXOffset : r, n ? r : o.pageYOffset) : (t[i] = r);
                },
                t,
                i,
                arguments.length,
              );
            };
          }),
          S.each(["top", "left"], function (t, e) {
            S.cssHooks[e] = Gt(v.pixelPosition, function (t, n) {
              if (n) return ((n = Yt(t, e)), Ut.test(n) ? S(t).position()[e] + "px" : n);
            });
          }),
          S.each({ Height: "height", Width: "width" }, function (t, e) {
            S.each({ padding: "inner" + t, content: e, "": "outer" + t }, function (n, i) {
              S.fn[i] = function (r, o) {
                var s = arguments.length && (n || "boolean" != typeof r),
                  a = n || (!0 === r || !0 === o ? "margin" : "border");
                return X(
                  this,
                  function (e, n, r) {
                    var o;
                    return w(e)
                      ? 0 === i.indexOf("outer")
                        ? e["inner" + t]
                        : e.document.documentElement["client" + t]
                      : 9 === e.nodeType
                        ? ((o = e.documentElement),
                          Math.max(
                            e.body["scroll" + t],
                            o["scroll" + t],
                            e.body["offset" + t],
                            o["offset" + t],
                            o["client" + t],
                          ))
                        : void 0 === r
                          ? S.css(e, n, a)
                          : S.style(e, n, r, a);
                  },
                  e,
                  s ? r : void 0,
                  s,
                );
              };
            });
          }),
          S.each(
            "blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(
              " ",
            ),
            function (t, e) {
              S.fn[e] = function (t, n) {
                return arguments.length > 0 ? this.on(e, null, t, n) : this.trigger(e);
              };
            },
          ),
          S.fn.extend({
            hover: function (t, e) {
              return this.mouseenter(t).mouseleave(e || t);
            },
          }),
          S.fn.extend({
            bind: function (t, e, n) {
              return this.on(t, null, e, n);
            },
            unbind: function (t, e) {
              return this.off(t, null, e);
            },
            delegate: function (t, e, n, i) {
              return this.on(e, t, n, i);
            },
            undelegate: function (t, e, n) {
              return 1 === arguments.length ? this.off(t, "**") : this.off(e, t || "**", n);
            },
          }),
          (S.proxy = function (t, e) {
            var n, i, r;
            if (("string" == typeof e && ((n = t[e]), (e = t), (t = n)), y(t)))
              return (
                (i = l.call(arguments, 2)),
                (r = function () {
                  return t.apply(e || this, i.concat(l.call(arguments)));
                }),
                (r.guid = t.guid = t.guid || S.guid++),
                r
              );
          }),
          (S.holdReady = function (t) {
            t ? S.readyWait++ : S.ready(!0);
          }),
          (S.isArray = Array.isArray),
          (S.parseJSON = JSON.parse),
          (S.nodeName = M),
          (S.isFunction = y),
          (S.isWindow = w),
          (S.camelCase = Z),
          (S.type = x),
          (S.now = Date.now),
          (S.isNumeric = function (t) {
            var e = S.type(t);
            return ("number" === e || "string" === e) && !isNaN(t - parseFloat(t));
          }),
          void 0 ===
            (n = function () {
              return S;
            }.apply(e, [])) || (t.exports = n));
        var Je = i.jQuery,
          tn = i.$;
        return (
          (S.noConflict = function (t) {
            return (i.$ === S && (i.$ = tn), t && i.jQuery === S && (i.jQuery = Je), S);
          }),
          r || (i.jQuery = i.$ = S),
          S
        );
      });
    },
    8764(t, e, n) {
      var i = n(4692),
        r = n(4692);
      (!(function (t, e, n, r) {
        function o(e, n) {
          ((this.settings = null),
            (this.options = t.extend({}, o.Defaults, n)),
            (this.$element = t(e)),
            (this._handlers = {}),
            (this._plugins = {}),
            (this._supress = {}),
            (this._current = null),
            (this._speed = null),
            (this._coordinates = []),
            (this._breakpoint = null),
            (this._width = null),
            (this._items = []),
            (this._clones = []),
            (this._mergers = []),
            (this._widths = []),
            (this._invalidated = {}),
            (this._pipe = []),
            (this._drag = {
              time: null,
              target: null,
              pointer: null,
              stage: { start: null, current: null },
              direction: null,
            }),
            (this._states = {
              current: {},
              tags: { initializing: ["busy"], animating: ["busy"], dragging: ["interacting"] },
            }),
            t.each(
              ["onResize", "onThrottledResize"],
              t.proxy(function (e, n) {
                this._handlers[n] = t.proxy(this[n], this);
              }, this),
            ),
            t.each(
              o.Plugins,
              t.proxy(function (t, e) {
                this._plugins[t.charAt(0).toLowerCase() + t.slice(1)] = new e(this);
              }, this),
            ),
            t.each(
              o.Workers,
              t.proxy(function (e, n) {
                this._pipe.push({ filter: n.filter, run: t.proxy(n.run, this) });
              }, this),
            ),
            this.setup(),
            this.initialize());
        }
        ((o.Defaults = {
          items: 3,
          loop: !1,
          center: !1,
          rewind: !1,
          checkVisibility: !0,
          mouseDrag: !0,
          touchDrag: !0,
          pullDrag: !0,
          freeDrag: !1,
          margin: 0,
          stagePadding: 0,
          merge: !1,
          mergeFit: !0,
          autoWidth: !1,
          startPosition: 0,
          rtl: !1,
          smartSpeed: 250,
          fluidSpeed: !1,
          dragEndSpeed: !1,
          responsive: {},
          responsiveRefreshRate: 200,
          responsiveBaseElement: e,
          fallbackEasing: "swing",
          slideTransition: "",
          info: !1,
          nestedItemSelector: !1,
          itemElement: "div",
          stageElement: "div",
          refreshClass: "owl-refresh",
          loadedClass: "owl-loaded",
          loadingClass: "owl-loading",
          rtlClass: "owl-rtl",
          responsiveClass: "owl-responsive",
          dragClass: "owl-drag",
          itemClass: "owl-item",
          stageClass: "owl-stage",
          stageOuterClass: "owl-stage-outer",
          grabClass: "owl-grab",
        }),
          (o.Width = { Default: "default", Inner: "inner", Outer: "outer" }),
          (o.Type = { Event: "event", State: "state" }),
          (o.Plugins = {}),
          (o.Workers = [
            {
              filter: ["width", "settings"],
              run: function () {
                this._width = this.$element.width();
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function (t) {
                t.current = this._items && this._items[this.relative(this._current)];
              },
            },
            {
              filter: ["items", "settings"],
              run: function () {
                this.$stage.children(".cloned").remove();
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function (t) {
                var e = this.settings.margin || "",
                  n = !this.settings.autoWidth,
                  i = this.settings.rtl,
                  r = { width: "auto", "margin-left": i ? e : "", "margin-right": i ? "" : e };
                (!n && this.$stage.children().css(r), (t.css = r));
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function (t) {
                var e = (this.width() / this.settings.items).toFixed(3) - this.settings.margin,
                  n = null,
                  i = this._items.length,
                  r = !this.settings.autoWidth,
                  o = [];
                for (t.items = { merge: !1, width: e }; i--;)
                  ((n = this._mergers[i]),
                    (n = (this.settings.mergeFit && Math.min(n, this.settings.items)) || n),
                    (t.items.merge = n > 1 || t.items.merge),
                    (o[i] = r ? e * n : this._items[i].width()));
                this._widths = o;
              },
            },
            {
              filter: ["items", "settings"],
              run: function () {
                var e = [],
                  n = this._items,
                  i = this.settings,
                  r = Math.max(2 * i.items, 4),
                  o = 2 * Math.ceil(n.length / 2),
                  s = i.loop && n.length ? (i.rewind ? r : Math.max(r, o)) : 0,
                  a = "",
                  l = "";
                for (s /= 2; s > 0;)
                  (e.push(this.normalize(e.length / 2, !0)),
                    (a += n[e[e.length - 1]][0].outerHTML),
                    e.push(this.normalize(n.length - 1 - (e.length - 1) / 2, !0)),
                    (l = n[e[e.length - 1]][0].outerHTML + l),
                    (s -= 1));
                ((this._clones = e),
                  t(a).addClass("cloned").appendTo(this.$stage),
                  t(l).addClass("cloned").prependTo(this.$stage));
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function () {
                for (
                  var t = this.settings.rtl ? 1 : -1,
                    e = this._clones.length + this._items.length,
                    n = -1,
                    i = 0,
                    r = 0,
                    o = [];
                  ++n < e;
                )
                  ((i = o[n - 1] || 0),
                    (r = this._widths[this.relative(n)] + this.settings.margin),
                    o.push(i + r * t));
                this._coordinates = o;
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function () {
                var t = this.settings.stagePadding,
                  e = this._coordinates,
                  n = {
                    width: Math.ceil(Math.abs(e[e.length - 1])) + 2 * t,
                    "padding-left": t || "",
                    "padding-right": t || "",
                  };
                this.$stage.css(n);
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function (t) {
                var e = this._coordinates.length,
                  n = !this.settings.autoWidth,
                  i = this.$stage.children();
                if (n && t.items.merge)
                  for (; e--;) ((t.css.width = this._widths[this.relative(e)]), i.eq(e).css(t.css));
                else n && ((t.css.width = t.items.width), i.css(t.css));
              },
            },
            {
              filter: ["items"],
              run: function () {
                this._coordinates.length < 1 && this.$stage.removeAttr("style");
              },
            },
            {
              filter: ["width", "items", "settings"],
              run: function (t) {
                ((t.current = t.current ? this.$stage.children().index(t.current) : 0),
                  (t.current = Math.max(this.minimum(), Math.min(this.maximum(), t.current))),
                  this.reset(t.current));
              },
            },
            {
              filter: ["position"],
              run: function () {
                this.animate(this.coordinates(this._current));
              },
            },
            {
              filter: ["width", "position", "items", "settings"],
              run: function () {
                var t,
                  e,
                  n,
                  i,
                  r = this.settings.rtl ? 1 : -1,
                  o = 2 * this.settings.stagePadding,
                  s = this.coordinates(this.current()) + o,
                  a = s + this.width() * r,
                  l = [];
                for (n = 0, i = this._coordinates.length; n < i; n++)
                  ((t = this._coordinates[n - 1] || 0),
                    (e = Math.abs(this._coordinates[n]) + o * r),
                    ((this.op(t, "<=", s) && this.op(t, ">", a)) ||
                      (this.op(e, "<", s) && this.op(e, ">", a))) &&
                      l.push(n));
                (this.$stage.children(".active").removeClass("active"),
                  this.$stage.children(":eq(" + l.join("), :eq(") + ")").addClass("active"),
                  this.$stage.children(".center").removeClass("center"),
                  this.settings.center && this.$stage.children().eq(this.current()).addClass("center"));
              },
            },
          ]),
          (o.prototype.initializeStage = function () {
            ((this.$stage = this.$element.find("." + this.settings.stageClass)),
              this.$stage.length ||
                (this.$element.addClass(this.options.loadingClass),
                (this.$stage = t("<" + this.settings.stageElement + ">", {
                  class: this.settings.stageClass,
                }).wrap(t("<div/>", { class: this.settings.stageOuterClass }))),
                this.$element.append(this.$stage.parent())));
          }),
          (o.prototype.initializeItems = function () {
            var e = this.$element.find(".owl-item");
            if (e.length)
              return (
                (this._items = e.get().map(function (e) {
                  return t(e);
                })),
                (this._mergers = this._items.map(function () {
                  return 1;
                })),
                void this.refresh()
              );
            (this.replace(this.$element.children().not(this.$stage.parent())),
              this.isVisible() ? this.refresh() : this.invalidate("width"),
              this.$element.removeClass(this.options.loadingClass).addClass(this.options.loadedClass));
          }),
          (o.prototype.initialize = function () {
            var t, e, n;
            (this.enter("initializing"),
              this.trigger("initialize"),
              this.$element.toggleClass(this.settings.rtlClass, this.settings.rtl),
              this.settings.autoWidth &&
                !this.is("pre-loading") &&
                ((t = this.$element.find("img")),
                (e = this.settings.nestedItemSelector ? "." + this.settings.nestedItemSelector : r),
                (n = this.$element.children(e).width()),
                t.length && n <= 0 && this.preloadAutoWidthImages(t)),
              this.initializeStage(),
              this.initializeItems(),
              this.registerEventHandlers(),
              this.leave("initializing"),
              this.trigger("initialized"));
          }),
          (o.prototype.isVisible = function () {
            return !this.settings.checkVisibility || this.$element.is(":visible");
          }),
          (o.prototype.setup = function () {
            var e = this.viewport(),
              n = this.options.responsive,
              i = -1,
              r = null;
            (n
              ? (t.each(n, function (t) {
                  t <= e && t > i && (i = Number(t));
                }),
                "function" == typeof (r = t.extend({}, this.options, n[i])).stagePadding &&
                  (r.stagePadding = r.stagePadding()),
                delete r.responsive,
                r.responsiveClass &&
                  this.$element.attr(
                    "class",
                    this.$element
                      .attr("class")
                      .replace(new RegExp("(" + this.options.responsiveClass + "-)\\S+\\s", "g"), "$1" + i),
                  ))
              : (r = t.extend({}, this.options)),
              this.trigger("change", { property: { name: "settings", value: r } }),
              (this._breakpoint = i),
              (this.settings = r),
              this.invalidate("settings"),
              this.trigger("changed", { property: { name: "settings", value: this.settings } }));
          }),
          (o.prototype.optionsLogic = function () {
            this.settings.autoWidth && ((this.settings.stagePadding = !1), (this.settings.merge = !1));
          }),
          (o.prototype.prepare = function (e) {
            var n = this.trigger("prepare", { content: e });
            return (
              n.data ||
                (n.data = t("<" + this.settings.itemElement + "/>")
                  .addClass(this.options.itemClass)
                  .append(e)),
              this.trigger("prepared", { content: n.data }),
              n.data
            );
          }),
          (o.prototype.update = function () {
            for (
              var e = 0,
                n = this._pipe.length,
                i = t.proxy(function (t) {
                  return this[t];
                }, this._invalidated),
                r = {};
              e < n;
            )
              ((this._invalidated.all || t.grep(this._pipe[e].filter, i).length > 0) && this._pipe[e].run(r),
                e++);
            ((this._invalidated = {}), !this.is("valid") && this.enter("valid"));
          }),
          (o.prototype.width = function (t) {
            switch ((t = t || o.Width.Default)) {
              case o.Width.Inner:
              case o.Width.Outer:
                return this._width;
              default:
                return this._width - 2 * this.settings.stagePadding + this.settings.margin;
            }
          }),
          (o.prototype.refresh = function () {
            (this.enter("refreshing"),
              this.trigger("refresh"),
              this.setup(),
              this.optionsLogic(),
              this.$element.addClass(this.options.refreshClass),
              this.update(),
              this.$element.removeClass(this.options.refreshClass),
              this.leave("refreshing"),
              this.trigger("refreshed"));
          }),
          (o.prototype.onThrottledResize = function () {
            (e.clearTimeout(this.resizeTimer),
              (this.resizeTimer = e.setTimeout(
                this._handlers.onResize,
                this.settings.responsiveRefreshRate,
              )));
          }),
          (o.prototype.onResize = function () {
            return (
              !!this._items.length &&
              this._width !== this.$element.width() &&
              !!this.isVisible() &&
              (this.enter("resizing"),
              this.trigger("resize").isDefaultPrevented()
                ? (this.leave("resizing"), !1)
                : (this.invalidate("width"),
                  this.refresh(),
                  this.leave("resizing"),
                  void this.trigger("resized")))
            );
          }),
          (o.prototype.registerEventHandlers = function () {
            (t.support.transition &&
              this.$stage.on(t.support.transition.end + ".owl.core", t.proxy(this.onTransitionEnd, this)),
              !1 !== this.settings.responsive && this.on(e, "resize", this._handlers.onThrottledResize),
              this.settings.mouseDrag &&
                (this.$element.addClass(this.options.dragClass),
                this.$stage.on("mousedown.owl.core", t.proxy(this.onDragStart, this)),
                this.$stage.on("dragstart.owl.core selectstart.owl.core", function () {
                  return !1;
                })),
              this.settings.touchDrag &&
                (this.$stage.on("touchstart.owl.core", t.proxy(this.onDragStart, this)),
                this.$stage.on("touchcancel.owl.core", t.proxy(this.onDragEnd, this))));
          }),
          (o.prototype.onDragStart = function (e) {
            var i = null;
            3 !== e.which &&
              (t.support.transform
                ? (i = {
                    x: (i = this.$stage
                      .css("transform")
                      .replace(/.*\(|\)| /g, "")
                      .split(","))[16 === i.length ? 12 : 4],
                    y: i[16 === i.length ? 13 : 5],
                  })
                : ((i = this.$stage.position()),
                  (i = {
                    x: this.settings.rtl
                      ? i.left + this.$stage.width() - this.width() + this.settings.margin
                      : i.left,
                    y: i.top,
                  })),
              this.is("animating") &&
                (t.support.transform ? this.animate(i.x) : this.$stage.stop(), this.invalidate("position")),
              this.$element.toggleClass(this.options.grabClass, "mousedown" === e.type),
              this.speed(0),
              (this._drag.time = new Date().getTime()),
              (this._drag.target = t(e.target)),
              (this._drag.stage.start = i),
              (this._drag.stage.current = i),
              (this._drag.pointer = this.pointer(e)),
              t(n).on("mouseup.owl.core touchend.owl.core", t.proxy(this.onDragEnd, this)),
              t(n).one(
                "mousemove.owl.core touchmove.owl.core",
                t.proxy(function (e) {
                  var i = this.difference(this._drag.pointer, this.pointer(e));
                  (t(n).on("mousemove.owl.core touchmove.owl.core", t.proxy(this.onDragMove, this)),
                    (Math.abs(i.x) < Math.abs(i.y) && this.is("valid")) ||
                      (e.preventDefault(), this.enter("dragging"), this.trigger("drag")));
                }, this),
              ));
          }),
          (o.prototype.onDragMove = function (t) {
            var e = null,
              n = null,
              i = null,
              r = this.difference(this._drag.pointer, this.pointer(t)),
              o = this.difference(this._drag.stage.start, r);
            this.is("dragging") &&
              (t.preventDefault(),
              this.settings.loop
                ? ((e = this.coordinates(this.minimum())),
                  (n = this.coordinates(this.maximum() + 1) - e),
                  (o.x = ((((o.x - e) % n) + n) % n) + e))
                : ((e = this.settings.rtl
                    ? this.coordinates(this.maximum())
                    : this.coordinates(this.minimum())),
                  (n = this.settings.rtl
                    ? this.coordinates(this.minimum())
                    : this.coordinates(this.maximum())),
                  (i = this.settings.pullDrag ? (-1 * r.x) / 5 : 0),
                  (o.x = Math.max(Math.min(o.x, e + i), n + i))),
              (this._drag.stage.current = o),
              this.animate(o.x));
          }),
          (o.prototype.onDragEnd = function (e) {
            var i = this.difference(this._drag.pointer, this.pointer(e)),
              r = this._drag.stage.current,
              o = (i.x > 0) ^ this.settings.rtl ? "left" : "right";
            (t(n).off(".owl.core"),
              this.$element.removeClass(this.options.grabClass),
              ((0 !== i.x && this.is("dragging")) || !this.is("valid")) &&
                (this.speed(this.settings.dragEndSpeed || this.settings.smartSpeed),
                this.current(this.closest(r.x, 0 !== i.x ? o : this._drag.direction)),
                this.invalidate("position"),
                this.update(),
                (this._drag.direction = o),
                (Math.abs(i.x) > 3 || new Date().getTime() - this._drag.time > 300) &&
                  this._drag.target.one("click.owl.core", function () {
                    return !1;
                  })),
              this.is("dragging") && (this.leave("dragging"), this.trigger("dragged")));
          }),
          (o.prototype.closest = function (e, n) {
            var i = -1,
              o = this.width(),
              s = this.coordinates();
            return (
              this.settings.freeDrag ||
                t.each(
                  s,
                  t.proxy(function (t, a) {
                    return (
                      "left" === n && e > a - 30 && e < a + 30
                        ? (i = t)
                        : "right" === n && e > a - o - 30 && e < a - o + 30
                          ? (i = t + 1)
                          : this.op(e, "<", a) &&
                            this.op(e, ">", s[t + 1] !== r ? s[t + 1] : a - o) &&
                            (i = "left" === n ? t + 1 : t),
                      -1 === i
                    );
                  }, this),
                ),
              this.settings.loop ||
                (this.op(e, ">", s[this.minimum()])
                  ? (i = e = this.minimum())
                  : this.op(e, "<", s[this.maximum()]) && (i = e = this.maximum())),
              i
            );
          }),
          (o.prototype.animate = function (e) {
            var n = this.speed() > 0;
            (this.is("animating") && this.onTransitionEnd(),
              n && (this.enter("animating"), this.trigger("translate")),
              t.support.transform3d && t.support.transition
                ? this.$stage.css({
                    transform: "translate3d(" + e + "px,0px,0px)",
                    transition:
                      this.speed() / 1e3 +
                      "s" +
                      (this.settings.slideTransition ? " " + this.settings.slideTransition : ""),
                  })
                : n
                  ? this.$stage.animate(
                      { left: e + "px" },
                      this.speed(),
                      this.settings.fallbackEasing,
                      t.proxy(this.onTransitionEnd, this),
                    )
                  : this.$stage.css({ left: e + "px" }));
          }),
          (o.prototype.is = function (t) {
            return this._states.current[t] && this._states.current[t] > 0;
          }),
          (o.prototype.current = function (t) {
            if (t === r) return this._current;
            if (0 === this._items.length) return r;
            if (((t = this.normalize(t)), this._current !== t)) {
              var e = this.trigger("change", { property: { name: "position", value: t } });
              (e.data !== r && (t = this.normalize(e.data)),
                (this._current = t),
                this.invalidate("position"),
                this.trigger("changed", { property: { name: "position", value: this._current } }));
            }
            return this._current;
          }),
          (o.prototype.invalidate = function (e) {
            return (
              "string" === t.type(e) &&
                ((this._invalidated[e] = !0), this.is("valid") && this.leave("valid")),
              t.map(this._invalidated, function (t, e) {
                return e;
              })
            );
          }),
          (o.prototype.reset = function (t) {
            (t = this.normalize(t)) !== r &&
              ((this._speed = 0),
              (this._current = t),
              this.suppress(["translate", "translated"]),
              this.animate(this.coordinates(t)),
              this.release(["translate", "translated"]));
          }),
          (o.prototype.normalize = function (t, e) {
            var n = this._items.length,
              i = e ? 0 : this._clones.length;
            return (
              !this.isNumeric(t) || n < 1
                ? (t = r)
                : (t < 0 || t >= n + i) && (t = ((((t - i / 2) % n) + n) % n) + i / 2),
              t
            );
          }),
          (o.prototype.relative = function (t) {
            return ((t -= this._clones.length / 2), this.normalize(t, !0));
          }),
          (o.prototype.maximum = function (t) {
            var e,
              n,
              i,
              r = this.settings,
              o = this._coordinates.length;
            if (r.loop) o = this._clones.length / 2 + this._items.length - 1;
            else if (r.autoWidth || r.merge) {
              if ((e = this._items.length))
                for (
                  n = this._items[--e].width(), i = this.$element.width();
                  e-- && !((n += this._items[e].width() + this.settings.margin) > i);
                );
              o = e + 1;
            } else o = r.center ? this._items.length - 1 : this._items.length - r.items;
            return (t && (o -= this._clones.length / 2), Math.max(o, 0));
          }),
          (o.prototype.minimum = function (t) {
            return t ? 0 : this._clones.length / 2;
          }),
          (o.prototype.items = function (t) {
            return t === r ? this._items.slice() : ((t = this.normalize(t, !0)), this._items[t]);
          }),
          (o.prototype.mergers = function (t) {
            return t === r ? this._mergers.slice() : ((t = this.normalize(t, !0)), this._mergers[t]);
          }),
          (o.prototype.clones = function (e) {
            var n = this._clones.length / 2,
              i = n + this._items.length,
              o = function (t) {
                return t % 2 == 0 ? i + t / 2 : n - (t + 1) / 2;
              };
            return e === r
              ? t.map(this._clones, function (t, e) {
                  return o(e);
                })
              : t.map(this._clones, function (t, n) {
                  return t === e ? o(n) : null;
                });
          }),
          (o.prototype.speed = function (t) {
            return (t !== r && (this._speed = t), this._speed);
          }),
          (o.prototype.coordinates = function (e) {
            var n,
              i = 1,
              o = e - 1;
            return e === r
              ? t.map(
                  this._coordinates,
                  t.proxy(function (t, e) {
                    return this.coordinates(e);
                  }, this),
                )
              : (this.settings.center
                  ? (this.settings.rtl && ((i = -1), (o = e + 1)),
                    (n = this._coordinates[e]),
                    (n += ((this.width() - n + (this._coordinates[o] || 0)) / 2) * i))
                  : (n = this._coordinates[o] || 0),
                (n = Math.ceil(n)));
          }),
          (o.prototype.duration = function (t, e, n) {
            return 0 === n
              ? 0
              : Math.min(Math.max(Math.abs(e - t), 1), 6) * Math.abs(n || this.settings.smartSpeed);
          }),
          (o.prototype.to = function (t, e) {
            var n = this.current(),
              i = null,
              r = t - this.relative(n),
              o = (r > 0) - (r < 0),
              s = this._items.length,
              a = this.minimum(),
              l = this.maximum();
            (this.settings.loop
              ? (!this.settings.rewind && Math.abs(r) > s / 2 && (r += -1 * o * s),
                (i = (((((t = n + r) - a) % s) + s) % s) + a) !== t &&
                  i - r <= l &&
                  i - r > 0 &&
                  ((n = i - r), (t = i), this.reset(n)))
              : (t = this.settings.rewind ? ((t % (l += 1)) + l) % l : Math.max(a, Math.min(l, t))),
              this.speed(this.duration(n, t, e)),
              this.current(t),
              this.isVisible() && this.update());
          }),
          (o.prototype.next = function (t) {
            ((t = t || !1), this.to(this.relative(this.current()) + 1, t));
          }),
          (o.prototype.prev = function (t) {
            ((t = t || !1), this.to(this.relative(this.current()) - 1, t));
          }),
          (o.prototype.onTransitionEnd = function (t) {
            if (
              t !== r &&
              (t.stopPropagation(), (t.target || t.srcElement || t.originalTarget) !== this.$stage.get(0))
            )
              return !1;
            (this.leave("animating"), this.trigger("translated"));
          }),
          (o.prototype.viewport = function () {
            var i;
            return (
              this.options.responsiveBaseElement !== e
                ? (i = t(this.options.responsiveBaseElement).width())
                : e.innerWidth
                  ? (i = e.innerWidth)
                  : n.documentElement && n.documentElement.clientWidth
                    ? (i = n.documentElement.clientWidth)
                    : console.warn("Can not detect viewport width."),
              i
            );
          }),
          (o.prototype.replace = function (e) {
            (this.$stage.empty(),
              (this._items = []),
              e && (e = e instanceof i ? e : t(e)),
              this.settings.nestedItemSelector && (e = e.find("." + this.settings.nestedItemSelector)),
              e
                .filter(function () {
                  return 1 === this.nodeType;
                })
                .each(
                  t.proxy(function (t, e) {
                    ((e = this.prepare(e)),
                      this.$stage.append(e),
                      this._items.push(e),
                      this._mergers.push(
                        1 * e.find("[data-merge]").addBack("[data-merge]").attr("data-merge") || 1,
                      ));
                  }, this),
                ),
              this.reset(this.isNumeric(this.settings.startPosition) ? this.settings.startPosition : 0),
              this.invalidate("items"));
          }),
          (o.prototype.add = function (e, n) {
            var o = this.relative(this._current);
            ((n = n === r ? this._items.length : this.normalize(n, !0)),
              (e = e instanceof i ? e : t(e)),
              this.trigger("add", { content: e, position: n }),
              (e = this.prepare(e)),
              0 === this._items.length || n === this._items.length
                ? (0 === this._items.length && this.$stage.append(e),
                  0 !== this._items.length && this._items[n - 1].after(e),
                  this._items.push(e),
                  this._mergers.push(
                    1 * e.find("[data-merge]").addBack("[data-merge]").attr("data-merge") || 1,
                  ))
                : (this._items[n].before(e),
                  this._items.splice(n, 0, e),
                  this._mergers.splice(
                    n,
                    0,
                    1 * e.find("[data-merge]").addBack("[data-merge]").attr("data-merge") || 1,
                  )),
              this._items[o] && this.reset(this._items[o].index()),
              this.invalidate("items"),
              this.trigger("added", { content: e, position: n }));
          }),
          (o.prototype.remove = function (t) {
            (t = this.normalize(t, !0)) !== r &&
              (this.trigger("remove", { content: this._items[t], position: t }),
              this._items[t].remove(),
              this._items.splice(t, 1),
              this._mergers.splice(t, 1),
              this.invalidate("items"),
              this.trigger("removed", { content: null, position: t }));
          }),