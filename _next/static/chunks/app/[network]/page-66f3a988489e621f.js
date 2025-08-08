(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [5573],
  {
    27937: (e, t, n) => {
      "use strict";
      n.d(t, { A: () => l });
      let l = (0, n(71847).A)("chevron-right", [
        ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
      ]);
    },
    63942: (e, t, n) => {
      Promise.resolve().then(n.bind(n, 87411)),
        Promise.resolve().then(n.bind(n, 49520)),
        Promise.resolve().then(n.bind(n, 85734)),
        Promise.resolve().then(n.bind(n, 33068)),
        Promise.resolve().then(n.bind(n, 18720));
    },
    87411: (e, t, n) => {
      "use strict";
      n.d(t, { HomeDesktopPage: () => y });
      var l = n(95155),
        s = n(12115),
        a = n(97003),
        i = n(25016);
      function r(e) {
        let { children: t, isActive: n, className: s } = e;
        return (0, l.jsx)("div", {
          className: (0, i.cn)(
            "min-w-full transition-opacity duration-500 ease-in-out",
            n ? "opacity-100" : "absolute top-0 left-0 opacity-0",
            s
          ),
          "aria-hidden": !n,
          children: t,
        });
      }
      let o = (0, n(71847).A)("chevron-left", [
        ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
      ]);
      var d = n(27937);
      function c(e) {
        let { onPrevious: t, onNext: n, className: s } = e;
        return (0, l.jsxs)("div", {
          className: (0, i.cn)("flex items-center gap-2", s),
          children: [
            (0, l.jsxs)(a.$, {
              variant: "neutral",
              size: "xs",
              onClick: t,
              children: [(0, l.jsx)(o, { size: 24 }), "Previous"],
            }),
            (0, l.jsxs)(a.$, {
              variant: "primary",
              size: "xs",
              onClick: n,
              children: ["Next", (0, l.jsx)(d.A, { size: 24 })],
            }),
          ],
        });
      }
      var u = n(52619),
        m = n.n(u);
      function x(e) {
        let {
            slides: t,
            autoPlay: n = !1,
            interval: o = 5e3,
            className: d,
            navigationClassName: u,
          } = e,
          [x, g] = (0, s.useState)(0),
          h = (0, s.useCallback)(() => {
            g((e) => (e + 1) % t.length);
          }, [t.length]),
          f = (0, s.useCallback)(() => {
            g((e) => (e - 1 + t.length) % t.length);
          }, [t.length]);
        (0, s.useEffect)(() => {
          if (!n) return;
          let e = setInterval(() => {
            h();
          }, o);
          return () => clearInterval(e);
        }, [n, o, h]);
        let v = t.map((e, t) =>
          (0, l.jsx)(
            r,
            {
              isActive: t === x,
              children: (0, l.jsxs)("div", {
                className:
                  "border-neutral-light-white-12 relative flex h-[360px] w-full items-center overflow-hidden rounded-[16px] border",
                children: [
                  (0, l.jsx)("div", {
                    className: "absolute inset-0 z-0 rounded-[16px]",
                    style: {
                      backgroundImage: e.backgroundImage
                        ? "url(".concat(e.backgroundImage, ")")
                        : "none",
                      backgroundSize: "cover",
                      backgroundPosition: e.backgroundPosition || "center",
                      backgroundRepeat: "no-repeat",
                    },
                    children: (0, l.jsx)("div", {
                      className:
                        "bg-neutral-dark-700 absolute inset-0 rounded-[16px]",
                      style: {
                        opacity: e.backgroundImage
                          ? void 0 !== e.overlayOpacity
                            ? e.overlayOpacity / 100
                            : 0.5
                          : 1,
                      },
                    }),
                  }),
                  (0, l.jsx)("div", {
                    className: "relative z-10 container ml-6",
                    children: (0, l.jsxs)("div", {
                      className: "max-w-sm",
                      children: [
                        (0, l.jsx)("h1", {
                          className: (0, i.cn)(
                            "mb-5 text-5xl leading-[1.2] font-light font-teodor",
                            e.textColor ||
                              "text-neutral-light-default font-light font-teodor"
                          ),
                          children: e.title,
                        }),
                        (0, l.jsx)("div", {
                          children: (0, l.jsx)(a.$, {
                            variant: "primary",
                            size: "lg",
                            className: "rounded-full",
                            asChild: !0,
                            children: (0, l.jsx)(m(), {
                              href: e.buttonLink,
                              children: e.buttonText,
                            }),
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            },
            t
          )
        );
        return (0, l.jsxs)("div", {
          className: (0, i.cn)("relative w-full", d),
          children: [
            (0, l.jsx)("div", {
              className: "relative overflow-hidden",
              children: v,
            }),
            (0, l.jsx)("div", {
              className: (0, i.cn)(
                "border-neutral-light-white-12 absolute right-6 bottom-6 border p-2 rounded-[144px]",
                u
              ),
              children: (0, l.jsx)(c, { onPrevious: f, onNext: h }),
            }),
          ],
        });
      }
      var g = n(96898),
        h = n(81087),
        f = n(16604);
      function v(e) {
        let {
          price: t,
          showUSD: n = !0,
          decimals: s = 4,
          fontWeight: a = "normal",
          className: r,
        } = e;
        return (
          new Intl.NumberFormat("en-US", {
            minimumFractionDigits: s,
            maximumFractionDigits: s,
          }).format(t),
          (0, l.jsxs)("span", {
            className: (0, i.cn)(
              "text-sm text-white",
              {
                light: "font-light",
                normal: "font-normal",
                medium: "font-medium",
                semibold: "font-semibold",
                bold: "font-bold",
              }[a],
              r
            ),
            children: [n ? "$" : "", (0, l.jsx)(f.Ay, { value: t })],
          })
        );
      }
      var p = n(35546);
      function j(e) {
        let {
          networkSlug: t,
          name: n,
          symbol: s,
          logoURI: a,
          iconColor: i,
          price: r,
          percentageChange: o,
          loading: d = !1,
        } = e;
        return d
          ? (0, l.jsxs)("div", {
              className:
                "flex w-full items-center p-2 hover:bg-neutral-dark-500",
              children: [
                (0, l.jsxs)("div", {
                  className: "flex w-1/3 items-center justify-start gap-2",
                  children: [
                    (0, l.jsx)("div", {
                      className:
                        "h-8 w-8 animate-pulse rounded-full bg-neutral-dark-500",
                    }),
                    (0, l.jsx)("div", {
                      className:
                        "h-4 w-20 animate-pulse rounded bg-neutral-dark-500",
                    }),
                  ],
                }),
                (0, l.jsx)("div", {
                  className: "flex w-1/3 justify-end",
                  children: (0, l.jsx)("div", {
                    className:
                      "h-4 w-16 animate-pulse rounded bg-neutral-dark-500",
                  }),
                }),
                (0, l.jsx)("div", {
                  className: "flex w-1/3 justify-end",
                  children: (0, l.jsx)("div", {
                    className:
                      "h-4 w-12 animate-pulse rounded bg-neutral-dark-500",
                  }),
                }),
              ],
            })
          : (0, l.jsxs)(m(), {
              href: "/".concat(t, "/price/").concat(s),
              className:
                "flex w-full items-center p-2 hover:bg-neutral-dark-500",
              children: [
                (0, l.jsxs)("div", {
                  className: "flex w-1/3 items-center justify-start gap-2",
                  children: [
                    (0, l.jsx)(g.E, { symbol: s, color: i, logoURI: a }),
                    (0, l.jsx)(h.f, { name: n }),
                  ],
                }),
                (0, l.jsx)("div", {
                  className: "flex w-1/3 justify-end",
                  children: (0, l.jsx)(v, { price: r, fontWeight: "light" }),
                }),
                (0, l.jsx)("div", {
                  className: "flex w-1/3 justify-end",
                  children: (0, l.jsx)(p.o, { change: o }),
                }),
              ],
            });
      }
      function b(e) {
        let { title: t, networkSlug: n, tokens: s, loading: a = !1 } = e;
        return (0, l.jsxs)("div", {
          className:
            "bg-neutral-dark-600 border-neutral-light-white-12 w-full rounded-[16px] border p-4",
          children: [
            (0, l.jsx)("h2", {
              className: "text-dark-grey-1 mb-6 text-sm font-medium",
              children: t,
            }),
            a
              ? [, , , ,]
                  .fill(0)
                  .map((e, t) =>
                    (0, l.jsx)(
                      j,
                      {
                        networkSlug: n,
                        name: "",
                        symbol: "",
                        logoURI: "",
                        iconColor: "",
                        price: 0,
                        percentageChange: 0,
                        loading: !0,
                      },
                      t
                    )
                  )
              : null == s
              ? void 0
              : s.map((e, t) =>
                  (0, l.jsx)(
                    j,
                    {
                      networkSlug: n,
                      name: e.name,
                      symbol: e.symbol,
                      logoURI: e.logoURI,
                      iconColor: e.logoURI,
                      price: e.priceUSD,
                      percentageChange: e.dayPriceDifferencePercentage,
                    },
                    t
                  )
                ),
          ],
        });
      }
      var k = n(2939),
        N = n(85734);
      let w = [
        {
          title: "Welcome to Fantastic App",
          buttonText: "Get Started",
          buttonLink: "/",
          backgroundImage: "images/testBg.jpg",
        },
        {
          title: "Discover New Features",
          buttonText: "Explore",
          buttonLink: "/",
          backgroundImage: "images/testBg.jpg",
        },
        {
          title: "Join Our Community",
          buttonText: "Connect",
          buttonLink: "/",
          backgroundImage: "images/testBg.jpg",
        },
      ];
      function y() {
        let [e, t] = (0, s.useState)("spot"),
          {
            displayNetworkSlug: n,
            defaultTokenData: a,
            newTokenData: i,
            newTokenDataLoading: r,
            topGainersTokenData: o,
            topGainersTokenDataLoading: d,
            topGainersTokenDataError: c,
            topVolumeTokenData: u,
            topVolumeTokenDataLoading: m,
          } = (0, N.C)();
        return (0, l.jsxs)("div", {
          className: "flex w-full flex-col",
          children: [
            (0, l.jsx)("div", {
              className: "px-6 pt-12 pb-6",
              children: (0, l.jsx)(x, { slides: w }),
            }),
            (0, l.jsxs)("div", {
              className: "grid grid-cols-3 gap-6 p-6",
              children: [
                (0, l.jsx)(b, {
                  title: "Recently Added",
                  networkSlug: n,
                  tokens: i.tokens,
                  loading: r,
                }),
                (0, l.jsx)(b, {
                  title: "Top Gainers",
                  networkSlug: n,
                  tokens: o.tokens,
                  loading: d,
                }),
                (0, l.jsx)(b, {
                  title: "Popular",
                  networkSlug: n,
                  tokens: u.tokens,
                  loading: m,
                }),
              ],
            }),
            (0, l.jsx)("div", {
              className: "flex flex-col items-center gap-12 p-6",
              children: (0, l.jsx)(k.w, { data: a.tokens }),
            }),
          ],
        });
      }
    },
  },
  (e) => {
    e.O(
      0,
      [1191, 8240, 320, 7747, 8011, 3068, 8720, 6604, 9520, 8441, 7258, 7358],
      () => e((e.s = 63942))
    ),
      (_N_E = e.O());
  },
]);
