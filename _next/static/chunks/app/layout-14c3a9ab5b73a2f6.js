(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7177],
  {
    41290: () => {},
    73776: () => {},
    79368: () => {},
    87672: (e, t, s) => {
      Promise.resolve().then(s.t.bind(s, 41290, 23)),
        Promise.resolve().then(s.bind(s, 93722)),
        Promise.resolve().then(s.bind(s, 68955)),
        Promise.resolve().then(s.bind(s, 48854)),
        Promise.resolve().then(s.bind(s, 74848)),
        Promise.resolve().then(s.t.bind(s, 41402, 23)),
        Promise.resolve().then(s.t.bind(s, 20369, 23)),
        Promise.resolve().then(s.t.bind(s, 43482, 23));
    },
    93722: (e, t, s) => {
      "use strict";
      s.d(t, { default: () => v });
      var n = s(95155),
        a = s(42145),
        r = s(18464),
        i = s(57842),
        o = s(74852),
        l = s(99776),
        c = s(82050),
        p = s(45667),
        d = s(79747),
        m = s(81945),
        b = s(7507),
        h = s(65465),
        x = s(91053);
      let y = [
          {
            blockExplorerUrls: ["https://testnet-explorer.riselabs.xyz"],
            chainId: 0xaa39db,
            chainName: "RISE Testnet",
            iconUrls: [
              "https://pbs.twimg.com/profile_images/1909279867226779648/4qC_yL2-_400x400.jpg",
            ],
            name: "RISE Testnet",
            nativeCurrency: {
              decimals: 18,
              name: "Ether",
              symbol: "ETH",
              iconUrl: "https://app.dynamic.xyz/assets/networks/eth.svg",
            },
            networkId: 0xaa39db,
            rpcUrls: ["https://testnet.riselabs.xyz/"],
            vanityName: "RISE Testnet",
          },
          {
            blockExplorerUrls: ["https://shannon-explorer.somnia.network"],
            chainId: 50312,
            chainName: "Somnia Testnet",
            iconUrls: [
              "https://pbs.twimg.com/profile_images/1896736794810458112/9tsFttK2_400x400.jpg",
            ],
            name: "Somnia Testnet",
            nativeCurrency: {
              name: "STT",
              symbol: "STT",
              decimals: 18,
              iconUrl:
                "https://pbs.twimg.com/profile_images/1896736794810458112/9tsFttK2_400x400.jpg",
            },
            networkId: 50312,
            rpcUrls: [
              "https://enterprise.onerpc.com/somnia_testnet?apikey=e97af24c8759a6cad0acd837d853aac43bb0903dcdab411d08b77aaf5c4c38a7",
            ],
            vanityName: "Somnia Testnet",
          },
        ],
        k = (0, x.x)({
          id: 50312,
          name: "Somnia Testnet",
          nativeCurrency: { name: "STT", symbol: "STT", decimals: 18 },
          rpcUrls: { default: { http: ["https://dream-rpc.somnia.network"] } },
          blockExplorers: {
            default: {
              name: "Somnia Testnet Explorer",
              url: "https://somnia-testnet.socialscan.io",
              apiUrl: "https://shannon-explorer.somnia.network/api",
            },
          },
          contracts: {
            multicall3: {
              address: "0x841b8199E6d3Db3C6f264f6C2bd8848b3cA64223",
              blockCreated: 0x4402b3b,
            },
          },
          testnet: !0,
        });
      (0, x.x)({
        caipNetworkId: "eip155:11155931",
        chainNamespace: "eip155",
        id: 0xaa39db,
        name: "RISE Testnet",
        nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
        rpcUrls: {
          public: { http: ["https://testnet.riselabs.xyz/"] },
          default: { http: ["https://testnet.riselabs.xyz/"] },
        },
        blockExplorers: {
          etherscan: {
            name: "RiseSepolia Scan",
            url: "https://testnet-explorer.riselabs.xyz",
          },
          default: {
            name: "RiseSepolia Scan",
            url: "https://testnet-explorer.riselabs.xyz",
          },
        },
        testnet: !0,
        contracts: {
          multicall3: {
            address: "0x33f6552F37772e42A31d03233812d2dC6afd2f97",
            blockCreated: 457931,
          },
        },
      }),
        (0, x.x)({
          caipNetworkId: "eip155:1514",
          chainNamespace: "eip155",
          id: 1514,
          name: "Story",
          nativeCurrency: { name: "IP", symbol: "IP", decimals: 18 },
          rpcUrls: {
            public: { http: ["https://mainnet.storyrpc.io/"] },
            default: { http: ["https://mainnet.storyrpc.io/"] },
          },
          blockExplorers: {
            etherscan: {
              name: "Oklink Story Scan",
              url: "https://oklink.com/story",
            },
            default: {
              name: "Oklink Story Scan",
              url: "https://oklink.com/story",
            },
          },
          testnet: !1,
          contracts: {
            multicall3: {
              address: "0x959245ea66ac26caf38b8eb9d48418c6b7aa621d",
              blockCreated: 877456,
            },
          },
        });
      let u = (0, b.Z)({
          chains: [p.B, k, d.F, m.B],
          multiInjectedProviderDiscovery: !1,
          transports: {
            [p.B.id]: (0, c.L)(),
            [k.id]: (0, c.L)(),
            [d.F.id]: (0, c.L)(),
            [m.B.id]: (0, c.L)(),
          },
        }),
        f = new o.E();
      function v(e) {
        let { children: t } = e;
        return (0, n.jsx)(r.y0, {
          settings: {
            environmentId: "b5cf2c59-2ef6-4689-9a98-5b239d1149f4",
            appLogoUrl: "/logo.svg",
            walletConnectors: [a.b3],
            overrides: { evmNetworks: (e) => (0, r.qI)(y, e) },
          },
          children: (0, n.jsx)(h.x, {
            config: u,
            children: (0, n.jsx)(l.Ht, {
              client: f,
              children: (0, n.jsx)(i.o, { children: t }),
            }),
          }),
        });
      }
    },
  },
  (e) => {
    e.O(
      0,
      [
        9063, 1191, 8240, 320, 1577, 7747, 8187, 4723, 7139, 9241, 8441, 7258,
        7358,
      ],
      () => e((e.s = 87672))
    ),
      (_N_E = e.O());
  },
]);
