"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [9520],
  {
    2939: (e, t, a) => {
      a.d(t, { w: () => Y });
      var n = a(95155),
        r = a(12115),
        s = a(74054),
        o = a(20562),
        i = a(8803),
        l = a(25016),
        c = a(42976);
      function d(e) {
        let {
            sortField: t,
            sortDirection: a,
            onSort: r,
            columns: d = {
              name: !0,
              price: !0,
              marketCap: !0,
              volume: !0,
              change: !0,
              chart: !0,
            },
            className: u,
            variant: p = "default",
          } = e,
          m = (e) =>
            t !== e
              ? null
              : "trading" === p
              ? (0, n.jsx)(c.I, { icon: s.A, size: 16 })
              : "asc" === a
              ? (0, n.jsx)(c.I, { icon: o.A, size: 16, className: "mr-1" })
              : (0, n.jsx)(c.I, { icon: i.A, size: 16, className: "mr-1" }),
          f = Object.values(d).filter(Boolean).length,
          g =
            "trading" === p
              ? "text-neutral-dark-100 text-base cursor-pointer flex items-center text-xs"
              : "text-dark-grey-1 text-sm cursor-pointer flex items-center px-2 py-3 text-xs";
        return (0, n.jsxs)("div", {
          className: (0, l.cn)(
            "grid w-full",
            "trading" === p
              ? "bg-neutral-dark-600 border-neutral-light-white-12 rounded-[8px] border px-4 py-2 text-xs"
              : "border-neutral-light-white-12 relative border-b px-4 py-2",
            u
          ),
          style: {
            gridTemplateColumns: "repeat(".concat(f, ", minmax(0, 1fr))"),
          },
          children: [
            d.name &&
              (0, n.jsxs)("div", {
                className: (0, l.cn)(
                  g,
                  "trading" === p ? "flex-1 gap-2" : "flex-1"
                ),
                onClick: () => r("name"),
                children: [m("name"), (0, n.jsx)("span", { children: "Name" })],
              }),
            d.price &&
              (0, n.jsxs)("div", {
                className: (0, l.cn)(
                  g,
                  "trading" === p ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("price"),
                children: [
                  m("price"),
                  (0, n.jsx)("span", { children: "Price" }),
                ],
              }),
            d.marketCap &&
              (0, n.jsxs)("div", {
                className: (0, l.cn)(
                  g,
                  "trading" === p ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("marketCap"),
                children: [
                  m("marketCap"),
                  (0, n.jsx)("span", { children: "Market Cap" }),
                ],
              }),
            d.volume &&
              (0, n.jsxs)("div", {
                className: (0, l.cn)(
                  g,
                  "trading" === p ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("volume"),
                children: [
                  m("volume"),
                  (0, n.jsx)("span", { children: "24h Volume" }),
                ],
              }),
            d.change &&
              (0, n.jsxs)("div", {
                className: (0, l.cn)(
                  g,
                  "trading" === p ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("change"),
                children: [
                  m("change"),
                  (0, n.jsx)("span", { children: "24h Change" }),
                ],
              }),
            d.chart &&
              (0, n.jsx)("div", {
                className: (0, l.cn)(
                  g,
                  "trading" === p ? "justify-end" : "flex-1 justify-end"
                ),
                children: (0, n.jsx)("span", { children: "Last 7 Days" }),
              }),
          ],
        });
      }
      var u = a(96898),
        p = a(81087),
        m = a(5477),
        f = a(35546),
        g = a(85652),
        h = a(19161),
        b = a(52619),
        w = a.n(b),
        x = a(85734);
      function v(e) {
        let {
            id: t,
            name: a,
            symbol: r,
            logoURI: s,
            iconColor: o,
            price: i,
            marketCap: c,
            volume: d,
            percentageChange: b,
            chartData: v,
            isFavorite: j,
            onToggleFavorite: k,
            columns: y = {
              name: !0,
              price: !0,
              marketCap: !0,
              volume: !0,
              change: !0,
              chart: !0,
            },
            className: S,
            variant: Y = "default",
          } = e,
          N = Object.values(y).filter(Boolean).length,
          { displayNetworkSlug: D } = (0, x.C)();
        return (0, n.jsxs)(w(), {
          className: (0, l.cn)(
            "trading" === Y
              ? "grid w-full items-center px-4 py-7"
              : "border-neutral-light-white-12 grid w-full p-4",
            S
          ),
          style: {
            gridTemplateColumns: "repeat(".concat(N, ", minmax(0, 1fr))"),
          },
          href: "/".concat(D, "/price/").concat(r),
          children: [
            y.name &&
              (0, n.jsxs)("div", {
                className: (0, l.cn)(
                  "flex min-w-0 items-center gap-4",
                  "flex-1"
                ),
                children: [
                  (0, n.jsx)(g.x, {
                    isFavorite: j,
                    className: "cursor-grab",
                    symbol: r,
                    option: "token",
                  }),
                  (0, n.jsx)(u.E, {
                    symbol: r,
                    color: o,
                    logoURI: s,
                    size: "lg",
                  }),
                  (0, n.jsxs)("div", {
                    className: "flex min-w-0 flex-col overflow-hidden",
                    children: [
                      (0, n.jsx)(p.f, {
                        name: a,
                        className:
                          "trading" === Y
                            ? "text-neutral-dark-100 text-base"
                            : "",
                      }),
                      (0, n.jsx)("span", {
                        className: (0, l.cn)(
                          "truncate text-xs font-medium",
                          "trading" === Y
                            ? "text-neutral-dark-100"
                            : "text-dark-grey-1"
                        ),
                        children: r,
                      }),
                    ],
                  }),
                ],
              }),
            y.price &&
              (0, n.jsx)("div", {
                className: (0, l.cn)("flex items-center justify-end", "flex-1"),
                children: (0, n.jsx)(m.X, {
                  price: i,
                  decimals: 2,
                  className:
                    "trading" === Y ? "text-neutral-dark-100 text-base" : "",
                }),
              }),
            y.marketCap &&
              (0, n.jsx)("div", {
                className: (0, l.cn)(
                  "flex items-center justify-end",
                  "trading" === Y
                    ? "text-neutral-dark-100 flex-1 text-base"
                    : "flex-1 text-sm text-white"
                ),
                children: c,
              }),
            y.volume &&
              (0, n.jsx)("div", {
                className: (0, l.cn)(
                  "flex items-center justify-end",
                  "trading" === Y
                    ? "text-neutral-dark-100 flex-1 text-base"
                    : "flex-1 text-sm text-white"
                ),
                children: d,
              }),
            y.change &&
              (0, n.jsx)("div", {
                className: (0, l.cn)("flex items-center justify-end", "flex-1"),
                children: (0, n.jsx)(f.o, {
                  change: b,
                  className: "trading" === Y ? "text-base" : "",
                }),
              }),
            y.chart &&
              (0, n.jsx)("div", {
                className: (0, l.cn)("flex items-center justify-end", "flex-1"),
                children: (0, n.jsx)(h.z, {
                  data: v,
                  isPositive: b >= 0,
                  width: 100,
                  height: 30,
                }),
              }),
          ],
        });
      }
      var j = a(27607),
        k = a.n(j);
      let y = {
          name: !0,
          price: !0,
          marketCap: !0,
          volume: !0,
          change: !0,
          chart: !0,
        },
        S = {
          name: !0,
          price: !0,
          marketCap: !1,
          volume: !1,
          change: !0,
          chart: !1,
        };
      function Y(e) {
        let {
            data: t,
            className: a,
            onToggleFavorite: s,
            compact: o = !1,
            columns: i,
          } = e,
          [c, u] = (0, r.useState)(null != t ? t : []),
          [p, m] = (0, r.useState)(null),
          [f, g] = (0, r.useState)(null),
          h = i || (o ? S : y);
        return (
          (0, r.useEffect)(() => {
            void 0 !== t && u(t);
          }, [t]),
          (0, n.jsxs)("div", {
            className: (0, l.cn)(
              "border-neutral-light-white-12 w-full overflow-hidden rounded-[16px] border",
              a,
              o ? "" : "px-4"
            ),
            children: [
              (0, n.jsx)(d, {
                sortField: p,
                sortDirection: f,
                onSort: (e) => {
                  if (!e || !h[e]) return;
                  let t = p === e && "asc" === f,
                    a = p !== e ? "asc" : t ? "desc" : "asc";
                  m(e),
                    g(a),
                    u(
                      [...c].sort((t, n) => {
                        let r = 0;
                        switch (e) {
                          case "name":
                            r = t.name.localeCompare(n.name);
                            break;
                          case "price":
                            r = t.priceUSD - n.priceUSD;
                            break;
                          case "marketCap":
                            r =
                              t.priceUSD * t.totalSupply -
                              n.priceUSD * n.totalSupply;
                            break;
                          case "volume":
                            r = t.dayVolumeUSD - n.dayVolumeUSD;
                            break;
                          case "change":
                            r =
                              t.dayPriceDifferencePercentage -
                              n.dayPriceDifferencePercentage;
                            break;
                          default:
                            return 0;
                        }
                        return "asc" === a ? r : -r;
                      })
                    );
                },
                columns: h,
                className: (0, l.cn)("w-full", o ? "px-1 py-0" : ""),
              }),
              (0, n.jsx)("div", {
                className: (0, l.cn)("w-full pb-4", ""),
                children: c.map((e) =>
                  (0, n.jsx)(
                    v,
                    {
                      id: e.id,
                      name: e.name,
                      symbol: e.symbol,
                      logoURI: e.logoURI,
                      iconColor: "",
                      price: e.priceUSD,
                      marketCap: k()(e.priceUSD * e.totalSupply).format(
                        "$0.0a"
                      ),
                      volume: k()(e.dayVolumeUSD).format("$0.0a"),
                      percentageChange: e.dayPriceDifferencePercentage,
                      chartData: e.sparkline7D,
                      columns: h,
                      className: (0, l.cn)(
                        "w-full",
                        o
                          ? "bg-neutral-dark-700 hover:bg-neutral-dark-600"
                          : "hover:bg-neutral-dark-600"
                      ),
                    },
                    e.id
                  )
                ),
              }),
            ],
          })
        );
      }
    },
    5477: (e, t, a) => {
      a.d(t, { X: () => s });
      var n = a(95155),
        r = a(25016);
      function s(e) {
        let {
            price: t,
            showUSD: a = !0,
            decimals: s = 4,
            fontWeight: o = "normal",
            className: i,
          } = e,
          l = new Intl.NumberFormat("en-US", {
            minimumFractionDigits: s,
            maximumFractionDigits: s,
          }).format(t);
        return (0, n.jsxs)("span", {
          className: (0, r.cn)(
            "text-sm text-white",
            {
              light: "font-light",
              normal: "font-normal",
              medium: "font-medium",
              semibold: "font-semibold",
              bold: "font-bold",
            }[o],
            i
          ),
          children: [a ? "$" : "", l],
        });
      }
    },
    19161: (e, t, a) => {
      a.d(t, { z: () => s });
      var n = a(95155),
        r = a(25016);
      function s(e) {
        let {
          data: t = [],
          isPositive: a = !0,
          className: s,
          width: o = 100,
          height: i = 30,
        } = e;
        if (!t || 0 === t.length) return null;
        let l = Math.min(...t),
          c = Math.max(...t) - l,
          d = 0 === c ? t.map(() => 0.5) : t.map((e) => (e - l) / c),
          u = d.map((e, t) => {
            let a = 1 === d.length ? o / 2 : (t / (d.length - 1)) * o,
              n = i - e * i;
            return "".concat(a, ",").concat(n);
          }),
          p = "M".concat(u.join(" L"));
        return (0, n.jsx)("svg", {
          width: o,
          height: i,
          viewBox: "0 0 ".concat(o, " ").concat(i),
          className: (0, r.cn)(
            "stroke-current",
            a ? "text-success-300" : "text-error-300",
            s
          ),
          children: (0, n.jsx)("path", {
            d: p,
            fill: "none",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
        });
      }
    },
    25016: (e, t, a) => {
      a.d(t, { cn: () => s });
      var n = a(2821),
        r = a(75889);
      function s() {
        for (var e = arguments.length, t = Array(e), a = 0; a < e; a++)
          t[a] = arguments[a];
        return (0, r.QP)((0, n.$)(t));
      }
    },
    35546: (e, t, a) => {
      a.d(t, { o: () => s });
      var n = a(95155),
        r = a(25016);
      function s(e) {
        let { change: t, className: a } = e,
          s = "positive";
        return (
          (null == t || 0 === t) && (s = "neutral"),
          t < 0 && (s = "negative"),
          t > 0 && (s = "positive"),
          (0, n.jsxs)("span", {
            className: (0, r.cn)(
              "text-sm ".concat(
                "positive" === s
                  ? "text-neon-green-400"
                  : "negative" === s
                  ? "text-red-400"
                  : "neutral" === s
                  ? "text-white"
                  : void 0
              ),
              a
            ),
            children: [
              "positive" === s
                ? "+"
                : "negative" === s || "neutral" === s
                ? ""
                : void 0,
              t ? t.toFixed(2) + "%" : "0.0%",
            ],
          })
        );
      }
    },
    37235: (e, t, a) => {
      a.d(t, { Ez: () => r });
      var n = a(54879);
      function r(e) {
        switch (e[0]) {
          case "spotOrderBlock":
            return {
              eventId: e[0],
              isBid: e[1],
              price: e[2],
              baseLiquidity: e[3],
              quoteLiquidity: e[4],
              scale: e[5],
              timestamp: e[6],
              updatedAt: e[7],
            };
          case "spotBar":
            return {
              eventId: e[0],
              id: e[1],
              price: e[2],
              timestamp: e[3],
              volume: e[4],
              updatedAt: e[5],
            };
          case "spotOrder":
            return {
              eventId: e[0],
              isBid: e[1],
              orderHistoryId: e[2],
              blockNumber: e[3],
              orderId: e[4],
              base: e[5],
              baseSymbol: e[6],
              baseLogoURI: e[7],
              quote: e[8],
              quoteSymbol: e[9],
              quoteLogoURI: e[10],
              pairSymbol: e[11],
              pair: e[12],
              price: e[13],
              asset: e[14],
              assetSymbol: e[15],
              assetDecimals: e[16],
              amount: e[17],
              placed: e[18],
              timestamp: e[19],
              account: e[20],
              txHash: e[21],
              updatedAt: e[22],
            };
          case "spotTrade":
            return {
              eventId: e[0],
              tradeId: e[1],
              orderId: e[2],
              base: e[3],
              quote: e[4],
              baseSymbol: e[5],
              quoteSymbol: e[6],
              baseLogoURI: e[7],
              quoteLogoURI: e[8],
              pair: e[9],
              pairSymbol: e[10],
              isBid: e[11],
              price: e[12],
              account: e[13],
              asset: e[14],
              assetSymbol: e[15],
              amount: e[16],
              valueUSD: e[17],
              baseAmount: e[18],
              quoteAmount: e[19],
              baseFee: e[20],
              quoteFee: e[21],
              timestamp: e[22],
              taker: e[23],
              takerOrderHistoryId: e[24],
              maker: e[25],
              makerOrderHistoryId: e[26],
              txHash: e[27],
              updatedAt: e[28],
            };
          case "spotOrderHistory":
            return {
              eventId: e[0],
              orderHistoryId: e[1],
              blockNumber: e[2],
              orderId: e[3],
              isBid: e[4],
              base: e[5],
              baseSymbol: e[6],
              baseLogoURI: e[7],
              quote: e[8],
              quoteSymbol: e[9],
              quoteLogoURI: e[10],
              pair: e[11],
              pairSymbol: e[12],
              price: e[13],
              asset: e[14],
              assetSymbol: e[15],
              assetDecimals: e[16],
              executed: e[17],
              amount: e[18],
              timestamp: e[19],
              account: e[20],
              txHash: e[21],
              status: e[22],
              updatedAt: e[23],
            };
          case "deleteSpotOrder":
          case "deleteSpotOrderHistory":
            return {
              eventId: e[0],
              isBid: e[1],
              pair: e[2],
              account: e[3],
              orderId: e[4],
              txHash: e[5],
              timestamp: e[6],
              status: e[7],
              updatedAt: e[8],
            };
          default:
            return null;
        }
      }
      n.PV([
        n.Yj().optional(),
        n.zM().optional(),
        n.ai().optional(),
        n.ai().optional(),
        n.ai().optional(),
        n.Yj().optional(),
        n.ai().optional(),
        n.ai().optional(),
      ]),
        n.PV([
          n.Yj(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.zM().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
        ]),
        n.PV([
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.zM().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
        ]),
        n.PV([
          n.Yj().optional(),
          n.zM().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
        ]),
        n.PV([
          n.Yj().optional(),
          n.zM().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
        ]),
        n.PV([
          n.Yj().optional(),
          n.zM().optional(),
          n.Yj().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
          n.Yj().optional(),
          n.ai().optional(),
        ]),
        n.PV([n.Yj(), n.Yj(), n.ai(), n.ai(), n.ai(), n.ai()]);
    },
    41492: (e, t, a) => {
      async function n() {
        let e = localStorage.getItem("spot_watchlist");
        return e ? JSON.parse(e) : [];
      }
      async function r() {
        let e = localStorage.getItem("token_watchlist");
        return e ? JSON.parse(e) : [];
      }
      a.d(t, { F: () => u });
      let s = async function () {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "",
            t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : [],
            a = [...new Set([...t, e])];
          localStorage.setItem("spot_watchlist", JSON.stringify(a));
        },
        o = async function () {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "",
            t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : [],
            a = t.filter((t) => t !== e);
          localStorage.setItem("spot_watchlist", JSON.stringify(a));
        },
        i = async function () {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "",
            t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : [],
            a = [...new Set([...t, e])];
          await localStorage.setItem("token_watchlist", JSON.stringify(a));
        },
        l = async function () {
          let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "",
            t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : [],
            a = t.filter((t) => t !== e);
          localStorage.setItem("token_watchlist", JSON.stringify(a));
        };
      var c = a(99776),
        d = a(22454);
      function u(e, t) {
        let a = (0, c.jE)(),
          u = [e, "watchlist", t],
          {
            data: p = [],
            isLoading: m,
            refetch: f,
            error: g,
          } = (0, d.I)({
            queryKey: u,
            queryFn: () => ("spot" === e ? n() : r()),
          });
        return {
          watchlist: p,
          isLoading: m,
          error: g,
          addToWatchlist: async (t) => {
            let n = a.getQueryData(u) || [];
            "spot" === e ? await s(t, n) : await i(t, n),
              a.setQueryData(u, function () {
                let e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : [];
                return e.includes(t) ? e : [...e, t];
              });
          },
          removeFromWatchlist: async (t) => {
            let n = a.getQueryData(u) || [];
            "spot" === e ? await o(t, n) : await l(t, n),
              a.setQueryData(u, function () {
                let e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : [];
                return e.filter((e) => e !== t);
              });
          },
          refetch: f,
        };
      }
    },
    42976: (e, t, a) => {
      a.d(t, { I: () => s });
      var n = a(95155),
        r = a(25016);
      function s(e) {
        let { icon: t, className: a, size: s = 24 } = e;
        return (0, n.jsx)(t, { className: (0, r.cn)("", a), size: s });
      }
    },
    48823: (e, t, a) => {
      a.d(t, { Ez: () => n.Ez });
      var n = a(37235),
        r = a(54879);
      r.Ik({
        account: r.Yj(),
        index: r.ai(),
        totalBalanceInUSD: r.ai(),
        totalTokens: r.ai(),
      }),
        r.Ik({ follower: r.Yj(), following: r.Yj() }),
        r.Ik({
          id: r.Yj(),
          tvlUSD: r.ai(),
          lastTraded: r.ai(),
          totalOrders: r.ai(),
          totalOrderHistory: r.ai(),
          totalTradeHistory: r.ai(),
          totalVolumeUSD: r.ai(),
          totalCreatedTokens: r.ai(),
          tradedPairs: r.YO(r.Yj()),
          apiKey: r.Yj(),
          email: r.Yj(),
        }),
        r.Ik({
          index: r.ai(),
          protocolId: r.Yj(),
          networkName: r.Yj(),
          timestamp: r.ai(),
          totalVolume: r.ai(),
          tvl: r.ai(),
          totalGlobalTrades: r.ai(),
          totalGlobalPairs: r.ai(),
          totalGlobalTraders: r.ai(),
        }),
        r.Ik({
          id: r.Yj(),
          networkName: r.Yj(),
          bytecode: r.Yj(),
          deployer: r.Yj(),
          totalDayBuckets: r.ai(),
          totalWeekBuckets: r.ai(),
          totalMonthBuckets: r.ai(),
        }),
        r.Ik({
          isBid: r.zM(),
          orderHistoryId: r.ai(),
          orderId: r.ai(),
          base: r.Yj(),
          baseSymbol: r.Yj(),
          baseLogoURI: r.Yj(),
          quote: r.Yj(),
          quoteSymbol: r.Yj(),
          quoteLogoURI: r.Yj(),
          pairSymbol: r.Yj(),
          pair: r.Yj(),
          price: r.ai(),
          priceBN: r.Yj(),
          asset: r.Yj(),
          assetSymbol: r.Yj(),
          assetDecimals: r.ai(),
          amount: r.ai(),
          placed: r.ai(),
          blockNumber: r.Yj(),
          timestamp: r.ai(),
          account: r.Yj(),
          txHash: r.Yj(),
        }),
        r.Ik({
          orderHistoryId: r.ai(),
          blockNumber: r.Yj(),
          orderId: r.ai(),
          isBid: r.zM(),
          base: r.Yj(),
          baseSymbol: r.Yj(),
          baseLogoURI: r.Yj(),
          quote: r.Yj(),
          quoteSymbol: r.Yj(),
          quoteLogoURI: r.Yj(),
          pair: r.Yj(),
          pairSymbol: r.Yj(),
          price: r.ai(),
          priceBN: r.Yj(),
          asset: r.Yj(),
          assetSymbol: r.Yj(),
          assetDecimals: r.ai(),
          executed: r.ai(),
          amount: r.ai(),
          timestamp: r.ai(),
          account: r.Yj(),
          txHash: r.Yj(),
          status: r.Yj(),
        }),
        r.Ik({
          tradeId: r.Yj(),
          orderId: r.ai(),
          base: r.Yj(),
          quote: r.Yj(),
          baseSymbol: r.Yj(),
          baseLogoURI: r.Yj(),
          quoteSymbol: r.Yj(),
          quoteLogoURI: r.Yj(),
          pair: r.Yj(),
          pairSymbol: r.Yj(),
          isBid: r.zM(),
          price: r.ai(),
          account: r.Yj(),
          asset: r.Yj(),
          assetSymbol: r.Yj(),
          assetDecimals: r.ai(),
          amount: r.ai(),
          valueUSD: r.ai(),
          baseAmount: r.ai(),
          quoteAmount: r.ai(),
          timestamp: r.ai(),
          taker: r.Yj(),
          takerOrderHistoryId: r.ai(),
          maker: r.Yj(),
          makerOrderHistoryId: r.ai(),
          baseFee: r.ai(),
          quoteFee: r.ai(),
          txHash: r.Yj(),
        }),
        r.Ik({
          base: r.Yj(),
          baseSymbol: r.Yj(),
          quote: r.Yj(),
          quoteSymbol: r.Yj(),
          pair: r.Yj(),
          pairSymbol: r.Yj(),
          isBid: r.zM(),
          priceBN: r.o(),
          price: r.ai(),
          amount: r.ai(),
          count: r.ai(),
        }),
        r.Ik({ id: r.Yj(), name: r.Yj(), description: r.Yj() }),
        r.Ik({
          index: r.ai(),
          base: r.Yj(),
          quote: r.Yj(),
          symbol: r.Yj(),
          pair: r.Yj(),
          open: r.ai(),
          high: r.ai(),
          low: r.ai(),
          close: r.ai(),
          average: r.ai(),
          difference: r.ai(),
          differencePercentage: r.ai(),
          baseVolume: r.ai(),
          quoteVolume: r.ai(),
          baseVolumeUSD: r.ai(),
          quoteVolumeUSD: r.ai(),
          baseTvl: r.ai(),
          quoteTvl: r.ai(),
          baseTvlUSD: r.ai(),
          quoteTvlUSD: r.ai(),
          count: r.ai(),
          timestamp: r.ai(),
        }),
        r.Ik({
          pairId: r.Yj(),
          groupId: r.Yj(),
          symbol: r.Yj(),
          base: r.Yj(),
          quote: r.Yj(),
        }),
        r.Ik({
          account: r.Yj(),
          pair: r.Yj(),
          symbol: r.Yj(),
          base: r.Yj(),
          quote: r.Yj(),
        }),
        r.Ik({
          index: r.ai(),
          symbol: r.Yj(),
          token: r.Yj(),
          open: r.ai(),
          high: r.ai(),
          low: r.ai(),
          close: r.ai(),
          average: r.ai(),
          difference: r.ai(),
          differencePercentage: r.ai(),
          tvl: r.ai(),
          tvlUSD: r.ai(),
          volume: r.ai(),
          volumeUSD: r.ai(),
          count: r.ai(),
          timestamp: r.ai(),
        }),
        r.Ik({ groupId: r.Yj(), tokenId: r.Yj(), symbol: r.Yj() }),
        r.Ik({ account: r.Yj(), tokenId: r.Yj(), symbol: r.Yj() });
      let s = r.Ik({
        id: r.Yj(),
        name: r.Yj(),
        symbol: r.Yj(),
        isFavorite: r.zM(),
        ticker: r.Yj(),
        totalSupply: r.ai(),
        logoURI: r.Yj(),
        decimals: r.ai(),
        priceUSD: r.ai(),
        priceUSD1HourBF: r.ai(),
        priceUSD1DayBF: r.ai(),
        priceUSD1WeekBF: r.ai(),
        priceUSD1MonthBF: r.ai(),
        sparkline7D: r.YO(r.ai()),
        cpPrice: r.ai(),
        cgId: r.Yj(),
        cmcId: r.Yj(),
        ath: r.ai(),
        atl: r.ai(),
        listingDate: r.ai(),
        dayPriceDifference: r.ai(),
        dayPriceDifferencePercentage: r.ai(),
        dayTradesCount: r.ai(),
        dayOpen: r.ai(),
        dayHigh: r.ai(),
        dayLow: r.ai(),
        dayTvl: r.ai(),
        dayVolume: r.ai(),
        dayTvlUSD: r.ai(),
        dayVolumeUSD: r.ai(),
        creator: r.Yj(),
        totalMinBuckets: r.ai(),
        totalHourBuckets: r.ai(),
        totalDayBuckets: r.ai(),
        totalWeekBuckets: r.ai(),
        totalMonthBuckets: r.ai(),
      });
      r.Ik({
        base: s,
        quote: s,
        baseSymbol: r.Yj(),
        quoteSymbol: r.Yj(),
        bDecimal: r.ai(),
        qDecimal: r.ai(),
        id: r.Yj(),
        symbol: r.Yj(),
        ticker: r.Yj(),
        description: r.Yj(),
        type: r.Yj(),
        isFavorite: r.zM(),
        exchange: r.Yj(),
        price: r.ai(),
        scales: r.YO(r.Yj()),
        sparkline7D: r.YO(r.ai()),
        ath: r.ai(),
        atl: r.ai(),
        listingDate: r.ai(),
        dayOpen: r.ai(),
        dayHigh: r.ai(),
        dayLow: r.ai(),
        dayPriceDifference: r.ai(),
        dayPriceDifferencePercentage: r.ai(),
        dayBaseTvl: r.ai(),
        dayQuoteTvl: r.ai(),
        dayBaseVolume: r.ai(),
        dayQuoteVolume: r.ai(),
        dayBaseTvlUSD: r.ai(),
        dayQuoteTvlUSD: r.ai(),
        dayBaseVolumeUSD: r.ai(),
        dayQuoteVolumeUSD: r.ai(),
        totalMinBuckets: r.ai(),
        totalHourBuckets: r.ai(),
        totalDayBuckets: r.ai(),
        totalWeekBuckets: r.ai(),
        totalMonthBuckets: r.ai(),
      });
    },
    49520: (e, t, a) => {
      a.d(t, { default: () => R });
      var n = a(95155),
        r = a(15239);
      let s = {
        src: "/_next/static/media/standard_desktop_logo.e82d040d.svg",
        height: 50,
        width: 319,
        blurWidth: 0,
        blurHeight: 0,
      };
      var o = a(25016),
        i = a(52619),
        l = a.n(i),
        c = a(85734);
      function d(e) {
        let { showName: t = !0, size: a = "lg", className: i = "" } = e,
          { displayNetworkSlug: d } = (0, c.C)();
        return (0, n.jsx)(l(), {
          href: "/".concat(d),
          className: (0, o.cn)(
            "font-teodor flex items-center gap-2 font-light cursor-pointer",
            i
          ),
          children: (0, n.jsx)(r.default, {
            src: s,
            alt: "Standard Logo",
            width: 320,
            height: 50,
          }),
        });
      }
      var u = a(12115),
        p = a(50579),
        m = a(30926);
      let f = (0, m.createServerReference)(
        "7fc7234b26c70174ffb68ad1f8f396a602dea1d514",
        m.callServer,
        void 0,
        m.findSourceMapURL,
        "getSpotMostRecentOverallTrade"
      );
      function g() {
        var e, t, a;
        let { displayNetworkName: r, displayNetworkSlug: s } = (0, c.C)(),
          [i, l] = (0, u.useState)(null);
        (0, u.useEffect)(() => {
          (async () => {
            var e, t, a, n, s, o, i, c, d, u, p, m;
            let g = (await f(r)).trades[0];
            g &&
              l({
                ...g,
                eventId: "spotTrade",
                base: null != (e = null == g ? void 0 : g.base) ? e : "",
                quote: null != (t = null == g ? void 0 : g.quote) ? t : "",
                baseLogoURI:
                  null != (a = null == g ? void 0 : g.baseLogoURI) ? a : "",
                quoteLogoURI:
                  null != (n = null == g ? void 0 : g.quoteLogoURI) ? n : "",
                account: null != (s = null == g ? void 0 : g.account) ? s : "",
                isBid: null != (o = null == g ? void 0 : g.isBid) && o,
                price: null != (i = null == g ? void 0 : g.price) ? i : 0,
                quoteAmount:
                  null != (c = null == g ? void 0 : g.quoteAmount) ? c : 0,
                asset: null != (d = null == g ? void 0 : g.asset) ? d : "",
                assetSymbol:
                  null != (u = null == g ? void 0 : g.assetSymbol) ? u : "",
                updatedAt: Date.now(),
                baseFee: null != (p = null == g ? void 0 : g.baseFee) ? p : 0,
                quoteFee: null != (m = null == g ? void 0 : g.quoteFee) ? m : 0,
              });
          })();
        }, [r]);
        let [d, m] = (0, u.useState)(!1),
          g = (0, u.useRef)(0);
        return (
          (0, u.useEffect)(() => {
            (g.current += 1), m(!0);
            let e = setTimeout(() => {
              m(!1);
            }, 700);
            return () => clearTimeout(e);
          }, [i]),
          (0, u.useEffect)(() => {
            let e = (e) => {
              l(e);
            };
            return (
              p.B.on("spot-recent-overall-trades-update", e),
              () => {
                p.B.off("spot-recent-overall-trades-update", e);
              }
            );
          }, []),
          (0, n.jsx)("div", {
            className: (0, o.cn)(
              "w-full flex items-center justify-center bg-primary-default",
              i ? "py-1" : "py-4.5"
            ),
            children:
              i &&
              (0, n.jsx)(
                "div",
                {
                  className: "w-full lg:w-auto "
                    .concat(
                      i.isBid ? "bg-green-300" : "bg-red-300",
                      " text-black "
                    )
                    .concat(d ? "animate-shake" : "", " rounded-[8px]"),
                  children: (0, n.jsxs)("a", {
                    className:
                      "group flex items-center gap-1 px-2 py-1.5 text-sm transition-colors sm:rounded",
                    href: "/"
                      .concat(s, "/trade/")
                      .concat(i.baseSymbol, "/")
                      .concat(i.quoteSymbol),
                    children: [
                      (0, n.jsxs)("div", {
                        className: "inline-flex gap-1",
                        children: [
                          (0, n.jsxs)("span", {
                            className:
                              "inline-flex items-center gap-1 truncate",
                            children: [
                              (0, n.jsx)("img", {
                                alt: "img",
                                loading: "lazy",
                                width: "16",
                                height: "16",
                                decoding: "async",
                                "data-nimg": "1",
                                className:
                                  "h-4 w-4 rounded-full object-contain bg-black",
                                src: "/logoSocial.png",
                                style: { color: "transparent" },
                              }),
                              (0, n.jsx)("span", {
                                children: "".concat(
                                  null == (e = i.account)
                                    ? void 0
                                    : e.slice(0, 6),
                                  "..."
                                ),
                              }),
                            ],
                          }),
                          (0, n.jsxs)("span", {
                            className: "truncate",
                            children: [
                              i.isBid ? "Bought" : "Sold",
                              " ",
                              null == (t = i.quoteAmount)
                                ? void 0
                                : t.toFixed(4),
                              " ",
                              i.quoteSymbol,
                              " of",
                              " ",
                              (0, n.jsxs)("span", {
                                className:
                                  "inline-flex gap-1 group-hover:undegrline",
                                children: [
                                  i.baseSymbol,
                                  (0, n.jsx)("img", {
                                    alt: "",
                                    loading: "lazy",
                                    width: "20",
                                    height: "20",
                                    decoding: "async",
                                    "data-nimg": "1",
                                    className: "h-5 w-5 rounded-full",
                                    src: i.baseLogoURI,
                                    style: { color: "transparent" },
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, n.jsx)("div", {
                        className: "inline-flex gap-2",
                        children: (0, n.jsxs)("div", {
                          className: "hidden gap-1 xl:inline-flex",
                          children: [
                            (0, n.jsx)("span", { children: "|" }),
                            (0, n.jsxs)("span", {
                              children: [
                                "price: ",
                                null == (a = i.price) ? void 0 : a.toFixed(4),
                              ],
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                },
                g.current
              ),
          })
        );
      }
      var h = a(86651),
        b = a(65229),
        w = a(85664),
        x = a(42976);
      function v(e) {
        let {
            placeholder: t = "Search Market",
            onSearch: a,
            className: r = "",
          } = e,
          [s, i] = (0, u.useState)(""),
          [l, c] = (0, u.useState)(!1);
        return (0, n.jsxs)("div", {
          className: (0, o.cn)(
            "bg-black-300 hover:bg-black-200 group text-dark-grey-1 relative flex items-center rounded-full p-3",
            r
          ),
          children: [
            (0, n.jsx)(x.I, {
              icon: h.A,
              className: "mr-3 h-5 w-5 group-hover:text-white",
              size: 20,
            }),
            (0, n.jsx)("p", {
              className:
                "flex-1 bg-transparent placeholder:text-dark-grey-1 group-hover:text-white group-hover:placeholder:text-white focus:outline-none text-sm",
              children: "Search",
            }),
            (0, n.jsx)(w.K, {
              icon: b.A,
              onClick: () => {
                i(""), null == a || a("");
              },
              className: (0, o.cn)(
                "ml-2 group-hover:text-white",
                s ? "" : "opacity-0"
              ),
              size: 20,
            }),
          ],
        });
      }
      var j = a(24033),
        k = a(20508),
        y = a(60709),
        S = a(80021),
        Y = a(89442),
        N = a(28446),
        D = a(7649);
      function I(e) {
        let { className: t, children: a, viewport: r = !0, ...s } = e;
        return (0, n.jsxs)(D.bL, {
          "data-slot": "navigation-menu",
          "data-viewport": r,
          className: (0, o.cn)(
            "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
            t
          ),
          ...s,
          children: [a, r && (0, n.jsx)(M, {})],
        });
      }
      function C(e) {
        let { className: t, ...a } = e;
        return (0, n.jsx)(D.B8, {
          "data-slot": "navigation-menu-list",
          className: (0, o.cn)(
            "group flex flex-1 list-none items-center justify-center gap-1",
            t
          ),
          ...a,
        });
      }
      function U(e) {
        let { className: t, ...a } = e;
        return (0, n.jsx)(D.q7, {
          "data-slot": "navigation-menu-item",
          className: (0, o.cn)("relative", t),
          ...a,
        });
      }
      let T = (0, a(83101).F)(
        "group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=open]:hover:bg-accent data-[state=open]:text-accent-foreground data-[state=open]:focus:bg-accent data-[state=open]:bg-accent/50 ring-ring/10 dark:ring-ring/20 dark:outline-ring/40 outline-ring/50 transition-[color,box-shadow] focus-visible:ring-4 focus-visible:outline-1"
      );
      function B(e) {
        let { className: t, children: a, ...r } = e;
        return (0, n.jsxs)(D.l9, {
          "data-slot": "navigation-menu-trigger",
          className: (0, o.cn)(T(), "group", t),
          ...r,
          children: [
            a,
            " ",
            (0, n.jsx)(j.A, {
              className:
                "relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180 hidden",
              "aria-hidden": "true",
            }),
          ],
        });
      }
      function L(e) {
        let { className: t, ...a } = e;
        return (0, n.jsx)(D.UC, {
          "data-slot": "navigation-menu-content",
          className: (0, o.cn)(
            "data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 top-0 left-0 w-full p-2 pr-2.5 md:absolute md:w-auto",
            "group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-in group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-out group-data-[viewport=false]/navigation-menu:data-[state=closed]:zoom-out-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-[state=open]:fade-in-0 group-data-[viewport=false]/navigation-menu:data-[state=closed]:fade-out-0 group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-md group-data-[viewport=false]/navigation-menu:border group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:duration-200 **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
            t
          ),
          ...a,
        });
      }
      function M(e) {
        let { className: t, ...a } = e;
        return (0, n.jsx)("div", {
          className: (0, o.cn)(
            "absolute top-full left-0 isolate z-50 flex justify-center"
          ),
          children: (0, n.jsx)(D.LM, {
            "data-slot": "navigation-menu-viewport",
            className: (0, o.cn)(
              "origin-top-center bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border-none shadow md:w-[var(--radix-navigation-menu-viewport-width)]",
              t
            ),
            ...a,
          }),
        });
      }
      var q = a(93499);
      function P(e) {
        let {
          icon: t,
          title: a,
          description: r,
          href: s,
          isExternal: i = !1,
          className: c,
        } = e;
        return (0, n.jsxs)(l(), {
          href: s,
          className: (0, o.cn)(
            "w-60 flex flex-col items-start bg-neutral-dark-700 gap-3 rounded-lg p-3 text-neutral-dark-100 hover:bg-neutral-dark-500 transition-colors",
            c
          ),
          target: i ? "_blank" : void 0,
          rel: i ? "noopener noreferrer" : void 0,
          children: [
            (0, n.jsxs)("div", {
              className: "flex items-center start gap-3",
              children: [
                (0, n.jsx)(t, { className: "mt-1 h-6 w-6 flex-shrink-0" }),
                (0, n.jsx)("h3", {
                  className: "text-sm text-neutral-light-default",
                  children: a,
                }),
                i && (0, n.jsx)(q.A, { className: "h-5 w-5 " }),
              ],
            }),
            (0, n.jsx)("p", { className: "ml-9 text-xs", children: r }),
          ],
        });
      }
      var E = a(20063);
      function z(e) {
        let { activeTab: t } = e;
        (0, E.useRouter)();
        let { displayNetworkSlug: a } = (0, c.C)();
        return (0, n.jsx)(I, {
          className: "h-full max-w-full justify-start",
          children: (0, n.jsxs)(C, {
            className: "flex h-full items-center gap-0",
            children: [
              (0, n.jsx)(U, {
                children: (0, n.jsx)(l(), {
                  href: "/".concat(a),
                  "data-state": "market" === t ? "active" : "inactive",
                  className:
                    "cursor-pointer text-neutral-dark-100 hover:text-neutral-light-default hover:border-neutral-dark-600 data-[state=active]:border-primary-default data-[state=active]:text-neutral-light-default flex h-[68px] flex-col items-center justify-center rounded-none border-b border-transparent bg-transparent px-6 py-3 text-sm leading-normal ".concat(
                      "market" === t ? "data-[state=active]" : ""
                    ),
                  children: "Market",
                }),
              }),
              (0, n.jsx)(U, {
                children: (0, n.jsx)(l(), {
                  href: "/".concat(a, "/trade"),
                  "data-state": "trade" === t ? "active" : "inactive",
                  className:
                    "cursor-pointer text-neutral-dark-100 hover:text-neutral-light-default hover:border-neutral-dark-600 data-[state=active]:border-primary-default data-[state=active]:text-neutral-light-default flex h-[68px] flex-col items-center justify-center rounded-none border-b border-transparent bg-transparent px-6 py-3 text-sm leading-normal ".concat(
                      "trade" === t ? "data-[state=active]" : ""
                    ),
                  children: "Trade",
                }),
              }),
              (0, n.jsxs)(U, {
                children: [
                  (0, n.jsx)(B, {
                    className: "h-[68px] p-0",
                    children: (0, n.jsxs)("div", {
                      "data-state": "more" === t ? "active" : "inactive",
                      className:
                        "cursor-pointer flex flex-row items-center justify-center text-neutral-dark-100 hover:text-neutral-light-default hover:border-neutral-dark-600 data-[state=active]:border-primary-default data-[state=active]:text-neutral-light-default h-[68px] rounded-none border-b border-transparent bg-transparent px-6 py-3 text-sm leading-normal",
                      children: [
                        "More",
                        (0, n.jsx)(x.I, {
                          icon: j.A,
                          className:
                            "ml-1 h-5 w-5 transition duration-200 group-data-[state=open]:rotate-180",
                        }),
                      ],
                    }),
                  }),
                  (0, n.jsx)(L, {
                    className:
                      "border-none border-transparent group-data-[viewport=false]/navigation-menu:border-none",
                    children: (0, n.jsxs)("div", {
                      className:
                        "bg-neutral-dark-700 border-neutral-light-white-12 grid w-[600px] grid-cols-2 gap-3 rounded-lg border p-4 px-3 py-6 shadow-lg",
                      children: [
                        (0, n.jsx)(P, {
                          icon: k.A,
                          title: "My Account",
                          description: "Check your account Details",
                          href: "/account",
                          isExternal: !0,
                        }),
                        (0, n.jsx)(P, {
                          icon: y.A,
                          title: "Referrals",
                          description: "Refer and Earn rewards",
                          href: "/referrals",
                          isExternal: !0,
                        }),
                        (0, n.jsx)(P, {
                          icon: S.A,
                          title: "Support",
                          description: "Find answers & get help",
                          href: "https://discord.gg/standardweb3",
                          isExternal: !0,
                        }),
                        (0, n.jsx)(P, {
                          icon: Y.A,
                          title: "Learn",
                          description: "Learn More about Standard",
                          href: "https://learn.standardweb3.com",
                          isExternal: !0,
                        }),
                        (0, n.jsx)(P, {
                          icon: N.A,
                          title: "Documentation",
                          description: "API Documentation",
                          href: "https://learn.standardweb3.com/apps/spot/for-developers",
                          isExternal: !0,
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }
      var F = a(82924),
        A = a(18464);
      function R(e) {
        let { activeTab: t } = e,
          [a, r] = (0, u.useState)(!0);
        return (0, n.jsxs)("div", {
          className: "flex flex-col",
          children: [
            (0, n.jsx)(g, {}),
            (0, n.jsxs)("div", {
              className:
                "bg-neutral-dark-default hidden h-[72px] w-full items-center justify-center gap-[4.5rem] px-6 py-0.5 min-[1200px]:flex",
              children: [
                (0, n.jsx)(d, {}),
                (0, n.jsx)(z, { activeTab: t }),
                (0, n.jsx)("div", {
                  className: "flex h-full w-full items-center",
                  children: (0, n.jsx)(F.S, {
                    children: (0, n.jsx)(v, {
                      placeholder: "Search",
                      className: "cursor-pointer",
                    }),
                  }),
                }),
                (0, n.jsx)("div", {
                  className: "flex h-full min-w-[280px] items-center",
                  children: (0, n.jsx)(A.i9, { variant: "dropdown" }),
                }),
              ],
            }),
          ],
        });
      }
    },
    50579: (e, t, a) => {
      a.d(t, { B: () => n });
      let n = new (a(68463).A)();
    },
    55420: (e, t, a) => {
      a.d(t, {
        As: () => l,
        CT: () => n,
        JN: () => o,
        MY: () => d,
        Ws: () => c,
        Yg: () => r,
        mo: () => i,
        np: () => u,
        sH: () => s,
      });
      let n = "Somnia Testnet",
        r = BigInt(3e6),
        s = {
          "RISE Testnet": 0xaa39db,
          "Monad Testnet": 10143,
          "Ink Sepolia": 763373,
          "Somnia Testnet": 50312,
          "MegaETH Testnet": 6342,
        },
        o = {
          0xaa39db: "RISE Testnet",
          10143: "Monad Testnet",
          763373: "Ink Sepolia",
          50312: "Somnia Testnet",
          6342: "MegaETH Testnet",
        },
        i = {
          "rise-testnet": "RISE Testnet",
          "monad-testnet": "Monad Testnet",
          "ink-sepolia": "Ink Sepolia",
          "somnia-testnet": "Somnia Testnet",
          "megaeth-testnet": "MegaETH Testnet",
        },
        l = "https://cms.standardweb3.com/api",
        c = {
          "RISE Testnet": "rise-testnet",
          "Monad Testnet": "monad-testnet",
          "Somnia Testnet": "somnia-testnet",
          "MegaETH Testnet": "megaeth-testnet",
        },
        d = {
          "RISE Testnet": "https://rise-testnet-ponder-v6.standardweb3.com",
          "Monad Testnet": "https://monad-testnet-ponder-v6_2.standardweb3.com",
          "Somnia Testnet":
            "https://somnia-testnet-ponder-release.standardweb3.com",
          "MegaETH Testnet":
            "https://megaeth-testnet-ponder-v6.standardweb3.com",
        },
        u = {
          "RISE Testnet": "wss://rise-testnet-websocket-v6.standardweb3.com",
          "Monad Testnet": "wss://monad-testnet-websocket-v6.standardweb3.com",
          "Somnia Testnet": {
            apiLinks: [
              "https://ws1-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws2-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws3-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws4-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws5-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws6-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws7-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws8-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws9-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws10-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws11-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws12-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws13-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws14-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws15-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws16-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws17-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws18-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws19-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws20-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws21-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws22-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws23-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws24-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws25-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws26-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws27-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws28-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws29-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws30-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws31-somnia-testnet-ponder-release.standardweb3.com",
              "https://ws32-somnia-testnet-ponder-release.standardweb3.com",
            ],
            wssLinks: [
              "wss://ws1-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws2-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws3-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws4-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws5-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws6-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws7-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws8-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws9-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws10-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws11-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws12-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws13-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws14-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws15-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws16-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws17-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws18-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws19-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws20-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws21-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws22-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws23-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws24-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws25-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws26-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws27-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws28-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws29-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws30-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws31-somnia-testnet-websocket-release.standardweb3.com",
              "wss://ws32-somnia-testnet-websocket-release.standardweb3.com",
            ],
          },
          "MegaETH Testnet":
            "wss://megaeth-testnet-websocket-v6.standardweb3.com",
        };
    },
    81087: (e, t, a) => {
      a.d(t, { f: () => s });
      var n = a(95155),
        r = a(25016);
      function s(e) {
        let { name: t, className: a } = e;
        return (0, n.jsx)("span", {
          className: (0, r.cn)("text-sm font-light text-white", a),
          children: t,
        });
      }
    },
    82924: (e, t, a) => {
      a.d(t, { S: () => E });
      var n = a(95155),
        r = a(12115),
        s = a(86651),
        o = a(65229),
        i = a(25016),
        l = a(85664),
        c = a(42976);
      function d(e) {
        let {
            placeholder: t = "Search Market",
            onSearch: a,
            className: d = "",
          } = e,
          [u, p] = (0, r.useState)(""),
          [m, f] = (0, r.useState)(!1);
        return (0, n.jsxs)("div", {
          className: (0, i.cn)(
            "bg-black-300 hover:bg-black-200 group text-dark-grey-1 relative flex items-center rounded-full p-3",
            d
          ),
          children: [
            (0, n.jsx)(c.I, {
              icon: s.A,
              className: "mr-3 h-5 w-5 group-hover:text-white",
              size: 20,
            }),
            (0, n.jsx)("input", {
              type: "text",
              value: u,
              onChange: (e) => {
                p(e.target.value), null == a || a(e.target.value);
              },
              onFocus: () => f(!0),
              onBlur: () => setTimeout(() => f(!1), 100),
              placeholder: m ? "" : t,
              className:
                "flex-1 bg-transparent placeholder:text-dark-grey-1 group-hover:text-white group-hover:placeholder:text-white focus:outline-none text-sm",
            }),
            (0, n.jsx)(l.K, {
              icon: o.A,
              onClick: () => {
                p(""), null == a || a("");
              },
              className: (0, i.cn)(
                "ml-2 group-hover:text-white",
                u ? "" : "opacity-0"
              ),
              size: 20,
            }),
          ],
        });
      }
      var u = a(86313),
        p = a(82286);
      function m(e) {
        let { ...t } = e;
        return (0, n.jsx)(p.bL, { "data-slot": "popover", ...t });
      }
      function f(e) {
        let { ...t } = e;
        return (0, n.jsx)(p.l9, { "data-slot": "popover-trigger", ...t });
      }
      function g(e) {
        let { className: t, align: a = "center", sideOffset: r = 4, ...s } = e;
        return (0, n.jsx)(p.ZL, {
          children: (0, n.jsx)(p.UC, {
            "data-slot": "popover-content",
            align: a,
            sideOffset: r,
            className: (0, i.cn)(
              "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
              t
            ),
            ...s,
          }),
        });
      }
      var h = a(2939),
        b = a(74054),
        w = a(20562),
        x = a(8803);
      function v(e) {
        let {
            sortField: t,
            sortDirection: a,
            onSort: r,
            columns: s = {
              name: !0,
              price: !0,
              marketCap: !1,
              volume: !0,
              change: !0,
              chart: !0,
            },
            className: o,
            variant: l = "default",
          } = e,
          d = (e) =>
            t !== e
              ? null
              : "trading" === l
              ? (0, n.jsx)(c.I, { icon: b.A, size: 16 })
              : "asc" === a
              ? (0, n.jsx)(c.I, { icon: w.A, size: 16, className: "mr-1" })
              : (0, n.jsx)(c.I, { icon: x.A, size: 16, className: "mr-1" }),
          u = Object.values(s).filter(Boolean).length,
          p =
            "trading" === l
              ? "text-neutral-dark-100 text-base cursor-pointer flex items-center"
              : "text-dark-grey-1 text-sm cursor-pointer flex items-center px-2 py-3";
        return (0, n.jsxs)("div", {
          className: (0, i.cn)(
            "grid w-full",
            "trading" === l
              ? "bg-neutral-dark-600 border-neutral-light-white-12 rounded-[8px] border px-4 py-7"
              : "border-neutral-light-white-12 relative border-b px-4 pt-4",
            o
          ),
          style: {
            gridTemplateColumns: "repeat(".concat(u, ", minmax(0, 1fr))"),
          },
          children: [
            s.name &&
              (0, n.jsxs)("div", {
                className: (0, i.cn)(
                  p,
                  "trading" === l ? "flex-1 gap-2" : "flex-1"
                ),
                onClick: () => r("name"),
                children: [
                  d("name"),
                  (0, n.jsx)("span", { children: "Symbol" }),
                ],
              }),
            s.price &&
              (0, n.jsxs)("div", {
                className: (0, i.cn)(
                  p,
                  "trading" === l ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("price"),
                children: [
                  d("price"),
                  (0, n.jsx)("span", { children: "Price" }),
                ],
              }),
            s.change &&
              (0, n.jsxs)("div", {
                className: (0, i.cn)(
                  p,
                  "trading" === l ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("change"),
                children: [
                  d("change"),
                  (0, n.jsx)("span", { children: "24h Change" }),
                ],
              }),
            s.volume &&
              (0, n.jsxs)("div", {
                className: (0, i.cn)(
                  p,
                  "trading" === l ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("volume"),
                children: [
                  d("volume"),
                  (0, n.jsx)("span", { children: "24h Volume" }),
                ],
              }),
            s.chart &&
              (0, n.jsx)("div", {
                className: (0, i.cn)(
                  p,
                  "trading" === l ? "justify-end" : "flex-1 justify-end"
                ),
                children: (0, n.jsx)("span", { children: "Last 7 Days" }),
              }),
            s.marketCap &&
              (0, n.jsxs)("div", {
                className: (0, i.cn)(
                  p,
                  "trading" === l ? "justify-end gap-2" : "flex-1 justify-end"
                ),
                onClick: () => r("marketCap"),
                children: [
                  d("marketCap"),
                  (0, n.jsx)("span", { children: "Market Cap" }),
                ],
              }),
          ],
        });
      }
      var j = a(96898),
        k = a(5477),
        y = a(35546),
        S = a(85652),
        Y = a(19161),
        N = a(52619),
        D = a.n(N),
        I = a(85734);
      function C(e) {
        let {
            id: t,
            symbol: a,
            logoURI: r,
            iconColor: s,
            price: o,
            marketCap: l,
            volume: c,
            percentageChange: d,
            chartData: u,
            isFavorite: p,
            onToggleFavorite: m,
            columns: f = {
              name: !0,
              price: !0,
              marketCap: !0,
              volume: !0,
              change: !0,
              chart: !0,
            },
            className: g,
            variant: h = "default",
          } = e,
          b = Object.values(f).filter(Boolean).length,
          { displayNetworkSlug: w } = (0, I.C)();
        return (0, n.jsxs)(D(), {
          className: (0, i.cn)(
            "trading" === h
              ? "grid w-full items-center px-4 py-7"
              : "border-neutral-light-white-12 grid w-full p-2",
            g
          ),
          style: {
            gridTemplateColumns: "repeat(".concat(b, ", minmax(0, 1fr))"),
          },
          href: "/".concat(w, "/trade/").concat(a),
          children: [
            f.name &&
              (0, n.jsxs)("div", {
                className: (0, i.cn)(
                  "flex min-w-0 flex-row items-center gap-4",
                  "flex-1"
                ),
                children: [
                  (0, n.jsx)(S.x, {
                    isFavorite: p,
                    onClick: () => m(t),
                    size: 16,
                    symbol: a,
                    option: "spot",
                  }),
                  (0, n.jsx)(j.E, {
                    symbol: a,
                    color: s,
                    logoURI: r,
                    size: "sm",
                  }),
                  (0, n.jsx)("div", {
                    className: "flex min-w-0 flex-row overflow-hidden",
                    children: (0, n.jsx)("span", {
                      className: (0, i.cn)(
                        "truncate text-xs font-medium",
                        "trading" === h
                          ? "text-neutral-dark-100"
                          : "text-dark-grey-1"
                      ),
                      children: a,
                    }),
                  }),
                ],
              }),
            f.price &&
              (0, n.jsx)("div", {
                className: (0, i.cn)("flex items-center justify-end", "flex-1"),
                children: (0, n.jsx)(k.X, {
                  showUSD: !1,
                  price: o,
                  decimals: 2,
                  className:
                    "trading" === h ? "text-neutral-dark-100 text-base" : "",
                }),
              }),
            f.change &&
              (0, n.jsx)("div", {
                className: (0, i.cn)("flex items-center justify-end", "flex-1"),
                children: (0, n.jsx)(y.o, {
                  change: d,
                  className: "trading" === h ? "text-base" : "",
                }),
              }),
            f.volume &&
              (0, n.jsx)("div", {
                className: (0, i.cn)(
                  "flex items-center justify-end",
                  "trading" === h
                    ? "text-neutral-dark-100 flex-1 text-base"
                    : "flex-1 text-sm text-white"
                ),
                children: c,
              }),
            f.chart &&
              (0, n.jsx)("div", {
                className: (0, i.cn)("flex items-center justify-end", "flex-1"),
                children: (0, n.jsx)(Y.z, { data: u, isPositive: d >= 0 }),
              }),
            f.marketCap &&
              (0, n.jsx)("div", {
                className: (0, i.cn)(
                  "flex items-center justify-end",
                  "trading" === h
                    ? "text-neutral-dark-100 flex-1 text-base"
                    : "flex-1 text-sm text-white"
                ),
                children: l,
              }),
          ],
        });
      }
      var U = a(27607),
        T = a.n(U);
      let B = {
          name: !0,
          price: !0,
          marketCap: !1,
          volume: !0,
          change: !0,
          chart: !0,
        },
        L = {
          name: !0,
          price: !0,
          marketCap: !1,
          volume: !1,
          change: !0,
          chart: !1,
        };
      function M(e) {
        let {
            data: t,
            className: a,
            onToggleFavorite: s,
            compact: o = !1,
            columns: l,
          } = e,
          [c, d] = (0, r.useState)(null != t ? t : []),
          [u, p] = (0, r.useState)(null),
          [m, f] = (0, r.useState)(null),
          g = l || (o ? L : B);
        (0, r.useEffect)(() => {
          void 0 !== t && d(t);
        }, [t]);
        let h = (e) => {
          s
            ? s(e)
            : d(
                c.map((t) =>
                  t.id === e ? { ...t, isFavorite: !t.isFavorite } : t
                )
              );
        };
        return (0, n.jsxs)("div", {
          className: (0, i.cn)(
            "border-neutral-light-white-12 w-full overflow-hidden rounded-[16px] border",
            a,
            o ? "" : "px-4"
          ),
          children: [
            (0, n.jsx)(v, {
              sortField: u,
              sortDirection: m,
              onSort: (e) => {
                if (!e || !g[e]) return;
                let t = u === e && "asc" === m,
                  a = u !== e ? "asc" : t ? "desc" : "asc";
                p(e),
                  f(a),
                  d(
                    [...c].sort((t, n) => {
                      let r = 0;
                      switch (e) {
                        case "name":
                          r = t.symbol.localeCompare(n.symbol);
                          break;
                        case "price":
                          r = t.price - n.price;
                          break;
                        case "volume":
                          r = t.dayBaseVolumeUSD - n.dayBaseVolumeUSD;
                          break;
                        case "change":
                          r =
                            t.dayPriceDifferencePercentage -
                            n.dayPriceDifferencePercentage;
                          break;
                        case "marketCap":
                          r = t.dayBaseTvlUSD - n.dayBaseTvlUSD;
                          break;
                        default:
                          return 0;
                      }
                      return "asc" === a ? r : -r;
                    })
                  );
              },
              columns: g,
              className: (0, i.cn)("w-full", o ? "px-1 py-0" : ""),
            }),
            (0, n.jsx)("div", {
              className: (0, i.cn)("w-full pb-4", ""),
              children: c.map((e) =>
                (0, n.jsx)(
                  C,
                  {
                    id: e.id,
                    name: e.symbol,
                    symbol: e.symbol,
                    logoURI: e.base.logoURI,
                    iconColor: "",
                    price: e.price,
                    marketCap: T()(e.dayBaseTvlUSD).format("$0.0a"),
                    volume: T()(2 * e.dayQuoteVolumeUSD).format("$0.0a"),
                    percentageChange: e.dayPriceDifferencePercentage,
                    chartData: e.sparkline7D,
                    isFavorite: e.isFavorite,
                    onToggleFavorite: h,
                    columns: g,
                    className: (0, i.cn)(
                      "w-full",
                      o
                        ? "bg-neutral-dark-700 hover:bg-neutral-dark-600"
                        : "hover:bg-neutral-dark-600"
                    ),
                  },
                  e.id
                )
              ),
            }),
          ],
        });
      }
      var q = a(59034);
      function P(e) {
        let { className: t, children: a, ...r } = e;
        return (0, n.jsxs)(q.bL, {
          className: (0, i.cn)("relative", t),
          ...r,
          children: [
            (0, n.jsx)(q.LM, {
              className: "h-full w-full rounded-[inherit]",
              children: a,
            }),
            (0, n.jsx)(q.VM, {
              orientation: "vertical",
              className:
                "bg-neutral-dark-default flex h-full w-2.5 touch-none border-l border-l-transparent p-[1px] transition-colors select-none",
              children: (0, n.jsx)(q.lr, {
                className:
                  "bg-neutral-dark-600 relative min-h-[50px] flex-1 rounded-full",
              }),
            }),
            (0, n.jsx)(q.OK, {}),
          ],
        });
      }
      function E(e) {
        let { onSearch: t, children: a, className: s, onOpenChange: o } = e,
          {
            defaultTokenData: l,
            defaultTokenDataLoading: c,
            defaultSpotPairData: p,
            defaultSpotPairDataLoading: b,
          } = (0, I.C)(),
          [w, x] = (0, r.useState)(!1),
          [v, j] = (0, r.useState)(""),
          [k, y] = (0, r.useState)("spot"),
          [S, Y] = (0, r.useState)([]),
          [N, D] = (0, r.useState)([]),
          [C, U] = (0, r.useState)([]),
          [T, B] = (0, r.useState)([]),
          L = (0, r.useRef)(null);
        (0, r.useEffect)(() => {
          U(S), B(N);
        }, [k, S]),
          (0, r.useEffect)(() => {
            !c && (null == l ? void 0 : l.tokens) && (Y(l.tokens), U(l.tokens));
          }, [l, c]),
          (0, r.useEffect)(() => {
            !b && p && (D(p.pairs), B(p.pairs));
          }, [p, b]);
        let q = (e) => {
          y(e), j("");
        };
        return (0, n.jsxs)(m, {
          open: w,
          onOpenChange: (e) => {
            x(e), null == o || o(e);
          },
          children: [
            (0, n.jsx)(f, {
              asChild: !0,
              children: (0, n.jsx)("div", {
                ref: L,
                className: (0, i.cn)("relative w-full", s),
                children: a,
              }),
            }),
            (0, n.jsxs)(g, {
              className:
                "w-full min-w-[900px] bg-neutral-dark-default border-neutral-light-white-12 mt-4 w-[var(--radix-popover-trigger-width)] rounded-3xl p-0 text-white",
              children: [
                (0, n.jsx)("div", {
                  className:
                    "border-neutral-light-white-12 flex w-full justify-start border-b p-4",
                  children: (0, n.jsx)(u.e, {
                    buttons: [
                      {
                        label: "Spot",
                        onClick: () => q("spot"),
                        active: "spot" === k ? "active" : "inactive",
                      },
                      {
                        label: "Token",
                        onClick: () => q("token"),
                        active: "token" === k ? "active" : "inactive",
                      },
                    ],
                    variant: "neutral",
                    className: "",
                  }),
                }),
                (0, n.jsxs)("div", {
                  className: "flex w-full flex-col gap-8 p-4",
                  children: [
                    (0, n.jsx)(d, {
                      placeholder: "Search",
                      onSearch: (e) => {
                        if ((j(e), e.trim())) {
                          let t = N.filter((t) =>
                              t.symbol.toLowerCase().includes(e.toLowerCase())
                            ),
                            a = S.filter(
                              (t) =>
                                t.name
                                  .toLowerCase()
                                  .includes(e.toLowerCase()) ||
                                t.symbol.toLowerCase().includes(e.toLowerCase())
                            );
                          B(t), U(a);
                        } else B(N), U(S);
                        t && t(e);
                      },
                      className: "w-full",
                    }),
                    (0, n.jsx)(P, {
                      className: "h-80 w-full rounded-md",
                      children:
                        "spot" === k
                          ? (0, n.jsx)(M, { data: T })
                          : "token" === k
                          ? (0, n.jsx)(h.w, { data: C, compact: !0 })
                          : null,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
    },
    85652: (e, t, a) => {
      a.d(t, { x: () => c });
      var n = a(95155),
        r = a(39347),
        s = a(25016),
        o = a(85734),
        i = a(41492),
        l = a(12115);
      function c(e) {
        let {
            isFavorite: t,
            onClick: a,
            size: c = 24,
            symbol: d,
            className: u,
            option: p,
          } = e,
          { spotPairWatchlist: m, tokenWatchlist: f, address: g } = (0, o.C)(),
          h = "spot" === p ? m.includes(d) : f.includes(d),
          { addToWatchlist: b, removeFromWatchlist: w } = (0, i.F)(p, g),
          x = (0, l.useMemo)(
            () =>
              (!t || !!h) &&
              ((!t && !!h) || (!!t && !!h) || ((!!t || !!h) && h)),
            [t, h]
          ),
          v = async () => {
            x ? await w(d) : await b(d);
          };
        return (0, n.jsx)("button", {
          onClick: async (e) => {
            e.preventDefault(), e.stopPropagation(), await v();
          },
          onMouseDown: (e) => {
            e.preventDefault(), e.stopPropagation();
          },
          className: (0, s.cn)(
            "focus:outline-none ",
            x ? "cursor-grabbing" : "cursor-grab"
          ),
          "aria-label": "Toggle favorite",
          children: (0, n.jsx)(r.A, {
            size: c,
            className: (0, s.cn)(
              "text-dark-grey-1",
              x
                ? "text-yellow-500 hover:text-dark-grey-1"
                : "hover:text-yellow-500"
            ),
            fill: x ? "currentColor" : "none",
          }),
        });
      }
    },
    85664: (e, t, a) => {
      a.d(t, { K: () => o });
      var n = a(95155),
        r = a(25016),
        s = a(42976);
      function o(e) {
        let { icon: t, onClick: a, className: o, size: i = 20, label: l } = e;
        return (0, n.jsx)("button", {
          type: "button",
          onClick: a,
          className: (0, r.cn)("rounded-full focus:outline-none", o),
          "aria-label": l,
          children: (0, n.jsx)(s.I, { icon: t, size: i }),
        });
      }
    },
    85734: (e, t, a) => {
      a.d(t, { MarketPageProvider: () => M, C: () => q });
      var n = a(95155),
        r = a(12115),
        s = a(4520),
        o = a(95645),
        i = a(55420),
        l = a(50579),
        c = a(99776),
        d = a(22454);
      let u = function (e) {
          let t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 20,
            a =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : 1,
            n =
              arguments.length > 3 && void 0 !== arguments[3]
                ? arguments[3]
                : "",
            s = (0, c.jE)();
          async function o() {
            let r;
            "" === n
              ? (r = ""
                  .concat(i.MY[e], "/api/tokens/")
                  .concat(t, "/")
                  .concat(a))
              : "top-gainer" === n
              ? (r = ""
                  .concat(i.MY[e], "/api/tokens/top-gainer/")
                  .concat(t, "/")
                  .concat(a))
              : "top-loser" === n
              ? (r = ""
                  .concat(i.MY[e], "/api/tokens/top-loser/")
                  .concat(t, "/")
                  .concat(a))
              : "new" === n
              ? (r = ""
                  .concat(i.MY[e], "/api/tokens/new/")
                  .concat(t, "/")
                  .concat(a))
              : "top-volume" === n &&
                (r = ""
                  .concat(i.MY[e], "/api/tokens/top-volume/")
                  .concat(t, "/")
                  .concat(a));
            let s = await fetch(r);
            return await s.json();
          }
          let {
            data: u,
            isLoading: p,
            error: m,
          } = (0, d.I)({
            queryKey: ["tokens", e, t, a, n],
            queryFn: () => o(),
            enabled: !!e,
          });
          return (
            (0, r.useEffect)(() => {
              let r = (r) => {
                let [o, i] = r.id.split("-");
                s.setQueryData(["tokens", e, t, a, n], (e) => {
                  let t,
                    a = e.tokens.find((e) => e.symbol === o);
                  if (!a) return e;
                  a = {
                    ...(t = a),
                    priceUSD: r.price,
                    ath: t.ath > r.price ? t.ath : r.price,
                    atl: t.atl < r.price ? t.atl : r.price,
                    marketCap: r.price * t.totalSupply,
                    dayPriceDifference: r.price - t.priceUSD1DayBF,
                    dayPriceDifferencePercentage:
                      ((r.price - t.priceUSD1DayBF) / t.priceUSD1DayBF) * 100,
                  };
                  let s = e.tokens.map((e) => (e.symbol === a.symbol ? a : e)),
                    i = s;
                  return (
                    "top-gainer" === n
                      ? (i = s.sort(
                          (e, t) =>
                            t.dayPriceDifferencePercentage -
                            e.dayPriceDifferencePercentage
                        ))
                      : "top-loser" === n
                      ? (i = s.sort(
                          (e, t) =>
                            e.dayPriceDifferencePercentage -
                            t.dayPriceDifferencePercentage
                        ))
                      : "top-volume" === n
                      ? (i = s.sort((e, t) => t.dayVolume - e.dayVolume))
                      : "new" === n &&
                        (i = s.sort((e, t) => t.listingDate - e.listingDate)),
                    { ...e, tokens: i }
                  );
                });
              };
              return (
                l.B.on("spot-token-price-update", r),
                () => {
                  l.B.off("spot-token-price-update", r);
                }
              );
            }, [e, t, a, n, s]),
            {
              data:
                null != u
                  ? u
                  : { tokens: [], totalCount: 0, totalPages: 0, pageSize: 0 },
              isLoading: p,
              error: m,
            }
          );
        },
        p = function (e) {
          let t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 20,
            a =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : 1,
            n =
              arguments.length > 3 && void 0 !== arguments[3]
                ? arguments[3]
                : "";
          async function r() {
            let r;
            "" === n
              ? (r = "".concat(i.MY[e], "/api/pairs/").concat(t, "/").concat(a))
              : "top-gainer" === n
              ? (r = ""
                  .concat(i.MY[e], "/api/pairs/top-gainer/")
                  .concat(t, "/")
                  .concat(a))
              : "top-loser" === n
              ? (r = ""
                  .concat(i.MY[e], "/api/pairs/top-loser/")
                  .concat(t, "/")
                  .concat(a))
              : "new" === n &&
                (r = ""
                  .concat(i.MY[e], "/api/pairs/new/")
                  .concat(t, "/")
                  .concat(a));
            let s = await fetch(r);
            return await s.json();
          }
          let {
            data: s,
            isLoading: o,
            error: l,
          } = (0, d.I)({
            queryKey: ["pairs", n, e],
            queryFn: () => r(),
            staleTime: 6e3,
          });
          return {
            data: l
              ? { pairs: [], totalCount: 0, totalPages: 0, pageSize: 0 }
              : null != s
              ? s
              : { pairs: [], totalCount: 0, totalPages: 0, pageSize: 0 },
            isLoading: o,
            error: l,
          };
        };
      var m = a(48823),
        f = a(20063),
        g = a(41492),
        h = a(18464),
        b = a(86475),
        w = a(77720),
        x = a(30745),
        v = a(4486),
        j = a(30598),
        k = a(30926);
      let y = (0, k.createServerReference)(
          "7f3bec5f84e8f3b7d63e3619d1c06498304963d52c",
          k.callServer,
          void 0,
          k.findSourceMapURL,
          "getTokens"
        ),
        S = (0, k.createServerReference)(
          "7f49a0b3c87675f0dc470dcd5e6f281c87a0983336",
          k.callServer,
          void 0,
          k.findSourceMapURL,
          "recordUsdBalance"
        ),
        Y = async (e) => {
          let { address: t, networkName: a, balance: n } = e,
            r = localStorage.getItem("usdBalances-".concat(t, "-").concat(a));
          if (r) {
            let e = JSON.parse(r);
            e[e.length - 1].date > Date.now() - 864e5
              ? (e[e.length - 1] = { date: Date.now(), balance: n })
              : (e.length >= 7 && e.shift(),
                e.push({ date: Date.now(), balance: n })),
              localStorage.setItem(
                "usdBalances-".concat(t, "-").concat(a),
                JSON.stringify(e)
              );
          } else
            localStorage.setItem(
              "usdBalances-".concat(t, "-").concat(a),
              JSON.stringify([{ date: Date.now(), balance: n }])
            );
          return localStorage.getItem("usdBalances-".concat(t, "-").concat(a));
        };
      var N = a(69008),
        D = a(77608);
      let I = async (e) => {
          let t = (0, N.GO)({
              baseURL: i.As,
              auth: "68ab4253b91e60b63e410fafe8660c5734d5301702dbea2313171c9d064976c2b69858100e031e5caeb37274444480e58b0d8c82468e05c9b362d0b4c00328515c014ca5939b526b9c57f086890112681b7e2959b8938a7ba0214e7e2d99431204af81b185ed0ce503f40ec5c9538e8050a6bc0d39cc8ea3ea28c41078d33b0e",
            }),
            a = await t
              .collection("traders")
              .find({
                filters: { address: { $eq: e } },
                populate: ["usd_balances"],
              });
          return (
            a.data[0].usd_balances.sort((e, t) => t.timestamp - e.timestamp),
            a.data[0]
          );
        },
        C = async (e) => await I(e),
        U = async (e, t) => {
          let a;
          if (!t) return void console.log("No address provided");
          (0, D.b)(t), (a = "".concat(i.MY[e], "/api/account/").concat(t));
          let n = await fetch(a);
          if (!n.ok) throw Error("HTTP error! status: ".concat(n.status));
          return { ...(await n.json()), lastUpdated: Date.now() };
        },
        T = function (e) {
          let t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return fetch(e, { ...t, mode: "cors", credentials: "omit" });
        };
      console.log(
        "[websocket] Environment: "
          .concat("Browser", ", using custom fetch with ")
          .concat("CORS settings")
      );
      let B = async (e) => {
          let t = i.np[e];
          if (t)
            if ("string" == typeof t)
              return console.log("wssLink is a string", t), t;
            else {
              console.log(
                "[websocket] Checking ".concat(
                  t.apiLinks.length,
                  " servers for availability..."
                )
              );
              let e = t.apiLinks.length;
              console.log(
                "[websocket] Limiting check to first ".concat(e, " servers")
              );
              let a = [];
              for (let n = 0; n < e; n++) {
                let e = t.apiLinks[n],
                  r = t.wssLinks[n];
                try {
                  let t,
                    n = "".concat(e, "/api/websocket/saturated"),
                    s = "".concat(e, "/ready");
                  console.log("[websocket] Checking server:  ".concat(e));
                  let o = new AbortController(),
                    i = setTimeout(() => o.abort(), 5e3),
                    l = await T(n, {
                      signal: o.signal,
                      headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json",
                      },
                    });
                  if ((clearTimeout(i), !l.ok))
                    throw Error(
                      "HTTP "
                        .concat(l.status, ": ")
                        .concat(l.statusText, " for ")
                        .concat(n)
                    );
                  try {
                    t = await l.json();
                  } catch (e) {
                    throw Error(
                      "[websocket] Invalid JSON response from "
                        .concat(n, ": ")
                        .concat(e)
                    );
                  }
                  let c = new AbortController(),
                    d = setTimeout(() => c.abort(), 3e3),
                    u = await T(s, {
                      signal: c.signal,
                      headers: { Accept: "application/json" },
                    })
                      .then((e) => {
                        let t = 200 === e.status;
                        return (
                          console.log(
                            "[websocket] Server "
                              .concat(s, " ready status: ")
                              .concat(t, " (HTTP ")
                              .concat(e.status, ")")
                          ),
                          t
                        );
                      })
                      .catch(
                        (t) => (
                          clearTimeout(d),
                          console.error(
                            "[websocket] Error fetching readiness status for ".concat(
                              e,
                              ":"
                            ),
                            {
                              error: t.message,
                              name: t.name,
                              stack: t.stack,
                              url: s,
                            }
                          ),
                          !1
                        )
                      );
                  (t.ready = u),
                    (t.wssLink = r),
                    console.log("[websocket] Server ".concat(e, " status:"), {
                      saturated: t.saturated,
                      ready: t.ready,
                      totalConnectedClients: t.totalConnectedClients,
                      wssLink: t.wssLink,
                    }),
                    a.push(t);
                } catch (n) {
                  let t = {
                    message: n.message || "Unknown error",
                    name: n.name || "UnknownError",
                    stack: n.stack || "No stack trace",
                    url: "".concat(e, "/api/websocket/saturated"),
                    server: e,
                    wssLink: r,
                    type: n.constructor.name || "Error",
                  };
                  console.error(
                    "[websocket] Detailed error fetching saturated status for ".concat(
                      e,
                      ":"
                    ),
                    t
                  ),
                    "AbortError" === n.name
                      ? console.error(
                          "[websocket] Request to ".concat(e, " timed out")
                        )
                      : "TypeError" === n.name && n.message.includes("fetch")
                      ? console.error(
                          "[websocket] Network error connecting to ".concat(
                            e,
                            " - server might be down or unreachable"
                          )
                        )
                      : n.message.includes("HTTP") &&
                        console.error(
                          "[websocket] Server ".concat(
                            e,
                            " returned an error response"
                          )
                        ),
                    a.push({
                      saturated: !1,
                      ready: !1,
                      totalConnectedClients: 0,
                      wssLink: r,
                      error: t,
                    });
                }
              }
              console.log("[websocket] All server status checks completed:", a);
              let n = a.filter((e) => !0 === e.ready);
              if (
                (console.log("[websocket] Ready servers:", n), 0 === n.length)
              )
                return (
                  console.warn(
                    "[websocket] No servers are ready! Falling back to first available WebSocket link"
                  ),
                  console.warn(
                    "[websocket] Server errors summary:",
                    a.map((e) => {
                      var t;
                      return {
                        server: e.wssLink,
                        error:
                          (null == (t = e.error) ? void 0 : t.message) ||
                          "Unknown error",
                      };
                    })
                  ),
                  t.wssLinks[0]
                );
              if (n.some((e) => !1 === e.saturated)) {
                let e = n.find((e) => !1 === e.saturated);
                return (
                  console.log(
                    "[websocket] Selected non-saturated server:",
                    null == e ? void 0 : e.wssLink
                  ),
                  null == e ? void 0 : e.wssLink
                );
              }
              let r = n.reduce(
                (e, t) =>
                  t.totalConnectedClients < e.totalConnectedClients ? t : e,
                n[0]
              );
              return (
                console.log(
                  "[websocket] Selected least connected server:",
                  null == r ? void 0 : r.wssLink,
                  "with",
                  null == r ? void 0 : r.totalConnectedClients,
                  "connections"
                ),
                null == r ? void 0 : r.wssLink
              );
            }
        },
        L = (0, r.createContext)(null),
        M = (e) => {
          var t, a, k;
          let { children: N, networkSlugInput: D } = e,
            { address: I, isConnected: T, chain: M } = (0, s.F)(),
            q = Object.keys(o.IL),
            P = void 0 !== M && q.includes(M.name) ? M.name : i.CT,
            E = (0, f.useRouter)(),
            [z, F] = (0, r.useState)(D ? i.mo[D] : P),
            [A, R] = (0, r.useState)(P),
            [O, H] = (0, r.useState)(null != D ? D : i.Ws[P]),
            [V, W] = (0, r.useState)(i.Ws[P]),
            [_, J] = (0, r.useState)(i.sH[D ? i.mo[D] : P]),
            [Q, K] = (0, r.useState)(i.sH[P]),
            {
              data: $,
              isLoading: G,
              isError: X,
              error: Z,
            } = ((e, t) => {
              let {
                data: a,
                isLoading: n,
                isError: r,
                error: s,
              } = (0, d.I)({
                queryKey: ["account", e, t],
                enabled: !!t && !!e,
                queryFn: () => U(e, t),
              });
              return {
                data: null != a ? a : {},
                isLoading: n,
                isError: r,
                error: s,
              };
            })(z, null != I ? I : ""),
            ee = (0, r.useMemo)(() => o.N_[A], [A]);
          (0, r.useEffect)(() => {
            R(P), W(i.Ws[P]), K(i.sH[P]);
          }, [M, q, D]);
          let et = (0, r.useMemo)(() => A !== z, [A, z]);
          (0, r.useEffect)(() => {
            let e = window.location.pathname,
              t = e.split("/")[1],
              a = e.split("/")[2];
            Object.values(i.Ws)
              .filter((e) => e !== t)
              .forEach((e) => {
                a &&
                  (E.prefetch("/".concat(e, "/").concat(a)),
                  console.log(
                    "/".concat(e, "/").concat(a),
                    "/".concat(e),
                    "prefetched"
                  )),
                  E.prefetch("/".concat(e)),
                  console.log("/".concat(e), "prefetched");
              });
          }, [E]);
          let ea = (e) => {
              let t = window.location.pathname,
                a = e ? i.JN[e] : i.CT,
                n = t.replace(/^\/[^\/]+/, "/".concat(i.Ws[a]));
              if (n.includes("/trade")) {
                if (z !== a) {
                  let e = "/".concat(i.Ws[a], "/trade");
                  window.history.pushState({}, "", e),
                    (window.location.href = e);
                }
                return;
              }
              R(a),
                W(i.Ws[a]),
                K(i.sH[a]),
                F(a),
                H(i.Ws[a]),
                J(i.sH[a]),
                console.log(n, z, O, _, A, V, Q, "newPath"),
                window.history.pushState({}, "", n),
                console.log(
                  "emitting primary-wallet-network-changed in market provider",
                  a
                );
            },
            { primaryWallet: en } = (0, h.Ww)(),
            { data: er, isLoading: es, error: eo } = u(z, 20, 1, ""),
            { data: ei, isLoading: el, error: ec } = u(z, 4, 1, "new"),
            { data: ed, isLoading: eu, error: ep } = u(z, 4, 1, "top-gainer"),
            { data: em, isLoading: ef, error: eg } = u(z, 4, 1, "top-volume"),
            {
              data: eh,
              holdings: eb,
              accountValueUSD: ew,
              status: ex,
              error: ev,
            } = ((e, t, a) => {
              var n;
              let s = (0, c.jE)(),
                o = (0, b.U)(),
                i = (0, r.useMemo)(() => ["tokens", e], [e]),
                u = (0, r.useMemo)(
                  () => ["tokenlistBalances-".concat(e, "-").concat(t)],
                  [e, t]
                ),
                p = async function (a) {
                  let n =
                    !(arguments.length > 1) ||
                    void 0 === arguments[1] ||
                    arguments[1];
                  try {
                    if (!t || !e) throw Error("Missing required parameters");
                    if (!n)
                      return await S({
                        address: t,
                        networkName: e,
                        balance: null != a ? a : 0,
                      });
                    await Y({
                      address: t,
                      networkName: e,
                      balance: null != a ? a : 0,
                    });
                  } catch (e) {
                    console.error("Failed to record balance:", e);
                  }
                },
                m = async () => {
                  let t = s.getQueryData(i);
                  if (t) return t;
                  let a = await y(e, 1e3, 1, "");
                  return s.setQueryData(i, a), a;
                },
                f = async () => {
                  try {
                    return await m();
                  } catch (e) {
                    console.error("token fetching error", e);
                  }
                },
                g = async (e) => {
                  if (void 0 === e) return [];
                  let n = e
                      .filter((e) => void 0 !== e.id)
                      .map((e) => ({
                        address: e.id,
                        abi: v.xw,
                        functionName: "balanceOf",
                        args: [t],
                      })),
                    r = await (0, w.C)(o, { contracts: n, allowFailure: !1 }),
                    s = await (0, x.r)(o, { address: t });
                  return e.map((e, t) => {
                    let n = e.id === a.address ? s.value : r[t],
                      o =
                        1e-7 > Number((0, j.J)(n, e.decimals))
                          ? 0
                          : Number((0, j.J)(n, e.decimals)),
                      i = o * e.priceUSD;
                    return { ...e, balance: o, valueUSD: i };
                  });
                },
                h = async () => {
                  try {
                    let e = await f();
                    s.setQueryData(i, e);
                    let t = await g(e.tokens),
                      a = t.reduce((e, t) => e + t.valueUSD, 0);
                    return (
                      s.setQueryData(u, (e) => ({
                        tokenlistBalances: t,
                        accountValueUSD: a,
                      })),
                      await p(a, !0),
                      { tokenlistBalances: t, accountValueUSD: a }
                    );
                  } catch (e) {
                    console.error("tokenlist fetching error", e);
                  }
                },
                {
                  data: k,
                  status: N,
                  error: D,
                  refetch: I,
                } = (0, d.I)({
                  queryKey: u,
                  queryFn: () => h(),
                  enabled: !!t && !!e,
                  staleTime: 3e4,
                  gcTime: 3e5,
                  retry: 1,
                  retryDelay: 1e3,
                }),
                C = (0, r.useCallback)(
                  (a) => {
                    null != a &&
                      null != e &&
                      null != t &&
                      s.setQueryData(u, (e) => {
                        if (!e || !e.tokenlistBalances) return e;
                        let t = e.tokenlistBalances.map((e) => {
                            if (e.id === a.token.id) {
                              let t = a.balance * e.priceUSD;
                              return { ...e, balance: a.balance, valueUSD: t };
                            }
                            return e;
                          }),
                          n = t.reduce((e, t) => e + t.valueUSD, 0);
                        return { tokenlistBalances: t, accountValueUSD: n };
                      });
                  },
                  [e, t, u]
                );
              (0, r.useEffect)(() => {
                if (null != e && null != t)
                  return (
                    l.B.on("spot-balance-update", C),
                    () => {
                      l.B.off("spot-balance-update", C);
                    }
                  );
              }, [C]);
              let U = (0, r.useCallback)(
                (a) => {
                  void 0 !== a.account &&
                    null !== a.account &&
                    null != e &&
                    null != t &&
                    a.account === t &&
                    (a.isBid
                      ? s.setQueryData(u, (e) => {
                          if (!e || !e.tokenlistBalances) return e;
                          let t = e.tokenlistBalances.map((e) => {
                              if (e.id === a.quote) {
                                let t = e.balance - a.quoteAmount,
                                  n = t * e.priceUSD;
                                return { ...e, balance: t, valueUSD: n };
                              }
                              if (e.id === a.base) {
                                let t = e.balance + a.baseAmount,
                                  n = t * e.priceUSD;
                                return { ...e, balance: t, valueUSD: n };
                              }
                              return e;
                            }),
                            n = t.reduce((e, t) => e + t.valueUSD, 0);
                          return { tokenlistBalances: t, accountValueUSD: n };
                        })
                      : s.setQueryData(u, (e) => {
                          if (!e || !e.tokenlistBalances) return e;
                          let t = e.tokenlistBalances.map((e) => {
                              if (e.id === a.base) {
                                let t = e.balance - a.baseAmount,
                                  n = t * e.priceUSD;
                                return { ...e, balance: t, valueUSD: n };
                              }
                              if (e.id === a.quote) {
                                let t = e.balance + a.quoteAmount,
                                  n = t * e.priceUSD;
                                return { ...e, balance: t, valueUSD: n };
                              }
                              return e;
                            }),
                            n = t.reduce((e, t) => e + t.valueUSD, 0);
                          return { tokenlistBalances: t, accountValueUSD: n };
                        }));
                },
                [e, t, u]
              );
              return (
                (0, r.useEffect)(() => {
                  if (null != e && null != t)
                    return (
                      l.B.on("spot-trade-update", U),
                      () => {
                        l.B.off("spot-trade-update", U);
                      }
                    );
                }, [U]),
                {
                  data: (null == k ? void 0 : k.tokenlistBalances) || [],
                  holdings:
                    null == k || null == (n = k.tokenlistBalances)
                      ? void 0
                      : n.filter((e) => Number(e.balance) > 0),
                  accountValueUSD: null == k ? void 0 : k.accountValueUSD,
                  status: N,
                  error: D,
                  queryKey: u,
                  refetch: I,
                }
              );
            })(
              z,
              I,
              null !=
                (k =
                  null == (a = o.yJ[z]) || null == (t = a.stnd_native)
                    ? void 0
                    : t[0])
                ? k
                : void 0
            ),
            { data: ej, isLoading: ek, error: ey } = p(z),
            { watchlist: eS, isLoading: eY, error: eN } = (0, g.F)("spot", I),
            eD = (0, r.useMemo)(() => {
              var e;
              return null == ej || null == (e = ej.pairs)
                ? void 0
                : e.filter((e) => eS.includes(e.symbol));
            }, [eS, ej]),
            { watchlist: eI, isLoading: eC, error: eU } = (0, g.F)("token", I),
            eT = (0, r.useMemo)(() => {
              var e;
              return null == er || null == (e = er.tokens)
                ? void 0
                : e.filter((e) => eI.includes(e.symbol));
            }, [eI, er]),
            eB = (0, r.useMemo)(() => {
              var e;
              return null == (e = o.IL[A]) ? void 0 : e.address;
            }, [A]),
            eL = (0, r.useRef)(null),
            eM = (0, r.useRef)(!1),
            {
              data: eq,
              isLoading: eP,
              isError: eE,
              error: ez,
            } = ((e) => {
              let {
                data: t,
                isLoading: a,
                isError: n,
                error: r,
              } = (0, d.I)({
                queryKey: ["wssLink", e],
                queryFn: async () => await B(e),
              });
              return { data: t, isLoading: a, isError: n, error: r };
            })(z),
            eF = (0, r.useCallback)(
              (e) => {
                var t;
                if (
                  (null == (t = eL.current) ? void 0 : t.readyState) ===
                    WebSocket.OPEN ||
                  eM.current ||
                  !e
                )
                  return;
                eM.current = !0;
                let a = new WebSocket(e);
                eL.current = a;
                let n = 0,
                  r = () => {
                    (eM.current = !1),
                      eL.current && (eL.current.close(), (eL.current = null));
                  };
                (a.onopen = () => {
                  (eM.current = !1),
                    (n = 0),
                    a.send(
                      JSON.stringify({
                        id: "1",
                        method: "spot.trades.subscribe.pairs.all",
                        params: null,
                      })
                    ),
                    a.send(
                      JSON.stringify({
                        id: "2",
                        method: "spot.bars.subscribe.tokens.all",
                        params: null,
                      })
                    );
                }),
                  (a.onclose = () => {
                    r(),
                      n < 5
                        ? (n++,
                          console.log(
                            "Attempting to reconnect ("
                              .concat(n, "/")
                              .concat(5, ")...")
                          ),
                          setTimeout(() => {
                            eF(e);
                          }, 5e3))
                        : console.log(
                            "Max reconnection attempts reached. Please refresh the page to try again."
                          );
                  }),
                  (a.onerror = (e) => {
                    console.error(
                      "Spot Recent Overall Trades WebSocket error",
                      e
                    ),
                      r();
                  }),
                  (a.onmessage = (e) => {
                    let t = JSON.parse(e.data);
                    if ("ping" === t.method)
                      return void a.send(JSON.stringify({ method: "pong" }));
                    if (null === t.result) {
                      "1" === t.id &&
                        console.log(
                          "Spot recent overall trades for Standard is subscribed"
                        ),
                        "2" === t.id &&
                          console.log(
                            "Spot token price for Standard is subscribed"
                          );
                      return;
                    }
                    let n = (0, m.Ez)(t);
                    switch (null == n ? void 0 : n.eventId) {
                      case "spotTrade":
                        l.B.emit("spot-recent-overall-trades-update", n);
                        break;
                      case "spotBar":
                        l.B.emit("spot-token-price-update", n);
                    }
                  });
              },
              [eq]
            );
          (0, r.useEffect)(() => {
            !eL.current && eq && eF(eq);
          }, [I, eq]);
          let eA = (0, r.useRef)(void 0),
            eR = (e) => {
              e !== eA.current &&
                (console.log(
                  "primary-wallet-network-changed in market provider",
                  e
                ),
                ea(e),
                (eA.current = e));
            };
          (0, r.useEffect)(
            () => (
              h.zm.on("primaryWalletNetworkChanged", eR),
              () => {
                h.zm.off("primaryWalletNetworkChanged", eR);
              }
            ),
            []
          );
          let {
            data: eO,
            isLoading: eH,
            error: eV,
          } = ((e, t) => {
            let {
              data: a,
              isLoading: n,
              error: r,
            } = (0, d.I)({
              queryKey: ["trader", e, t],
              enabled: !!t && !!e,
              queryFn: () => C(t),
            });
            return { data: null != a ? a : {}, isLoading: n, error: r };
          })(z, null != I ? I : "");
          return (0, n.jsx)(n.Fragment, {
            children: (0, n.jsx)(L.Provider, {
              value: {
                displayNetworkName: z,
                displayNetworkSlug: O,
                displayChainId: _,
                connectedNetworkName: A,
                connectedNetworkSlug: V,
                connectedChainId: Q,
                switchToConnectedNetwork: ea,
                isConnectDisplayNetworkDifferent: et,
                wssLink: eq,
                isWssLinkLoading: eP,
                isWssLinkError: eE,
                wssLinkError: ez,
                spotAccount: $,
                isSpotAccountLoading: G,
                isSpotAccountError: X,
                spotAccountError: Z,
                scannerLink: ee,
                primaryWallet: en,
                router: E,
                address: I,
                isConnected: T,
                chain: M,
                tokenListWithBalance: eh,
                tokenListWithBalanceStatus: ex,
                tokenListWithBalanceError: ev,
                tokenListWithBalanceHoldings: eb,
                accountValueUSD: ew,
                defaultTokenData: er,
                defaultTokenDataLoading: es,
                defaultTokenDataError: eo,
                newTokenData: ei,
                newTokenDataLoading: el,
                newTokenDataError: ec,
                topGainersTokenData: ed,
                topGainersTokenDataLoading: eu,
                topGainersTokenDataError: ep,
                topVolumeTokenData: em,
                topVolumeTokenDataLoading: ef,
                topVolumeTokenDataError: eg,
                defaultSpotPairData: ej,
                defaultSpotPairDataLoading: ek,
                defaultSpotPairDataError: ey,
                spotPairWatchlist: eS,
                spotPairWatchlistLoading: eY,
                spotPairWatchlistError: eN,
                tokenWatchlist: eI,
                tokenWatchlistLoading: eC,
                tokenWatchlistError: eU,
                watchlistPairs: eD,
                watchlistTokens: eT,
                matchingEngine: eB,
                traderData: eO,
                traderDataLoading: eH,
                traderDataError: eV,
              },
              children: N,
            }),
          });
        },
        q = () => {
          let e = (0, r.useContext)(L);
          if (!e)
            throw Error(
              "useMarketPageContext must be used within a MarketPageProvider"
            );
          return e;
        };
    },
    86313: (e, t, a) => {
      a.d(t, { e: () => o });
      var n = a(95155),
        r = a(97003),
        s = a(25016);
      let o = (e) => {
        let {
          buttons: t,
          className: a,
          size: o = "small",
          variant: i = "primary",
        } = e;
        return (0, n.jsx)("div", {
          className: (0, s.cn)(
            "flex p-2 items-center justify-center border rounded-full border-neutral-light-white-12",
            "large" === o ? "gap-3" : "gap-2",
            a
          ),
          children: t.map((e, t) =>
            (0, n.jsx)(
              r.$,
              {
                size: "large" === o ? "lg" : "xs",
                variant: "active" === e.active ? "primary" : "neutral",
                ...e,
                className: "rounded-full cursor-pointer",
                children: e.label,
              },
              t
            )
          ),
        });
      };
    },
    96898: (e, t, a) => {
      a.d(t, { E: () => s });
      var n = a(95155),
        r = a(25016);
      function s(e) {
        let {
          symbol: t,
          color: a,
          logoURI: s,
          size: o = "sm",
          className: i,
        } = e;
        return s
          ? (0, n.jsx)("div", {
              className: (0, r.cn)(
                "relative overflow-hidden rounded-full",
                {
                  "h-5 w-5": "sm" === o,
                  "h-8 w-8": "md" === o,
                  "h-10 w-10": "lg" === o,
                },
                i
              ),
              children: (0, n.jsx)("img", {
                src: s,
                alt: t,
                className: "h-full w-full object-cover",
              }),
            })
          : (0, n.jsx)("div", {
              className: (0, r.cn)(
                "flex items-center justify-center rounded-full font-medium text-white",
                {
                  "h-5 w-5 text-xs": "sm" === o,
                  "h-8 w-8 text-sm": "md" === o,
                  "h-10 w-10 text-base": "lg" === o,
                },
                i
              ),
              style: { backgroundColor: a },
              children: t.charAt(0),
            });
      }
    },
    97003: (e, t, a) => {
      a.d(t, { $: () => l });
      var n = a(95155);
      a(12115);
      var r = a(32467),
        s = a(83101),
        o = a(25016);
      let i = (0, s.F)(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        {
          variants: {
            variant: {
              default:
                "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
              destructive:
                "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
              outline:
                "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
              secondary:
                "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
              ghost:
                "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
              link: "text-slate-900 underline-offset-4 hover:underline dark:text-slate-50",
              primary:
                "bg-primary-default text-neutral-dark-default hover:bg-primary-200 data-[state=active]:bg-primary-200",
              neutral:
                "text-neutral-dark-100 bg-neutral-dark-600 hover:text-neutral-light-default hover:bg-neutral-dark-500 data-[state=active]:bg-primary-default data-[state=active]:text-neutral-dark-default",
              transparent:
                "bg-transparent text-neutral-dark-100 hover:text-neutral-light-default data-[state=active]:text-neutral-light-default",
              tab: "bg-transparent border-b rounded-none text-neutral-dark-100 hover:text-neutral-light-default border-transparent hover:border-neutral-dark-600 data-[state=active]:border-primary-default data-[state=active]:text-neutral-light-default",
              border:
                "border border-primary-default text-primary-default bg-transparent hover:text-primary-200 hover:border-primary-200 hover:bg-warning-800 data-[state=active]:border-primary-default data-[state=active]:text-primary-200",
            },
            size: {
              default: "h-10 px-4 py-2",
              xs: "py-2 px-3 text-xs",
              sm: "px-4 py-2 text-xs",
              md: "py-3 px-6 text-sm leading-normal",
              lg: "px-8 py-4 text-base leading-normal",
              icon: "h-10 w-10",
            },
          },
          defaultVariants: { variant: "default", size: "default" },
        }
      );
      function l(e) {
        let { className: t, variant: a, size: s, asChild: l = !1, ...c } = e,
          d = l ? r.DX : "button";
        return (0, n.jsx)(d, {
          "data-slot": "button",
          className: (0, o.cn)(i({ variant: a, size: s, className: t })),
          ...c,
        });
      }
    },
  },
]);
