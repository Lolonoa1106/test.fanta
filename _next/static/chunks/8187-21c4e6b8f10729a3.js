"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [8187],
  {
    5082: (e, t, a) => {
      a.d(t, { PK: () => c, iq: () => s, uP: () => o, zF: () => i });
      var r = a(19781),
        n = a(13933);
      class s extends n.C {
        constructor({ maxSize: e, size: t }) {
          super("Blob size is too large.", {
            metaMessages: [`Max: ${e} bytes`, `Given: ${t} bytes`],
            name: "BlobSizeTooLargeError",
          });
        }
      }
      class i extends n.C {
        constructor() {
          super("Blob data must not be empty.", { name: "EmptyBlobError" });
        }
      }
      class o extends n.C {
        constructor({ hash: e, size: t }) {
          super(`Versioned hash "${e}" size is invalid.`, {
            metaMessages: ["Expected: 32", `Received: ${t}`],
            name: "InvalidVersionedHashSizeError",
          });
        }
      }
      class c extends n.C {
        constructor({ hash: e, version: t }) {
          super(`Versioned hash "${e}" version is invalid.`, {
            metaMessages: [`Expected: ${r.E}`, `Received: ${t}`],
            name: "InvalidVersionedHashVersionError",
          });
        }
      }
    },
    5935: (e, t, a) => {
      a.d(t, { N: () => d, b: () => c });
      var r = a(32915),
        n = a(11914),
        s = a(72757),
        i = a(60186),
        o = a(32395);
      async function c(e, t) {
        return d(e, t);
      }
      async function d(e, t) {
        let { block: a, chain: c = e.chain, request: d } = t || {};
        try {
          let t = c?.fees?.maxPriorityFeePerGas ?? c?.fees?.defaultPriorityFee;
          if ("function" == typeof t) {
            let r = a || (await (0, s.T)(e, i.g, "getBlock")({})),
              n = await t({ block: r, client: e, request: d });
            if (null === n) throw Error();
            return n;
          }
          if (void 0 !== t) return t;
          let r = await e.request({ method: "eth_maxPriorityFeePerGas" });
          return (0, n.uU)(r);
        } catch {
          let [t, n] = await Promise.all([
            a ? Promise.resolve(a) : (0, s.T)(e, i.g, "getBlock")({}),
            (0, s.T)(e, o.L, "getGasPrice")({}),
          ]);
          if ("bigint" != typeof t.baseFeePerGas) throw new r.pw();
          let c = n - t.baseFeePerGas;
          if (c < 0n) return 0n;
          return c;
        }
      }
    },
    6434: (e, t, a) => {
      a.d(t, { y: () => s });
      var r = a(11914),
        n = a(34561);
      async function s(
        e,
        { address: t, blockTag: a = "latest", blockNumber: s }
      ) {
        let i = await e.request(
          {
            method: "eth_getTransactionCount",
            params: [t, "bigint" == typeof s ? (0, n.cK)(s) : a],
          },
          { dedupe: !!s }
        );
        return (0, r.ME)(i);
      }
    },
    13414: (e, t, a) => {
      a.d(t, { g: () => s });
      var r = a(88423),
        n = a(55168);
      async function s(e) {
        let { authorization: t, signature: a } = e;
        return (0, r.x)({ hash: (0, n.C)(t), signature: a ?? t });
      }
    },
    15885: (e, t, a) => {
      a.d(t, { b4: () => s, gU: () => o, uP: () => i });
      var r = a(11914),
        n = a(50707);
      let s = {
        "0x0": "legacy",
        "0x1": "eip2930",
        "0x2": "eip1559",
        "0x3": "eip4844",
        "0x4": "eip7702",
      };
      function i(e) {
        let t = {
          ...e,
          blockHash: e.blockHash ? e.blockHash : null,
          blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
          chainId: e.chainId ? (0, r.ME)(e.chainId) : void 0,
          gas: e.gas ? BigInt(e.gas) : void 0,
          gasPrice: e.gasPrice ? BigInt(e.gasPrice) : void 0,
          maxFeePerBlobGas: e.maxFeePerBlobGas
            ? BigInt(e.maxFeePerBlobGas)
            : void 0,
          maxFeePerGas: e.maxFeePerGas ? BigInt(e.maxFeePerGas) : void 0,
          maxPriorityFeePerGas: e.maxPriorityFeePerGas
            ? BigInt(e.maxPriorityFeePerGas)
            : void 0,
          nonce: e.nonce ? (0, r.ME)(e.nonce) : void 0,
          to: e.to ? e.to : null,
          transactionIndex: e.transactionIndex
            ? Number(e.transactionIndex)
            : null,
          type: e.type ? s[e.type] : void 0,
          typeHex: e.type ? e.type : void 0,
          value: e.value ? BigInt(e.value) : void 0,
          v: e.v ? BigInt(e.v) : void 0,
        };
        return (
          e.authorizationList &&
            (t.authorizationList = e.authorizationList.map((e) => ({
              address: e.address,
              chainId: Number(e.chainId),
              nonce: Number(e.nonce),
              r: e.r,
              s: e.s,
              yParity: Number(e.yParity),
            }))),
          (t.yParity = (() => {
            if (e.yParity) return Number(e.yParity);
            if ("bigint" == typeof t.v) {
              if (0n === t.v || 27n === t.v) return 0;
              if (1n === t.v || 28n === t.v) return 1;
              if (t.v >= 35n) return +(t.v % 2n === 0n);
            }
          })()),
          "legacy" === t.type &&
            (delete t.accessList,
            delete t.maxFeePerBlobGas,
            delete t.maxFeePerGas,
            delete t.maxPriorityFeePerGas,
            delete t.yParity),
          "eip2930" === t.type &&
            (delete t.maxFeePerBlobGas,
            delete t.maxFeePerGas,
            delete t.maxPriorityFeePerGas),
          "eip1559" === t.type && delete t.maxFeePerBlobGas,
          t
        );
      }
      let o = (0, n.q)("transaction", i);
    },
    17679: (e, t, a) => {
      a.d(t, { t: () => s });
      var r = a(55563),
        n = a(34561);
      function s(e) {
        let { kzg: t } = e,
          a = e.to ?? ("string" == typeof e.blobs[0] ? "hex" : "bytes"),
          s =
            "string" == typeof e.blobs[0]
              ? e.blobs.map((e) => (0, r.aT)(e))
              : e.blobs,
          i =
            "string" == typeof e.commitments[0]
              ? e.commitments.map((e) => (0, r.aT)(e))
              : e.commitments,
          o = [];
        for (let e = 0; e < s.length; e++) {
          let a = s[e],
            r = i[e];
          o.push(Uint8Array.from(t.computeBlobKzgProof(a, r)));
        }
        return "bytes" === a ? o : o.map((e) => (0, n.My)(e));
      }
    },
    19781: (e, t, a) => {
      a.d(t, { E: () => r });
      let r = 1;
    },
    20034: (e, t, a) => {
      a.d(t, { I: () => n });
      var r = a(53473);
      function n(e, t = {}) {
        let {
          key: a = "custom",
          methods: s,
          name: i = "Custom Provider",
          retryDelay: o,
        } = t;
        return ({ retryCount: n }) =>
          (0, r.o)({
            key: a,
            methods: s,
            name: i,
            request: e.request.bind(e),
            retryCount: t.retryCount ?? n,
            retryDelay: o,
            type: "custom",
          });
      }
    },
    24755: (e, t, a) => {
      a.d(t, { sc: () => r });
      let r = a(34918).sc;
    },
    26767: (e, t, a) => {
      a.d(t, { v: () => n });
      var r = a(29454);
      function n({ chain: e, currentChainId: t }) {
        if (!e) throw new r.jF();
        if (t !== e.id) throw new r.EH({ chain: e, currentChainId: t });
      }
    },
    30718: (e, t, a) => {
      a.d(t, { S: () => s });
      var r = a(55563),
        n = a(34561);
      function s(e) {
        let { kzg: t } = e,
          a = e.to ?? ("string" == typeof e.blobs[0] ? "hex" : "bytes"),
          s =
            "string" == typeof e.blobs[0]
              ? e.blobs.map((e) => (0, r.aT)(e))
              : e.blobs,
          i = [];
        for (let e of s) i.push(Uint8Array.from(t.blobToKzgCommitment(e)));
        return "bytes" === a ? i : i.map((e) => (0, n.My)(e));
      }
    },
    31063: (e, t, a) => {
      a.d(t, { MM: () => p, ft: () => g });
      var r = a(97152),
        n = a(98292),
        s = a(34897),
        i = a(60186),
        o = a(6434),
        c = a(32915),
        d = a(30718),
        l = a(17679),
        u = a(67845),
        h = a(35766),
        f = a(72757),
        b = a(58623),
        x = a(90656),
        m = a(35471);
      let p = [
          "blobVersionedHashes",
          "chainId",
          "fees",
          "gas",
          "nonce",
          "type",
        ],
        y = new Map();
      async function g(e, t) {
        let a,
          g,
          {
            account: w = e.account,
            blobs: v,
            chain: P,
            gas: C,
            kzg: B,
            nonce: F,
            nonceManager: G,
            parameters: E = p,
            type: I,
          } = t,
          T = w ? (0, r.J)(w) : w,
          M = { ...t, ...(T ? { from: T?.address } : {}) };
        async function A() {
          return (
            a ||
            (a = await (0, f.T)(e, i.g, "getBlock")({ blockTag: "latest" }))
          );
        }
        async function U() {
          return (
            g ||
            (P
              ? P.id
              : void 0 !== t.chainId
              ? t.chainId
              : (g = await (0, f.T)(e, m.T, "getChainId")({})))
          );
        }
        if (E.includes("nonce") && void 0 === F && T)
          if (G) {
            let t = await U();
            M.nonce = await G.consume({
              address: T.address,
              chainId: t,
              client: e,
            });
          } else
            M.nonce = await (0, f.T)(
              e,
              o.y,
              "getTransactionCount"
            )({ address: T.address, blockTag: "pending" });
        if (
          (E.includes("blobVersionedHashes") || E.includes("sidecars")) &&
          v &&
          B
        ) {
          let e = (0, d.S)({ blobs: v, kzg: B });
          if (
            (E.includes("blobVersionedHashes") &&
              (M.blobVersionedHashes = (0, u.d)({ commitments: e, to: "hex" })),
            E.includes("sidecars"))
          ) {
            let t = (0, l.t)({ blobs: v, commitments: e, kzg: B });
            M.sidecars = (0, h.T)({
              blobs: v,
              commitments: e,
              proofs: t,
              to: "hex",
            });
          }
        }
        if (
          (E.includes("chainId") && (M.chainId = await U()),
          (E.includes("fees") || E.includes("type")) && void 0 === I)
        )
          try {
            M.type = (0, x.L)(M);
          } catch {
            let t = y.get(e.uid);
            if (void 0 === t) {
              let a = await A();
              (t = "bigint" == typeof a?.baseFeePerGas), y.set(e.uid, t);
            }
            M.type = t ? "eip1559" : "legacy";
          }
        if (E.includes("fees"))
          if ("legacy" !== M.type && "eip2930" !== M.type) {
            if (
              void 0 === M.maxFeePerGas ||
              void 0 === M.maxPriorityFeePerGas
            ) {
              let a = await A(),
                { maxFeePerGas: r, maxPriorityFeePerGas: s } = await (0, n.O)(
                  e,
                  { block: a, chain: P, request: M }
                );
              if (
                void 0 === t.maxPriorityFeePerGas &&
                t.maxFeePerGas &&
                t.maxFeePerGas < s
              )
                throw new c.RR({ maxPriorityFeePerGas: s });
              (M.maxPriorityFeePerGas = s), (M.maxFeePerGas = r);
            }
          } else {
            if (void 0 !== t.maxFeePerGas || void 0 !== t.maxPriorityFeePerGas)
              throw new c.pw();
            if (void 0 === t.gasPrice) {
              let t = await A(),
                { gasPrice: a } = await (0, n.O)(e, {
                  block: t,
                  chain: P,
                  request: M,
                  type: "legacy",
                });
              M.gasPrice = a;
            }
          }
        return (
          E.includes("gas") &&
            void 0 === C &&
            (M.gas = await (0, f.T)(
              e,
              s.Q,
              "estimateGas"
            )({
              ...M,
              account: T ? { address: T.address, type: "json-rpc" } : T,
            })),
          (0, b.c)(M),
          delete M.parameters,
          M
        );
      }
    },
    32395: (e, t, a) => {
      a.d(t, { L: () => r });
      async function r(e) {
        return BigInt(await e.request({ method: "eth_gasPrice" }));
      }
    },
    32915: (e, t, a) => {
      a.d(t, { RR: () => o, pw: () => i, sM: () => s });
      var r = a(42503),
        n = a(13933);
      class s extends n.C {
        constructor() {
          super("`baseFeeMultiplier` must be greater than 1.", {
            name: "BaseFeeScalarError",
          });
        }
      }
      class i extends n.C {
        constructor() {
          super("Chain does not support EIP-1559 fees.", {
            name: "Eip1559FeesNotSupportedError",
          });
        }
      }
      class o extends n.C {
        constructor({ maxPriorityFeePerGas: e }) {
          super(
            `\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${(0,
            r.Q)(e)} gwei).`,
            { name: "MaxFeePerGasTooLowError" }
          );
        }
      }
    },
    34897: (e, t, a) => {
      a.d(t, { Q: () => g });
      var r = a(97152),
        n = a(13933),
        s = a(13414),
        i = a(34561),
        o = a(28245),
        c = a(42503),
        d = a(50879);
      class l extends n.C {
        constructor(
          e,
          {
            account: t,
            docsPath: a,
            chain: r,
            data: n,
            gas: s,
            gasPrice: i,
            maxFeePerGas: l,
            maxPriorityFeePerGas: u,
            nonce: h,
            to: f,
            value: b,
          }
        ) {
          super(e.shortMessage, {
            cause: e,
            docsPath: a,
            metaMessages: [
              ...(e.metaMessages ? [...e.metaMessages, " "] : []),
              "Estimate Gas Arguments:",
              (0, d.aO)({
                from: t?.address,
                to: f,
                value:
                  void 0 !== b &&
                  `${(0, o.c)(b)} ${r?.nativeCurrency?.symbol || "ETH"}`,
                data: n,
                gas: s,
                gasPrice: void 0 !== i && `${(0, c.Q)(i)} gwei`,
                maxFeePerGas: void 0 !== l && `${(0, c.Q)(l)} gwei`,
                maxPriorityFeePerGas: void 0 !== u && `${(0, c.Q)(u)} gwei`,
                nonce: h,
              }),
            ].filter(Boolean),
            name: "EstimateGasExecutionError",
          }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.cause = e);
        }
      }
      var u = a(88737),
        h = a(61829),
        f = a(44332),
        b = a(74750),
        x = a(4274),
        m = a(58623),
        p = a(31063),
        y = a(90707);
      async function g(e, t) {
        let { account: a = e.account } = t,
          o = a ? (0, r.J)(a) : void 0;
        try {
          let {
              accessList: a,
              authorizationList: r,
              blobs: d,
              blobVersionedHashes: l,
              blockNumber: u,
              blockTag: h,
              data: g,
              gas: w,
              gasPrice: v,
              maxFeePerBlobGas: P,
              maxFeePerGas: C,
              maxPriorityFeePerGas: B,
              nonce: F,
              value: G,
              stateOverride: E,
              ...I
            } = await (0, p.ft)(e, {
              ...t,
              parameters:
                o?.type === "local" ? void 0 : ["blobVersionedHashes"],
            }),
            T = ("bigint" == typeof u ? (0, i.cK)(u) : void 0) || h,
            M = (0, x.yH)(E),
            A = await (async () =>
              I.to
                ? I.to
                : r && r.length > 0
                ? await (0, s.g)({ authorization: r[0] }).catch(() => {
                    throw new n.C(
                      "`to` is required. Could not infer from `authorizationList`"
                    );
                  })
                : void 0)();
          (0, m.c)(t);
          let U = e.chain?.formatters?.transactionRequest?.format,
            q = (U || b.Bv)({
              ...(0, f.o)(I, { format: U }),
              from: o?.address,
              accessList: a,
              authorizationList: r,
              blobs: d,
              blobVersionedHashes: l,
              data: g,
              gas: w,
              gasPrice: v,
              maxFeePerBlobGas: P,
              maxFeePerGas: C,
              maxPriorityFeePerGas: B,
              nonce: F,
              to: A,
              value: G,
            });
          function c(t) {
            let { block: a, request: r, rpcStateOverride: n } = t;
            return e.request({
              method: "eth_estimateGas",
              params: n
                ? [r, a ?? e.experimental_blockTag ?? "latest", n]
                : a
                ? [r, a]
                : [r],
            });
          }
          let k = BigInt(
            await c({ block: T, request: q, rpcStateOverride: M })
          );
          if (r) {
            let t = await (0, y.r)(e, { address: q.from }),
              a = await Promise.all(
                r.map(async (e) => {
                  let { address: a } = e,
                    r = await c({
                      block: T,
                      request: {
                        authorizationList: void 0,
                        data: g,
                        from: o?.address,
                        to: a,
                        value: (0, i.cK)(t),
                      },
                      rpcStateOverride: M,
                    }).catch(() => 100000n);
                  return 2n * BigInt(r);
                })
              );
            k += a.reduce((e, t) => e + t, 0n);
          }
          return k;
        } catch (a) {
          throw (function (e, { docsPath: t, ...a }) {
            return new l(
              (() => {
                let t = (0, h.l)(e, a);
                return t instanceof u.RM ? e : t;
              })(),
              { docsPath: t, ...a }
            );
          })(a, { ...t, account: o, chain: e.chain });
        }
      }
    },
    34918: (e, t, a) => {
      a.d(t, { sc: () => g, qt: () => v, Zf: () => w });
      var r = a(458);
      class n extends r.Vw {
        constructor(e, t, a, n) {
          super(),
            (this.finished = !1),
            (this.length = 0),
            (this.pos = 0),
            (this.destroyed = !1),
            (this.blockLen = e),
            (this.outputLen = t),
            (this.padOffset = a),
            (this.isLE = n),
            (this.buffer = new Uint8Array(e)),
            (this.view = (0, r.O8)(this.buffer));
        }
        update(e) {
          (0, r.CC)(this), (e = (0, r.ZJ)(e)), (0, r.DO)(e);
          let { view: t, buffer: a, blockLen: n } = this,
            s = e.length;
          for (let i = 0; i < s; ) {
            let o = Math.min(n - this.pos, s - i);
            if (o === n) {
              let t = (0, r.O8)(e);
              for (; n <= s - i; i += n) this.process(t, i);
              continue;
            }
            a.set(e.subarray(i, i + o), this.pos),
              (this.pos += o),
              (i += o),
              this.pos === n && (this.process(t, 0), (this.pos = 0));
          }
          return (this.length += e.length), this.roundClean(), this;
        }
        digestInto(e) {
          (0, r.CC)(this), (0, r.Ht)(e, this), (this.finished = !0);
          let { buffer: t, view: a, blockLen: n, isLE: s } = this,
            { pos: i } = this;
          (t[i++] = 128),
            (0, r.uH)(this.buffer.subarray(i)),
            this.padOffset > n - i && (this.process(a, 0), (i = 0));
          for (let e = i; e < n; e++) t[e] = 0;
          !(function (e, t, a, r) {
            if ("function" == typeof e.setBigUint64)
              return e.setBigUint64(t, a, r);
            let n = BigInt(32),
              s = BigInt(0xffffffff),
              i = Number((a >> n) & s),
              o = Number(a & s),
              c = 4 * !!r,
              d = 4 * !r;
            e.setUint32(t + c, i, r), e.setUint32(t + d, o, r);
          })(a, n - 8, BigInt(8 * this.length), s),
            this.process(a, 0);
          let o = (0, r.O8)(e),
            c = this.outputLen;
          if (c % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
          let d = c / 4,
            l = this.get();
          if (d > l.length) throw Error("_sha2: outputLen bigger than state");
          for (let e = 0; e < d; e++) o.setUint32(4 * e, l[e], s);
        }
        digest() {
          let { buffer: e, outputLen: t } = this;
          this.digestInto(e);
          let a = e.slice(0, t);
          return this.destroy(), a;
        }
        _cloneInto(e) {
          e || (e = new this.constructor()), e.set(...this.get());
          let {
            blockLen: t,
            buffer: a,
            length: r,
            finished: n,
            destroyed: s,
            pos: i,
          } = this;
          return (
            (e.destroyed = s),
            (e.finished = n),
            (e.length = r),
            (e.pos = i),
            r % t && e.buffer.set(a),
            e
          );
        }
        clone() {
          return this._cloneInto();
        }
      }
      let s = Uint32Array.from([
          0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f,
          0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
        ]),
        i = Uint32Array.from([
          0xcbbb9d5d, 0xc1059ed8, 0x629a292a, 0x367cd507, 0x9159015a,
          0x3070dd17, 0x152fecd8, 0xf70e5939, 0x67332667, 0xffc00b31,
          0x8eb44a87, 0x68581511, 0xdb0c2e0d, 0x64f98fa7, 0x47b5481d,
          0xbefa4fa4,
        ]),
        o = Uint32Array.from([
          0x6a09e667, 0xf3bcc908, 0xbb67ae85, 0x84caa73b, 0x3c6ef372,
          0xfe94f82b, 0xa54ff53a, 0x5f1d36f1, 0x510e527f, 0xade682d1,
          0x9b05688c, 0x2b3e6c1f, 0x1f83d9ab, 0xfb41bd6b, 0x5be0cd19,
          0x137e2179,
        ]);
      var c = a(78710);
      let d = Uint32Array.from([
          0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b,
          0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
          0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7,
          0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 0x240ca1cc, 0x2de92c6f,
          0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d,
          0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 0x14292967,
          0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354,
          0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
          0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585,
          0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5,
          0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee,
          0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb,
          0xbef9a3f7, 0xc67178f2,
        ]),
        l = new Uint32Array(64);
      class u extends n {
        constructor(e = 32) {
          super(64, e, 8, !1),
            (this.A = 0 | s[0]),
            (this.B = 0 | s[1]),
            (this.C = 0 | s[2]),
            (this.D = 0 | s[3]),
            (this.E = 0 | s[4]),
            (this.F = 0 | s[5]),
            (this.G = 0 | s[6]),
            (this.H = 0 | s[7]);
        }
        get() {
          let { A: e, B: t, C: a, D: r, E: n, F: s, G: i, H: o } = this;
          return [e, t, a, r, n, s, i, o];
        }
        set(e, t, a, r, n, s, i, o) {
          (this.A = 0 | e),
            (this.B = 0 | t),
            (this.C = 0 | a),
            (this.D = 0 | r),
            (this.E = 0 | n),
            (this.F = 0 | s),
            (this.G = 0 | i),
            (this.H = 0 | o);
        }
        process(e, t) {
          for (let a = 0; a < 16; a++, t += 4) l[a] = e.getUint32(t, !1);
          for (let e = 16; e < 64; e++) {
            let t = l[e - 15],
              a = l[e - 2],
              n = (0, r.Ow)(t, 7) ^ (0, r.Ow)(t, 18) ^ (t >>> 3),
              s = (0, r.Ow)(a, 17) ^ (0, r.Ow)(a, 19) ^ (a >>> 10);
            l[e] = (s + l[e - 7] + n + l[e - 16]) | 0;
          }
          let { A: a, B: n, C: s, D: i, E: o, F: c, G: u, H: h } = this;
          for (let e = 0; e < 64; e++) {
            var f, b, x, m;
            let t =
                (h +
                  ((0, r.Ow)(o, 6) ^ (0, r.Ow)(o, 11) ^ (0, r.Ow)(o, 25)) +
                  (((f = o) & c) ^ (~f & u)) +
                  d[e] +
                  l[e]) |
                0,
              p =
                (((0, r.Ow)(a, 2) ^ (0, r.Ow)(a, 13) ^ (0, r.Ow)(a, 22)) +
                  (((b = a) & (x = n)) ^ (b & (m = s)) ^ (x & m))) |
                0;
            (h = u),
              (u = c),
              (c = o),
              (o = (i + t) | 0),
              (i = s),
              (s = n),
              (n = a),
              (a = (t + p) | 0);
          }
          (a = (a + this.A) | 0),
            (n = (n + this.B) | 0),
            (s = (s + this.C) | 0),
            (i = (i + this.D) | 0),
            (o = (o + this.E) | 0),
            (c = (c + this.F) | 0),
            (u = (u + this.G) | 0),
            (h = (h + this.H) | 0),
            this.set(a, n, s, i, o, c, u, h);
        }
        roundClean() {
          (0, r.uH)(l);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, r.uH)(this.buffer);
        }
      }
      let h = c.lD(
          [
            "0x428a2f98d728ae22",
            "0x7137449123ef65cd",
            "0xb5c0fbcfec4d3b2f",
            "0xe9b5dba58189dbbc",
            "0x3956c25bf348b538",
            "0x59f111f1b605d019",
            "0x923f82a4af194f9b",
            "0xab1c5ed5da6d8118",
            "0xd807aa98a3030242",
            "0x12835b0145706fbe",
            "0x243185be4ee4b28c",
            "0x550c7dc3d5ffb4e2",
            "0x72be5d74f27b896f",
            "0x80deb1fe3b1696b1",
            "0x9bdc06a725c71235",
            "0xc19bf174cf692694",
            "0xe49b69c19ef14ad2",
            "0xefbe4786384f25e3",
            "0x0fc19dc68b8cd5b5",
            "0x240ca1cc77ac9c65",
            "0x2de92c6f592b0275",
            "0x4a7484aa6ea6e483",
            "0x5cb0a9dcbd41fbd4",
            "0x76f988da831153b5",
            "0x983e5152ee66dfab",
            "0xa831c66d2db43210",
            "0xb00327c898fb213f",
            "0xbf597fc7beef0ee4",
            "0xc6e00bf33da88fc2",
            "0xd5a79147930aa725",
            "0x06ca6351e003826f",
            "0x142929670a0e6e70",
            "0x27b70a8546d22ffc",
            "0x2e1b21385c26c926",
            "0x4d2c6dfc5ac42aed",
            "0x53380d139d95b3df",
            "0x650a73548baf63de",
            "0x766a0abb3c77b2a8",
            "0x81c2c92e47edaee6",
            "0x92722c851482353b",
            "0xa2bfe8a14cf10364",
            "0xa81a664bbc423001",
            "0xc24b8b70d0f89791",
            "0xc76c51a30654be30",
            "0xd192e819d6ef5218",
            "0xd69906245565a910",
            "0xf40e35855771202a",
            "0x106aa07032bbd1b8",
            "0x19a4c116b8d2d0c8",
            "0x1e376c085141ab53",
            "0x2748774cdf8eeb99",
            "0x34b0bcb5e19b48a8",
            "0x391c0cb3c5c95a63",
            "0x4ed8aa4ae3418acb",
            "0x5b9cca4f7763e373",
            "0x682e6ff3d6b2b8a3",
            "0x748f82ee5defb2fc",
            "0x78a5636f43172f60",
            "0x84c87814a1f0ab72",
            "0x8cc702081a6439ec",
            "0x90befffa23631e28",
            "0xa4506cebde82bde9",
            "0xbef9a3f7b2c67915",
            "0xc67178f2e372532b",
            "0xca273eceea26619c",
            "0xd186b8c721c0c207",
            "0xeada7dd6cde0eb1e",
            "0xf57d4f7fee6ed178",
            "0x06f067aa72176fba",
            "0x0a637dc5a2c898a6",
            "0x113f9804bef90dae",
            "0x1b710b35131c471b",
            "0x28db77f523047d84",
            "0x32caab7b40c72493",
            "0x3c9ebe0a15c9bebc",
            "0x431d67c49c100d4c",
            "0x4cc5d4becb3e42b6",
            "0x597f299cfc657e2a",
            "0x5fcb6fab3ad6faec",
            "0x6c44198c4a475817",
          ].map((e) => BigInt(e))
        ),
        f = h[0],
        b = h[1],
        x = new Uint32Array(80),
        m = new Uint32Array(80);
      class p extends n {
        constructor(e = 64) {
          super(128, e, 16, !1),
            (this.Ah = 0 | o[0]),
            (this.Al = 0 | o[1]),
            (this.Bh = 0 | o[2]),
            (this.Bl = 0 | o[3]),
            (this.Ch = 0 | o[4]),
            (this.Cl = 0 | o[5]),
            (this.Dh = 0 | o[6]),
            (this.Dl = 0 | o[7]),
            (this.Eh = 0 | o[8]),
            (this.El = 0 | o[9]),
            (this.Fh = 0 | o[10]),
            (this.Fl = 0 | o[11]),
            (this.Gh = 0 | o[12]),
            (this.Gl = 0 | o[13]),
            (this.Hh = 0 | o[14]),
            (this.Hl = 0 | o[15]);
        }
        get() {
          let {
            Ah: e,
            Al: t,
            Bh: a,
            Bl: r,
            Ch: n,
            Cl: s,
            Dh: i,
            Dl: o,
            Eh: c,
            El: d,
            Fh: l,
            Fl: u,
            Gh: h,
            Gl: f,
            Hh: b,
            Hl: x,
          } = this;
          return [e, t, a, r, n, s, i, o, c, d, l, u, h, f, b, x];
        }
        set(e, t, a, r, n, s, i, o, c, d, l, u, h, f, b, x) {
          (this.Ah = 0 | e),
            (this.Al = 0 | t),
            (this.Bh = 0 | a),
            (this.Bl = 0 | r),
            (this.Ch = 0 | n),
            (this.Cl = 0 | s),
            (this.Dh = 0 | i),
            (this.Dl = 0 | o),
            (this.Eh = 0 | c),
            (this.El = 0 | d),
            (this.Fh = 0 | l),
            (this.Fl = 0 | u),
            (this.Gh = 0 | h),
            (this.Gl = 0 | f),
            (this.Hh = 0 | b),
            (this.Hl = 0 | x);
        }
        process(e, t) {
          for (let a = 0; a < 16; a++, t += 4)
            (x[a] = e.getUint32(t)), (m[a] = e.getUint32((t += 4)));
          for (let e = 16; e < 80; e++) {
            let t = 0 | x[e - 15],
              a = 0 | m[e - 15],
              r = c.rE(t, a, 1) ^ c.rE(t, a, 8) ^ c.xn(t, a, 7),
              n = c.ry(t, a, 1) ^ c.ry(t, a, 8) ^ c.jm(t, a, 7),
              s = 0 | x[e - 2],
              i = 0 | m[e - 2],
              o = c.rE(s, i, 19) ^ c.qh(s, i, 61) ^ c.xn(s, i, 6),
              d = c.ry(s, i, 19) ^ c.Ei(s, i, 61) ^ c.jm(s, i, 6),
              l = c.CW(n, d, m[e - 7], m[e - 16]),
              u = c.CQ(l, r, o, x[e - 7], x[e - 16]);
            (x[e] = 0 | u), (m[e] = 0 | l);
          }
          let {
            Ah: a,
            Al: r,
            Bh: n,
            Bl: s,
            Ch: i,
            Cl: o,
            Dh: d,
            Dl: l,
            Eh: u,
            El: h,
            Fh: p,
            Fl: y,
            Gh: g,
            Gl: w,
            Hh: v,
            Hl: P,
          } = this;
          for (let e = 0; e < 80; e++) {
            let t = c.rE(u, h, 14) ^ c.rE(u, h, 18) ^ c.qh(u, h, 41),
              C = c.ry(u, h, 14) ^ c.ry(u, h, 18) ^ c.Ei(u, h, 41),
              B = (u & p) ^ (~u & g),
              F = (h & y) ^ (~h & w),
              G = c.F8(P, C, F, b[e], m[e]),
              E = c.TH(G, v, t, B, f[e], x[e]),
              I = 0 | G,
              T = c.rE(a, r, 28) ^ c.qh(a, r, 34) ^ c.qh(a, r, 39),
              M = c.ry(a, r, 28) ^ c.Ei(a, r, 34) ^ c.Ei(a, r, 39),
              A = (a & n) ^ (a & i) ^ (n & i),
              U = (r & s) ^ (r & o) ^ (s & o);
            (v = 0 | g),
              (P = 0 | w),
              (g = 0 | p),
              (w = 0 | y),
              (p = 0 | u),
              (y = 0 | h),
              ({ h: u, l: h } = c.WQ(0 | d, 0 | l, 0 | E, 0 | I)),
              (d = 0 | i),
              (l = 0 | o),
              (i = 0 | n),
              (o = 0 | s),
              (n = 0 | a),
              (s = 0 | r);
            let q = c.Vl(I, M, U);
            (a = c.Vr(q, E, T, A)), (r = 0 | q);
          }
          ({ h: a, l: r } = c.WQ(0 | this.Ah, 0 | this.Al, 0 | a, 0 | r)),
            ({ h: n, l: s } = c.WQ(0 | this.Bh, 0 | this.Bl, 0 | n, 0 | s)),
            ({ h: i, l: o } = c.WQ(0 | this.Ch, 0 | this.Cl, 0 | i, 0 | o)),
            ({ h: d, l: l } = c.WQ(0 | this.Dh, 0 | this.Dl, 0 | d, 0 | l)),
            ({ h: u, l: h } = c.WQ(0 | this.Eh, 0 | this.El, 0 | u, 0 | h)),
            ({ h: p, l: y } = c.WQ(0 | this.Fh, 0 | this.Fl, 0 | p, 0 | y)),
            ({ h: g, l: w } = c.WQ(0 | this.Gh, 0 | this.Gl, 0 | g, 0 | w)),
            ({ h: v, l: P } = c.WQ(0 | this.Hh, 0 | this.Hl, 0 | v, 0 | P)),
            this.set(a, r, n, s, i, o, d, l, u, h, p, y, g, w, v, P);
        }
        roundClean() {
          (0, r.uH)(x, m);
        }
        destroy() {
          (0, r.uH)(this.buffer),
            this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
      }
      class y extends p {
        constructor() {
          super(48),
            (this.Ah = 0 | i[0]),
            (this.Al = 0 | i[1]),
            (this.Bh = 0 | i[2]),
            (this.Bl = 0 | i[3]),
            (this.Ch = 0 | i[4]),
            (this.Cl = 0 | i[5]),
            (this.Dh = 0 | i[6]),
            (this.Dl = 0 | i[7]),
            (this.Eh = 0 | i[8]),
            (this.El = 0 | i[9]),
            (this.Fh = 0 | i[10]),
            (this.Fl = 0 | i[11]),
            (this.Gh = 0 | i[12]),
            (this.Gl = 0 | i[13]),
            (this.Hh = 0 | i[14]),
            (this.Hl = 0 | i[15]);
        }
      }
      let g = (0, r.qj)(() => new u()),
        w = (0, r.qj)(() => new p()),
        v = (0, r.qj)(() => new y());
    },
    35471: (e, t, a) => {
      a.d(t, { T: () => n });
      var r = a(11914);
      async function n(e) {
        let t = await e.request({ method: "eth_chainId" }, { dedupe: !0 });
        return (0, r.ME)(t);
      }
    },
    35766: (e, t, a) => {
      a.d(t, { T: () => l });
      var r = a(30718),
        n = a(17679),
        s = a(5082),
        i = a(82427),
        o = a(16871),
        c = a(55563),
        d = a(34561);
      function l(e) {
        let { data: t, kzg: a, to: l } = e,
          u =
            e.blobs ??
            (function (e) {
              let t = e.to ?? ("string" == typeof e.data ? "hex" : "bytes"),
                a = "string" == typeof e.data ? (0, c.aT)(e.data) : e.data,
                r = (0, o.E)(a);
              if (!r) throw new s.zF();
              if (r > 761855) throw new s.iq({ maxSize: 761855, size: r });
              let n = [],
                l = !0,
                u = 0;
              for (; l; ) {
                let e = (0, i.l)(new Uint8Array(131072)),
                  t = 0;
                for (; t < 4096; ) {
                  let r = a.slice(u, u + 31);
                  if ((e.pushByte(0), e.pushBytes(r), r.length < 31)) {
                    e.pushByte(128), (l = !1);
                    break;
                  }
                  t++, (u += 31);
                }
                n.push(e);
              }
              return "bytes" === t
                ? n.map((e) => e.bytes)
                : n.map((e) => (0, d.My)(e.bytes));
            })({ data: t, to: l }),
          h = e.commitments ?? (0, r.S)({ blobs: u, kzg: a, to: l }),
          f = e.proofs ?? (0, n.t)({ blobs: u, commitments: h, kzg: a, to: l }),
          b = [];
        for (let e = 0; e < u.length; e++)
          b.push({ blob: u[e], commitment: h[e], proof: f[e] });
        return b;
      }
    },
    37219: (e, t, a) => {
      a.d(t, { v: () => y });
      var r = a(97152),
        n = a(64664),
        s = a(13933),
        i = a(13414),
        o = a(26767),
        c = a(60655),
        d = a(44332),
        l = a(74750),
        u = a(72757),
        h = a(20390),
        f = a(58623),
        b = a(35471),
        x = a(31063),
        m = a(72707);
      let p = new h.A(128);
      async function y(e, t) {
        let {
          account: a = e.account,
          chain: h = e.chain,
          accessList: y,
          authorizationList: g,
          blobs: w,
          data: v,
          gas: P,
          gasPrice: C,
          maxFeePerBlobGas: B,
          maxFeePerGas: F,
          maxPriorityFeePerGas: G,
          nonce: E,
          type: I,
          value: T,
          ...M
        } = t;
        if (void 0 === a)
          throw new n.T({ docsPath: "/docs/actions/wallet/sendTransaction" });
        let A = a ? (0, r.J)(a) : null;
        try {
          (0, f.c)(t);
          let a = await (async () =>
            t.to
              ? t.to
              : null !== t.to && g && g.length > 0
              ? await (0, i.g)({ authorization: g[0] }).catch(() => {
                  throw new s.C(
                    "`to` is required. Could not infer from `authorizationList`."
                  );
                })
              : void 0)();
          if (A?.type === "json-rpc" || null === A) {
            let t;
            null !== h &&
              ((t = await (0, u.T)(e, b.T, "getChainId")({})),
              (0, o.v)({ currentChainId: t, chain: h }));
            let r = e.chain?.formatters?.transactionRequest?.format,
              n = (r || l.Bv)({
                ...(0, d.o)(M, { format: r }),
                accessList: y,
                authorizationList: g,
                blobs: w,
                chainId: t,
                data: v,
                from: A?.address,
                gas: P,
                gasPrice: C,
                maxFeePerBlobGas: B,
                maxFeePerGas: F,
                maxPriorityFeePerGas: G,
                nonce: E,
                to: a,
                type: I,
                value: T,
              }),
              s = p.get(e.uid);
            try {
              return await e.request(
                {
                  method: s ? "wallet_sendTransaction" : "eth_sendTransaction",
                  params: [n],
                },
                { retryCount: 0 }
              );
            } catch (t) {
              if (!1 === s) throw t;
              if (
                "InvalidInputRpcError" === t.name ||
                "InvalidParamsRpcError" === t.name ||
                "MethodNotFoundRpcError" === t.name ||
                "MethodNotSupportedRpcError" === t.name
              )
                return await e
                  .request(
                    { method: "wallet_sendTransaction", params: [n] },
                    { retryCount: 0 }
                  )
                  .then((t) => (p.set(e.uid, !0), t))
                  .catch((a) => {
                    if (
                      "MethodNotFoundRpcError" === a.name ||
                      "MethodNotSupportedRpcError" === a.name
                    )
                      throw (p.set(e.uid, !1), t);
                    throw a;
                  });
              throw t;
            }
          }
          if (A?.type === "local") {
            let t = await (0, u.T)(
                e,
                x.ft,
                "prepareTransactionRequest"
              )({
                account: A,
                accessList: y,
                authorizationList: g,
                blobs: w,
                chain: h,
                data: v,
                gas: P,
                gasPrice: C,
                maxFeePerBlobGas: B,
                maxFeePerGas: F,
                maxPriorityFeePerGas: G,
                nonce: E,
                nonceManager: A.nonceManager,
                parameters: [...x.MM, "sidecars"],
                type: I,
                value: T,
                ...M,
                to: a,
              }),
              r = h?.serializers?.transaction,
              n = await A.signTransaction(t, { serializer: r });
            return await (0, u.T)(
              e,
              m.L,
              "sendRawTransaction"
            )({ serializedTransaction: n });
          }
          if (A?.type === "smart")
            throw new n.Z({
              metaMessages: [
                "Consider using the `sendUserOperation` Action instead.",
              ],
              docsPath: "/docs/actions/bundler/sendUserOperation",
              type: "smart",
            });
          throw new n.Z({
            docsPath: "/docs/actions/wallet/sendTransaction",
            type: A?.type,
          });
        } catch (e) {
          if (e instanceof n.Z) throw e;
          throw (0, c.p)(e, { ...t, account: A, chain: t.chain || void 0 });
        }
      }
    },
    37407: (e, t, a) => {
      a.d(t, { b: () => n });
      var r = a(78140);
      function n(
        e,
        { delay: t = 100, retryCount: a = 2, shouldRetry: s = () => !0 } = {}
      ) {
        return new Promise((n, i) => {
          let o = async ({ count: c = 0 } = {}) => {
            let d = async ({ error: e }) => {
              let a = "function" == typeof t ? t({ count: c, error: e }) : t;
              a && (await (0, r.u)(a)), o({ count: c + 1 });
            };
            try {
              let t = await e();
              n(t);
            } catch (e) {
              if (c < a && (await s({ count: c, error: e })))
                return d({ error: e });
              i(e);
            }
          };
          o();
        });
      }
    },
    43159: (e, t, a) => {
      a.d(t, {
        HF: () => d,
        aj: () => o,
        gC: () => i,
        nM: () => s,
        nk: () => n,
        xU: () => c,
      });
      var r = a(28698);
      class n extends r.C {
        constructor() {
          super("Chain not configured."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ChainNotConfiguredError",
            });
        }
      }
      class s extends r.C {
        constructor() {
          super("Connector already connected."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorAlreadyConnectedError",
            });
        }
      }
      class i extends r.C {
        constructor() {
          super("Connector not connected."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorNotConnectedError",
            });
        }
      }
      r.C;
      class o extends r.C {
        constructor({ address: e, connector: t }) {
          super(`Account "${e}" not found for connector "${t.name}".`),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorAccountNotFoundError",
            });
        }
      }
      class c extends r.C {
        constructor({ connectionChainId: e, connectorChainId: t }) {
          super(
            `The current chain of the connector (id: ${t}) does not match the connection's chain (id: ${e}).`,
            {
              metaMessages: [
                `Current Chain ID:  ${t}`,
                `Expected Chain ID: ${e}`,
              ],
            }
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorChainMismatchError",
            });
        }
      }
      class d extends r.C {
        constructor({ connector: e }) {
          super(`Connector "${e.name}" unavailable while reconnecting.`, {
            details:
              "During the reconnection step, the only connector methods guaranteed to be available are: `id`, `name`, `type`, `uid`. All other methods are not guaranteed to be available until reconnection completes and connectors are fully restored. This error commonly occurs for connectors that asynchronously inject after reconnection has already started.",
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorUnavailableReconnectingError",
            });
        }
      }
    },
    43537: (e, t, a) => {
      a.d(t, { s: () => o });
      var r = a(24755),
        n = a(60587),
        s = a(55563),
        i = a(34561);
      function o(e, t) {
        let a = (0, r.sc)((0, n.q)(e, { strict: !1 }) ? (0, s.ZJ)(e) : e);
        return "bytes" === (t || "hex") ? a : (0, i.nj)(a);
      }
    },
    53473: (e, t, a) => {
      a.d(t, { o: () => u });
      var r = a(13933),
        n = a(4058),
        s = a(73168),
        i = a(34561);
      let o = new (a(20390).A)(8192);
      var c = a(37407),
        d = a(59350),
        l = a(95789);
      function u(
        {
          key: e,
          methods: t,
          name: a,
          request: u,
          retryCount: h = 3,
          retryDelay: f = 150,
          timeout: b,
          type: x,
        },
        m
      ) {
        return {
          config: {
            key: e,
            methods: t,
            name: a,
            request: u,
            retryCount: h,
            retryDelay: f,
            timeout: b,
            type: x,
          },
          request: (function (e, t = {}) {
            return async (a, l = {}) => {
              let {
                  dedupe: u = !1,
                  methods: h,
                  retryDelay: f = 150,
                  retryCount: b = 3,
                  uid: x,
                } = { ...t, ...l },
                { method: m } = a;
              if (
                h?.exclude?.includes(m) ||
                (h?.include && !h.include.includes(m))
              )
                throw new s.ab(Error("method not supported"), { method: m });
              let p = u ? (0, i.i3)(`${x}.${(0, d.A)(a)}`) : void 0;
              return (function (e, { enabled: t = !0, id: a }) {
                if (!t || !a) return e();
                if (o.get(a)) return o.get(a);
                let r = e().finally(() => o.delete(a));
                return o.set(a, r), r;
              })(
                () =>
                  (0, c.b)(
                    async () => {
                      try {
                        return await e(a);
                      } catch (e) {
                        switch (e.code) {
                          case s.XU.code:
                            throw new s.XU(e);
                          case s.CL.code:
                            throw new s.CL(e);
                          case s.Gi.code:
                            throw new s.Gi(e, { method: a.method });
                          case s.D5.code:
                            throw new s.D5(e);
                          case s.bq.code:
                            throw new s.bq(e);
                          case s.Di.code:
                            throw new s.Di(e);
                          case s.hA.code:
                            throw new s.hA(e);
                          case s.qZ.code:
                            throw new s.qZ(e);
                          case s.YW.code:
                            throw new s.YW(e);
                          case s.ab.code:
                            throw new s.ab(e, { method: a.method });
                          case s.s0.code:
                            throw new s.s0(e);
                          case s.xQ.code:
                            throw new s.xQ(e);
                          case s.vx.code:
                            throw new s.vx(e);
                          case s.sV.code:
                            throw new s.sV(e);
                          case s.Sf.code:
                            throw new s.Sf(e);
                          case s.RV.code:
                            throw new s.RV(e);
                          case s.xq.code:
                            throw new s.xq(e);
                          case s.ch.code:
                            throw new s.ch(e);
                          case s.L5.code:
                            throw new s.L5(e);
                          case s.WT.code:
                            throw new s.WT(e);
                          case s.hl.code:
                            throw new s.hl(e);
                          case s.cg.code:
                            throw new s.cg(e);
                          case s.uL.code:
                            throw new s.uL(e);
                          case s.G1.code:
                            throw new s.G1(e);
                          case s.jz.code:
                            throw new s.jz(e);
                          case 5e3:
                            throw new s.vx(e);
                          default:
                            if (e instanceof r.C) throw e;
                            throw new s.MI(e);
                        }
                      }
                    },
                    {
                      delay: ({ count: e, error: t }) => {
                        if (t && t instanceof n.Ci) {
                          let e = t?.headers?.get("Retry-After");
                          if (e?.match(/\d/)) return 1e3 * Number.parseInt(e);
                        }
                        return ~~(1 << e) * f;
                      },
                      retryCount: b,
                      shouldRetry: ({ error: e }) => {
                        var t;
                        return "code" in (t = e) && "number" == typeof t.code
                          ? -1 === t.code ||
                              t.code === s.s0.code ||
                              t.code === s.bq.code
                          : !(t instanceof n.Ci) ||
                              !t.status ||
                              403 === t.status ||
                              408 === t.status ||
                              413 === t.status ||
                              429 === t.status ||
                              500 === t.status ||
                              502 === t.status ||
                              503 === t.status ||
                              504 === t.status ||
                              !1;
                      },
                    }
                  ),
                { enabled: u, id: p }
              );
            };
          })(u, { methods: t, retryCount: h, retryDelay: f, uid: (0, l.L)() }),
          value: m,
        };
      }
    },
    55168: (e, t, a) => {
      a.d(t, { C: () => c });
      var r = a(40290),
        n = a(55563),
        s = a(34561),
        i = a(88210),
        o = a(80329);
      function c(e) {
        let { chainId: t, nonce: a, to: c } = e,
          d = e.contractAddress ?? e.address,
          l = (0, o.S)(
            (0, r.aP)([
              "0x05",
              (0, i.EQ)([t ? (0, s.cK)(t) : "0x", d, a ? (0, s.cK)(a) : "0x"]),
            ])
          );
        return "bytes" === c ? (0, n.aT)(l) : l;
      }
    },
    60186: (e, t, a) => {
      a.d(t, { g: () => i });
      var r = a(86186),
        n = a(34561),
        s = a(61936);
      async function i(
        e,
        {
          blockHash: t,
          blockNumber: a,
          blockTag: o = e.experimental_blockTag ?? "latest",
          includeTransactions: c,
        } = {}
      ) {
        let d = c ?? !1,
          l = void 0 !== a ? (0, n.cK)(a) : void 0,
          u = null;
        if (
          !(u = t
            ? await e.request(
                { method: "eth_getBlockByHash", params: [t, d] },
                { dedupe: !0 }
              )
            : await e.request(
                { method: "eth_getBlockByNumber", params: [l || o, d] },
                { dedupe: !!l }
              ))
        )
          throw new r.l({ blockHash: t, blockNumber: a });
        return (e.chain?.formatters?.block?.format || s.$)(u);
      }
    },
    60655: (e, t, a) => {
      a.d(t, { p: () => i });
      var r = a(88737),
        n = a(50879),
        s = a(61829);
      function i(e, { docsPath: t, ...a }) {
        let i = (() => {
          let t = (0, s.l)(e, a);
          return t instanceof r.RM ? e : t;
        })();
        return new n.$s(i, { docsPath: t, ...a });
      }
    },
    61936: (e, t, a) => {
      a.d(t, { $: () => s, R: () => i });
      var r = a(50707),
        n = a(15885);
      function s(e) {
        let t = (e.transactions ?? []).map((e) =>
          "string" == typeof e ? e : (0, n.uP)(e)
        );
        return {
          ...e,
          baseFeePerGas: e.baseFeePerGas ? BigInt(e.baseFeePerGas) : null,
          blobGasUsed: e.blobGasUsed ? BigInt(e.blobGasUsed) : void 0,
          difficulty: e.difficulty ? BigInt(e.difficulty) : void 0,
          excessBlobGas: e.excessBlobGas ? BigInt(e.excessBlobGas) : void 0,
          gasLimit: e.gasLimit ? BigInt(e.gasLimit) : void 0,
          gasUsed: e.gasUsed ? BigInt(e.gasUsed) : void 0,
          hash: e.hash ? e.hash : null,
          logsBloom: e.logsBloom ? e.logsBloom : null,
          nonce: e.nonce ? e.nonce : null,
          number: e.number ? BigInt(e.number) : null,
          size: e.size ? BigInt(e.size) : void 0,
          timestamp: e.timestamp ? BigInt(e.timestamp) : void 0,
          transactions: t,
          totalDifficulty: e.totalDifficulty ? BigInt(e.totalDifficulty) : null,
        };
      }
      let i = (0, r.q)("block", s);
    },
    64664: (e, t, a) => {
      a.d(t, { T: () => n, Z: () => s });
      var r = a(13933);
      class n extends r.C {
        constructor({ docsPath: e } = {}) {
          super(
            "Could not find an Account to execute with this Action.\nPlease provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client.",
            { docsPath: e, docsSlug: "account", name: "AccountNotFoundError" }
          );
        }
      }
      class s extends r.C {
        constructor({ docsPath: e, metaMessages: t, type: a }) {
          super(`Account type "${a}" is not supported.`, {
            docsPath: e,
            metaMessages: t,
            name: "AccountTypeNotSupportedError",
          });
        }
      }
    },
    66576: (e, t, a) => {
      a.d(t, { E: () => d });
      var r = a(97152),
        n = a(64664),
        s = a(30931),
        i = a(93527),
        o = a(72757),
        c = a(37219);
      async function d(e, t) {
        let {
          abi: a,
          account: d = e.account,
          address: l,
          args: u,
          dataSuffix: h,
          functionName: f,
          ...b
        } = t;
        if (void 0 === d)
          throw new n.T({ docsPath: "/docs/contract/writeContract" });
        let x = d ? (0, r.J)(d) : null,
          m = (0, s.p)({ abi: a, args: u, functionName: f });
        try {
          return await (0, o.T)(
            e,
            c.v,
            "sendTransaction"
          )({
            data: `${m}${h ? h.replace("0x", "") : ""}`,
            to: l,
            account: x,
            ...b,
          });
        } catch (e) {
          throw (0, i.j)(e, {
            abi: a,
            address: l,
            args: u,
            docsPath: "/docs/contract/writeContract",
            functionName: f,
            sender: x?.address,
          });
        }
      }
    },
    67845: (e, t, a) => {
      a.d(t, { d: () => s });
      var r = a(34561),
        n = a(43537);
      function s(e) {
        let { commitments: t, version: a } = e,
          s = e.to ?? ("string" == typeof t[0] ? "hex" : "bytes"),
          i = [];
        for (let e of t)
          i.push(
            (function (e) {
              let { commitment: t, version: a = 1 } = e,
                s = e.to ?? ("string" == typeof t ? "hex" : "bytes"),
                i = (0, n.s)(t, "bytes");
              return i.set([a], 0), "bytes" === s ? i : (0, r.My)(i);
            })({ commitment: e, to: s, version: a })
          );
        return i;
      }
    },
    72707: (e, t, a) => {
      a.d(t, { L: () => r });
      async function r(e, { serializedTransaction: t }) {
        return e.request(
          { method: "eth_sendRawTransaction", params: [t] },
          { retryCount: 0 }
        );
      }
    },
    78140: (e, t, a) => {
      a.d(t, { u: () => r });
      async function r(e) {
        return new Promise((t) => setTimeout(t, e));
      }
    },
    86186: (e, t, a) => {
      a.d(t, { l: () => n });
      var r = a(13933);
      class n extends r.C {
        constructor({ blockHash: e, blockNumber: t }) {
          let a = "Block";
          e && (a = `Block at hash "${e}"`),
            t && (a = `Block at number "${t}"`),
            super(`${a} could not be found.`, { name: "BlockNotFoundError" });
        }
      }
    },
    88210: (e, t, a) => {
      a.d(t, { EQ: () => o });
      var r = a(13933),
        n = a(82427),
        s = a(55563),
        i = a(34561);
      function o(e, t = "hex") {
        let a = (function e(t) {
            return Array.isArray(t)
              ? (function (e) {
                  let t = e.reduce((e, t) => e + t.length, 0),
                    a = c(t);
                  return {
                    length: t <= 55 ? 1 + t : 1 + a + t,
                    encode(r) {
                      for (let { encode: n } of (t <= 55
                        ? r.pushByte(192 + t)
                        : (r.pushByte(247 + a),
                          1 === a
                            ? r.pushUint8(t)
                            : 2 === a
                            ? r.pushUint16(t)
                            : 3 === a
                            ? r.pushUint24(t)
                            : r.pushUint32(t)),
                      e))
                        n(r);
                    },
                  };
                })(t.map((t) => e(t)))
              : (function (e) {
                  let t = "string" == typeof e ? (0, s.aT)(e) : e,
                    a = c(t.length);
                  return {
                    length:
                      1 === t.length && t[0] < 128
                        ? 1
                        : t.length <= 55
                        ? 1 + t.length
                        : 1 + a + t.length,
                    encode(e) {
                      (1 === t.length && t[0] < 128) ||
                        (t.length <= 55
                          ? e.pushByte(128 + t.length)
                          : (e.pushByte(183 + a),
                            1 === a
                              ? e.pushUint8(t.length)
                              : 2 === a
                              ? e.pushUint16(t.length)
                              : 3 === a
                              ? e.pushUint24(t.length)
                              : e.pushUint32(t.length))),
                        e.pushBytes(t);
                    },
                  };
                })(t);
          })(e),
          r = (0, n.l)(new Uint8Array(a.length));
        return (a.encode(r), "hex" === t) ? (0, i.My)(r.bytes) : r.bytes;
      }
      function c(e) {
        if (e < 256) return 1;
        if (e < 65536) return 2;
        if (e < 0x1000000) return 3;
        if (e < 0x100000000) return 4;
        throw new r.C("Length is too large.");
      }
    },
    88423: (e, t, a) => {
      a.d(t, { x: () => u });
      var r = a(77608),
        n = a(80329),
        s = a(60587),
        i = a(16871),
        o = a(11914),
        c = a(34561);
      async function d({ hash: e, signature: t }) {
        let r = (0, s.q)(e) ? e : (0, c.nj)(e),
          { secp256k1: n } = await a.e(7139).then(a.bind(a, 89520)),
          d = (() => {
            if ("object" == typeof t && "r" in t && "s" in t) {
              let { r: e, s: a, v: r, yParity: s } = t,
                i = l(Number(s ?? r));
              return new n.Signature((0, o.uU)(e), (0, o.uU)(a)).addRecoveryBit(
                i
              );
            }
            let e = (0, s.q)(t) ? t : (0, c.nj)(t);
            if (65 !== (0, i.E)(e)) throw Error("invalid signature length");
            let a = l((0, o.ME)(`0x${e.slice(130)}`));
            return n.Signature.fromCompact(e.substring(2, 130)).addRecoveryBit(
              a
            );
          })()
            .recoverPublicKey(r.substring(2))
            .toHex(!1);
        return `0x${d}`;
      }
      function l(e) {
        if (0 === e || 1 === e) return e;
        if (27 === e) return 0;
        if (28 === e) return 1;
        throw Error("Invalid yParityOrV value");
      }
      async function u({ hash: e, signature: t }) {
        var a = await d({ hash: e, signature: t });
        let s = (0, n.S)(`0x${a.substring(4)}`).substring(26);
        return (0, r.o)(`0x${s}`);
      }
    },
    90656: (e, t, a) => {
      a.d(t, { L: () => n });
      var r = a(50879);
      function n(e) {
        if (e.type) return e.type;
        if (void 0 !== e.authorizationList) return "eip7702";
        if (
          void 0 !== e.blobs ||
          void 0 !== e.blobVersionedHashes ||
          void 0 !== e.maxFeePerBlobGas ||
          void 0 !== e.sidecars
        )
          return "eip4844";
        if (void 0 !== e.maxFeePerGas || void 0 !== e.maxPriorityFeePerGas)
          return "eip1559";
        if (void 0 !== e.gasPrice)
          return void 0 !== e.accessList ? "eip2930" : "legacy";
        throw new r.Vg({ transaction: e });
      }
    },
    95089: (e, t, a) => {
      a.d(t, { U: () => s });
      var r = a(97152),
        n = a(95789);
      function s(e) {
        let {
            batch: t,
            chain: a,
            ccipRead: s,
            key: i = "base",
            name: o = "Base Client",
            type: c = "base",
          } = e,
          d =
            e.experimental_blockTag ??
            ("number" == typeof a?.experimental_preconfirmationTime
              ? "pending"
              : void 0),
          l = Math.min(
            Math.max(Math.floor((a?.blockTime ?? 12e3) / 2), 500),
            4e3
          ),
          u = e.pollingInterval ?? l,
          h = e.cacheTime ?? u,
          f = e.account ? (0, r.J)(e.account) : void 0,
          {
            config: b,
            request: x,
            value: m,
          } = e.transport({ chain: a, pollingInterval: u }),
          p = {
            account: f,
            batch: t,
            cacheTime: h,
            ccipRead: s,
            chain: a,
            key: i,
            name: o,
            pollingInterval: u,
            request: x,
            transport: { ...b, ...m },
            type: c,
            uid: (0, n.L)(),
            ...(d ? { experimental_blockTag: d } : {}),
          };
        return Object.assign(p, {
          extend: (function e(t) {
            return (a) => {
              let r = a(t);
              for (let e in p) delete r[e];
              let n = { ...t, ...r };
              return Object.assign(n, { extend: e(n) });
            };
          })(p),
        });
      }
    },
    95789: (e, t, a) => {
      let r;
      a.d(t, { L: () => s });
      let n = 256;
      function s(e = 11) {
        if (!r || n + e > 512) {
          (r = ""), (n = 0);
          for (let e = 0; e < 256; e++)
            r += ((256 + 256 * Math.random()) | 0).toString(16).substring(1);
        }
        return r.substring(n, n++ + e);
      }
    },
    98292: (e, t, a) => {
      a.d(t, { O: () => d, _: () => c });
      var r = a(32915),
        n = a(72757),
        s = a(5935),
        i = a(60186),
        o = a(32395);
      async function c(e, t) {
        return d(e, t);
      }
      async function d(e, t) {
        let {
            block: a,
            chain: c = e.chain,
            request: d,
            type: l = "eip1559",
          } = t || {},
          u = await (async () =>
            "function" == typeof c?.fees?.baseFeeMultiplier
              ? c.fees.baseFeeMultiplier({ block: a, client: e, request: d })
              : c?.fees?.baseFeeMultiplier ?? 1.2)();
        if (u < 1) throw new r.sM();
        let h = u.toString().split(".")[1]?.length ?? 0,
          f = 10 ** h,
          b = (e) => (e * BigInt(Math.ceil(u * f))) / BigInt(f),
          x = a || (await (0, n.T)(e, i.g, "getBlock")({}));
        if ("function" == typeof c?.fees?.estimateFeesPerGas) {
          let t = await c.fees.estimateFeesPerGas({
            block: a,
            client: e,
            multiply: b,
            request: d,
            type: l,
          });
          if (null !== t) return t;
        }
        if ("eip1559" === l) {
          if ("bigint" != typeof x.baseFeePerGas) throw new r.pw();
          let t =
              "bigint" == typeof d?.maxPriorityFeePerGas
                ? d.maxPriorityFeePerGas
                : await (0, s.N)(e, { block: x, chain: c, request: d }),
            a = b(x.baseFeePerGas);
          return {
            maxFeePerGas: d?.maxFeePerGas ?? a + t,
            maxPriorityFeePerGas: t,
          };
        }
        return {
          gasPrice: d?.gasPrice ?? b(await (0, n.T)(e, o.L, "getGasPrice")({})),
        };
      }
    },
  },
]);
