"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [4723],
  {
    1761: (t, e, s) => {
      s.d(e, { h: () => a });
      var i = s(50879),
        n = s(90523);
      async function a(t, { hash: e }) {
        let s = await t.request(
          { method: "eth_getTransactionReceipt", params: [e] },
          { dedupe: !0 }
        );
        if (!s) throw new i.Kc({ hash: e });
        return (t.chain?.formatters?.transactionReceipt?.format || n.uL)(s);
      }
    },
    5766: (t, e, s) => {
      s.d(e, { q: () => c });
      var i = s(11914),
        n = s(72757),
        a = s(87639),
        r = s(94788),
        o = s(59350),
        u = s(47673);
      function c(
        t,
        {
          emitOnBegin: e = !1,
          emitMissed: s = !1,
          onBlockNumber: c,
          onError: l,
          poll: h,
          pollingInterval: d = t.pollingInterval,
        }
      ) {
        let p;
        return (
          void 0 !== h
            ? h
            : "webSocket" !== t.transport.type &&
              "ipc" !== t.transport.type &&
              ("fallback" !== t.transport.type ||
                ("webSocket" !== t.transport.transports[0].config.type &&
                  "ipc" !== t.transport.transports[0].config.type))
        )
          ? (() => {
              let i = (0, o.A)(["watchBlockNumber", t.uid, e, s, d]);
              return (0, a.lB)(i, { onBlockNumber: c, onError: l }, (i) =>
                (0, r.w)(
                  async () => {
                    try {
                      let e = await (0, n.T)(
                        t,
                        u.G,
                        "getBlockNumber"
                      )({ cacheTime: 0 });
                      if (p) {
                        if (e === p) return;
                        if (e - p > 1 && s)
                          for (let t = p + 1n; t < e; t++)
                            i.onBlockNumber(t, p), (p = t);
                      }
                      (!p || e > p) && (i.onBlockNumber(e, p), (p = e));
                    } catch (t) {
                      i.onError?.(t);
                    }
                  },
                  { emitOnBegin: e, interval: d }
                )
              );
            })()
          : (() => {
              let n = (0, o.A)(["watchBlockNumber", t.uid, e, s]);
              return (0, a.lB)(n, { onBlockNumber: c, onError: l }, (e) => {
                let s = !0,
                  n = () => (s = !1);
                return (
                  (async () => {
                    try {
                      let a = (() => {
                          if ("fallback" === t.transport.type) {
                            let e = t.transport.transports.find(
                              (t) =>
                                "webSocket" === t.config.type ||
                                "ipc" === t.config.type
                            );
                            return e ? e.value : t.transport;
                          }
                          return t.transport;
                        })(),
                        { unsubscribe: r } = await a.subscribe({
                          params: ["newHeads"],
                          onData(t) {
                            if (!s) return;
                            let n = (0, i.uU)(t.result?.number);
                            e.onBlockNumber(n, p), (p = n);
                          },
                          onError(t) {
                            e.onError?.(t);
                          },
                        });
                      (n = r), s || n();
                    } catch (t) {
                      l?.(t);
                    }
                  })(),
                  () => n()
                );
              });
            })();
      }
    },
    34279: (t, e, s) => {
      s.d(e, { v: () => c });
      var i = s(97152),
        n = s(32733),
        a = s(30931),
        r = s(93527),
        o = s(72757),
        u = s(5100);
      async function c(t, e) {
        let {
            abi: s,
            address: c,
            args: l,
            dataSuffix: h,
            functionName: d,
            ...p
          } = e,
          m = p.account ? (0, i.J)(p.account) : t.account,
          b = (0, a.p)({ abi: s, args: l, functionName: d });
        try {
          let { data: i } = await (0, o.T)(
              t,
              u.T,
              "call"
            )({
              batch: !1,
              data: `${b}${h ? h.replace("0x", "") : ""}`,
              to: c,
              ...p,
              account: m,
            }),
            a = (0, n.e)({ abi: s, args: l, functionName: d, data: i || "0x" }),
            r = s.filter((t) => "name" in t && t.name === e.functionName);
          return {
            result: a,
            request: {
              abi: r,
              address: c,
              args: l,
              dataSuffix: h,
              functionName: d,
              ...p,
              account: m,
            },
          };
        } catch (t) {
          throw (0, r.j)(t, {
            abi: s,
            address: c,
            args: l,
            docsPath: "/docs/contract/simulateContract",
            functionName: d,
            sender: m?.address,
          });
        }
      }
    },
    38559: (t, e, s) => {
      s.d(e, { $: () => o, s: () => r });
      var i = s(74268),
        n = s(69781),
        a = s(93049),
        r = class extends n.k {
          #t;
          #e;
          #s;
          constructor(t) {
            super(),
              (this.mutationId = t.mutationId),
              (this.#e = t.mutationCache),
              (this.#t = []),
              (this.state = t.state || o()),
              this.setOptions(t.options),
              this.scheduleGc();
          }
          setOptions(t) {
            (this.options = t), this.updateGcTime(this.options.gcTime);
          }
          get meta() {
            return this.options.meta;
          }
          addObserver(t) {
            this.#t.includes(t) ||
              (this.#t.push(t),
              this.clearGcTimeout(),
              this.#e.notify({
                type: "observerAdded",
                mutation: this,
                observer: t,
              }));
          }
          removeObserver(t) {
            (this.#t = this.#t.filter((e) => e !== t)),
              this.scheduleGc(),
              this.#e.notify({
                type: "observerRemoved",
                mutation: this,
                observer: t,
              });
          }
          optionalRemove() {
            this.#t.length ||
              ("pending" === this.state.status
                ? this.scheduleGc()
                : this.#e.remove(this));
          }
          continue() {
            return this.#s?.continue() ?? this.execute(this.state.variables);
          }
          async execute(t) {
            let e = () => {
              this.#i({ type: "continue" });
            };
            this.#s = (0, a.II)({
              fn: () =>
                this.options.mutationFn
                  ? this.options.mutationFn(t)
                  : Promise.reject(Error("No mutationFn found")),
              onFail: (t, e) => {
                this.#i({ type: "failed", failureCount: t, error: e });
              },
              onPause: () => {
                this.#i({ type: "pause" });
              },
              onContinue: e,
              retry: this.options.retry ?? 0,
              retryDelay: this.options.retryDelay,
              networkMode: this.options.networkMode,
              canRun: () => this.#e.canRun(this),
            });
            let s = "pending" === this.state.status,
              i = !this.#s.canStart();
            try {
              if (s) e();
              else {
                this.#i({ type: "pending", variables: t, isPaused: i }),
                  await this.#e.config.onMutate?.(t, this);
                let e = await this.options.onMutate?.(t);
                e !== this.state.context &&
                  this.#i({
                    type: "pending",
                    context: e,
                    variables: t,
                    isPaused: i,
                  });
              }
              let n = await this.#s.start();
              return (
                await this.#e.config.onSuccess?.(
                  n,
                  t,
                  this.state.context,
                  this
                ),
                await this.options.onSuccess?.(n, t, this.state.context),
                await this.#e.config.onSettled?.(
                  n,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                ),
                await this.options.onSettled?.(n, null, t, this.state.context),
                this.#i({ type: "success", data: n }),
                n
              );
            } catch (e) {
              try {
                throw (
                  (await this.#e.config.onError?.(
                    e,
                    t,
                    this.state.context,
                    this
                  ),
                  await this.options.onError?.(e, t, this.state.context),
                  await this.#e.config.onSettled?.(
                    void 0,
                    e,
                    this.state.variables,
                    this.state.context,
                    this
                  ),
                  await this.options.onSettled?.(
                    void 0,
                    e,
                    t,
                    this.state.context
                  ),
                  e)
                );
              } finally {
                this.#i({ type: "error", error: e });
              }
            } finally {
              this.#e.runNext(this);
            }
          }
          #i(t) {
            (this.state = ((e) => {
              switch (t.type) {
                case "failed":
                  return {
                    ...e,
                    failureCount: t.failureCount,
                    failureReason: t.error,
                  };
                case "pause":
                  return { ...e, isPaused: !0 };
                case "continue":
                  return { ...e, isPaused: !1 };
                case "pending":
                  return {
                    ...e,
                    context: t.context,
                    data: void 0,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    isPaused: t.isPaused,
                    status: "pending",
                    variables: t.variables,
                    submittedAt: Date.now(),
                  };
                case "success":
                  return {
                    ...e,
                    data: t.data,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    status: "success",
                    isPaused: !1,
                  };
                case "error":
                  return {
                    ...e,
                    data: void 0,
                    error: t.error,
                    failureCount: e.failureCount + 1,
                    failureReason: t.error,
                    isPaused: !1,
                    status: "error",
                  };
              }
            })(this.state)),
              i.jG.batch(() => {
                this.#t.forEach((e) => {
                  e.onMutationUpdate(t);
                }),
                  this.#e.notify({
                    mutation: this,
                    type: "updated",
                    action: t,
                  });
              });
          }
        };
      function o() {
        return {
          context: void 0,
          data: void 0,
          error: null,
          failureCount: 0,
          failureReason: null,
          isPaused: !1,
          status: "idle",
          variables: void 0,
          submittedAt: 0,
        };
      }
    },
    47673: (t, e, s) => {
      s.d(e, { G: () => r });
      let i = new Map(),
        n = new Map();
      async function a(t, { cacheKey: e, cacheTime: s = 1 / 0 }) {
        let a = (function (t) {
            let e = (t, e) => ({
                clear: () => e.delete(t),
                get: () => e.get(t),
                set: (s) => e.set(t, s),
              }),
              s = e(t, i),
              a = e(t, n);
            return {
              clear: () => {
                s.clear(), a.clear();
              },
              promise: s,
              response: a,
            };
          })(e),
          r = a.response.get();
        if (r && s > 0 && new Date().getTime() - r.created.getTime() < s)
          return r.data;
        let o = a.promise.get();
        o || ((o = t()), a.promise.set(o));
        try {
          let t = await o;
          return a.response.set({ created: new Date(), data: t }), t;
        } finally {
          a.promise.clear();
        }
      }
      async function r(t, { cacheTime: e = t.cacheTime } = {}) {
        let s;
        return BigInt(
          await a(() => t.request({ method: "eth_blockNumber" }), {
            cacheKey: ((s = t.uid), `blockNumber.${s}`),
            cacheTime: e,
          })
        );
      }
    },
    52497: (t, e, s) => {
      s.d(e, { n: () => m });
      var i = s(86186),
        n = s(50879),
        a = s(72757),
        r = s(87639),
        o = s(98722),
        u = s(37407),
        c = s(59350),
        l = s(60186),
        h = s(83759),
        d = s(1761),
        p = s(5766);
      async function m(t, e) {
        let s,
          m,
          b,
          f,
          y,
          {
            checkReplacement: v = !0,
            confirmations: g = 1,
            hash: w,
            onReplaced: k,
            retryCount: x = 6,
            retryDelay: N = ({ count: t }) => 200 * ~~(1 << t),
            timeout: T = 18e4,
          } = e,
          C = (0, c.A)(["waitForTransactionReceipt", t.uid, w]),
          R = e.pollingInterval
            ? e.pollingInterval
            : t.chain?.experimental_preconfirmationTime
            ? t.chain.experimental_preconfirmationTime
            : t.pollingInterval,
          M = !1,
          { promise: B, resolve: I, reject: G } = (0, o.Y)(),
          O = T
            ? setTimeout(() => {
                y(), f(), G(new n.WA({ hash: w }));
              }, T)
            : void 0;
        return (
          (f = (0, r.lB)(
            C,
            { onReplaced: k, resolve: I, reject: G },
            async (e) => {
              if (
                (b = await (0, a.T)(
                  t,
                  d.h,
                  "getTransactionReceipt"
                )({ hash: w }).catch(() => void 0)) &&
                g <= 1
              ) {
                clearTimeout(O), e.resolve(b), f();
                return;
              }
              y = (0, a.T)(
                t,
                p.q,
                "watchBlockNumber"
              )({
                emitMissed: !0,
                emitOnBegin: !0,
                poll: !0,
                pollingInterval: R,
                async onBlockNumber(r) {
                  let o = (t) => {
                      clearTimeout(O), y(), t(), f();
                    },
                    c = r;
                  if (!M)
                    try {
                      if (b) {
                        if (
                          g > 1 &&
                          (!b.blockNumber || c - b.blockNumber + 1n < g)
                        )
                          return;
                        o(() => e.resolve(b));
                        return;
                      }
                      if (
                        (v &&
                          !s &&
                          ((M = !0),
                          await (0, u.b)(
                            async () => {
                              (s = await (0, a.T)(
                                t,
                                h.x,
                                "getTransaction"
                              )({ hash: w })).blockNumber &&
                                (c = s.blockNumber);
                            },
                            { delay: N, retryCount: x }
                          ),
                          (M = !1)),
                        (b = await (0, a.T)(
                          t,
                          d.h,
                          "getTransactionReceipt"
                        )({ hash: w })),
                        g > 1 && (!b.blockNumber || c - b.blockNumber + 1n < g))
                      )
                        return;
                      o(() => e.resolve(b));
                    } catch (r) {
                      if (r instanceof n.Kz || r instanceof n.Kc) {
                        if (!s) {
                          M = !1;
                          return;
                        }
                        try {
                          (m = s), (M = !0);
                          let n = await (0, u.b)(
                            () =>
                              (0, a.T)(
                                t,
                                l.g,
                                "getBlock"
                              )({ blockNumber: c, includeTransactions: !0 }),
                            {
                              delay: N,
                              retryCount: x,
                              shouldRetry: ({ error: t }) => t instanceof i.l,
                            }
                          );
                          M = !1;
                          let r = n.transactions.find(
                            ({ from: t, nonce: e }) =>
                              t === m.from && e === m.nonce
                          );
                          if (
                            !r ||
                            ((b = await (0, a.T)(
                              t,
                              d.h,
                              "getTransactionReceipt"
                            )({ hash: r.hash })),
                            g > 1 &&
                              (!b.blockNumber || c - b.blockNumber + 1n < g))
                          )
                            return;
                          let h = "replaced";
                          r.to === m.to &&
                          r.value === m.value &&
                          r.input === m.input
                            ? (h = "repriced")
                            : r.from === r.to &&
                              0n === r.value &&
                              (h = "cancelled"),
                            o(() => {
                              e.onReplaced?.({
                                reason: h,
                                replacedTransaction: m,
                                transaction: r,
                                transactionReceipt: b,
                              }),
                                e.resolve(b);
                            });
                        } catch (t) {
                          o(() => e.reject(t));
                        }
                      } else o(() => e.reject(r));
                    }
                },
              });
            }
          )),
          B
        );
      }
    },
    52623: (t, e, s) => {
      s.d(e, { e: () => i });
      function i(t, { args: e, eventName: s } = {}) {
        return {
          ...t,
          blockHash: t.blockHash ? t.blockHash : null,
          blockNumber: t.blockNumber ? BigInt(t.blockNumber) : null,
          logIndex: t.logIndex ? Number(t.logIndex) : null,
          transactionHash: t.transactionHash ? t.transactionHash : null,
          transactionIndex: t.transactionIndex
            ? Number(t.transactionIndex)
            : null,
          ...(s ? { args: e, eventName: s } : {}),
        };
      }
    },
    80549: (t, e, s) => {
      s.d(e, { n: () => l });
      var i = s(12115),
        n = s(38559),
        a = s(74268),
        r = s(38445),
        o = s(34049),
        u = class extends r.Q {
          #n;
          #a = void 0;
          #r;
          #o;
          constructor(t, e) {
            super(),
              (this.#n = t),
              this.setOptions(e),
              this.bindMethods(),
              this.#u();
          }
          bindMethods() {
            (this.mutate = this.mutate.bind(this)),
              (this.reset = this.reset.bind(this));
          }
          setOptions(t) {
            let e = this.options;
            (this.options = this.#n.defaultMutationOptions(t)),
              (0, o.f8)(this.options, e) ||
                this.#n
                  .getMutationCache()
                  .notify({
                    type: "observerOptionsUpdated",
                    mutation: this.#r,
                    observer: this,
                  }),
              e?.mutationKey &&
              this.options.mutationKey &&
              (0, o.EN)(e.mutationKey) !== (0, o.EN)(this.options.mutationKey)
                ? this.reset()
                : this.#r?.state.status === "pending" &&
                  this.#r.setOptions(this.options);
          }
          onUnsubscribe() {
            this.hasListeners() || this.#r?.removeObserver(this);
          }
          onMutationUpdate(t) {
            this.#u(), this.#c(t);
          }
          getCurrentResult() {
            return this.#a;
          }
          reset() {
            this.#r?.removeObserver(this),
              (this.#r = void 0),
              this.#u(),
              this.#c();
          }
          mutate(t, e) {
            return (
              (this.#o = e),
              this.#r?.removeObserver(this),
              (this.#r = this.#n
                .getMutationCache()
                .build(this.#n, this.options)),
              this.#r.addObserver(this),
              this.#r.execute(t)
            );
          }
          #u() {
            let t = this.#r?.state ?? (0, n.$)();
            this.#a = {
              ...t,
              isPending: "pending" === t.status,
              isSuccess: "success" === t.status,
              isError: "error" === t.status,
              isIdle: "idle" === t.status,
              mutate: this.mutate,
              reset: this.reset,
            };
          }
          #c(t) {
            a.jG.batch(() => {
              if (this.#o && this.hasListeners()) {
                let e = this.#a.variables,
                  s = this.#a.context;
                t?.type === "success"
                  ? (this.#o.onSuccess?.(t.data, e, s),
                    this.#o.onSettled?.(t.data, null, e, s))
                  : t?.type === "error" &&
                    (this.#o.onError?.(t.error, e, s),
                    this.#o.onSettled?.(void 0, t.error, e, s));
              }
              this.listeners.forEach((t) => {
                t(this.#a);
              });
            });
          }
        },
        c = s(99776);
      function l(t, e) {
        let s = (0, c.jE)(e),
          [n] = i.useState(() => new u(s, t));
        i.useEffect(() => {
          n.setOptions(t);
        }, [n, t]);
        let r = i.useSyncExternalStore(
            i.useCallback((t) => n.subscribe(a.jG.batchCalls(t)), [n]),
            () => n.getCurrentResult(),
            () => n.getCurrentResult()
          ),
          l = i.useCallback(
            (t, e) => {
              n.mutate(t, e).catch(o.lQ);
            },
            [n]
          );
        if (r.error && (0, o.GU)(n.options.throwOnError, [r.error]))
          throw r.error;
        return { ...r, mutate: l, mutateAsync: r.mutate };
      }
    },
    83759: (t, e, s) => {
      s.d(e, { x: () => r });
      var i = s(50879),
        n = s(34561),
        a = s(15885);
      async function r(
        t,
        { blockHash: e, blockNumber: s, blockTag: r, hash: o, index: u }
      ) {
        let c = r || "latest",
          l = void 0 !== s ? (0, n.cK)(s) : void 0,
          h = null;
        if (
          (o
            ? (h = await t.request(
                { method: "eth_getTransactionByHash", params: [o] },
                { dedupe: !0 }
              ))
            : e
            ? (h = await t.request(
                {
                  method: "eth_getTransactionByBlockHashAndIndex",
                  params: [e, (0, n.cK)(u)],
                },
                { dedupe: !0 }
              ))
            : (l || c) &&
              (h = await t.request(
                {
                  method: "eth_getTransactionByBlockNumberAndIndex",
                  params: [l || c, (0, n.cK)(u)],
                },
                { dedupe: !!l }
              )),
          !h)
        )
          throw new i.Kz({
            blockHash: e,
            blockNumber: s,
            blockTag: c,
            hash: o,
            index: u,
          });
        return (t.chain?.formatters?.transaction?.format || a.uP)(h);
      }
    },
    87639: (t, e, s) => {
      s.d(e, { lB: () => r });
      let i = new Map(),
        n = new Map(),
        a = 0;
      function r(t, e, s) {
        let r = ++a,
          o = () => i.get(t) || [],
          u = () => {
            let e = o();
            if (!e.some((t) => t.id === r)) return;
            let s = n.get(t);
            if (1 === e.length && s) {
              let t = s();
              t instanceof Promise && t.catch(() => {});
            }
            let a = o();
            i.set(
              t,
              a.filter((t) => t.id !== r)
            );
          },
          c = o();
        if ((i.set(t, [...c, { id: r, fns: e }]), c && c.length > 0)) return u;
        let l = {};
        for (let t in e)
          l[t] = (...e) => {
            let s = o();
            if (0 !== s.length) for (let i of s) i.fns[t]?.(...e);
          };
        let h = s(l);
        return "function" == typeof h && n.set(t, h), u;
      }
    },
    90523: (t, e, s) => {
      s.d(e, { Lj: () => o, WB: () => c, uL: () => u });
      var i = s(11914),
        n = s(50707),
        a = s(52623),
        r = s(15885);
      let o = { "0x0": "reverted", "0x1": "success" };
      function u(t) {
        let e = {
          ...t,
          blockNumber: t.blockNumber ? BigInt(t.blockNumber) : null,
          contractAddress: t.contractAddress ? t.contractAddress : null,
          cumulativeGasUsed: t.cumulativeGasUsed
            ? BigInt(t.cumulativeGasUsed)
            : null,
          effectiveGasPrice: t.effectiveGasPrice
            ? BigInt(t.effectiveGasPrice)
            : null,
          gasUsed: t.gasUsed ? BigInt(t.gasUsed) : null,
          logs: t.logs ? t.logs.map((t) => (0, a.e)(t)) : null,
          to: t.to ? t.to : null,
          transactionIndex: t.transactionIndex
            ? (0, i.ME)(t.transactionIndex)
            : null,
          status: t.status ? o[t.status] : null,
          type: t.type ? r.b4[t.type] || t.type : null,
        };
        return (
          t.blobGasPrice && (e.blobGasPrice = BigInt(t.blobGasPrice)),
          t.blobGasUsed && (e.blobGasUsed = BigInt(t.blobGasUsed)),
          e
        );
      }
      let c = (0, n.q)("transactionReceipt", u);
    },
    94788: (t, e, s) => {
      s.d(e, { w: () => n });
      var i = s(78140);
      function n(t, { emitOnBegin: e, initialWaitTime: s, interval: n }) {
        let a = !0,
          r = () => (a = !1);
        return (
          (async () => {
            let o;
            e && (o = await t({ unpoll: r }));
            let u = (await s?.(o)) ?? n;
            await (0, i.u)(u);
            let c = async () => {
              a && (await t({ unpoll: r }), await (0, i.u)(n), c());
            };
            c();
          })(),
          r
        );
      }
    },
  },
]);
