                        ((t._ts < 0 || t._dp._ts < 0) && !Si(t))))
                      ? 0
                      : 1,
                  c = t._rDelay,
                  u = 0;
                if (
                  (c &&
                    t._repeat &&
                    ((u = Mi(0, t._tDur, e)),
                    (o = gi(u, c)),
                    t._yoyo && 1 & o && (l = 1 - l),
                    o !== gi(t._tTime, c) &&
                      ((a = 1 - l), t.vars.repeatRefresh && t._initted && t.invalidate())),
                  l !== a || je || i || t._zTime === Je || (!e && t._zTime))
                ) {
                  if (!t._initted && xi(t, e, i, n, u)) return;
                  for (
                    s = t._zTime,
                      t._zTime = e || (n ? Je : 0),
                      n || (n = e && !s),
                      t.ratio = l,
                      t._from && (l = 1 - l),
                      t._time = 0,
                      t._tTime = u,
                      r = t._pt;
                    r;
                  )
                    (r.r(l, r.d), (r = r._next));
                  (e < 0 && pi(t, e, 0, !0),
                    t._onUpdate && !n && Xi(t, "onUpdate"),
                    u && t._repeat && !n && t.parent && Xi(t, "onRepeat"),
                    (e >= t._tDur || e < 0) &&
                      t.ratio === l &&
                      (l && ui(t, 1),
                      n || je || (Xi(t, l ? "onComplete" : "onReverseComplete", !0), t._prom && t._prom())));
                } else t._zTime || (t._zTime = e);
              })(this, t, e, n);
            return this;
          }),
          (n.targets = function () {
            return this._targets;
          }),
          (n.invalidate = function (e) {
            return (
              (!e || !this.vars.runBackwards) && (this._startAt = 0),
              (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
              (this._ptLookup = []),
              this.timeline && this.timeline.invalidate(e),
              t.prototype.invalidate.call(this, e)
            );
          }),
          (n.resetTo = function (t, e, n, i, r) {
            ($e || or.wake(), this._ts || this.play());
            var o = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
            return (
              this._initted || Er(this, o),
              (function (t, e, n, i, r, o, s, a) {
                var l,
                  c,
                  u,
                  h,
                  p = ((t._pt && t._ptCache) || (t._ptCache = {}))[e];
                if (!p)
                  for (p = t._ptCache[e] = [], u = t._ptLookup, h = t._targets.length; h--;) {
                    if ((l = u[h][e]) && l.d && l.d._pt)
                      for (l = l.d._pt; l && l.p !== e && l.fp !== e;) l = l._next;
                    if (!l)
                      return (
                        (br = 1),
                        (t.vars[e] = "+=0"),
                        Er(t, s),
                        (br = 0),
                        a ? Pn(e + " not eligible for reset. Try splitting into individual properties") : 1
                      );
                    p.push(l);
                  }
                for (h = p.length; h--;)
                  (((l = (c = p[h])._pt || c).s = (!i && 0 !== i) || r ? l.s + (i || 0) + o * l.c : i),
                    (l.c = n - l.s),
                    c.e && (c.e = Yn(n) + Di(c.e)),
                    c.b && (c.b = l.s + Di(c.b)));
              })(this, t, e, n, i, this._ease(o / this._dur), o, r)
                ? this.resetTo(t, e, n, i, 1)
                : (yi(this, 0),
                  this.parent || li(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0),
                  this.render(0))
            );
          }),
          (n.kill = function (t, e) {
            if ((void 0 === e && (e = "all"), !(t || (e && "all" !== e))))
              return (
                (this._lazy = this._pt = 0),
                this.parent ? Vi(this) : this.scrollTrigger && this.scrollTrigger.kill(!!je),
                this
              );
            if (this.timeline) {
              var n = this.timeline.totalDuration();
              return (
                this.timeline.killTweensOf(t, e, _r && !0 !== _r.vars.overwrite)._first || Vi(this),
                this.parent &&
                  n !== this.timeline.totalDuration() &&
                  Ei(this, (this._dur * this.timeline._tDur) / n, 0, 1),
                this
              );
            }
            var i,
              r,
              o,
              s,
              a,
              l,
              c,
              u = this._targets,
              h = t ? Ri(t) : u,
              p = this._ptLookup,
              f = this._pt;
            if (
              (!e || "all" === e) &&
              (function (t, e) {
                for (var n = t.length, i = n === e.length; i && n-- && t[n] === e[n];);
                return n < 0;
              })(u, h)
            )
              return ("all" === e && (this._pt = 0), Vi(this));
            for (
              i = this._op = this._op || [],
                "all" !== e &&
                  (an(e) &&
                    ((a = {}),
                    Vn(e, function (t) {
                      return (a[t] = 1);
                    }),
                    (e = a)),
                  (e = (function (t, e) {
                    var n,
                      i,
                      r,
                      o,
                      s = t[0] ? Un(t[0]).harness : 0,
                      a = s && s.aliases;
                    if (!a) return e;
                    for (i in ((n = ri({}, e)), a))
                      if ((i in n)) for (r = (o = a[i].split(",")).length; r--;) n[o[r]] = n[i];
                    return n;
                  })(u, e))),
                c = u.length;
              c--;
            )
              if (~h.indexOf(u[c]))
                for (a in ((r = p[c]),
                "all" === e ? ((i[c] = e), (s = r), (o = {})) : ((o = i[c] = i[c] || {}), (s = e)),
                s))
                  ((l = r && r[a]) &&
                    (("kill" in l.d && !0 !== l.d.kill(a)) || ci(this, l, "_pt"), delete r[a]),
                    "all" !== o && (o[a] = 1));
            return (this._initted && !this._pt && f && Vi(this), this);
          }),
          (e.to = function (t, n) {
            return new e(t, n, arguments[2]);
          }),
          (e.from = function (t, e) {
            return Ai(1, arguments);
          }),
          (e.delayedCall = function (t, n, i, r) {
            return new e(n, 0, {
              immediateRender: !1,
              lazy: !1,
              overwrite: !1,
              delay: t,
              onComplete: n,
              onReverseComplete: n,
              onCompleteParams: i,
              onReverseCompleteParams: i,
              callbackScope: r,
            });
          }),
          (e.fromTo = function (t, e, n) {
            return Ai(2, arguments);
          }),
          (e.set = function (t, n) {
            return ((n.duration = 0), n.repeatDelay || (n.repeat = 0), new e(t, n));
          }),
          (e.killTweensOf = function (t, e, n) {
            return Ie.killTweensOf(t, e, n);
          }),
          e
        );
      })(yr);
      (ii(Pr.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 }),
        Vn("staggerTo,staggerFrom,staggerFromTo", function (t) {
          Pr[t] = function () {
            var e = new wr(),
              n = zi.call(arguments, 0);
            return (n.splice("staggerFromTo" === t ? 5 : 4, 0, 0), e[t].apply(e, n));
          };
        }));
      var Mr = function (t, e, n) {
          return (t[e] = n);
        },
        Dr = function (t, e, n) {
          return t[e](n);
        },
        zr = function (t, e, n, i) {
          return t[e](i.fp, n);
        },
        jr = function (t, e, n) {
          return t.setAttribute(e, n);
        },
        Rr = function (t, e) {
          return ln(t[e]) ? Dr : un(t[e]) && t.setAttribute ? jr : Mr;
        },
        Ir = function (t, e) {
          return e.set(e.t, e.p, Math.round(1e6 * (e.s + e.c * t)) / 1e6, e);
        },
        Lr = function (t, e) {
          return e.set(e.t, e.p, !!(e.s + e.c * t), e);
        },
        Nr = function (t, e) {
          var n = e._pt,
            i = "";
          if (!t && e.b) i = e.b;
          else if (1 === t && e.e) i = e.e;
          else {
            for (; n;)
              ((i = n.p + (n.m ? n.m(n.s + n.c * t) : Math.round(1e4 * (n.s + n.c * t)) / 1e4) + i),
                (n = n._next));
            i += e.c;
          }
          e.set(e.t, e.p, i, e);
        },
        Hr = function (t, e) {
          for (var n = e._pt; n;) (n.r(t, n.d), (n = n._next));
        },
        Fr = function (t, e, n, i) {
          for (var r, o = this._pt; o;) ((r = o._next), o.p === i && o.modifier(t, e, n), (o = r));
        },
        qr = function (t) {
          for (var e, n, i = this._pt; i;)
            ((n = i._next),
              (i.p === t && !i.op) || i.op === t ? ci(this, i, "_pt") : i.dep || (e = 1),
              (i = n));
          return !e;
        },
        Br = function (t, e, n, i) {
          i.mSet(t, e, i.m.call(i.tween, n, i.mt), i);
        },
        $r = function (t) {
          for (var e, n, i, r, o = t._pt; o;) {
            for (e = o._next, n = i; n && n.pr > o.pr;) n = n._next;
            ((o._prev = n ? n._prev : r) ? (o._prev._next = o) : (i = o),
              (o._next = n) ? (n._prev = o) : (r = o),
              (o = e));
          }
          t._pt = i;
        },
        Wr = (function () {
          function t(t, e, n, i, r, o, s, a, l) {
            ((this.t = e),
              (this.s = i),
              (this.c = r),
              (this.p = n),
              (this.r = o || Ir),
              (this.d = s || this),
              (this.set = a || Mr),
              (this.pr = l || 0),
              (this._next = t),
              t && (t._prev = this));
          }
          return (
            (t.prototype.modifier = function (t, e, n) {
              ((this.mSet = this.mSet || this.set),
                (this.set = Br),
                (this.m = t),
                (this.mt = n),
                (this.tween = e));
            }),
            t
          );
        })();
      (Vn(
        $n +
          "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",
        function (t) {
          return (In[t] = 1);
        },
      ),
        (Cn.TweenMax = Cn.TweenLite = Pr),
        (Cn.TimelineLite = Cn.TimelineMax = wr),
        (Ie = new wr({
          sortChildren: !1,
          defaults: Qe,
          autoRemoveChildren: !0,
          id: "root",
          smoothChildTiming: !0,
        })),
        (Ze.stringFilter = rr));
      var Ur = [],
        Xr = {},
        Vr = [],
        Yr = 0,
        Gr = 0,
        Zr = function (t) {
          return (Xr[t] || Vr).map(function (t) {
            return t();
          });
        },
        Qr = function () {
          var t = Date.now(),
            e = [];
          t - Yr > 2 &&
            (Zr("matchMediaInit"),
            Ur.forEach(function (t) {
              var n,
                i,
                r,
                o,
                s = t.queries,
                a = t.conditions;
              for (i in s)
                ((n = Le.matchMedia(s[i]).matches) && (r = 1), n !== a[i] && ((a[i] = n), (o = 1)));
              o && (t.revert(), r && e.push(t));
            }),
            Zr("matchMediaRevert"),
            e.forEach(function (t) {
              return t.onMatch(t, function (e) {
                return t.add(null, e);
              });
            }),
            (Yr = t),
            Zr("matchMedia"));
        },
        Kr = (function () {
          function t(t, e) {
            ((this.selector = e && Ii(e)),
              (this.data = []),
              (this._r = []),
              (this.isReverted = !1),
              (this.id = Gr++),
              t && this.add(t));
          }
          var e = t.prototype;
          return (
            (e.add = function (t, e, n) {
              ln(t) && ((n = e), (e = t), (t = ln));
              var i = this,
                r = function () {
                  var t,
                    r = Re,
                    o = i.selector;
                  return (
                    r && r !== i && r.data.push(i),
                    n && (i.selector = Ii(n)),
                    (Re = i),
                    (t = e.apply(i, arguments)),
                    ln(t) && i._r.push(t),
                    (Re = r),
                    (i.selector = o),
                    (i.isReverted = !1),
                    t
                  );
                };
              return (
                (i.last = r),
                t === ln
                  ? r(i, function (t) {
                      return i.add(null, t);
                    })
                  : t
                    ? (i[t] = r)
                    : r
              );
            }),
            (e.ignore = function (t) {
              var e = Re;
              ((Re = null), t(this), (Re = e));
            }),
            (e.getTweens = function () {
              var e = [];
              return (
                this.data.forEach(function (n) {
                  return n instanceof t
                    ? e.push.apply(e, n.getTweens())
                    : n instanceof Pr && !(n.parent && "nested" === n.parent.data) && e.push(n);
                }),
                e
              );
            }),
            (e.clear = function () {
              this._r.length = this.data.length = 0;
            }),
            (e.kill = function (t, e) {
              var n = this;
              if (
                (t
                  ? (function () {
                      for (var e, i = n.getTweens(), r = n.data.length; r--;)
                        "isFlip" === (e = n.data[r]).data &&
                          (e.revert(),
                          e.getChildren(!0, !0, !1).forEach(function (t) {
                            return i.splice(i.indexOf(t), 1);
                          }));
                      for (
                        i
                          .map(function (t) {
                            return {
                              g:
                                t._dur || t._delay || (t._sat && !t._sat.vars.immediateRender)
                                  ? t.globalTime(0)
                                  : -1 / 0,
                              t,
                            };
                          })
                          .sort(function (t, e) {
                            return e.g - t.g || -1 / 0;
                          })
                          .forEach(function (e) {
                            return e.t.revert(t);
                          }),
                          r = n.data.length;
                        r--;
                      )
                        (e = n.data[r]) instanceof wr
                          ? "nested" !== e.data && (e.scrollTrigger && e.scrollTrigger.revert(), e.kill())
                          : !(e instanceof Pr) && e.revert && e.revert(t);
                      (n._r.forEach(function (e) {
                        return e(t, n);
                      }),
                        (n.isReverted = !0));
                    })()
                  : this.data.forEach(function (t) {
                      return t.kill && t.kill();
                    }),
                this.clear(),
                e)
              )
                for (var i = Ur.length; i--;) Ur[i].id === this.id && Ur.splice(i, 1);
            }),
            (e.revert = function (t) {
              this.kill(t || {});
            }),
            t
          );
        })(),
        Jr = (function () {
          function t(t) {
            ((this.contexts = []), (this.scope = t), Re && Re.data.push(this));
          }
          var e = t.prototype;
          return (
            (e.add = function (t, e, n) {
              hn(t) || (t = { matches: t });
              var i,
                r,
                o,
                s = new Kr(0, n || this.scope),
                a = (s.conditions = {});
              for (r in (Re && !s.selector && (s.selector = Re.selector),
              this.contexts.push(s),
              (e = s.add("onMatch", e)),
              (s.queries = t),
              t))
                "all" === r
                  ? (o = 1)
                  : (i = Le.matchMedia(t[r])) &&
                    (Ur.indexOf(s) < 0 && Ur.push(s),
                    (a[r] = i.matches) && (o = 1),
                    i.addListener ? i.addListener(Qr) : i.addEventListener("change", Qr));
              return (
                o &&
                  e(s, function (t) {
                    return s.add(null, t);
                  }),
                this
              );
            }),
            (e.revert = function (t) {
              this.kill(t || {});
            }),
            (e.kill = function (t) {
              this.contexts.forEach(function (e) {
                return e.kill(t, !0);
              });
            }),
            t
          );
        })(),
        to = {
          registerPlugin: function () {
            for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
            e.forEach(function (t) {
              return Gi(t);
            });
          },
          timeline: function (t) {
            return new wr(t);
          },
          getTweensOf: function (t, e) {
            return Ie.getTweensOf(t, e);
          },
          getProperty: function (t, e, n, i) {
            an(t) && (t = Ri(t)[0]);
            var r = Un(t || {}).get,
              o = n ? ni : ei;
            return (
              "native" === n && (n = ""),
              t
                ? e
                  ? o(((Hn[e] && Hn[e].get) || r)(t, e, n, i))
                  : function (e, n, i) {
                      return o(((Hn[e] && Hn[e].get) || r)(t, e, n, i));
                    }
                : t
            );
          },
          quickSetter: function (t, e, n) {
            if ((t = Ri(t)).length > 1) {
              var i = t.map(function (t) {
                  return io.quickSetter(t, e, n);
                }),
                r = i.length;
              return function (t) {
                for (var e = r; e--;) i[e](t);
              };
            }
            t = t[0] || {};
            var o = Hn[e],
              s = Un(t),
              a = (s.harness && (s.harness.aliases || {})[e]) || e,
              l = o
                ? function (e) {
                    var i = new o();
                    ((Be._pt = 0), i.init(t, n ? e + n : e, Be, 0, [t]), i.render(1, i), Be._pt && Hr(1, Be));
                  }
                : s.set(t, a);
            return o
              ? l
              : function (e) {
                  return l(t, a, n ? e + n : e, s, 1);
                };
          },
          quickTo: function (t, e, n) {
            var i,
              r = io.to(t, ii((((i = {})[e] = "+=0.1"), (i.paused = !0), (i.stagger = 0), i), n || {})),
              o = function (t, n, i) {
                return r.resetTo(e, t, n, i);
              };
            return ((o.tween = r), o);
          },
          isTweening: function (t) {
            return Ie.getTweensOf(t, !0).length > 0;
          },
          defaults: function (t) {
            return (t && t.ease && (t.ease = pr(t.ease, Qe.ease)), oi(Qe, t || {}));
          },
          config: function (t) {
            return oi(Ze, t || {});
          },
          registerEffect: function (t) {
            var e = t.name,
              n = t.effect,
              i = t.plugins,
              r = t.defaults,
              o = t.extendTimeline;
            ((i || "").split(",").forEach(function (t) {
              return t && !Hn[t] && !Cn[t] && Pn(e + " effect requires " + t + " plugin.");
            }),
              (Fn[e] = function (t, e, i) {
                return n(Ri(t), ii(e || {}, r), i);
              }),
              o &&
                (wr.prototype[e] = function (t, n, i) {
                  return this.add(Fn[e](t, hn(n) ? n : (i = n) && {}, this), i);
                }));
          },
          registerEase: function (t, e) {
            ar[t] = pr(e);
          },
          parseEase: function (t, e) {
            return arguments.length ? pr(t, e) : ar;
          },
          getById: function (t) {
            return Ie.getById(t);
          },
          exportRoot: function (t, e) {
            void 0 === t && (t = {});
            var n,
              i,
              r = new wr(t);
            for (
              r.smoothChildTiming = pn(t.smoothChildTiming),
                Ie.remove(r),
                r._dp = 0,
                r._time = r._tTime = Ie._time,
                n = Ie._first;
              n;
            )
              ((i = n._next),
                (!e && !n._dur && n instanceof Pr && n.vars.onComplete === n._targets[0]) ||
                  _i(r, n, n._start - n._delay),
                (n = i));
            return (_i(Ie, r, 0), r);
          },
          context: function (t, e) {
            return t ? new Kr(t, e) : Re;
          },
          matchMedia: function (t) {
            return new Jr(t);
          },
          matchMediaRefresh: function () {
            return (
              Ur.forEach(function (t) {
                var e,
                  n,
                  i = t.conditions;
                for (n in i) i[n] && ((i[n] = !1), (e = 1));
                e && t.revert();
              }) || Qr()
            );
          },
          addEventListener: function (t, e) {
            var n = Xr[t] || (Xr[t] = []);
            ~n.indexOf(e) || n.push(e);
          },
          removeEventListener: function (t, e) {
            var n = Xr[t],
              i = n && n.indexOf(e);
            i >= 0 && n.splice(i, 1);
          },
          utils: {
            wrap: function t(e, n, i) {
              var r = n - e;
              return mn(e)
                ? Bi(e, t(0, e.length), n)
                : Pi(i, function (t) {
                    return ((r + ((t - e) % r)) % r) + e;
                  });
            },
            wrapYoyo: function t(e, n, i) {
              var r = n - e,
                o = 2 * r;
              return mn(e)
                ? Bi(e, t(0, e.length - 1), n)
                : Pi(i, function (t) {
                    return e + ((t = (o + ((t - e) % o)) % o || 0) > r ? o - t : t);
                  });
            },
            distribute: Ni,
            random: qi,
            snap: Fi,
            normalize: function (t, e, n) {
              return Wi(t, e, 0, 1, n);
            },
            getUnit: Di,
            clamp: function (t, e, n) {
              return Pi(n, function (n) {
                return Mi(t, e, n);
              });
            },
            splitColor: Ji,
            toArray: Ri,
            selector: Ii,
            mapRange: Wi,
            pipe: function () {
              for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
              return function (t) {
                return e.reduce(function (t, e) {
                  return e(t);
                }, t);
              };
            },
            unitize: function (t, e) {
              return function (n) {
                return t(parseFloat(n)) + (e || Di(n));
              };
            },
            interpolate: function t(e, n, i, r) {
              var o = isNaN(e + n)
                ? 0
                : function (t) {
                    return (1 - t) * e + t * n;
                  };
              if (!o) {
                var s,
                  a,
                  l,
                  c,
                  u,
                  h = an(e),
                  p = {};
                if ((!0 === i && (r = 1) && (i = null), h)) ((e = { p: e }), (n = { p: n }));
                else if (mn(e) && !mn(n)) {
                  for (l = [], c = e.length, u = c - 2, a = 1; a < c; a++) l.push(t(e[a - 1], e[a]));
                  (c--,
                    (o = function (t) {
                      t *= c;
                      var e = Math.min(u, ~~t);
                      return l[e](t - e);
                    }),
                    (i = n));
                } else r || (e = ri(mn(e) ? [] : {}, e));
                if (!l) {
                  for (s in n) Tr.call(p, e, s, "get", n[s]);
                  o = function (t) {
                    return Hr(t, p) || (h ? e.p : e);
                  };
                }
              }
              return Pi(i, o);
            },
            shuffle: Li,
          },
          install: On,
          effects: Fn,
          ticker: or,
          updateRoot: wr.updateRoot,
          plugins: Hn,
          globalTimeline: Ie,
          core: {
            PropTween: Wr,
            globals: Mn,
            Tween: Pr,
            Timeline: wr,
            Animation: yr,
            getCache: Un,
            _removeLinkedListItem: ci,
            reverting: function () {
              return je;
            },
            context: function (t) {
              return (t && Re && (Re.data.push(t), (t._ctx = Re)), Re);
            },
            suppressOverwrites: function (t) {
              return (ze = t);
            },
          },
        };
      (Vn("to,from,fromTo,delayedCall,set,killTweensOf", function (t) {
        return (to[t] = Pr[t]);
      }),
        or.add(wr.updateRoot),
        (Be = to.to({}, { duration: 0 })));
      var eo = function (t, e) {
          for (var n = t._pt; n && n.p !== e && n.op !== e && n.fp !== e;) n = n._next;
          return n;
        },
        no = function (t, e) {
          return {
            name: t,
            headless: 1,
            rawVars: 1,
            init: function (t, n, i) {
              i._onInit = function (t) {
                var i, r;
                if (
                  (an(n) &&
                    ((i = {}),
                    Vn(n, function (t) {
                      return (i[t] = 1);
                    }),
                    (n = i)),
                  e)
                ) {
                  for (r in ((i = {}), n)) i[r] = e(n[r]);
                  n = i;
                }
                !(function (t, e) {
                  var n,
                    i,
                    r,
                    o = t._targets;
                  for (n in e)
                    for (i = o.length; i--;)
                      (r = t._ptLookup[i][n]) &&
                        (r = r.d) &&
                        (r._pt && (r = eo(r, n)), r && r.modifier && r.modifier(e[n], t, o[i], n));
                })(t, n);
              };
            },
          };
        },
        io =
          to.registerPlugin(
            {
              name: "attr",
              init: function (t, e, n, i, r) {
                var o, s, a;
                for (o in ((this.tween = n), e))
                  ((a = t.getAttribute(o) || ""),
                    ((s = this.add(t, "setAttribute", (a || 0) + "", e[o], i, r, 0, 0, o)).op = o),
                    (s.b = a),
                    this._props.push(o));
              },
              render: function (t, e) {
                for (var n = e._pt; n;) (je ? n.set(n.t, n.p, n.b, n) : n.r(t, n.d), (n = n._next));
              },
            },
            {
              name: "endArray",
              headless: 1,
              init: function (t, e) {
                for (var n = e.length; n--;) this.add(t, n, t[n] || 0, e[n], 0, 0, 0, 0, 0, 1);
              },
            },
            no("roundProps", Hi),
            no("modifiers"),
            no("snap", Fi),
          ) || to;
      ((Pr.version = wr.version = io.version = "3.15.0"),
        (Fe = 1),
        fn() && sr(),
        ar.Power0,
        ar.Power1,
        ar.Power2,
        ar.Power3,
        ar.Power4,
        ar.Linear,
        ar.Quad,
        ar.Cubic,
        ar.Quart,
        ar.Quint,
        ar.Strong,
        ar.Elastic,
        ar.Back,
        ar.SteppedEase,
        ar.Bounce,
        ar.Sine,
        ar.Expo,
        ar.Circ);
      var ro,
        oo,
        so,
        ao,
        lo,
        co,
        uo,
        ho,
        po = {},
        fo = 180 / Math.PI,
        go = Math.PI / 180,
        mo = Math.atan2,
        vo = /([A-Z])/g,
        yo = /(left|right|width|margin|padding|x)/i,
        wo = /[\s,\(]\S/,
        _o = { autoAlpha: "opacity,visibility", scale: "scaleX,scaleY", alpha: "opacity" },
        bo = function (t, e) {
          return e.set(e.t, e.p, Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u, e);
        },
        xo = function (t, e) {
          return e.set(e.t, e.p, 1 === t ? e.e : Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u, e);
        },
        To = function (t, e) {
          return e.set(e.t, e.p, t ? Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u : e.b, e);
        },
        So = function (t, e) {
          return e.set(e.t, e.p, 1 === t ? e.e : t ? Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u : e.b, e);
        },
        Eo = function (t, e) {
          var n = e.s + e.c * t;
          e.set(e.t, e.p, ~~(n + (n < 0 ? -0.5 : 0.5)) + e.u, e);
        },
        Co = function (t, e) {
          return e.set(e.t, e.p, t ? e.e : e.b, e);
        },
        ko = function (t, e) {
          return e.set(e.t, e.p, 1 !== t ? e.b : e.e, e);
        },
        Oo = function (t, e, n) {
          return (t.style[e] = n);
        },
        Ao = function (t, e, n) {
          return t.style.setProperty(e, n);
        },
        Po = function (t, e, n) {
          return (t._gsap[e] = n);
        },
        Mo = function (t, e, n) {
          return (t._gsap.scaleX = t._gsap.scaleY = n);
        },
        Do = function (t, e, n, i, r) {
          var o = t._gsap;
          ((o.scaleX = o.scaleY = n), o.renderTransform(r, o));
        },
        zo = function (t, e, n, i, r) {
          var o = t._gsap;
          ((o[e] = n), o.renderTransform(r, o));
        },
        jo = "transform",
        Ro = jo + "Origin",
        Io = function t(e, n) {
          var i = this,
            r = this.target,
            o = r.style,
            s = r._gsap;
          if (e in po && o) {
            if (((this.tfm = this.tfm || {}), "transform" === e))
              return _o.transform.split(",").forEach(function (e) {
                return t.call(i, e, n);
              });
            if (
              (~(e = _o[e] || e).indexOf(",")
                ? e.split(",").forEach(function (t) {
                    return (i.tfm[t] = ts(r, t));
                  })
                : (this.tfm[e] = s.x ? s[e] : ts(r, e)),
              e === Ro && (this.tfm.zOrigin = s.zOrigin),
              this.props.indexOf(jo) >= 0)
            )
              return;
            (s.svg && ((this.svgo = r.getAttribute("data-svg-origin")), this.props.push(Ro, n, "")),
              (e = jo));
          }
          (o || n) && this.props.push(e, n, o[e]);
        },
        Lo = function (t) {
          t.translate &&
            (t.removeProperty("translate"), t.removeProperty("scale"), t.removeProperty("rotate"));
        },
        No = function () {
          var t,
            e,
            n = this.props,
            i = this.target,
            r = i.style,
            o = i._gsap;
          for (t = 0; t < n.length; t += 3)
            n[t + 1]
              ? 2 === n[t + 1]
                ? i[n[t]](n[t + 2])
                : (i[n[t]] = n[t + 2])
              : n[t + 2]
                ? (r[n[t]] = n[t + 2])
                : r.removeProperty("--" === n[t].substr(0, 2) ? n[t] : n[t].replace(vo, "-$1").toLowerCase());
          if (this.tfm) {
            for (e in this.tfm) o[e] = this.tfm[e];
            (o.svg && (o.renderTransform(), i.setAttribute("data-svg-origin", this.svgo || "")),
              ((t = uo()) && t.isStart) ||
                r[jo] ||
                (Lo(r),
                o.zOrigin &&
                  r[Ro] &&
                  ((r[Ro] += " " + o.zOrigin + "px"), (o.zOrigin = 0), o.renderTransform()),
                (o.uncache = 1)));
          }
        },
        Ho = function (t, e) {
          var n = { target: t, props: [], revert: No, save: Io };
          return (
            t._gsap || io.core.getCache(t),
            e &&
              t.style &&
              t.nodeType &&
              e.split(",").forEach(function (t) {
                return n.save(t);
              }),
            n
          );
        },
        Fo = function (t, e) {
          var n = oo.createElementNS
            ? oo.createElementNS((e || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t)
            : oo.createElement(t);
          return n && n.style ? n : oo.createElement(t);
        },
        qo = function t(e, n, i) {
          var r = getComputedStyle(e);
          return (
            r[n] ||
            r.getPropertyValue(n.replace(vo, "-$1").toLowerCase()) ||
            r.getPropertyValue(n) ||
            (!i && t(e, $o(n) || n, 1)) ||
            ""
          );
        },
        Bo = "O,Moz,ms,Ms,Webkit".split(","),
        $o = function (t, e, n) {
          var i = (e || lo).style,
            r = 5;
          if (t in i && !n) return t;
          for (t = t.charAt(0).toUpperCase() + t.substr(1); r-- && !(Bo[r] + t in i););
          return r < 0 ? null : (3 === r ? "ms" : r >= 0 ? Bo[r] : "") + t;
        },
        Wo = function () {
          "undefined" != typeof window &&
            window.document &&
            ((ro = window),
            (oo = ro.document),
            (so = oo.documentElement),
            (lo = Fo("div") || { style: {} }),
            Fo("div"),
            (jo = $o(jo)),
            (Ro = jo + "Origin"),
            (lo.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0"),
            (ho = !!$o("perspective")),
            (uo = io.core.reverting),
            (ao = 1));
        },
        Uo = function (t) {
          var e,
            n = t.ownerSVGElement,
            i = Fo("svg", (n && n.getAttribute("xmlns")) || "http://www.w3.org/2000/svg"),
            r = t.cloneNode(!0);
          ((r.style.display = "block"), i.appendChild(r), so.appendChild(i));
          try {
            e = r.getBBox();
          } catch (t) {}
          return (i.removeChild(r), so.removeChild(i), e);
        },
        Xo = function (t, e) {
          for (var n = e.length; n--;) if (t.hasAttribute(e[n])) return t.getAttribute(e[n]);
        },
        Vo = function (t) {
          var e, n;
          try {
            e = t.getBBox();
          } catch (i) {
            ((e = Uo(t)), (n = 1));
          }
          return (
            (e && (e.width || e.height)) || n || (e = Uo(t)),
            !e || e.width || e.x || e.y
              ? e
              : { x: +Xo(t, ["x", "cx", "x1"]) || 0, y: +Xo(t, ["y", "cy", "y1"]) || 0, width: 0, height: 0 }
          );
        },
        Yo = function (t) {
          return !(!t.getCTM || (t.parentNode && !t.ownerSVGElement) || !Vo(t));
        },
        Go = function (t, e) {
          if (e) {
            var n,
              i = t.style;
            (e in po && e !== Ro && (e = jo),
              i.removeProperty
                ? (("ms" !== (n = e.substr(0, 2)) && "webkit" !== e.substr(0, 6)) || (e = "-" + e),
                  i.removeProperty("--" === n ? e : e.replace(vo, "-$1").toLowerCase()))
                : i.removeAttribute(e));
          }
        },
        Zo = function (t, e, n, i, r, o) {
          var s = new Wr(t._pt, e, n, 0, 1, o ? ko : Co);
          return ((t._pt = s), (s.b = i), (s.e = r), t._props.push(n), s);
        },
        Qo = { deg: 1, rad: 1, turn: 1 },
        Ko = { grid: 1, flex: 1 },
        Jo = function t(e, n, i, r) {
          var o,
            s,
            a,
            l,
            c = parseFloat(i) || 0,
            u = (i + "").trim().substr((c + "").length) || "px",
            h = lo.style,
            p = yo.test(n),
            f = "svg" === e.tagName.toLowerCase(),
            d = (f ? "client" : "offset") + (p ? "Width" : "Height"),
            g = 100,
            m = "px" === r,
            v = "%" === r;
          if (r === u || !c || Qo[r] || Qo[u]) return c;
          if (
            ("px" !== u && !m && (c = t(e, n, i, "px")),
            (l = e.getCTM && Yo(e)),
            (v || "%" === u) && (po[n] || ~n.indexOf("adius")))
          )
            return (
              (o = l ? e.getBBox()[p ? "width" : "height"] : e[d]),
              Yn(v ? (c / o) * g : (c / 100) * o)
            );
          if (
            ((h[p ? "width" : "height"] = g + (m ? u : r)),
            (s =
              ("rem" !== r && ~n.indexOf("adius")) || ("em" === r && e.appendChild && !f) ? e : e.parentNode),
            l && (s = (e.ownerSVGElement || {}).parentNode),
            (s && s !== oo && s.appendChild) || (s = oo.body),
            (a = s._gsap) && v && a.width && p && a.time === or.time && !a.uncache)
          )
            return Yn((c / a.width) * g);
          if (!v || ("height" !== n && "width" !== n))
            ((v || "%" === u) && !Ko[qo(s, "display")] && (h.position = qo(e, "position")),
              s === e && (h.position = "static"),
              s.appendChild(lo),
              (o = lo[d]),
              s.removeChild(lo),
              (h.position = "absolute"));
          else {
            var y = e.style[n];
            ((e.style[n] = g + r), (o = e[d]), y ? (e.style[n] = y) : Go(e, n));
          }
          return (
            p && v && (((a = Un(s)).time = or.time), (a.width = s[d])),
            Yn(m ? (o * c) / g : o && c ? (g / o) * c : 0)
          );
        },
        ts = function (t, e, n, i) {
          var r;
          return (
            ao || Wo(),
            e in _o && "transform" !== e && ~(e = _o[e]).indexOf(",") && (e = e.split(",")[0]),
            po[e] && "transform" !== e
              ? ((r = ps(t, i)),
                (r =
                  "transformOrigin" !== e ? r[e] : r.svg ? r.origin : fs(qo(t, Ro)) + " " + r.zOrigin + "px"))
              : (!(r = t.style[e]) || "auto" === r || i || ~(r + "").indexOf("calc(")) &&
                (r = (os[e] && os[e](t, e, n)) || qo(t, e) || Xn(t, e) || ("opacity" === e ? 1 : 0)),
            n && !~(r + "").trim().indexOf(" ") ? Jo(t, e, r, n) + n : r
          );
        },
        es = function (t, e, n, i) {
          if (!n || "none" === n) {
            var r = $o(e, t, 1),
              o = r && qo(t, r, 1);
            o && o !== n ? ((e = r), (n = o)) : "borderColor" === e && (n = qo(t, "borderTopColor"));
          }
          var s,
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
            v = new Wr(this._pt, t.style, e, 0, 1, Nr),
            y = 0,
            w = 0;
          if (
            ((v.b = n),
            (v.e = i),
            (n += ""),
            "var(--" === (i += "").substring(0, 6) && (i = qo(t, i.substring(4, i.indexOf(")")))),
            "auto" === i &&
              ((h = t.style[e]), (t.style[e] = i), (i = qo(t, e) || i), h ? (t.style[e] = h) : Go(t, e)),
            rr((s = [n, i])),
            (i = s[1]),
            (l = (n = s[0]).match(bn) || []),
            (i.match(bn) || []).length)
          ) {
            for (; (a = bn.exec(i));)
              ((p = a[0]),
                (d = i.substring(y, a.index)),
                u ? (u = (u + 1) % 5) : ("rgba(" !== d.substr(-5) && "hsla(" !== d.substr(-5)) || (u = 1),
                p !== (h = l[w++] || "") &&
                  ((c = parseFloat(h) || 0),
                  (m = h.substr((c + "").length)),
                  "=" === p.charAt(1) && (p = Zn(c, p) + m),
                  (f = parseFloat(p)),
                  (g = p.substr((f + "").length)),
                  (y = bn.lastIndex - g.length),
                  g || ((g = g || Ze.units[e] || m), y === i.length && ((i += g), (v.e += g))),
                  m !== g && (c = Jo(t, e, h, g) || 0),
                  (v._pt = {
                    _next: v._pt,
                    p: d || 1 === w ? d : ",",
                    s: c,
                    c: f - c,
                    m: (u && u < 4) || "zIndex" === e ? Math.round : 0,
                  })));
            v.c = y < i.length ? i.substring(y, i.length) : "";
          } else v.r = "display" === e && "none" === i ? ko : Co;
          return (Tn.test(i) && (v.e = 0), (this._pt = v), v);
        },
        ns = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" },
        is = function (t) {
          var e = t.split(" "),
            n = e[0],
            i = e[1] || "50%";
          return (
            ("top" !== n && "bottom" !== n && "left" !== i && "right" !== i) || ((t = n), (n = i), (i = t)),
            (e[0] = ns[n] || n),
            (e[1] = ns[i] || i),
            e.join(" ")
          );
        },
        rs = function (t, e) {
          if (e.tween && e.tween._time === e.tween._dur) {
            var n,
              i,
              r,
              o = e.t,
              s = o.style,
              a = e.u,
              l = o._gsap;
            if ("all" === a || !0 === a) ((s.cssText = ""), (i = 1));
            else
              for (r = (a = a.split(",")).length; --r > -1;)
                ((n = a[r]), po[n] && ((i = 1), (n = "transformOrigin" === n ? Ro : jo)), Go(o, n));
            i &&
              (Go(o, jo),
              l &&
                (l.svg && o.removeAttribute("transform"),
                (s.scale = s.rotate = s.translate = "none"),
                ps(o, 1),
                (l.uncache = 1),
                Lo(s)));
          }
        },
        os = {
          clearProps: function (t, e, n, i, r) {
            if ("isFromStart" !== r.data) {
              var o = (t._pt = new Wr(t._pt, e, n, 0, 0, rs));
              return ((o.u = i), (o.pr = -10), (o.tween = r), t._props.push(n), 1);
            }
          },
        },
        ss = [1, 0, 0, 1, 0, 0],
        as = {},
        ls = function (t) {
          return "matrix(1, 0, 0, 1, 0, 0)" === t || "none" === t || !t;
        },
        cs = function (t) {
          var e = qo(t, jo);
          return ls(e) ? ss : e.substr(7).match(_n).map(Yn);
        },
        us = function (t, e) {
          var n,
            i,
            r,
            o,
            s = t._gsap || Un(t),
            a = t.style,
            l = cs(t);
          return s.svg && t.getAttribute("transform")
            ? "1,0,0,1,0,0" ===
              (l = [(r = t.transform.baseVal.consolidate().matrix).a, r.b, r.c, r.d, r.e, r.f]).join(",")
              ? ss
              : l
            : (l !== ss ||
                t.offsetParent ||
                t === so ||
                s.svg ||
                ((r = a.display),
                (a.display = "block"),
                ((n = t.parentNode) && (t.offsetParent || t.getBoundingClientRect().width)) ||
                  ((o = 1), (i = t.nextElementSibling), so.appendChild(t)),
                (l = cs(t)),
                r ? (a.display = r) : Go(t, "display"),
                o && (i ? n.insertBefore(t, i) : n ? n.appendChild(t) : so.removeChild(t))),
              e && l.length > 6 ? [l[0], l[1], l[4], l[5], l[12], l[13]] : l);
        },
        hs = function (t, e, n, i, r, o) {
          var s,
            a,
            l,
            c = t._gsap,
            u = r || us(t, !0),
            h = c.xOrigin || 0,
            p = c.yOrigin || 0,
            f = c.xOffset || 0,
            d = c.yOffset || 0,
            g = u[0],
            m = u[1],
            v = u[2],
            y = u[3],
            w = u[4],
            _ = u[5],
            b = e.split(" "),
            x = parseFloat(b[0]) || 0,
            T = parseFloat(b[1]) || 0;
          (n
            ? u !== ss &&
              (a = g * y - m * v) &&
              ((l = x * (-m / a) + T * (g / a) - (g * _ - m * w) / a),
              (x = x * (y / a) + T * (-v / a) + (v * _ - y * w) / a),
              (T = l))
            : ((x = (s = Vo(t)).x + (~b[0].indexOf("%") ? (x / 100) * s.width : x)),
              (T = s.y + (~(b[1] || b[0]).indexOf("%") ? (T / 100) * s.height : T))),
            i || (!1 !== i && c.smooth)
              ? ((w = x - h),
                (_ = T - p),
                (c.xOffset = f + (w * g + _ * v) - w),
                (c.yOffset = d + (w * m + _ * y) - _))
              : (c.xOffset = c.yOffset = 0),
            (c.xOrigin = x),
            (c.yOrigin = T),
            (c.smooth = !!i),
            (c.origin = e),
            (c.originIsAbsolute = !!n),
            (t.style[Ro] = "0px 0px"),
            o &&
              (Zo(o, c, "xOrigin", h, x),
              Zo(o, c, "yOrigin", p, T),
              Zo(o, c, "xOffset", f, c.xOffset),
              Zo(o, c, "yOffset", d, c.yOffset)),
            t.setAttribute("data-svg-origin", x + " " + T));
        },
        ps = function (t, e) {
          var n = t._gsap || new vr(t);
          if ("x" in n && !e && !n.uncache) return n;
          var i,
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
            _,
            b,
            x,
            T,
            S,
            E,
            C,
            k,
            O,
            A,
            P,
            M,
            D,
            z,
            j,
            R = t.style,
            I = n.scaleX < 0,
            L = "px",
            N = "deg",
            H = getComputedStyle(t),
            F = qo(t, Ro) || "0";
          return (
            (i = r = o = l = c = u = h = p = f = 0),
            (s = a = 1),
            (n.svg = !(!t.getCTM || !Yo(t))),
            H.translate &&
              (("none" === H.translate && "none" === H.scale && "none" === H.rotate) ||
                (R[jo] =
                  ("none" !== H.translate
                    ? "translate3d(" + (H.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") "
                    : "") +
                  ("none" !== H.rotate ? "rotate(" + H.rotate + ") " : "") +
                  ("none" !== H.scale ? "scale(" + H.scale.split(" ").join(",") + ") " : "") +
                  ("none" !== H[jo] ? H[jo] : "")),
              (R.scale = R.rotate = R.translate = "none")),
            (m = us(t, n.svg)),
            n.svg &&
              (n.uncache
                ? ((k = t.getBBox()), (F = n.xOrigin - k.x + "px " + (n.yOrigin - k.y) + "px"), (C = ""))
                : (C = !e && t.getAttribute("data-svg-origin")),
              hs(t, C || F, !!C || n.originIsAbsolute, !1 !== n.smooth, m)),
            (d = n.xOrigin || 0),
            (g = n.yOrigin || 0),
            m !== ss &&
              ((_ = m[0]),
              (b = m[1]),
              (x = m[2]),
              (T = m[3]),
              (i = S = m[4]),
              (r = E = m[5]),
              6 === m.length
                ? ((s = Math.sqrt(_ * _ + b * b)),
                  (a = Math.sqrt(T * T + x * x)),
                  (l = _ || b ? mo(b, _) * fo : 0),
                  (h = x || T ? mo(x, T) * fo + l : 0) && (a *= Math.abs(Math.cos(h * go))),
                  n.svg && ((i -= d - (d * _ + g * x)), (r -= g - (d * b + g * T))))
                : ((j = m[6]),
                  (D = m[7]),
                  (A = m[8]),
                  (P = m[9]),
                  (M = m[10]),
                  (z = m[11]),
                  (i = m[12]),
                  (r = m[13]),
                  (o = m[14]),
                  (c = (v = mo(j, M)) * fo),
                  v &&
                    ((C = S * (y = Math.cos(-v)) + A * (w = Math.sin(-v))),
                    (k = E * y + P * w),
                    (O = j * y + M * w),
                    (A = S * -w + A * y),
                    (P = E * -w + P * y),
                    (M = j * -w + M * y),
                    (z = D * -w + z * y),
                    (S = C),
                    (E = k),
                    (j = O)),
                  (u = (v = mo(-x, M)) * fo),
                  v &&
                    ((y = Math.cos(-v)),
                    (z = T * (w = Math.sin(-v)) + z * y),
                    (_ = C = _ * y - A * w),
                    (b = k = b * y - P * w),
                    (x = O = x * y - M * w)),
                  (l = (v = mo(b, _)) * fo),
                  v &&
                    ((C = _ * (y = Math.cos(v)) + b * (w = Math.sin(v))),
                    (k = S * y + E * w),
                    (b = b * y - _ * w),
                    (E = E * y - S * w),
                    (_ = C),
                    (S = k)),
                  c && Math.abs(c) + Math.abs(l) > 359.9 && ((c = l = 0), (u = 180 - u)),
                  (s = Yn(Math.sqrt(_ * _ + b * b + x * x))),
                  (a = Yn(Math.sqrt(E * E + j * j))),
                  (v = mo(S, E)),
                  (h = Math.abs(v) > 2e-4 ? v * fo : 0),
                  (f = z ? 1 / (z < 0 ? -z : z) : 0)),
              n.svg &&
                ((C = t.getAttribute("transform")),
                (n.forceCSS = t.setAttribute("transform", "") || !ls(qo(t, jo))),
                C && t.setAttribute("transform", C))),
            Math.abs(h) > 90 &&
              Math.abs(h) < 270 &&
              (I
                ? ((s *= -1), (h += l <= 0 ? 180 : -180), (l += l <= 0 ? 180 : -180))
                : ((a *= -1), (h += h <= 0 ? 180 : -180))),
            (e = e || n.uncache),
            (n.x =
              i -
              ((n.xPercent =
                i && ((!e && n.xPercent) || (Math.round(t.offsetWidth / 2) === Math.round(-i) ? -50 : 0)))
                ? (t.offsetWidth * n.xPercent) / 100
                : 0) +
              L),
            (n.y =
              r -
              ((n.yPercent =
                r && ((!e && n.yPercent) || (Math.round(t.offsetHeight / 2) === Math.round(-r) ? -50 : 0)))
                ? (t.offsetHeight * n.yPercent) / 100
                : 0) +
              L),
            (n.z = o + L),
            (n.scaleX = Yn(s)),
            (n.scaleY = Yn(a)),
            (n.rotation = Yn(l) + N),
            (n.rotationX = Yn(c) + N),
            (n.rotationY = Yn(u) + N),
            (n.skewX = h + N),
            (n.skewY = p + N),
            (n.transformPerspective = f + L),
            (n.zOrigin = parseFloat(F.split(" ")[2]) || (!e && n.zOrigin) || 0) && (R[Ro] = fs(F)),
            (n.xOffset = n.yOffset = 0),
            (n.force3D = Ze.force3D),
            (n.renderTransform = n.svg ? _s : ho ? ws : gs),
            (n.uncache = 0),
            n
          );
        },
        fs = function (t) {
          return (t = t.split(" "))[0] + " " + t[1];
        },
        ds = function (t, e, n) {
          var i = Di(e);
          return Yn(parseFloat(e) + parseFloat(Jo(t, "x", n + "px", i))) + i;
        },
        gs = function (t, e) {
          ((e.z = "0px"), (e.rotationY = e.rotationX = "0deg"), (e.force3D = 0), ws(t, e));
        },
        ms = "0deg",
        vs = "0px",
        ys = ") ",
        ws = function (t, e) {
          var n = e || this,
            i = n.xPercent,
            r = n.yPercent,
            o = n.x,
            s = n.y,
            a = n.z,
            l = n.rotation,
            c = n.rotationY,
            u = n.rotationX,
            h = n.skewX,
            p = n.skewY,
            f = n.scaleX,
            d = n.scaleY,
            g = n.transformPerspective,
            m = n.force3D,
            v = n.target,
            y = n.zOrigin,
            w = "",
            _ = ("auto" === m && t && 1 !== t) || !0 === m;
          if (y && (u !== ms || c !== ms)) {
            var b,
              x = parseFloat(c) * go,
              T = Math.sin(x),
              S = Math.cos(x);
            ((x = parseFloat(u) * go),
              (b = Math.cos(x)),
              (o = ds(v, o, T * b * -y)),
              (s = ds(v, s, -Math.sin(x) * -y)),
              (a = ds(v, a, S * b * -y + y)));
          }
          (g !== vs && (w += "perspective(" + g + ys),
            (i || r) && (w += "translate(" + i + "%, " + r + "%) "),
            (_ || o !== vs || s !== vs || a !== vs) &&
              (w +=
                a !== vs || _
                  ? "translate3d(" + o + ", " + s + ", " + a + ") "
                  : "translate(" + o + ", " + s + ys),
            l !== ms && (w += "rotate(" + l + ys),
            c !== ms && (w += "rotateY(" + c + ys),
            u !== ms && (w += "rotateX(" + u + ys),
            (h === ms && p === ms) || (w += "skew(" + h + ", " + p + ys),
            (1 === f && 1 === d) || (w += "scale(" + f + ", " + d + ys),
            (v.style[jo] = w || "translate(0, 0)"));
        },
        _s = function (t, e) {
          var n,
            i,
            r,
            o,
            s,
            a = e || this,
            l = a.xPercent,
            c = a.yPercent,
            u = a.x,
            h = a.y,
            p = a.rotation,
            f = a.skewX,
            d = a.skewY,
            g = a.scaleX,
            m = a.scaleY,
            v = a.target,
            y = a.xOrigin,
            w = a.yOrigin,
            _ = a.xOffset,
            b = a.yOffset,
            x = a.forceCSS,
            T = parseFloat(u),
            S = parseFloat(h);
          ((p = parseFloat(p)),
            (f = parseFloat(f)),
            (d = parseFloat(d)) && ((f += d = parseFloat(d)), (p += d)),
            p || f
              ? ((p *= go),
                (f *= go),
                (n = Math.cos(p) * g),
                (i = Math.sin(p) * g),
                (r = Math.sin(p - f) * -m),
                (o = Math.cos(p - f) * m),
                f &&
                  ((d *= go),
                  (s = Math.tan(f - d)),
                  (r *= s = Math.sqrt(1 + s * s)),
                  (o *= s),
                  d && ((s = Math.tan(d)), (n *= s = Math.sqrt(1 + s * s)), (i *= s))),
                (n = Yn(n)),
                (i = Yn(i)),
                (r = Yn(r)),
                (o = Yn(o)))
              : ((n = g), (o = m), (i = r = 0)),
            ((T && !~(u + "").indexOf("px")) || (S && !~(h + "").indexOf("px"))) &&
              ((T = Jo(v, "x", u, "px")), (S = Jo(v, "y", h, "px"))),
            (y || w || _ || b) &&
              ((T = Yn(T + y - (y * n + w * r) + _)), (S = Yn(S + w - (y * i + w * o) + b))),
            (l || c) &&
              ((s = v.getBBox()), (T = Yn(T + (l / 100) * s.width)), (S = Yn(S + (c / 100) * s.height))),
            (s = "matrix(" + n + "," + i + "," + r + "," + o + "," + T + "," + S + ")"),
            v.setAttribute("transform", s),
            x && (v.style[jo] = s));
        },
        bs = function (t, e, n, i, r) {
          var o,
            s,
            a = 360,
            l = an(r),
            c = parseFloat(r) * (l && ~r.indexOf("rad") ? fo : 1) - i,
            u = i + c + "deg";
          return (
            l &&
              ("short" === (o = r.split("_")[1]) && (c %= a) !== c % 180 && (c += c < 0 ? a : -360),
              "cw" === o && c < 0
                ? (c = ((c + 36e9) % a) - ~~(c / a) * a)
                : "ccw" === o && c > 0 && (c = ((c - 36e9) % a) - ~~(c / a) * a)),
            (t._pt = s = new Wr(t._pt, e, n, i, c, xo)),
            (s.e = u),
            (s.u = "deg"),
            t._props.push(n),
            s
          );
        },
        xs = function (t, e) {
          for (var n in e) t[n] = e[n];
          return t;
        },
        Ts = function (t, e, n) {
          var i,
            r,
            o,
            s,
            a,
            l,
            c,
            u = xs({}, n._gsap),
            h = n.style;
          for (r in (u.svg
            ? ((o = n.getAttribute("transform")),
              n.setAttribute("transform", ""),
              (h[jo] = e),
              (i = ps(n, 1)),
              Go(n, jo),
              n.setAttribute("transform", o))
            : ((o = getComputedStyle(n)[jo]), (h[jo] = e), (i = ps(n, 1)), (h[jo] = o)),
          po))
            (o = u[r]) !== (s = i[r]) &&
              "perspective,force3D,transformOrigin,svgOrigin".indexOf(r) < 0 &&
              ((a = Di(o) !== (c = Di(s)) ? Jo(n, r, o, c) : parseFloat(o)),
              (l = parseFloat(s)),
              (t._pt = new Wr(t._pt, i, r, a, l - a, bo)),
              (t._pt.u = c || 0),
              t._props.push(r));
          xs(i, u);
        };
      Vn("padding,margin,Width,Radius", function (t, e) {
        var n = "Top",
          i = "Right",
          r = "Bottom",
          o = "Left",
          s = (e < 3 ? [n, i, r, o] : [n + o, n + i, r + i, r + o]).map(function (n) {
            return e < 2 ? t + n : "border" + n + t;
          });
        os[e > 1 ? "border" + t : t] = function (t, e, n, i, r) {
          var o, a;
          if (arguments.length < 4)
            return (
              (o = s.map(function (e) {
                return ts(t, e, n);
              })),
              5 === (a = o.join(" ")).split(o[0]).length ? o[0] : a
            );
          ((o = (i + "").split(" ")),
            (a = {}),
            s.forEach(function (t, e) {
              return (a[t] = o[e] = o[e] || o[((e - 1) / 2) | 0]);
            }),
            t.init(e, a, r));
        };
      });
      var Ss,
        Es,
        Cs = {
          name: "css",
          register: Wo,
          targetTest: function (t) {
            return t.style && t.nodeType;
          },
          init: function (t, e, n, i, r) {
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
              m,
              v,
              y,
              w,
              _,
              b,
              x = this._props,
              T = t.style,
              S = n.vars.startAt;
            for (h in (ao || Wo(),
            (this.styles = this.styles || Ho(t)),
            (_ = this.styles.props),
            (this.tween = n),
            e))
              if ("autoRound" !== h && ((s = e[h]), !Hn[h] || !Sr(h, e, n, i, t, r)))
                if (
                  ((c = typeof s),
                  (u = os[h]),
                  "function" === c && (c = typeof (s = s.call(n, i, t, r))),
                  "string" === c && ~s.indexOf("random(") && (s = $i(s)),
                  u)
                )
                  u(this, t, h, s, n) && (w = 1);
                else if ("--" === h.substr(0, 2))
                  ((o = (getComputedStyle(t).getPropertyValue(h) + "").trim()),
                    (s += ""),
                    (nr.lastIndex = 0),
                    nr.test(o) ||
                      ((p = Di(o)), (f = Di(s)) ? p !== f && (o = Jo(t, h, o, f) + f) : p && (s += p)),
                    this.add(T, "setProperty", o, s, i, r, 0, 0, h),
                    x.push(h),
                    _.push(h, 0, T[h]));
                else if ("undefined" !== c) {
                  if (
                    (S && h in S
                      ? ((o = "function" == typeof S[h] ? S[h].call(n, i, t, r) : S[h]),
                        an(o) && ~o.indexOf("random(") && (o = $i(o)),
                        Di(o + "") || "auto" === o || (o += Ze.units[h] || Di(ts(t, h)) || ""),
                        "=" === (o + "").charAt(1) && (o = ts(t, h)))
                      : (o = ts(t, h)),
                    (l = parseFloat(o)),
                    (d = "string" === c && "=" === s.charAt(1) && s.substr(0, 2)) && (s = s.substr(2)),
                    (a = parseFloat(s)),
                    h in _o &&
                      ("autoAlpha" === h &&
                        (1 === l && "hidden" === ts(t, "visibility") && a && (l = 0),
                        _.push("visibility", 0, T.visibility),
                        Zo(this, T, "visibility", l ? "inherit" : "hidden", a ? "inherit" : "hidden", !a)),
                      "scale" !== h &&
                        "transform" !== h &&
                        ~(h = _o[h]).indexOf(",") &&
                        (h = h.split(",")[0])),
                    (g = h in po))
                  ) {
                    if ((this.styles.save(h), (b = s), "string" === c && "var(--" === s.substring(0, 6))) {
                      if ("calc(" === (s = qo(t, s.substring(4, s.indexOf(")")))).substring(0, 5)) {
                        var E = t.style.perspective;
                        ((t.style.perspective = s),
                          (s = qo(t, "perspective")),
                          E ? (t.style.perspective = E) : Go(t, "perspective"));
                      }
                      a = parseFloat(s);
                    }
                    if (
                      (m ||
                        (((v = t._gsap).renderTransform && !e.parseTransform) || ps(t, e.parseTransform),
                        (y = !1 !== e.smoothOrigin && v.smooth),
                        ((m = this._pt = new Wr(this._pt, T, jo, 0, 1, v.renderTransform, v, 0, -1)).dep =
                          1)),
                      "scale" === h)
                    )
                      ((this._pt = new Wr(
                        this._pt,
                        v,
                        "scaleY",
                        v.scaleY,
                        (d ? Zn(v.scaleY, d + a) : a) - v.scaleY || 0,
                        bo,
                      )),
                        (this._pt.u = 0),
                        x.push("scaleY", h),
                        (h += "X"));
                    else {
                      if ("transformOrigin" === h) {
                        (_.push(Ro, 0, T[Ro]),
                          (s = is(s)),
                          v.svg
                            ? hs(t, s, 0, y, 0, this)
                            : ((f = parseFloat(s.split(" ")[2]) || 0) !== v.zOrigin &&
                                Zo(this, v, "zOrigin", v.zOrigin, f),
                              Zo(this, T, h, fs(o), fs(s))));
                        continue;
                      }
                      if ("svgOrigin" === h) {
                        hs(t, s, 1, y, 0, this);
                        continue;
                      }
                      if (h in as) {
                        bs(this, v, h, l, d ? Zn(l, d + s) : s);
                        continue;
                      }
                      if ("smoothOrigin" === h) {
                        Zo(this, v, "smooth", v.smooth, s);
                        continue;
                      }
                      if ("force3D" === h) {
                        v[h] = s;
                        continue;
                      }
                      if ("transform" === h) {
                        Ts(this, s, t);
                        continue;
                      }
                    }
                  } else h in T || (h = $o(h) || h);
                  if (g || ((a || 0 === a) && (l || 0 === l) && !wo.test(s) && h in T))
                    (a || (a = 0),
                      (p = (o + "").substr((l + "").length)) !==
                        (f = Di(s) || (h in Ze.units ? Ze.units[h] : p)) && (l = Jo(t, h, o, f)),
                      (this._pt = new Wr(
                        this._pt,
                        g ? v : T,
                        h,
                        l,
                        (d ? Zn(l, d + a) : a) - l,
                        g || ("px" !== f && "zIndex" !== h) || !1 === e.autoRound ? bo : Eo,
                      )),
                      (this._pt.u = f || 0),
                      g && b !== s
                        ? ((this._pt.b = o), (this._pt.e = b), (this._pt.r = So))
                        : p !== f && "%" !== f && ((this._pt.b = o), (this._pt.r = To)));
                  else if (h in T) es.call(this, t, h, o, d ? d + s : s);
                  else if (h in t) this.add(t, h, o || t[h], d ? d + s : s, i, r);
                  else if ("parseTransform" !== h) {
                    An(h, s);
                    continue;
                  }
                  (g ||
                    (h in T
                      ? _.push(h, 0, T[h])
                      : "function" == typeof t[h]
                        ? _.push(h, 2, t[h]())
                        : _.push(h, 1, o || t[h])),
                    x.push(h));
                }
            w && $r(this);
          },
          render: function (t, e) {
            if (e.tween._time || !uo()) for (var n = e._pt; n;) (n.r(t, n.d), (n = n._next));
            else e.styles.revert();
          },
          get: ts,
          aliases: _o,
          getSetter: function (t, e, n) {
            var i = _o[e];
            return (
              i && i.indexOf(",") < 0 && (e = i),
              e in po && e !== Ro && (t._gsap.x || ts(t, "x"))
                ? n && co === n
                  ? "scale" === e
                    ? Mo
                    : Po
                  : (co = n || {}) && ("scale" === e ? Do : zo)
                : t.style && !un(t.style[e])
                  ? Oo
                  : ~e.indexOf("-")
                    ? Ao
                    : Rr(t, e)
            );
          },
          core: { _removeProperty: Go, _getMatrix: us },
        };
      ((io.utils.checkPrefix = $o),
        (io.core.getStyleSaver = Ho),
        (Es = Vn(
          "x,y,z,scale,scaleX,scaleY,xPercent,yPercent" +
            "," +
            (Ss = "rotation,rotationX,rotationY,skewX,skewY") +
            ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
          function (t) {
            po[t] = 1;
          },
        )),
        Vn(Ss, function (t) {
          ((Ze.units[t] = "deg"), (as[t] = 1));
        }),
        (_o[Es[13]] = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent," + Ss),
        Vn(
          "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
          function (t) {
            var e = t.split(":");
            _o[e[1]] = Es[e[0]];
          },
        ),
        Vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function (t) {
          Ze.units[t] = "px";
        }),
        io.registerPlugin(Cs));
      var ks = io.registerPlugin(Cs) || io,
        Os =
          (ks.core.Tween,
          (function () {
            function t(t, n) {
              ((this.app = t),
                (this.el = n),
                (this.options = e.extend(
                  !0,
                  { y: 0.2, x: 0.2, s: 0.2, rs: 0.7 },
                  this.el.data("magnetic") || {},
                )),
                (this.y = 0),
                (this.x = 0),
                (this.width = 0),
                (this.height = 0),
                this.el.data("magnetic-init") || (this.el.data("magnetic-init", !0), this.bind()));
            }
            var n = t.prototype;
            return (
              (n.bind = function () {
                var t = this;
                (this.el.on("mouseenter", function () {
                  ((t.y = t.el.offset().top - t.app.window.scrollTop()),
                    (t.x = t.el.offset().left - t.app.window.scrollLeft()),
                    (t.width = t.el.outerWidth()),
                    (t.height = t.el.outerHeight()));
                }),
                  this.el.on("mousemove", function (e) {
                    var n = (e.clientY - t.y - t.height / 2) * t.options.y,
                      i = (e.clientX - t.x - t.width / 2) * t.options.x;
                    t.move(i, n, t.options.s);
                  }),
                  this.el.on("mouseleave", function (e) {
                    t.move(0, 0, t.options.rs);
                  }));
              }),
              (n.move = function (t, e, n) {
                ks.to(this.el, { y: e, x: t, force3D: !0, overwrite: !0, duration: n });
              }),
              t
            );
          })()),
        As = function (t) {
          return t.body.find("[data-magnetic]").map(function () {
            return new Os(t, e(this));
          });
        },
        Ps = (function () {
          function t(t) {
            var e;
            ((this.app = t),
              (t.browser = new d(e, ot, st).detect()),
              (t.mobile = t.browser.mobile || !!t.browser.os.match(/android/i)),
              t.html
                .removeClass("no-js")
                .addClass(t.mobile ? "mobile" : "desktop")
                .addClass(t.browser.name),
              (t.layout = t.view.find(".fp-layout")),
              (t.ASSETS_PATH = "/assets"),
              (this.app.scrollbar = new Ae(t, t.layout[0])),
              (this.app.loader = new at(t)),
              (this.app.menu = new Pe(t)),
              this.app.mobile || (this.app.magnetic = new As(t)));
          }
          var e = t.prototype;
          return (
            (e.init = function (t) {
              (this.app, this.app.view, t());
            }),
            (e.enter = function (t) {
              var e = this.app;
              (this.app.view,
                e.loader.hide(),
                setTimeout(
                  function () {
                    return t();
                  },
                  e.loader.el.hasClass("-simple") ? 600 : 1e3,
                ));
            }),
            (e.complete = function (t) {
              var e = this.app,
                n = this.app.view;
              (n.find("img[loading]").on("load", function () {
                e.ctrl.magic && e.ctrl.magic.refresh();
              }),
                setTimeout(function () {
                  n.find("img[loading=lazy]").attr("loading", "eager");
                }, 300),
                e.ctrl.magic && e.ctrl.magic.refresh(),
                window.onAppComplete &&
                  setTimeout(function () {
                    return window.onAppComplete();
                  }, 3e3),
                t());
            }),
            (e.leave = function (t) {
              (this.app, this.app.view, t());
            }),
            (e.loading = function (t) {
              (this.app, this.app.view, t());
            }),
            (e.loaded = function (t) {
              (this.app, this.app.view, t());
            }),
            (e.refresh = function () {
              (this.app, this.app.view);
            }),
            (e.fail = function (t) {
              (this.app, alert("Error: " + t.status + " " + t.statusText));
            }),
            t
          );
        })(),
        Ms = (function () {
          function t(t) {
            ((this.app = t), (this.tl = new ks.timeline({ paused: !0 })));
          }
          var e = t.prototype;
          return (
            (e.add = function (t, e) {
              this.tl.add(t, e);
            }),
            (e.play = function (t) {
              (t && this.tl.eventCallback("onComplete", t), this.tl.play());
            }),
            t
          );
        })(),
        Ds = n(2454);
      !(function (t, e, n, i) {
        var r = e && parseFloat(e.version) >= 3;
        (t.Scene.addOption("tweenChanges", !1, function (t) {
          return !!t;
        }),
          t.Scene.extend(function () {
            var t,
              e = this,
              o = function () {
                e._log &&
                  (Array.prototype.splice.call(arguments, 1, 0, "(animation.gsap)", "->"),
                  e._log.apply(this, arguments));
              };
            (e.on("progress.plugin_gsap", function () {
              s();
            }),
              e.on("destroy.plugin_gsap", function (t) {
                e.removeTween(t.reset);
              }));
            var s = function () {
              if (t) {
                var n = e.progress(),
                  i = e.state();
                t.repeat && -1 === t.repeat()
                  ? "DURING" === i && t.paused()
                    ? t.play()
                    : "DURING" === i || t.paused() || t.pause()
                  : n != t.progress() &&
                    (0 === e.duration()
                      ? n > 0
                        ? t.play()
                        : t.reverse()
                      : e.tweenChanges() && t.tweenTo
                        ? t.tweenTo(n * t.duration())
                        : t.progress(n).pause());
              }
            };
            ((e.setTween = function (a, l, c) {
              var u;
              if (arguments.length > 1) {
                var h = "number" == typeof arguments[1];
                (r
                  ? (h || (c = l), c.hasOwnProperty("duration") || (c.duration = h ? l : 1))
                  : arguments.length < 3 && ((c = l), (l = 1)),
                  (a = r ? n.to(a, c) : n.to(a, l, c)));
              }
              try {
                (u = i && !r ? new i({ smoothChildTiming: !0 }).add(a) : a).pause();
              } catch (t) {
                return (
                  o(1, "ERROR calling method 'setTween()': Supplied argument is not a valid TweenObject"),
                  e
                );
              }
              if (
                (t && e.removeTween(),
                (t = u),
                a.repeat && -1 === a.repeat() && (t.repeat(-1), t.yoyo(a.yoyo())),
                e.tweenChanges() &&
                  !t.tweenTo &&
                  o(
                    2,
                    "WARNING: tweenChanges will only work if the TimelineMax object is available for ScrollMagic.",
                  ),
                t && e.controller() && e.triggerElement() && e.loglevel() >= 2)
              ) {
                var p = n.getTweensOf(e.triggerElement()),
                  f = e.controller().info("vertical");
                p.forEach(function (t, e) {
                  var n = t.vars.css || t.vars;
                  if (f ? void 0 !== n.top || void 0 !== n.bottom : void 0 !== n.left || void 0 !== n.right)
                    return (
                      o(
                        2,
                        "WARNING: Tweening the position of the trigger element affects the scene timing and should be avoided!",
                      ),
                      !1
                    );
                });
              }
              if (parseFloat(ks.version) >= 1.14)
                for (
                  var d,
                    g,
                    m = r ? "onInterrupt" : "onOverwrite",
                    v = t.getChildren ? t.getChildren(!0, !0, !1) : [t],
                    y = function () {
                      o(
                        2,
                        "WARNING: tween was overwritten by another. To learn how to avoid this issue see here: https://github.com/janpaepke/ScrollMagic/wiki/WARNING:-tween-was-overwritten-by-another",
                      );
                    },
                    w = 0;
                  w < v.length;
                  w++
                )
                  ((d = v[w]),
                    g !== y &&
                      ((g = d.vars[m]),
                      (d.vars[m] = function () {
                        (g && g.apply(this, arguments), y.apply(this, arguments));
                      })));
              return (o(3, "added tween"), s(), e);
            }),
              (e.removeTween = function (n) {
                return (
                  t &&
                    (n && t.progress(0).pause(),
                    t.kill(),
                    (t = void 0),
                    o(3, "removed tween (reset: " + (n ? "true" : "false") + ")")),
                  e
                );
              }));
          }));
      })(Ds, ks, ks, ks);
      var zs = (function () {
        function t(t) {
          var e = this;
          ((this.app = t),
            (this.controller = new Ds.Controller({
              refreshInterval: 0,
              container: this.app.scrollbar.isEnabled ? this.app.view[0] : window,
            })),
            t.window.on("scrolling", function () {
              return e.update();
            }),
            this.app.scrollbar.isEnabled &&
              (this.controller.scrollPos(function () {
                return e.app.scrollbar.scrollTop();
              }),
              t.window.on("resize", function () {
                return e.refresh();
              })));
        }
        var e = t.prototype;
        return (
          (e.update = function () {
            this.controller && this.controller.update(!0);
          }),
          (e.refresh = function () {
            this.controller && this.controller.refresh();
          }),
          (e.addScene = function (t) {
            this.controller.addScene(t);
          }),
          t
        );
      })();
      let js,
        Rs,
        Is,
        Ls = "function" == typeof Symbol ? Symbol() : "_split",
        Ns = "undefined" != typeof Intl && "Segmenter" in Intl ? new Intl.Segmenter() : 0,
        Hs = (t) =>
          t
            ? "string" == typeof t
              ? Hs(document.querySelectorAll(t))
              : "length" in t
                ? Array.from(t).reduce((t, e) => ("string" == typeof e ? t.push(...Hs(e)) : t.push(e), t), [])
                : [t]
            : [],
        Fs = (t) => Hs(t).filter((t) => t && 1 === t.nodeType),
        qs = [],
        Bs = function () {},
        $s = { add: (t) => t() },
        Ws = /\s+/g,
        Us = new RegExp(
          "\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.",
          "gu",
        ),
        Xs = { left: 0, top: 0, width: 0, height: 0 },
        Vs = (t, e) => {
          for (; ++e < t.length && t[e] === Xs;);
          return t[e] || Xs;
        },
        Ys = ({ element: t, html: e, ariaL: n, ariaH: i }) => {
          ((t.innerHTML = e),
            n ? t.setAttribute("aria-label", n) : t.removeAttribute("aria-label"),
            i ? t.setAttribute("aria-hidden", i) : t.removeAttribute("aria-hidden"));
        },
        Gs = (t, e) => {
          if (e) {
            let n,
              i,
              r,
              o,
              s = new Set(t.join("").match(e) || qs),
              a = t.length;
            if (s.size)
              for (; --a > -1;)
                for (r of ((i = t[a]), s))
                  if (r.startsWith(i) && r.length > i.length) {
                    for (n = 0, o = i; r.startsWith((o += t[a + ++n])) && o.length < r.length;);
                    if (n && o.length === r.length) {
                      ((t[a] = r), t.splice(a + 1, n));
                      break;
                    }
                  }
          }
          return t;
        },
        Zs = (t) => "inline" === window.getComputedStyle(t).display && (t.style.display = "inline-block"),
        Qs = (t, e, n) => e.insertBefore("string" == typeof t ? document.createTextNode(t) : t, n),
        Ks = (t, e, n) => {
          let i = e[t + "sClass"] || "",
            { tag: r = "div", aria: o = "auto", propIndex: s = !1 } = e,
            a = "line" === t ? "block" : "inline-block",
            l = i.indexOf("++") > -1,
            c = (e) => {
              let c = document.createElement(r),
                u = n.length + 1;
              return (
                i && (c.className = i + (l ? " " + i + u : "")),
                s && c.style.setProperty("--" + t, u + ""),
                "none" !== o && c.setAttribute("aria-hidden", "true"),
                "span" !== r && ((c.style.position = "relative"), (c.style.display = a)),
                (c.textContent = e),
                n.push(c),
                c
              );
            };
          return (l && (i = i.replace("++", "")), (c.collection = n), c);
        },
        Js = (t, e, n, i, r, o, s, a, l, c) => {
          var u;
          let h,
            p,
            f,
            d,
            g,
            m,
            v,
            y,
            w,
            _,
            b,
            x,
            T,
            S,
            E,
            C,
            k,
            O,
            A = Array.from(t.childNodes),
            P = 0,
            { wordDelimiter: M, reduceWhiteSpace: D = !0, prepareText: z } = e,
            j = t.getBoundingClientRect(),
            R = j,
            I = !D && "pre" === window.getComputedStyle(t).whiteSpace.substring(0, 3),
            L = 0,
            N = n.collection;
          for (
            "object" == typeof M
              ? ((f = M.delimiter || M), (p = M.replaceWith || ""))
              : (p = "" === M ? "" : M || " "),
              h = " " !== p;
            P < A.length;
            P++
          )
            if (((d = A[P]), 3 === d.nodeType)) {
              for (
                E = d.textContent || "",
                  D ? (E = E.replace(Ws, " ")) : I && (E = E.replace(/\n/g, p + "\n")),
                  z && (E = z(E, t)),
                  d.textContent = E,
                  g = p || f ? E.split(f || p) : E.match(a) || qs,
                  k = g[g.length - 1],
                  y = h ? " " === k.slice(-1) : !k,
                  k || g.pop(),
                  R = j,
                  v = h ? " " === g[0].charAt(0) : !g[0],
                  v && Qs(" ", t, d),
                  g[0] || g.shift(),
                  Gs(g, l),
                  (o && c) || (d.textContent = ""),
                  w = 1;
                w <= g.length;
                w++
              )
                if (
                  ((C = g[w - 1]),
                  !D &&
                    I &&
                    "\n" === C.charAt(0) &&
                    (null == (u = d.previousSibling) || u.remove(),
                    Qs(document.createElement("br"), t, d),
                    (C = C.slice(1))),
                  D || "" !== C)
                )
                  if (" " === C) t.insertBefore(document.createTextNode(" "), d);
                  else {
                    if (
                      (h && " " === C.charAt(0) && Qs(" ", t, d),
                      L && 1 === w && !v && N.indexOf(L.parentNode) > -1
                        ? ((m = N[N.length - 1]), m.appendChild(document.createTextNode(i ? "" : C)))
                        : ((m = n(i ? "" : C)),
                          Qs(m, t, d),
                          L && 1 === w && !v && m.insertBefore(L, m.firstChild)),
                      i)
                    )
                      for (
                        b = Ns
                          ? Gs(
                              [...Ns.segment(C)].map((t) => t.segment),
                              l,
                            )
                          : C.match(a) || qs,
                          O = 0;
                        O < b.length;
                        O++
                      )
                        m.appendChild(" " === b[O] ? document.createTextNode(" ") : i(b[O]));
                    if (o && c) {
                      if (
                        ((E = d.textContent = E.substring(C.length + 1, E.length)),
                        (_ = m.getBoundingClientRect()),
                        _.top > R.top && _.left <= R.left)
                      ) {
                        for (x = t.cloneNode(), T = t.childNodes[0]; T && T !== m;)
                          ((S = T), (T = T.nextSibling), x.appendChild(S));
                        (t.parentNode.insertBefore(x, t), r && Zs(x));
                      }
                      R = _;
                    }
                    (w < g.length || y) &&
                      Qs(w >= g.length ? " " : h && " " === C.slice(-1) ? " " + p : p, t, d);
                  }
                else Qs(p, t, d);
              (t.removeChild(d), (L = 0));
            } else
              1 === d.nodeType &&
                (s && s.indexOf(d) > -1
                  ? (N.indexOf(d.previousSibling) > -1 && N[N.length - 1].appendChild(d), (L = d))
                  : (Js(d, e, n, i, r, o, s, a, l, !0), (L = 0)),
                r && Zs(d));
        };
      const ta = class t {
        constructor(t, e) {
          ((this.isSplit = !1),
            Is || ea.register(window.gsap),
            (this.elements = Fs(t)),
            (this.chars = []),
            (this.words = []),
            (this.lines = []),
            (this.masks = []),
            (this.vars = e),
            this.elements.forEach((t) => {
              var n;
              (!1 !== e.overwrite &&
                (null == (n = t[Ls]) || n._data.orig.filter(({ element: e }) => e === t).forEach(Ys)),
                (t[Ls] = this));
            }),
            (this._split = () => this.isSplit && this.split(this.vars)));
          let n,
            i = [],
            r = () => {
              let t,
                e = i.length;
              for (; e--;) {
                t = i[e];
                let n = t.element.offsetWidth;
                if (n !== t.width) return ((t.width = n), void this._split());
              }
            };
          ((this._data = {
            orig: i,
            obs:
              "undefined" != typeof ResizeObserver &&
              new ResizeObserver(() => {
                (clearTimeout(n), (n = setTimeout(r, 200)));
              }),
          }),
            Bs(this),
            this.split(e));
        }
        split(t) {
          return (
            (this._ctx || $s).add(() => {
              (this.isSplit && this.revert(), (this.vars = t = t || this.vars || {}));
              let e,
                {
                  type: n = "chars,words,lines",
                  aria: i = "auto",
                  deepSlice: r = !0,
                  smartWrap: o,
                  onSplit: s,
                  autoSplit: a = !1,
                  specialChars: l,
                  mask: c,
                } = this.vars,
                u = n.indexOf("lines") > -1,
                h = n.indexOf("chars") > -1,
                p = n.indexOf("words") > -1,
                f = h && !p && !u,
                d = l && ("push" in l ? new RegExp("(?:" + l.join("|") + ")", "gu") : l),
                g = d ? new RegExp(d.source + "|" + Us.source, "gu") : Us,
                m = !!t.ignore && Fs(t.ignore),
                { orig: v, animTime: y, obs: w } = this._data;
              ((h || p || u) &&
                (this.elements.forEach((e, n) => {
                  ((v[n] = {
                    element: e,
                    html: e.innerHTML,
                    ariaL: e.getAttribute("aria-label"),
                    ariaH: e.getAttribute("aria-hidden"),
                  }),
                    "auto" === i
                      ? e.setAttribute("aria-label", (e.textContent || "").trim())
                      : "hidden" === i && e.setAttribute("aria-hidden", "true"));
                  let s,
                    a,
                    l,
                    c,
                    y = [],
                    w = [],
                    _ = [],
                    b = h ? Ks("char", t, y) : null,
                    x = Ks("word", t, w);
                  if ((Js(e, t, x, b, f, r && (u || f), m, g, d, !1), u)) {
                    let n,
                      i,
                      r = Hs(e.childNodes),
                      o = ((t, e, n, i) => {
                        let r = Ks("line", n, i),
                          o = window.getComputedStyle(t).textAlign || "left";
                        return (n, i) => {
                          let s = r("");
                          for (s.style.textAlign = o, t.insertBefore(s, e[n]); n < i; n++)
                            s.appendChild(e[n]);
                          s.normalize();
                        };
                      })(e, r, t, _),
                      a = [],
                      l = 0,
                      c = r.map((t) => (1 === t.nodeType ? t.getBoundingClientRect() : Xs)),
                      u = Xs;
                    for (s = 0; s < r.length; s++)
                      ((n = r[s]),
                        1 === n.nodeType &&
                          ("BR" === n.nodeName
                            ? ((s && "BR" === r[s - 1].nodeName) || (a.push(n), o(l, s + 1)),
                              (l = s + 1),
                              (u = Vs(c, s)))
                            : ((i = c[s]),
                              s && i.top > u.top && i.left < u.left + u.width - 1 && (o(l, s), (l = s)),
                              (u = i))));
                    (l < s && o(l, s),
                      a.forEach((t) => {
                        var e;
                        return null == (e = t.parentNode) ? void 0 : e.removeChild(t);
                      }));
                  }
                  if (!p) {
                    for (s = 0; s < w.length; s++)
                      if (((a = w[s]), h || !a.nextSibling || 3 !== a.nextSibling.nodeType))
                        if (o && !u) {
                          for (
                            l = document.createElement("span"), l.style.whiteSpace = "nowrap";
                            a.firstChild;
                          )
                            l.appendChild(a.firstChild);
                          a.replaceWith(l);
                        } else a.replaceWith(...a.childNodes);
                      else
                        ((c = a.nextSibling),
                          c &&
                            3 === c.nodeType &&
                            ((c.textContent = (a.textContent || "") + (c.textContent || "")), a.remove()));
                    ((w.length = 0), e.normalize());
                  }
                  (this.lines.push(..._), this.words.push(...w), this.chars.push(...y));
                }),
                c &&
                  this[c] &&
                  this.masks.push(
                    ...this[c].map((t) => {
                      let e = t.cloneNode();
                      return (
                        t.replaceWith(e),
                        e.appendChild(t),
                        t.className &&
                          (e.className = t.className
                            .trim()
                            .split(" ")
                            .map((t) => t + "-mask")
                            .join(" ")),
                        (e.style.overflow = "clip"),
                        e
                      );
                    }),
                  )),
                (this.isSplit = !0),
                Rs && u && a && Rs.addEventListener("loadingdone", this._split),
                (e = s && s(this)) && e.totalTime && (this._data.anim = y ? e.totalTime(y) : e),
                u &&
                  a &&
                  this.elements.forEach((t, e) => {
                    ((v[e].width = t.offsetWidth), w && w.observe(t));
                  }));
            }),
            this
          );
        }
        kill() {
          let { obs: t } = this._data;
          (t && t.disconnect(), null == Rs || Rs.removeEventListener("loadingdone", this._split));
        }
        revert() {
          var t, e;
          if (this.isSplit) {
            let { orig: n, anim: i } = this._data;
            (this.kill(),
              n.forEach(Ys),
              (this.chars.length = this.words.length = this.lines.length = n.length = this.masks.length = 0),
              (this.isSplit = !1),
              i && ((this._data.animTime = i.totalTime()), i.revert()),
              null == (e = (t = this.vars).onRevert) || e.call(t, this));
          }
          return this;
        }
        static create(e, n) {
          return new t(e, n);
        }
        static register(t) {
          ((js = js || t || window.gsap),
            js && ((Hs = js.utils.toArray), (Bs = js.core.context || Bs)),
            !Is && window.innerWidth > 0 && ((Rs = document.fonts), (Is = !0)));
        }
      };
      ta.version = "3.15.0";
      let ea = ta;
      var na = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-hero")),
              (this.content = this.el.find(".fp-hero-content")),
              (this.title = this.el.find(".fp-hero-title")),
              (this.images = this.el.find(".fp-hero-images")),
              (this.sequence = this.el.find(".fp-hero-sequence")),
              (this.path = this.app.ASSETS_PATH + "/img/hero/hero_"),
              (this.suffix = ".jpg"),
              (this.imagesLength = 109),
              (this.flagMobile = !0),
              this.init(),
              this.handleEnter());
          }
          var e = t.prototype;
          return (
            (e.init = function () {
              var t = this,
                e = this;
              function n() {
                e.preloadImages()
                  .then(function (t) {
                    e.app.ctrl.magic.addScene(e.magicSequence(t));
                  })
                  .catch(function (t) {
                    console.error(t);
                  });
              }
              this.app.ctrl.magic &&
                (document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth >= 1024
                    ? (t.flagMobile && n(), (t.flagMobile = !1))
                    : (t.flagMobile = !0);
                }));
            }),
            (e.preloadImages = function () {
              var t = this;
              function e(e) {
                return new Promise(function (n, i) {
                  var r = new Image(),
                    o = new XMLHttpRequest();
                  (o.open("GET", e, !0),
                    (o.responseType = "blob"),
                    (o.onload = function () {
                      ("ie" === t.app.browser.name ? (r.src = e) : (r.src = URL.createObjectURL(o.response)),
                        (r.onload = function () {
                          (t.app.loader.tick(), n(r));
                        }));
                    }),
                    (o.onerror = function () {
                      i(e);
                    }),
                    o.send());
                });
              }
              this.app.loader.add(this.imagesLength);
              for (var n = [], i = 0; i < this.imagesLength; i++)
                n.push(e(this.path + (i + 1) + this.suffix));
              return Promise.all(n);
            }),
            (e.handleEnter = function () {
              this.app.ctrl.enters && this.app.ctrl.enters.add(this.tlShow());
            }),
            (e.magicSequence = function (t) {
              var e = this,
                n = new Ds.Scene({
                  triggerElement: this.images[0],
                  triggerHook: 0.6,
                  duration: function () {
                    return e.images[0].clientHeight / 1.2;
                  },
                });
              return (
                this.app.window.on("resize", function () {
                  (n.refresh(), n.update(!0));
                }),
                n.setTween(this.tmSequenceScroll(t)),
                n
              );
            }),
            (e.tmSequenceScroll = function (t) {
              var e = { curImg: 0 },
                n = this.sequence[0].getContext("2d");
              return (
                (n.canvas.width = t[0].width),
                (n.canvas.height = t[0].height),
                this.app.ctrl.magic.refresh(),
                ks.to(e, {
                  curImg: this.imagesLength - 1,
                  roundProps: "curImg",
                  immediateRender: !0,
                  ease: "none",
                  onUpdate: function () {
                    n.drawImage(t[e.curImg], 0, 0);
                  },
                })
              );
            }),
            (e.tlShow = function () {
              var t = this,
                e = new ks.timeline(),
                n = new ea(this.title, { type: "lines" });
              return (
                e.fromTo(
                  this.content,
                  { y: document.documentElement.clientWidth > 1099 ? 100 : 70 },
                  { y: 0, duration: 1.5, ease: "expo.out" },
                  0,
                ),
                e.fromTo(
                  n.lines,
                  { y: document.documentElement.clientWidth > 1099 ? 90 : 65, skewY: 3, opacity: 0 },
                  {
                    y: 0,
                    skewY: 0,
                    opacity: 1,
                    duration: 1.5,
                    stagger: 0.1,
                    ease: "expo.out",
                    onComplete: function () {
                      return t.app.window.one("resize", function () {
                        return n.revert();
                      });
                    },
                  },
                  0,
                ),
                e.fromTo(
                  this.images,
                  { y: document.documentElement.clientWidth > 1099 ? 90 : 65, skewY: 3, opacity: 0 },
                  { y: 0, skewY: 0, opacity: 1, duration: 1.5, ease: "expo.out" },
                  0.3,
                ),
                e
              );
            }),
            t
          );
        })(),
        ia = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-catalog")),
              (this.text = this.el.find(".fp-catalog-text")),
              (this.body = this.el.find(".fp-catalog-body")),
              (this.bodyContent = this.el.find(".fp-catalog-body-content")),
              (this.items = this.el.find(".fp-catalog-item")),
              (this.flagMobile = !0),
              this.init());
          }
          var n = t.prototype;
          return (
            (n.init = function () {
              var t = this,
                e = this;
              if (this.app.ctrl.magic) {
                var n = function () {
                  (e.app.ctrl.magic.addScene(e.magicShow()), e.app.ctrl.magic.addScene(e.magicShowItems()));
                };
                (document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                  this.app.window.on("resize", function () {
                    document.documentElement.clientWidth >= 1024
                      ? (t.flagMobile && n(), (t.flagMobile = !1))
                      : (t.flagMobile = !0);
                  }));
              }
            }),
            (n.magicShow = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.el[0], triggerHook: 0.8, reverse: !1 });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.text, t.items], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlShow()),
                e
              );
            }),
            (n.magicShowItems = function () {
              var t = this,
                n = [];
              return (
                this.items.each(function () {
                  var i = e(this),
                    r = new Ds.Scene({ triggerHook: 0.7, triggerElement: this, reverse: !1 }),
                    o = t.tlShowItem(i);
                  (r.setTween(o), n.push(r));
                }),
                n
              );
            }),
            (n.tlShow = function () {
              var t = this,
                n = new ks.timeline(),
                i = new ea(this.text, { type: "lines" }),
                r = new ea(i.lines, { type: "lines" });
              return (
                e(i.lines).css({ overflow: "hidden", paddingBottom: "0.7rem", marginBottom: "-0.7rem" }),
                n.fromTo(
                  r.lines,
                  { y: "120%" },
                  {
                    y: "0%",
                    ease: "expo.out",
                    duration: 1.5,
                    stagger: 0.1,
                    onComplete: function () {
                      return t.app.window.one("resize", function () {
                        return i.revert();
                      });
                    },
                  },
                ),
                n
              );
            }),
            (n.tlShowItem = function (t) {
              var e = new ks.timeline(),
                n = t.find("picture"),
                i = t.find(".fp-catalog-item-title"),
                r = t.find(".fp-catalog-item-btn");
              return (
                e.fromTo(n, { z: 10, opacity: 0 }, { z: 0, opacity: 1, duration: 0.7 }, 0),
                e.fromTo(i, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.2),
                e.fromTo(r, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.35),
                e
              );
            }),
            t
          );
        })(),
        ra = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-sizeshow")),
              (this.content = this.el.find(".fp-sizeshow-content")),
              (this.container = this.el.find(".fp-sizeshow-container")),
              (this.header = this.el.find(".fp-sizeshow-header")),
              (this.headerContent = this.el.find(".fp-sizeshow-header-content")),
              (this.title = this.el.find(".fp-sizeshow-title")),
              (this.body = this.el.find(".fp-sizeshow-body")),
              (this.bodyContent = this.el.find(".fp-sizeshow-body-content")),
              (this.sequence = this.el.find(".fp-sizeshow-sequence")),
              (this.infoItemsDesktop = this.el.find(".fp-sizeshow-info.-desktop .fp-sizeshow-info-val")),
              (this.infoMobile = this.el.find(".fp-sizeshow-info.-mobile .fp-sizeshow-info-item")),
              (this.path = this.app.ASSETS_PATH + "/img/options/options_"),
              (this.suffix = ".jpg"),
              (this.imagesLength = 218),
              (this.flagMobile = !0),
              this.init());
          }
          var n = t.prototype;
          return (
            (n.init = function () {
              var t = this,
                e = this;
              function n() {
                (e.app.ctrl.magic.addScene(e.magicFixedHeader()),
                  e.app.ctrl.magic.addScene(e.magicHeader()),
                  e.app.ctrl.magic.addScene(e.magicFixedBody()),
                  e.app.ctrl.magic.addScene(e.magicTextInfo()),
                  e
                    .preloadImages()
                    .then(function (t) {
                      e.app.ctrl.magic.addScene(e.magicSequenceScroll(t));
                    })
                    .catch(function (t) {
                      console.error(t);
                    }));
              }
              this.el.length &&
                this.app.ctrl.magic &&
                (document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth >= 1024
                    ? (t.flagMobile && n(), (t.flagMobile = !1))
                    : (t.flagMobile = !0);
                }));
            }),
            (n.preloadImages = function () {
              var t = this;
              function e(e) {
                return new Promise(function (n, i) {
                  var r = new Image(),
                    o = new XMLHttpRequest();
                  (o.open("GET", e, !0),
                    (o.responseType = "blob"),
                    (o.onload = function () {
                      ("ie" === t.app.browser.name ? (r.src = e) : (r.src = URL.createObjectURL(o.response)),
                        (r.onload = function () {
                          (t.app.loader.tick(), n(r));
                        }));
                    }),
                    (o.onerror = function () {
                      i(e);
                    }),
                    o.send());
                });
              }
              this.app.loader.add(this.imagesLength);
              for (var n = [], i = 0; i < this.imagesLength; i++)
                n.push(e(this.path + (i + 1) + this.suffix));
              return Promise.all(n);
            }),
            (n.magicFixedHeader = function () {
              var t = this;
              this.header.css({ height: "120vh" });
              var e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "150%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.header, t.headerContent], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlFixedHeader()),
                e
              );
            }),
            (n.tlFixedHeader = function () {
              var t = new ks.timeline();
              return (
                this.app.mobile
                  ? t.to(this.headerContent[0], {
                      position: "fixed",
                      top: 0,
                      left: 0,
                      right: 0,
                      ease: "none",
                    })
                  : t.to(this.headerContent[0], { y: "150vh", ease: "none" }),
                t
              );
            }),
            (n.magicHeader = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "110%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.title], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlHeader()),
                e
              );
            }),
            (n.tlHeader = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(this.title[0], { opacity: 0 }, { opacity: 1, ease: "none", duration: 1.5 }),
                t.to(this.title[0], { y: "-60%", ease: "none", duration: 5 }, 0),
                t.to(this.title[0], { opacity: 0, ease: "none", duration: 1 }, 4),
                t
              );
            }),
            (n.magicFixedBody = function () {
              var t = this,
                e = this;
              this.body.css({ height: "390vh" });
              var n,
                i = new Ds.Scene({ triggerElement: this.body[0], triggerHook: 0, duration: "400%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (i.destroy(!0), ks.set([t.body, t.bodyContent], { clearProps: !0 }))
                    : (i.refresh(), i.update(!0));
                }),
                i.setTween(this.tlFixedBody()),
                i.on(
                  "progress",
                  ((n = !1),
                  function (t) {
                    document.documentElement.clientWidth >= 1024 &&
                      ((t.progress > 0.835 || (t.progress < 0.984 && !n)) &&
                        (e.app.menu.toggleBtn.addClass("-inverse"),
                        e.app.menu.priceBtn.find(".fp-btn").addClass("-inverse"),
                        (n = !0)),
                      (t.progress < 0.835 || (t.progress > 0.984 && n)) &&
                        (e.app.menu.toggleBtn.removeClass("-inverse"),
                        e.app.menu.priceBtn.find(".fp-btn").removeClass("-inverse"),
                        (n = !1)));
                  }),
                ),
                i
              );
            }),
            (n.tlFixedBody = function () {
              var t = new ks.timeline();
              return (
                this.app.mobile
                  ? t.to(this.bodyContent[0], { position: "fixed", top: 0, left: 0, right: 0, ease: "none" })
                  : t.to(this.bodyContent[0], { y: "400vh", ease: "none" }),
                t
              );
            }),
            (n.magicTextInfo = function () {
              var t = this,
                e = this,
                n = new Ds.Scene({
                  triggerElement: this.body[0],
                  triggerHook: 0.1,
                  duration: function () {
                    return 3 * document.documentElement.clientHeight;
                  },
                });
              function i() {
                var t;
                ((t =
                  document.documentElement.clientWidth >= 1200
                    ? e.tlSequenceScrollDesktop()
                    : e.tlSequenceScrollTextTablet()),
                  n.setTween(t));
              }
              return (
                i(),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (n.destroy(!0),
                      ks.set([t.infoMobile, t.infoItemsDesktop, t.sequence], { clearProps: !0 }))
                    : (i(), n.refresh(), n.update(!0));
                }),
                n
              );
            }),
            (n.tlSequenceScrollDesktop = function () {
              var t = this,
                n = new ks.timeline();
              e(this.infoItemsDesktop).each(function (e) {
                if (0 === e)
                  n.fromTo(
                    t.infoItemsDesktop[e],
                    { opacity: 0 },
                    { opacity: 1, ease: "none", duration: 0.2 },
                  );
                else {
                  var i;
                  switch (e) {
                    case 1:
                      i = 0;
                      break;
                    case 2:
                      i = 1.3;
                  }
                  (n.to([t.infoItemsDesktop[e - 1]], { opacity: 0, ease: "none", duration: 0.3 }, i + 0.4),
                    n.fromTo(
                      [t.infoItemsDesktop[e]],
                      { opacity: 0 },
                      { opacity: 1, ease: "none", duration: 0.3 },
                      i + 0.7,
                    ));
                }
              });
              var i = e(this.infoItemsDesktop).length;
              return (
                n.to(this.infoItemsDesktop[i - 1], { opacity: 0, ease: "none", duration: 0.1 }, i - 0.4),
                n.fromTo(
                  this.sequence,
                  { scale: 0.9, y: "5%" },
                  { scale: 1, y: "0%", ease: "none", duration: 0.4 },
                  i - 0.4,
                ),
                n
              );
            }),
            (n.tlSequenceScrollTextTablet = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(this.infoMobile, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.4 }, 0.3),
                t.to(this.infoMobile, { opacity: 0, ease: "none", duration: 0.4 }, 11),
                t.to(this.sequence, { scale: 1, y: 0, ease: "none", duration: 0.2 }, 12),
                t
              );
            }),
            (n.magicSequenceScroll = function (t) {
              var e = new Ds.Scene({
                triggerElement: this.body[0],
                triggerHook: 0,
                duration: function () {
                  return 4 * document.documentElement.clientHeight;
                },
              });
              return (
                this.app.window.on("resize", function () {
                  (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tmSequenceScroll(t)),
                e
              );
            }),
            (n.tmSequenceScroll = function (t) {
              var n = { curImg: 0 },
                i = this.sequence[0].getContext("2d");
              return ks.to(n, {
                curImg: t.length - 1,
                roundProps: "curImg",
                immediateRender: !0,
                repeat: 0,
                ease: "none",
                onUpdate: function () {
                  ((i.canvas.width = t[n.curImg].width),
                    (i.canvas.height = t[n.curImg].height),
                    i.drawImage(t[n.curImg], 0, 0),
                    n.curImg === t.length - 1
                      ? e(i.canvas).css({ visibility: "hidden" })
                      : e(i.canvas).css({ visibility: "" }));
                },
              });
            }),
            t
          );
        })(),
        oa = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-photoreel")),
              (this.text = this.el.find(".fp-photoreel-text")),
              (this.imagesItems = this.el.find(".fp-photoreel-images-item")),
              this.init());
          }
          var n = t.prototype;
          return (
            (n.init = function () {
              !this.app.mobile &&
                this.app.ctrl.magic &&
                (this.text.length && this.app.ctrl.magic.addScene(this.magicShow()),
                this.app.ctrl.magic.addScene(this.magicParallaxImages()));
            }),
            (n.magicShow = function () {
              var t = new Ds.Scene({ triggerElement: this.el[0], triggerHook: 0.9, reverse: !1 });
              return (t.setTween(this.tlShow()), t);
            }),
            (n.tlShow = function () {
              var t = this,
                n = new ks.timeline(),
                i = new ea(this.text, { type: "lines" }),
                r = new ea(i.lines, { type: "lines" });
              return (
                e(i.lines).css({ overflow: "hidden", paddingBottom: "0.7rem", marginBottom: "-0.7rem" }),
                n.fromTo(
                  r.lines,
                  { y: "110%" },
                  {
                    y: "0%",
                    ease: "expo.out",
                    duration: 1.5,
                    stagger: 0.1,
                    onComplete: function () {
                      return t.app.window.one("resize", function () {
                        return i.revert();
                      });
                    },
                  },
                ),
                n
              );
            }),
            (n.magicParallaxImages = function () {
              var t = this,
                n = [];
              return (
                this.imagesItems.each(function () {
                  var i = e(this),
                    r = new Ds.Scene({
                      triggerElement: this,
                      triggerHook: 1,
                      duration: function () {
                        return i.height() + document.documentElement.clientHeight;
                      },
                    });
                  (r.setTween(t.tlParallaxImages(i)), n.push(r));
                }),
                n
              );
            }),
            (n.tlParallaxImages = function (t) {
              var e = new ks.timeline(),
                n = t.find("img");
              return (e.fromTo(n, { y: "-20%" }, { y: "20%", ease: "none" }), e);
            }),
            t
          );
        })(),
        sa = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-advantage")),
              (this.header = this.el.find(".fp-advantage-header")),
              (this.headerContent = this.el.find(".fp-advantage-header-content")),
              (this.title = this.el.find(".fp-advantage-title")),
              (this.body = this.el.find(".fp-advantage-body")),
              (this.bodyContent = this.el.find(".fp-advantage-body-content")),
              (this.sequence = this.el.find(".fp-advantage-sequence")),
              (this.info = this.el.find(".fp-advantage-info")),
              (this.infoItems = this.el.find(".fp-advantage-info-item")),
              (this.path = this.app.ASSETS_PATH + "/img/advantages/advantages_"),
              (this.suffix = ".jpg"),
              (this.imagesLength = 424),
              (this.heightBody = "505vh"),
              (this.fixedDurationBody = "600"),
              (this.sequenceDuration = 5.5),
              (this.bodyDuration = this.sequenceDuration),
              (this.durationOpacity = 0.3),
              "ru" === document.documentElement.lang &&
                ((this.imagesLength = 199),
                (this.heightBody = "210vh"),
                (this.fixedDurationBody = "280"),
                (this.sequenceDuration = 2),
                (this.bodyDuration = 2.5),
                (this.durationOpacity = 0.5)),
              (this.flagMobile = !0),
              this.init());
          }
          var n = t.prototype;
          return (
            (n.init = function () {
              var t = this,
                e = this;
              function n() {
                (e.app.ctrl.magic.addScene(e.magicFixedHeader()),
                  e.app.ctrl.magic.addScene(e.magicHeader()),
                  e.app.ctrl.magic.addScene(e.magicFixedBody()),
                  e.app.ctrl.magic.addScene(e.magicBody()),
                  e
                    .preloadImages()
                    .then(function (t) {
                      e.app.ctrl.magic.addScene(e.magicSequenceScroll(t));
                    })
                    .catch(function (t) {
                      console.error(t);
                    }));
              }
              this.app.ctrl.magic &&
                (document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth >= 1024
                    ? (t.flagMobile && n(), (t.flagMobile = !1))
                    : (t.flagMobile = !0);
                }));
            }),
            (n.preloadImages = function () {
              var t = this;
              function e(e) {
                return new Promise(function (n, i) {
                  var r = new Image(),
                    o = new XMLHttpRequest();
                  (o.open("GET", e, !0),
                    (o.responseType = "blob"),
                    (o.onload = function () {
                      ("ie" === t.app.browser.name ? (r.src = e) : (r.src = URL.createObjectURL(o.response)),
                        (r.onload = function () {
                          n(r);
                        }));
                    }),
                    (o.onerror = function () {
                      i(e);
                    }),
                    o.send());
                });
              }
              for (var n = [], i = 0; i < this.imagesLength; i++)
                n.push(e(this.path + (i + 1) + this.suffix));
              return Promise.all(n);
            }),
            (n.magicFixedHeader = function () {
              var t = this;
              this.header.css({ height: "120vh" });
              var e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "150%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.headerContent, t.header], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlFixedHeader()),
                e
              );
            }),
            (n.tlFixedHeader = function () {
              var t = new ks.timeline();
              return (
                this.app.mobile
                  ? t.to(this.headerContent[0], {
                      position: "fixed",
                      top: 0,
                      left: 0,
                      right: 0,
                      ease: "none",
                    })
                  : t.to(this.headerContent[0], { y: "150vh", ease: "none" }),
                t
              );
            }),
            (n.magicHeader = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "100%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.title], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlHeader()),
                e
              );
            }),
            (n.tlHeader = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(this.title[0], { opacity: 0 }, { opacity: 1, ease: "none", duration: 1.5 }),
                t.to(this.title[0], { y: "-50%", ease: "none", duration: 5 }, 0),
                t.to(this.title[0], { opacity: 0, ease: "none", duration: 1.5 }, 3.5),
                t
              );
            }),
            (n.magicSequenceScroll = function (t) {
              var e = this,
                n = new Ds.Scene({
                  triggerElement: this.body[0],
                  triggerHook: 0.5,
                  duration: function () {
                    return document.documentElement.clientHeight * e.sequenceDuration;
                  },
                });
              return (
                this.app.window.on("resize", function () {
                  (n.refresh(), n.update(!0));
                }),
                n.setTween(this.tmSequenceScroll(t)),
                n
              );
            }),
            (n.tmSequenceScroll = function (t) {
              var e = { curImg: 0 },
                n = this.sequence[0].getContext("2d");
              return ks.to(e, {
                curImg: t.length - 1,
                roundProps: "curImg",
                immediateRender: !0,
                repeat: 0,
                ease: "none",
                onUpdate: function () {
                  ((n.canvas.width = t[e.curImg].width),
                    (n.canvas.height = t[e.curImg].height),
                    n.drawImage(t[e.curImg], 0, 0));
                },
              });
            }),
            (n.magicFixedBody = function () {
              var t = this;
              this.body.css({ height: this.heightBody });
              var e = new Ds.Scene({
                triggerElement: this.body[0],
                triggerHook: 0,
                duration: this.fixedDurationBody + "%",
              });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.body, t.bodyContent], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlFixedBody()),
                e
              );
            }),
            (n.tlFixedBody = function () {
              var t = new ks.timeline();
              return (
                this.app.mobile
                  ? t.to(this.bodyContent[0], { position: "fixed", top: 0, left: 0, right: 0, ease: "none" })
                  : t.to(this.bodyContent[0], { y: this.fixedDurationBody + "vh", ease: "none" }),
                t
              );
            }),
            (n.magicBody = function () {
              var t = this,
                e = new Ds.Scene({
                  triggerElement: this.body[0],
                  triggerHook: 0.5,
                  duration: function () {
                    return document.documentElement.clientHeight * t.bodyDuration;
                  },
                });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.infoItems, t.el], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlBody()),
                e
              );
            }),
            (n.tlBody = function () {
              var t = this,
                n = new ks.timeline(),
                i = 2;
              return (
                this.infoItems.length > 0 &&
                  e(this.infoItems).each(function (e) {
                    var r = e ? 2.7 + e : 2.7,
                      o = e ? r + 1 : r + 0.6;
                    (n.fromTo(
                      t.infoItems[e],
                      { opacity: 0 },
                      { opacity: 1, ease: "none", duration: t.durationOpacity },
                      r,
                    ),
                      n.to(t.infoItems[e], { y: "-25%", ease: "none", duration: 1.2 }, r),
                      n.to(t.infoItems[e], { opacity: 0, ease: "none", duration: t.durationOpacity }, o),
                      (i = o));
                  }),
                n.to(this.el[0], { opacity: 0, ease: "none", duration: this.durationOpacity }, i),
                n
              );
            }),
            t
          );
        })(),
        aa =
          (n(8764),
          (function () {
            function t(t) {
              var n = this;
              ((this.app = t),
                (this.el = t.body.find(".fp-coloring")),
                (this.header = this.el.find(".fp-coloring-header")),
                (this.headerContent = this.el.find(".fp-coloring-header-content")),
                (this.title = this.el.find(".fp-coloring-title")),
                (this.body = this.el.find(".fp-coloring-body")),
                (this.bodyContent = this.el.find(".fp-coloring-body-content")),
                (this.sequence = this.el.find(".fp-coloring-sequence")),
                (this.list = this.el.find(".fp-coloring-list")),
                (this.listItems = this.list.find(".fp-coloring-item")),
                (this.listItemInfo = this.list.find(".fp-coloring-item-info")),
                (this.listItemInfoVal = this.list.find(".fp-coloring-item-info-val span")),
                (this.listItemInfoName = this.list.find(".fp-coloring-item-info-name span")),
                (this.listItemImage = this.list.find(".fp-coloring-item-image")),
                (this.path = this.app.ASSETS_PATH + "/img/colors/colors_"),
                (this.suffix = ".jpg"),
                (this.imagesLength = 65),
                (this.flagMobile = !0),
                document.documentElement.clientWidth < 1024 && this.initCarousel(),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024 &&
                  !e(".fp-coloring-list").hasClass("owl-loaded")
                    ? n.initCarousel()
                    : document.documentElement.clientWidth >= 1024 &&
                      e(".fp-coloring-list").hasClass("owl-loaded") &&
                      n.destroyCarousel();
                }),
                this.init());
            }
            var n = t.prototype;
            return (
              (n.init = function () {
                var t = this,
                  e = this;
                function n() {
                  (e.app.ctrl.magic.addScene(e.magicFixedHeader()),
                    e.app.ctrl.magic.addScene(e.magicHeader()),
                    e.app.ctrl.magic.addScene(e.magicFixedBody()),
                    e.app.ctrl.magic.addScene(e.magicBody()),
                    e
                      .preloadImages()
                      .then(function (t) {
                        e.app.ctrl.magic.addScene(e.magicSequenceScroll(t));
                      })
                      .catch(function (t) {
                        console.error(t);
                      }));
                }
                this.app.ctrl.magic &&
                  (document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                  this.app.window.on("resize", function () {
                    document.documentElement.clientWidth >= 1024
                      ? (t.flagMobile && n(), (t.flagMobile = !1))
                      : (t.flagMobile = !0);
                  }));
              }),
              (n.preloadImages = function () {
                var t = this;
                function e(e) {
                  return new Promise(function (n, i) {
                    var r = new Image(),
                      o = new XMLHttpRequest();
                    (o.open("GET", e, !0),
                      (o.responseType = "blob"),
                      (o.onload = function () {
                        ("ie" === t.app.browser.name
                          ? (r.src = e)
                          : (r.src = URL.createObjectURL(o.response)),
                          (r.onload = function () {
                            n(r);
                          }));
                      }),
                      (o.onerror = function () {
                        i(e);
                      }),
                      o.send());
                  });
                }
                for (var n = [], i = 0; i < this.imagesLength; i++) {
                  var r = this.suffix;
                  (i + 1 === this.imagesLength && (r = ".png"), n.push(e(this.path + (i + 1) + r)));
                }
                return Promise.all(n);
              }),
              (n.magicSequenceScroll = function (t) {
                var e = new Ds.Scene({
                  triggerElement: this.body[0],
                  triggerHook: 0.5,
                  duration: function () {
                    return 1.8 * document.documentElement.clientHeight;
                  },
                });
                return (
                  this.app.window.on("resize", function () {
                    (e.refresh(), e.update(!0));
                  }),
                  e.setTween(this.tmSequenceScroll(t)),
                  e
                );
              }),
              (n.tmSequenceScroll = function (t) {
                var e = { curImg: 0 },
                  n = this.sequence[0].getContext("2d");
                return ks.to(e, {
                  curImg: this.imagesLength - 1,
                  roundProps: "curImg",
                  immediateRender: !0,
                  repeat: 0,
                  ease: "none",
                  onUpdate: function () {
                    ((n.canvas.width = t[e.curImg].width),
                      (n.canvas.height = t[e.curImg].height),
                      n.drawImage(t[e.curImg], 0, 0));
                  },
                });
              }),
              (n.magicFixedHeader = function () {
                var t = this;
                this.header.css({ height: "120vh" });
                var e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "150%" });
                return (
                  this.app.window.on("resize", function () {
                    document.documentElement.clientWidth < 1024
                      ? (e.destroy(!0), ks.set([t.header, t.headerContent], { clearProps: !0 }))
                      : (e.refresh(), e.update(!0));
                  }),
                  e.setTween(this.tlFixedHeader()),
                  e
                );
              }),
              (n.tlFixedHeader = function () {
                var t = new ks.timeline();
                return (
                  t.set(e(this.listItems).not(":first"), { opacity: 0 }),
                  this.app.mobile
                    ? t.to(this.headerContent[0], {
                        position: "fixed",
                        top: 0,
                        left: 0,
                        right: 0,
                        ease: "none",
                      })
                    : t.to(this.headerContent[0], { y: "150vh", ease: "none" }),
                  t
                );
              }),
              (n.magicHeader = function () {
                var t = this,
                  e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "105%" });
                return (
                  this.app.window.on("resize", function () {
                    document.documentElement.clientWidth < 1024
                      ? (e.destroy(!0), ks.set(t.title, { clearProps: !0 }))
                      : (e.refresh(), e.update(!0));
                  }),
                  e.setTween(this.tlHeader()),
                  e
                );
              }),
              (n.tlHeader = function () {
                var t = new ks.timeline();
                return (
                  t.fromTo(this.title[0], { opacity: 0 }, { opacity: 1, ease: "none", duration: 1.5 }),
                  t.to(this.title[0], { y: "-40%", ease: "none", duration: 5 }, 0),
                  t.to(this.title[0], { opacity: 0, ease: "none", duration: 1.5 }, 3.5),
                  t
                );
              }),
              (n.magicFixedBody = function () {
                var t = this;
                this.body.css({ height: "490vh" });
                var e = new Ds.Scene({ triggerElement: this.body[0], triggerHook: 0, duration: "510%" });
                return (
                  e.setTween(this.tlFixedBody()),
                  this.app.window.on("resize", function () {
                    document.documentElement.clientWidth < 1024
                      ? (e.destroy(!0), ks.set([t.body, t.bodyContent], { clearProps: !0 }))
                      : (e.refresh(), e.update(!0));
                  }),
                  e
                );
              }),
              (n.tlFixedBody = function () {
                var t = new ks.timeline();
                return (
                  this.app.mobile
                    ? (t.set(this.body[0], { paddingTop: "100vh" }, 0),
                      t.to(
                        this.bodyContent[0],
                        { position: "fixed", top: 0, left: 0, right: 0, ease: "none" },
                        0,
                      ))
                    : t.to(this.bodyContent[0], { y: "510vh", ease: "none" }),
                  t
                );
              }),
              (n.magicBody = function () {
                var t = this,
                  e = new Ds.Scene({ triggerElement: this.body[0], triggerHook: 0, duration: "510%" });
                return (
                  this.app.window.on("resize", function () {
                    document.documentElement.clientWidth < 1024
                      ? (e.destroy(!0),
                        ks.set([t.listItems, t.listItemInfo, t.listItemInfoVal, t.listItemInfoName], {
                          clearProps: !0,
                        }))
                      : (e.refresh(), e.update(!0));
                  }),
                  e.setTween(this.tlBody()),
                  e
                );
              }),
              (n.tlBody = function () {
                var t = this,
                  n = new ks.timeline();
                (n.set(this.listItems[0], { opacity: 1 }),
                  e(this.listItemInfoVal).each(function (e) {
                    0 === e
                      ? n.fromTo(
                          [t.listItemInfoName[e], t.listItemInfoVal[e]],
                          { y: "120%" },
                          { y: "0%", ease: "none", duration: 0.4 },
                        )
                      : (n.to(t.listItems[e], { opacity: 1, ease: "none", duration: 0.3 }, e + 0.5),
                        n.to(
                          [t.listItemInfoName[e - 1], t.listItemInfoVal[e - 1]],
                          { y: "-100%", ease: "none", duration: 0.3 },
                          e + 0.4,
                        ),
                        n.to(t.listItems[e - 1], { opacity: 0, ease: "none", duration: 0.2 }, e + 0.8),
                        n.fromTo(
                          [t.listItemInfoVal[e], t.listItemInfoName[e]],
                          { y: "100%" },
                          { y: "0%", ease: "none", duration: 0.2 },
                          e + 0.95,
                        ));
                  }));
                var i = e(this.listItemInfoVal).length;
                return (
                  n.to(
                    [this.listItemInfoName[i - 1], this.listItemInfoVal[i - 1]],
                    { y: "-100%", ease: "none", duration: 0.3 },
                    i + 0.5,
                  ),
                  n.to(this.listItemImage, { scale: 0.9, duration: 0.6 }, i + 0.5),
                  n.to(this.body[0], { opacity: 0, duration: 0.6 }, i + 0.5),
                  n
                );
              }),
              (n.initCarousel = function () {
                this.owl = this.list
                  .addClass("owl-carousel")
                  .owlCarousel({
                    items: 1,
                    margin: 0,
                    smartSpeed: 500,
                    loop: !0,
                    dots: !1,
                    nav: !1,
                    autoplay: !0,
                    autoplayHoverPause: !0,
                  });
              }),
              (n.destroyCarousel = function () {
                this.owl.trigger("destroy.owl.carousel");
              }),
              t
            );
          })()),
        la = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-fence")),
              (this.header = this.el.find(".fp-fence-header")),
              (this.headerContent = this.el.find(".fp-fence-header-content")),
              (this.title = this.el.find(".fp-fence-title")),
              (this.body = this.el.find(".fp-fence-body")),
              (this.bodyContainer = this.body.find(".fp-fence-body-container")),
              (this.sequence = this.el.find(".fp-fence-sequence")),
              (this.text = this.el.find(".fp-fence-text")),
              (this.path = this.app.ASSETS_PATH + "/img/fence/fence_"),
              (this.suffix = ".jpg"),
              (this.imagesLength = 145),
              (this.flagMobile = !0),
              this.init());
          }
          var n = t.prototype;
          return (
            (n.init = function () {
              var t = this,
                e = this;
              function n() {
                (e.app.ctrl.magic.addScene(e.magicFixedHeader()),
                  e.app.ctrl.magic.addScene(e.magicHeader()),
                  e.app.ctrl.magic.addScene(e.magicFixedBody()),
                  e.app.ctrl.magic.addScene(e.magicBody()),
                  e.app.ctrl.magic.addScene(e.magicParallax()),
                  e
                    .preloadImages()
                    .then(function (t) {
                      e.app.ctrl.magic.addScene(e.magicSequenceScroll(t));
                    })
                    .catch(function (t) {
                      console.error(t);
                    }));
              }
              this.app.ctrl.magic &&
                (document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth >= 1024
                    ? (t.flagMobile && n(), (t.flagMobile = !1))
                    : (t.flagMobile = !0);
                }));
            }),
            (n.preloadImages = function () {
              var t = this;
              function e(e) {
                return new Promise(function (n, i) {
                  var r = new Image(),
                    o = new XMLHttpRequest();
                  (o.open("GET", e, !0),
                    (o.responseType = "blob"),
                    (o.onload = function () {
                      ("ie" === t.app.browser.name ? (r.src = e) : (r.src = URL.createObjectURL(o.response)),
                        (r.onload = function () {
                          n(r);
                        }));
                    }),
                    (o.onerror = function () {
                      i(e);
                    }),
                    o.send());
                });
              }
              for (var n = [], i = 0; i < this.imagesLength; i++) {
                var r = this.suffix;
                (i >= 94 && (r = ".png"), n.push(e(this.path + i + r)));
              }
              return Promise.all(n);
            }),
            (n.magicSequenceScroll = function (t) {
              var e = new Ds.Scene({
                triggerElement: this.body[0],
                triggerHook: 0,
                duration: function () {
                  return 2.5 * document.documentElement.clientHeight;
                },
              });
              return (
                this.app.window.on("resize", function () {
                  (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tmSequenceScroll(t)),
                e
              );
            }),
            (n.tmSequenceScroll = function (t) {
              var e = { curImg: 0 },
                n = this.sequence[0].getContext("2d");
              return ks.to(e, {
                curImg: this.imagesLength - 1,
                roundProps: "curImg",
                immediateRender: !0,
                repeat: 0,
                ease: "none",
                onUpdate: function () {
                  ((n.canvas.width = t[e.curImg].width),
                    (n.canvas.height = t[e.curImg].height),
                    n.drawImage(t[e.curImg], 0, 0));
                },
              });
            }),
            (n.magicFixedHeader = function () {
              var t = this;
              this.header.css({ height: "110vh" });
              var e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "150%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.header, t.headerContent], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlFixedHeader()),
                e
              );
            }),
            (n.tlFixedHeader = function () {
              var t = new ks.timeline();
              return (
                this.app.mobile
                  ? t.to(this.headerContent[0], {
                      position: "fixed",
                      top: 0,
                      left: 0,
                      right: 0,
                      ease: "none",
                    })
                  : t.to(this.headerContent[0], { y: "150vh", ease: "none" }),
                t
              );
            }),
            (n.magicHeader = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "120%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set(t.title, { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlHeader()),
                e
              );
            }),
            (n.tlHeader = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(this.title[0], { opacity: 0 }, { opacity: 1, ease: "none", duration: 1.5 }),
                t.to(this.title[0], { y: "-40%", ease: "none", duration: 5 }, 0),
                t.to(this.title[0], { opacity: 0, ease: "none", duration: 1 }, 4),
                t
              );
            }),
            (n.magicFixedBody = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.body[0], triggerHook: 0, duration: "250%" });
              return (
                this.app.mobile
                  ? e.setPin(this.body[0])
                  : (this.body.css({ height: "350vh" }), e.setTween(this.tlFixedBody())),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.body, t.bodyContainer], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e
              );
            }),
            (n.tlFixedBody = function () {
              var t = new ks.timeline();
              return (t.to(this.bodyContainer[0], { y: "250vh", ease: "none" }), t);
            }),
            (n.magicBody = function () {
              var t = this,
                e = new Ds.Scene({
                  triggerElement: this.body[0],
                  triggerHook: 0,
                  duration: function () {
                    return 2 * document.documentElement.clientHeight;
                  },
                });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.text, t.el], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlBody()),
                e
              );
            }),
            (n.tlBody = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(this.text, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.5 }, 0.3),
                t.to(this.text, { y: "-5%", ease: "none", duration: 2 }, 0.3),
                t.to(this.text, { opacity: 0, ease: "none", duration: 0.5 }, 1.5),
                t.call(
                  function (t, n) {
                    e(t).toggleClass(n);
                  },
                  [this.bodyContainer, "-green"],
                  2,
                ),
                t
              );
            }),
            (n.magicParallax = function () {
              var t = this;
              this.body.append('<div class="fp-fence-indicator" style="position:absolute;bottom:0"></div>');
              var n = new Ds.Scene({
                triggerElement: e(".fp-fence-indicator")[0],
                triggerHook: 1,
                duration: function () {
                  return document.documentElement.clientHeight;
                },
              });
              return (
                n.setTween(this.tlParallax()),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (n.destroy(!0), ks.set([t.body, t.bodyContainer], { clearProps: !0 }))
                    : (n.refresh(), n.update(!0));
                }),
                n
              );
            }),
            (n.tlParallax = function () {
              var t = new ks.timeline();
              return (this.app.mobile || t.to(this.bodyContainer[0], { y: "320vh", ease: "none" }), t);
            }),
            t
          );
        })(),
        ca = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-production")),
              (this.header = this.el.find(".fp-production-header")),
              (this.title = this.el.find(".fp-production-title")),
              (this.body = this.el.find(".fp-production-body")),
              (this.bodyContent = this.el.find(".fp-production-body-content")),
              (this.video = this.el.find("video")),
              this.init());
          }
          var n = t.prototype;
          return (
            (n.init = function () {
              var t = this,
                e = this;
              function n() {
                (e.app.ctrl.magic.addScene(e.magicFixedBody()),
                  e.app.ctrl.magic.addScene(e.magicBody()),
                  e.app.ctrl.magic.addScene(e.magicHeader()));
              }
              this.app.ctrl.magic &&
                (this.app.ctrl.magic.addScene(this.magicVideo()),
                document.documentElement.clientWidth >= 1024 && ((this.flagMobile = !1), n()),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth >= 1024
                    ? (t.flagMobile && n(), (t.flagMobile = !1))
                    : (t.flagMobile || t.app.ctrl.magic.addScene(t.magicVideo()), (t.flagMobile = !0));
                }));
            }),
            (n.magicFixedBody = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.body[0], triggerHook: 0, duration: "100%" });
              return (
                this.app.mobile
                  ? e.setPin(this.body[0])
                  : (this.body.css({ height: "190vh" }), e.setTween(this.tlFixedBody())),
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set([t.body, t.bodyContent], { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e
              );
            }),
            (n.tlFixedBody = function () {
              var t = new ks.timeline();
              return (t.to(this.bodyContent[0], { y: "100vh", ease: "none" }), t);
            }),
            (n.magicHeader = function () {
              var t = this,
                e = new Ds.Scene({ triggerElement: this.header[0], triggerHook: 0, duration: "90%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (e.destroy(!0), ks.set(t.title, { clearProps: !0 }))
                    : (e.refresh(), e.update(!0));
                }),
                e.setTween(this.tlHeader()),
                e
              );
            }),
            (n.tlHeader = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(this.title[0], { opacity: 0 }, { opacity: 1, ease: "none", duration: 1.5 }),
                t.to(this.title[0], { y: "-40%", ease: "none", duration: 5 }, 0),
                t.to(this.title[0], { opacity: 0, ease: "none", duration: 1.5 }, 3.5),
                t
              );
            }),
            (n.magicBody = function () {
              var t = this;
              this.body.append(
                '<div class="fp-production-indicator" style="position:absolute;top:90vh"></div>',
              );
              var n = new Ds.Scene({
                triggerElement: e(".fp-production-indicator")[0],
                triggerHook: 0,
                duration: "100%",
              });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024
                    ? (n.destroy(!0), ks.set([t.video, t.bodyContent], { clearProps: !0 }))
                    : (n.refresh(), n.update(!0));
                }),
                n.setTween(this.tlBody()),
                n
              );
            }),
            (n.tlBody = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(
                  this.video[0],
                  { clip: "rect(0vh, 100vw, 100vh, 0vw)" },
                  { clip: "rect(0vh, 85vw, 90vh, 15vw)", ease: "none", duration: 2 },
                ),
                t
              );
            }),
            (n.magicVideo = function () {
              var t,
                e,
                n = this,
                i = new Ds.Scene({ triggerElement: this.el[0], triggerHook: 1, duration: "300%" });
              return (
                this.app.window.on("resize", function () {
                  document.documentElement.clientWidth < 1024 ? i.destroy(!0) : (i.refresh(), i.update(!0));
                }),
                i.setTween(this.tlVideo()),
                i.on(
                  "progress",
                  ((t = !1),
                  (e = !1),
                  function (i) {
                    document.documentElement.clientWidth >= 1024 &&
                      ((i.progress > 0.309 || (i.progress < 0.735 && !t)) &&
                        (n.app.menu.toggleBtn.addClass("-inverse"), (t = !0)),
                      (i.progress < 0.309 || (i.progress > 0.735 && t)) &&
                        (n.app.menu.toggleBtn.removeClass("-inverse"), (t = !1)),
                      (i.progress > 0.032 || (i.progress < 0.675 && !e)) &&
                        (n.app.menu.priceBtn.find(".fp-btn").addClass("-inverse"), (e = !0)),
                      (i.progress < 0.032 || (i.progress > 0.675 && e)) &&
                        (n.app.menu.priceBtn.find(".fp-btn").removeClass("-inverse"), (e = !1)));
                  }),
                ),
                i
              );
            }),
            (n.tlVideo = function () {
              var t = new ks.timeline();
              return (
                t.call(
                  function (t) {
                    t.play();
                  },
                  [this.video[0]],
                ),
                t
              );
            }),
            t
          );
        })(),
        ua = (function () {
          function t(t) {
            this.app = t;
          }
          var e = t.prototype;
          return (
            (e.init = function (t) {
              var e = this.app;
              ((this.enters = new Ms(e)),
                (this.magic = new zs(e)),
                (this.hero = new na(e)),
                (this.catalog = new ia(e)),
                (this.photoreel = new oa(e)),
                (this.sizeshow = new ra(e)),
                (this.advantage = new sa(e)),
                (this.coloring = new aa(e)),
                (this.fence = new la(e)),
                (this.production = new ca(e)),
                this.app.loader.wait(function () {
                  return t();
                }));
            }),
            (e.enter = function (t) {
              this.enters.play(function () {
                return t();
              });
            }),
            (e.complete = function (t) {
              t();
            }),
            (e.leave = function (t) {
              t();
            }),
            (e.destroy = function (t) {
              t();
            }),
            t
          );
        })(),
        ha = (function () {
          function t(t) {
            ((this.app = t),
              (this.el = t.body.find(".fp-tophead")),
              (this.content = this.el.find(".fp-tophead-content")),
              (this.bgPicture = this.el.find(".fp-tophead-bg")),
              (this.title = this.el.find(".fp-tophead-title,.fp-tophead-caption")),
              (this.next = this.app.view.find("section").not(this.el)),
              (this.nextVisible = this.next.filter(function (t, e) {
                return e.offsetTop < window.innerHeight;
              })),
              this.handleEnter());
          }
          var e = t.prototype;
          return (
            (e.handleEnter = function () {
              this.app.ctrl.enters && this.app.ctrl.enters.add(this.tlShow());
            }),
            (e.tlShow = function () {
              var t = this,
                e = new ks.timeline(),
                n = new ea(this.title, { type: "lines" });
              return (
                e.fromTo(
                  n.lines,
                  { y: document.documentElement.clientWidth > 1099 ? 140 : 85, skewY: 2, opacity: 0 },
                  {
                    y: 0,
                    skewY: 0,
                    opacity: 1,
                    duration: 1.5,
                    stagger: 0.1,
                    ease: "expo.out",
                    onComplete: function () {
                      return t.app.window.one("resize", function () {
                        return n.revert();
                      });
                    },
                  },
                  0,
                ),
                e.fromTo(
                  this.bgPicture,
                  { y: document.documentElement.clientWidth > 1099 ? 140 : 85, opacity: 0 },
                  { y: 0, opacity: 1, duration: 1.5, ease: "expo.out" },
                  0.1,
                ),
                this.nextVisible.length &&
                  e.fromTo(
                    this.nextVisible,
                    { opacity: 0 },
                    { opacity: 1, duration: 1.5, stagger: 0.2, ease: "expo.out" },
                    0.4,
                  ),
                e
              );
            }),
            t
          );
        })(),
        pa = (function () {
          function t(t, e) {
            ((this.app = t),
              (this.el = e),
              (this.image = this.el.find(".fp-specification-image")),
              (this.grid = this.el.find(".fp-specification-grid")),
              this.init());
          }
          var e = t.prototype;
          return (
            (e.init = function () {
              !this.app.mobile &&
                this.app.ctrl.magic &&
                (this.app.ctrl.magic.addScene(this.magicParallaxImage()),
                this.app.ctrl.magic.addScene(this.magicShowItems()));
            }),
            (e.magicParallaxImage = function () {
              var t = this,
                e = new Ds.Scene({
                  triggerElement: this.el[0],
                  triggerHook: 1,
                  duration: function () {
                    return t.el.height() + document.documentElement.clientHeight;
                  },
                });
              return (e.setTween(this.tlParallaxImage()), e);
            }),
            (e.tlParallaxImage = function () {
              var t = new ks.timeline(),
                e = this.el.find("img");
              return (t.fromTo(e, { y: "-25%" }, { y: "25%", ease: "none" }), t);
            }),
            (e.magicShowItems = function () {
              var t = new Ds.Scene({ triggerElement: this.el[0], triggerHook: 0.8, reverse: !1 });
              return (t.setTween(this.tlShowItems()), t);
            }),
            (e.tlShowItems = function () {
              var t = new ks.timeline(),
                e = this.el.find(".fp-specification-item");
              return (
                t.fromTo(
                  e,
                  { y: 50, opacity: 0 },
                  { y: 0, opacity: 1, ease: "expo.out", stagger: 0.05, duration: 1.5 },
                ),
                t
              );
            }),
            t
          );
        })(),
        fa = function (t) {
          return t.body.find(".fp-specification").map(function () {
            return new pa(t, e(this));
          });
        },
        da = (function () {
          function t(t, e) {
            ((this.app = t), (this.el = e), (this.image = this.el.find(".fp-preview-picture")), this.init());
          }
          var e = t.prototype;
          return (
            (e.init = function () {
              !this.app.mobile &&
                this.app.ctrl.magic &&
                this.app.ctrl.magic.addScene(this.magicParallaxImage());
            }),
            (e.magicParallaxImage = function () {
              var t = this,
                e = new Ds.Scene({
                  triggerElement: this.el[0],
                  triggerHook: 1,
                  duration: function () {
                    return t.el.height() + document.documentElement.clientHeight;
                  },
                });
              return (e.setTween(this.tlParallaxImage()), e);
            }),
            (e.tlParallaxImage = function () {
              var t = new ks.timeline(),
                e = this.el.find("img");
              return (t.fromTo(e, { y: "-25%" }, { y: "25%", ease: "none" }), t);
            }),
            t
          );
        })(),
        ga = function (t) {
          return t.body.find(".fp-preview").map(function () {
            return new da(t, e(this));
          });
        },
        ma = (function () {
          function t(t, e) {
            ((this.app = t),
              (this.el = e),
              (this.grid = this.el.find(".fp-feature-grid")),
              (this.items = this.el.find(".fp-feature-item")),
              this.init());
          }
          var e = t.prototype;
          return (
            (e.init = function () {
              !this.app.mobile && this.app.ctrl.magic && this.app.ctrl.magic.addScene(this.magicShowItems());
            }),
            (e.magicShowItems = function () {
              var t = new Ds.Scene({ triggerElement: this.grid[0], triggerHook: 0.9, reverse: !1 });
              return (t.setTween(this.tlShowItems()), t);
            }),
            (e.tlShowItems = function () {
              var t = new ks.timeline();
              return (
                t.fromTo(
                  this.items,
                  { y: 50, opacity: 0 },
                  { y: 0, opacity: 1, ease: "expo.out", stagger: 0.04, duration: 1.5 },
                ),
                t
              );
            }),
            t
          );
        })(),
        va = function (t) {
          return t.body.find(".fp-feature").map(function () {
            return new ma(t, e(this));
          });
        },
        ya = (function () {
          function t(t) {
            this.app = t;
          }
          var e = t.prototype;
          return (
            (e.init = function (t) {
              var e = this.app;
              ((this.enters = new Ms(e)),
                (this.magic = new zs(e)),
                (this.tophead = new ha(e)),
                (this.specification = new fa(e)),
                (this.preview = new ga(e)),
                (this.feature = new va(e)),
                t());
            }),
            (e.enter = function (t) {
              this.enters.play(function () {
                return t();
              });
            }),
            (e.complete = function (t) {
              t();
            }),
            (e.leave = function (t) {
              t();
            }),
            (e.destroy = function (t) {
              t();
            }),
            t
          );
        })(),
        wa = (function () {
          function t(t) {
            this.app = t;
          }
          var e = t.prototype;
          return (
            (e.init = function (t) {
              var e = this.app;
              ((this.enters = new Ms(e)),
                (this.magic = new zs(e)),
                (this.tophead = new ha(e)),
                (this.specification = new fa(e)),
                (this.photoreel = new oa(e)),
                (this.feature = new va(e)),
                t());
            }),
            (e.enter = function (t) {
              this.enters.play(function () {
                return t();
              });
            }),
            (e.complete = function (t) {
              t();
            }),
            (e.leave = function (t) {
              t();
            }),
            (e.destroy = function (t) {
              t();
            }),
            t
          );
        })();
      new a({
        page: Ps,
        viewSelector: "#view-main",
        controllers: { homeController: ua, innerController: ya, fenceController: wa },
      });
    })());
})();
