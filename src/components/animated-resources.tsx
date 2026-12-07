import * as C from "react";
import * as w from "react/jsx-runtime";
import type { ComponentType } from "react";
import {
  ArrowRight as g,
  AtSign as _,
  Copy as ee,
  Download as te,
  FilePenLine as ne,
  Link2 as y,
  ListChecks as re,
  MousePointerClick as x,
  Play as ae,
  Plus as oe,
  Send as se,
  ShoppingBag as ce,
  ChevronRight as l,
  Users as u,
  Check as c,
  Zap as S,
} from "lucide-react";
import { Button as m } from "@/components/ui/button";
import { cn as d } from "@/lib/utils";
import W from "@/assets/vsl-airfryer-2.png";
import Tn from "@/assets/vsl-watch.png";
import En from "@/assets/vsl-sneaker.png";
import fe from "@/assets/vsl-headphone.png";
import U from "@/assets/lojas/shopee.png";
const G = `"/></svg>`,
  Dn = {
    title: `Facebook`,
    slug: `facebook`,
    get svg() {
      return (
        `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Facebook</title><path d="` +
        this.path +
        G
      );
    },
    path: `M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z`,
    source: `https://about.meta.com/brand/resources/facebook/logo`,
    hex: `0866FF`,
    guidelines: `https://about.meta.com/brand/resources/facebook/logo`,
  },
  On = {
    title: `Instagram`,
    slug: `instagram`,
    get svg() {
      return (
        `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Instagram</title><path d="` +
        this.path +
        G
      );
    },
    path: `M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077`,
    source: `https://about.meta.com/brand/resources/instagram`,
    hex: `FF0069`,
    guidelines: `https://about.meta.com/brand/resources/instagram`,
  },
  kn = {
    title: `Pinterest`,
    slug: `pinterest`,
    get svg() {
      return (
        `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Pinterest</title><path d="` +
        this.path +
        G
      );
    },
    path: `M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z`,
    source: `https://business.pinterest.com/en/brand-guidelines`,
    hex: `BD081C`,
    guidelines: `https://business.pinterest.com/en/brand-guidelines`,
  },
  An = {
    title: `TikTok`,
    slug: `tiktok`,
    get svg() {
      return (
        `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>TikTok</title><path d="` +
        this.path +
        G
      );
    },
    path: `M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z`,
    source: `https://tiktok.com`,
    hex: `000000`,
  };
function Nn({ icon: e }: { icon: { title: string; slug: string; path: string } }) {
  return (0, w.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    className: d(`h-5 w-5`, `brand-${e.slug}`),
    role: `img`,
    "aria-label": e.title,
    fill: `currentColor`,
    children: (0, w.jsx)(`path`, { d: e.path }),
  });
}
function Pn(e: number, t: number) {
  let [n, r] = (0, C.useState)(0);
  return (
    (0, C.useEffect)(() => {
      if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
      const n = setInterval(() => r((t) => (t + 1) % e), t);
      return () => clearInterval(n);
    }, [e, t]),
    n
  );
}
var K = [
  { img: W, label: `Air Fryer 4L` },
  { img: fe, label: `Headphone Bluetooth` },
  { img: Tn, label: `Smartwatch` },
  { img: En, label: `Tênis esportivo` },
];
function Fn() {
  let e = Pn(K.length, 2500);
  return (0, w.jsx)(`div`, {
    className: `flex h-full items-end justify-center overflow-hidden rounded-2xl bg-rec-mint px-6 pt-4`,
    children: (0, w.jsxs)(`div`, {
      className: `h-[150px] w-[170px] rounded-t-[22px] border-[5px] border-b-0 border-rec-ink bg-rec-status p-2.5`,
      children: [
        (0, w.jsx)(`div`, {
          className: `flex gap-1`,
          children: K.map((t, n) =>
            (0, w.jsx)(
              `span`,
              {
                className: `h-0.5 flex-1 overflow-hidden rounded bg-rec-card/40`,
                children: (0, w.jsx)(
                  `span`,
                  {
                    className: d(
                      `block h-full bg-rec-card`,
                      n < e ? `w-full` : n === e ? `status-fill` : `w-0`,
                    ),
                  },
                  n === e ? `a${e}` : `s`,
                ),
              },
              n,
            ),
          ),
        }),
        (0, w.jsxs)(`p`, {
          className: `mt-2 flex items-center gap-1 text-[11px] font-semibold text-rec-card`,
          children: [(0, w.jsx)(Z, { className: `h-3.5 w-3.5` }), K[e]?.label],
        }),
        (0, w.jsx)(
          `img`,
          {
            src: K[e]?.img,
            alt: ``,
            width: `90`,
            height: `90`,
            loading: `lazy`,
            className: `status-in mx-auto mt-1 h-[90px] w-[90px] object-contain`,
          },
          e,
        ),
      ],
    }),
  });
}
function In() {
  let e = Pn(3, 3e3),
    t = [
      {
        title: `📡 CAIU NO RADAR!`,
        product: `Headphone Bluetooth`,
        img: fe,
        slug: `fone`,
        detail: `Som sem fios para curtir suas músicas.`,
        cta: `🛒 Confira a oferta:`,
      },
      {
        title: `🔥 PROMOÇÃO DO DIA`,
        product: `Air Fryer 4L`,
        img: W,
        slug: `airfryer`,
        detail: `Mais praticidade para suas receitas.`,
        cta: `👉 Veja os detalhes:`,
      },
      {
        title: `💎 ACHADINHO ESPECIAL`,
        product: `Tênis esportivo`,
        img: En,
        slug: `tenis`,
        detail: `Conforto para acompanhar sua rotina.`,
        cta: `🔗 Aproveite o achadinho:`,
      },
    ],
    n = t[e] ?? t[0];
  return (0, w.jsxs)(`div`, {
    className: `flex h-full min-h-[220px] flex-col gap-2 rounded-2xl border border-rec-rose-border bg-rec-rose p-2.5`,
    "data-templates-demo": e,
    children: [
      (0, w.jsxs)(`div`, {
        className: `flex items-center justify-between gap-2`,
        children: [
          (0, w.jsxs)(`span`, {
            className: `flex items-center gap-1.5 text-[10px] font-semibold text-rec-ink`,
            children: [
              (0, w.jsx)(`span`, {
                className: `flex h-3.5 w-6 items-center justify-end rounded-full bg-rec-pink p-0.5`,
                children: (0, w.jsx)(`span`, {
                  className: `h-2.5 w-2.5 rounded-full bg-rec-card`,
                }),
              }),
              `Rotação ativa`,
            ],
          }),
          (0, w.jsxs)(`span`, {
            className: `text-[9px] text-rec-desc`,
            children: [`Mensagem `, e + 1, ` de 3`],
          }),
        ],
      }),
      (0, w.jsx)(`div`, {
        className: `flex flex-1 flex-col justify-center rounded-lg bg-rec-chat p-2`,
        children: (0, w.jsxs)(
          `div`,
          {
            className: `status-in ml-auto w-[96%] rounded-lg rounded-tr-none bg-rec-wa p-2`,
            children: [
              (0, w.jsx)(`p`, {
                className: `text-[11px] font-extrabold leading-tight text-rec-ink`,
                children: n?.title,
              }),
              (0, w.jsxs)(`div`, {
                className: `mt-1.5 flex items-center gap-2 rounded-md bg-rec-card p-1.5`,
                children: [
                  (0, w.jsx)(`img`, {
                    src: n?.img,
                    alt: ``,
                    width: `48`,
                    height: `48`,
                    loading: `lazy`,
                    className: `h-12 w-12 shrink-0 rounded bg-rec-panel object-contain`,
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                      (0, w.jsx)(`p`, {
                        className: `text-[11px] font-bold text-rec-ink`,
                        children: n?.product,
                      }),
                      (0, w.jsx)(`p`, {
                        className: `mt-0.5 text-[10px] leading-tight text-rec-desc`,
                        children: n?.detail,
                      }),
                    ],
                  }),
                ],
              }),
              (0, w.jsx)(`p`, {
                className: `mt-1.5 text-[10px] leading-tight text-rec-ink`,
                children: n?.cta,
              }),
              (0, w.jsxs)(`p`, {
                className: `break-all text-[9px] text-rec-blue-ink underline`,
                children: [`app.vupia.com.br/s/`, n?.slug],
              }),
              (0, w.jsxs)(`p`, {
                className: `mt-1 flex items-center justify-end gap-1 text-[9px] text-rec-desc`,
                children: [
                  `09:12 `,
                  (0, w.jsxs)(`span`, {
                    className: `flex -space-x-1.5 text-rec-blue-ink`,
                    children: [
                      (0, w.jsx)(c, { className: `h-3 w-3` }),
                      (0, w.jsx)(c, { className: `h-3 w-3` }),
                    ],
                  }),
                ],
              }),
            ],
          },
          e,
        ),
      }),
      (0, w.jsx)(`div`, {
        className: `grid grid-cols-3 gap-1.5`,
        children: [0, 1, 2].map((t) =>
          (0, w.jsx)(
            `div`,
            {
              className: d(
                `rounded-md border px-1.5 py-1.5 transition-colors duration-500 motion-reduce:transition-none`,
                t === e ? `border-rec-pink bg-rec-pink-soft` : `border-rec-border bg-rec-card`,
              ),
              children: (0, w.jsxs)(`p`, {
                className: `flex items-center justify-between gap-1 whitespace-nowrap text-[10px] font-bold text-rec-ink`,
                children: [
                  `Modelo `,
                  t + 1,
                  t === e
                    ? (0, w.jsx)(`span`, {
                        className: `grid h-3.5 w-3.5 place-items-center rounded-full bg-rec-pink`,
                        children: (0, w.jsx)(c, {
                          className: `h-2.5 w-2.5 text-rec-card`,
                          strokeWidth: 3,
                        }),
                      })
                    : (0, w.jsx)(`span`, {
                        className: `h-3.5 w-3.5 rounded-full border border-rec-desc`,
                      }),
                ],
              }),
            },
            t,
          ),
        ),
      }),
    ],
  });
}
function Ln(e: number, t: number) {
  let [n, r] = (0, C.useState)(0);
  return (
    (0, C.useEffect)(() => {
      if (window.matchMedia(`(prefers-reduced-motion: reduce)`).matches) {
        r(e - 1);
        return;
      }
      const n = setInterval(() => r((e) => e + 1), t);
      return () => clearInterval(n);
    }, [e, t]),
    n
  );
}
var Rn = `https://shopee.com.br/Air-Fryer-4L-Analogica-1500W-i.1829403.21003948571`,
  zn = `https://s.shopee.com.br/8kQ2mZ?af_id=1829403`,
  q = 18,
  Bn = 23;
function Vn() {
  let e = Ln(Bn, 95) % Bn,
    t = e < q,
    n = e === q,
    r = !t && !n,
    i = Rn.slice(0, Math.max(4, Math.round((e / q) * 72))),
    a = zn.indexOf(`af_id`),
    o = zn.slice(0, a).replace(`https://`, ``),
    s = zn.slice(a);
  return (0, w.jsxs)(`div`, {
    className: `flex h-full flex-col justify-between gap-1 rounded-2xl bg-rec-blue p-2.5`,
    children: [
      (0, w.jsxs)(`div`, {
        children: [
          (0, w.jsxs)(`p`, {
            className: `flex items-center gap-1.5 text-[11px] font-semibold text-rec-ink`,
            children: [
              (0, w.jsx)(`img`, {
                src: U,
                alt: ``,
                width: `12`,
                height: `12`,
                loading: `lazy`,
                className: `h-3 w-3 object-contain`,
              }),
              `Link do produto`,
            ],
          }),
          (0, w.jsx)(`div`, {
            className: `mt-1 h-[42px] overflow-hidden rounded-lg border border-rec-border bg-rec-card px-2 py-1.5`,
            children: (0, w.jsxs)(`p`, {
              className: `break-all font-mono text-[10px] leading-[1.4] text-rec-desc`,
              children: [
                i,
                t &&
                  (0, w.jsx)(`span`, {
                    className: `ml-0.5 inline-block h-[10px] w-[1.5px] animate-pulse bg-rec-pink align-middle`,
                  }),
              ],
            }),
          }),
        ],
      }),
      (0, w.jsxs)(`p`, {
        className: d(
          `flex items-center justify-center gap-1 text-[10px] font-semibold transition-colors`,
          n ? `text-rec-pink` : `text-rec-blue-ink`,
        ),
        children: [
          (0, w.jsx)(g, {
            className: d(`h-3.5 w-3.5 rotate-90`, n && `animate-bounce`),
          }),
          n ? `Convertendo…` : r ? `Convertido` : `Cole o link`,
        ],
      }),
      (0, w.jsxs)(`div`, {
        children: [
          (0, w.jsx)(`p`, {
            className: `text-[11px] font-semibold text-rec-ink`,
            children: `Link de afiliado`,
          }),
          (0, w.jsxs)(`div`, {
            className: d(
              `mt-1 flex items-center gap-1.5 rounded-lg border bg-rec-card px-2 py-1.5 transition-all duration-300`,
              r ? `border-rec-pink` : `border-rec-border opacity-60`,
            ),
            children: [
              (0, w.jsx)(y, {
                className: d(`h-3.5 w-3.5 shrink-0`, r ? `text-rec-pink` : `text-rec-desc`),
              }),
              (0, w.jsx)(`span`, {
                className: `min-w-0 flex-1 truncate font-mono text-[9px] text-rec-desc`,
                children: r ? o : `s.shopee.com.br/…`,
              }),
              (0, w.jsx)(`span`, {
                className: d(
                  `shrink-0 rounded px-1 font-mono text-[9px] font-bold transition-colors`,
                  r ? `bg-rec-pink-soft text-rec-pink` : `bg-rec-slate text-rec-desc`,
                ),
                children: r ? s : `?af_id=…`,
              }),
              (0, w.jsx)(ee, {
                className: d(`h-3.5 w-3.5 shrink-0`, r ? `text-rec-pink` : `text-rec-desc`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Hn = `https://s.shopee.com.br/8kQ2mZ?af_id=1829403&utm_source=affiliate&utm_medium=cps&mp=1`,
  Un = [`9fK2Ld`, `7pQ8mZ`, `3xR5vB`],
  Wn = 20,
  Gn = 25;
function Kn() {
  let e = Ln(Gn, 90),
    t = e % Gn,
    n = Math.floor(e / Gn) % Un.length,
    r = t < Wn,
    i = t === Wn,
    a = !r && !i,
    o = Hn.slice(0, Math.max(4, Math.round((t / Wn) * 85))),
    s = 1284 + Math.floor(e / 8),
    c = Math.floor(e / 7),
    l = Array.from({ length: 11 }, (e, t) => ((c + t * 3) % 5) + 1);
  return (0, w.jsxs)(`div`, {
    className: `flex h-full flex-col justify-between gap-1 rounded-2xl border border-rec-teal-border bg-rec-teal p-2.5`,
    children: [
      (0, w.jsxs)(`div`, {
        children: [
          (0, w.jsxs)(`p`, {
            className: `flex items-center gap-1.5 text-[11px] font-semibold text-rec-ink`,
            children: [
              (0, w.jsx)(`img`, {
                src: U,
                alt: ``,
                width: `12`,
                height: `12`,
                loading: `lazy`,
                className: `h-3 w-3 object-contain`,
              }),
              `Link de afiliado`,
            ],
          }),
          (0, w.jsx)(`div`, {
            className: `mt-1 h-[42px] overflow-hidden rounded-lg border border-rec-border bg-rec-card px-2 py-1.5`,
            children: (0, w.jsxs)(`p`, {
              className: `break-all font-mono text-[10px] leading-[1.4] text-rec-desc`,
              children: [
                o,
                r &&
                  (0, w.jsx)(`span`, {
                    className: `ml-0.5 inline-block h-[10px] w-[1.5px] animate-pulse bg-rec-pink align-middle`,
                  }),
              ],
            }),
          }),
        ],
      }),
      (0, w.jsxs)(`p`, {
        className: d(
          `flex items-center justify-center gap-1 text-[10px] font-semibold transition-colors`,
          i ? `text-rec-pink` : `text-rec-teal-ink`,
        ),
        children: [
          (0, w.jsx)(g, {
            className: d(`h-3.5 w-3.5 rotate-90`, i && `animate-bounce`),
          }),
          i ? `Encurtando…` : a ? `Encurtado` : `Cole o link`,
        ],
      }),
      (0, w.jsxs)(`div`, {
        className: d(
          `flex items-center gap-2 rounded-lg border bg-rec-card px-2.5 py-1.5 transition-all duration-300`,
          a ? `border-rec-pink bg-rec-pink-soft` : `border-rec-border opacity-60`,
        ),
        children: [
          (0, w.jsx)(y, {
            className: d(`h-4 w-4 shrink-0`, a ? `text-rec-pink` : `text-rec-desc`),
          }),
          (0, w.jsx)(`span`, {
            className: `truncate font-mono text-[12px] font-bold text-rec-ink`,
            children: a ? `app.vupia.com.br/${Un[n]}` : `app.vupia.com.br/…`,
          }),
          (0, w.jsx)(ee, {
            className: d(`ml-auto h-3.5 w-3.5 shrink-0`, a ? `text-rec-pink` : `text-rec-desc`),
          }),
        ],
      }),
      (0, w.jsxs)(`div`, {
        className: `rounded-lg border border-rec-teal-border bg-rec-card px-2.5 py-1`,
        children: [
          (0, w.jsxs)(`div`, {
            className: `flex items-center justify-between gap-2`,
            children: [
              (0, w.jsxs)(`span`, {
                className: `flex items-center gap-1.5 text-[11px] font-semibold text-rec-ink`,
                children: [
                  (0, w.jsx)(x, { className: `h-3.5 w-3.5 text-rec-teal-ink` }),
                  `Cliques`,
                ],
              }),
              (0, w.jsx)(`span`, {
                className: `font-mono text-[15px] font-extrabold tabular-nums text-rec-teal-ink`,
                children: s.toLocaleString(`pt-BR`),
              }),
            ],
          }),
          (0, w.jsx)(`div`, {
            className: `mt-1 flex h-3 items-end gap-1`,
            children: l.map((e, t) =>
              (0, w.jsx)(
                `span`,
                {
                  className: d(
                    `flex-1 rounded-sm transition-all duration-500`,
                    [`h-1/5`, `h-2/5`, `h-3/5`, `h-4/5`, `h-full`][e - 1],
                    t === l.length - 1 ? `bg-rec-pink` : `bg-rec-teal-ink/25`,
                  ),
                },
                t,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
var qn = [
  {
    platform: `Shopee Video`,
    url: `https://shopee.com.br/video/21003948571`,
    img: W,
  },
  {
    platform: `TikTok`,
    url: `https://www.tiktok.com/@achadinhos/video/7438129045`,
    img: fe,
  },
  {
    platform: `Instagram`,
    url: `https://www.instagram.com/reel/DC8kQ2mZxLp/`,
    img: Tn,
  },
  {
    platform: `Pinterest`,
    url: `https://www.pinterest.com/pin/1829403210039/`,
    img: En,
  },
  {
    platform: `Facebook`,
    url: `https://www.facebook.com/reel/21003948571`,
    img: W,
  },
];
function Jn() {
  let e = Ln(36, 180),
    t = e % 36,
    n = qn[Math.floor(e / 36) % qn.length] ?? qn[0];
  if (!n) return null;
  let r = t < 12,
    i = t >= 15 && t < 19,
    a = t >= 19,
    o = t >= 28,
    s = t >= 13 && t < 15,
    l = t >= 26 && t < 28,
    u = r ? n.url.slice(0, Math.round(((t + 1) / 12) * n.url.length)) : n.url;
  return (0, w.jsxs)(`div`, {
    "data-download-demo": !0,
    "data-platform": n.platform,
    "data-phase": r ? `typing` : i ? `generating` : o ? `downloaded` : a ? `ready` : `generate`,
    className: `pointer-events-none relative flex h-[190px] flex-col justify-between gap-2`,
    children: [
      (0, w.jsxs)(`div`, {
        className: `flex h-11 items-center gap-1.5 rounded-lg border border-rec-border bg-rec-card p-1.5`,
        children: [
          (0, w.jsx)(y, { className: `h-3.5 w-3.5 shrink-0 text-rec-desc` }),
          (0, w.jsxs)(`span`, {
            className: `min-w-0 flex-1 break-all font-mono text-[9px] leading-tight text-rec-desc`,
            children: [
              u,
              r &&
                (0, w.jsx)(`span`, {
                  className: `inline-block h-2.5 w-px animate-pulse bg-rec-pink align-middle`,
                }),
            ],
          }),
          (0, w.jsx)(m, {
            tabIndex: -1,
            size: `sm`,
            className: d(
              `h-7 shrink-0 rounded-md bg-rec-pink px-2 text-[10px] text-rec-card transition-transform`,
              s && `scale-95`,
            ),
            children: i ? `Gerando…` : `Gerar`,
          }),
        ],
      }),
      (0, w.jsxs)(`div`, {
        className: `grid h-[83px] grid-cols-2 items-center gap-2`,
        children: [
          (0, w.jsx)(`div`, {
            className: d(
              `relative grid h-full place-items-center overflow-hidden rounded-lg border bg-rec-slate transition-opacity`,
              a ? `border-rec-pink opacity-100` : `border-rec-border opacity-60`,
            ),
            children: a
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(`img`, {
                      src: n.img,
                      alt: ``,
                      width: `70`,
                      height: `70`,
                      className: d(
                        `h-[70px] w-[70px] object-contain transition-transform duration-1000 motion-reduce:transition-none`,
                        t % 6 < 3 ? `scale-100` : `scale-110`,
                      ),
                    }),
                    (0, w.jsxs)(`span`, {
                      className: `absolute bottom-1 left-1 flex items-center gap-1 rounded bg-rec-ink px-1 py-0.5 text-[8px] text-rec-card`,
                      children: [
                        (0, w.jsx)(ae, {
                          className: `h-2.5 w-2.5 fill-current`,
                        }),
                        `00:12`,
                      ],
                    }),
                  ],
                })
              : (0, w.jsx)(ae, {
                  className: d(`h-6 w-6 text-rec-desc`, i && `animate-pulse`),
                }),
          }),
          (0, w.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, w.jsx)(`p`, {
                className: `mb-1.5 truncate text-[10px] font-semibold text-rec-ink`,
                children: n.platform,
              }),
              (0, w.jsxs)(m, {
                tabIndex: -1,
                size: `sm`,
                className: d(
                  `h-8 w-full gap-1 rounded-lg px-1 text-[11px] transition-all`,
                  o ? `bg-rec-green-soft text-rec-wa-ink` : `bg-rec-pink text-rec-card`,
                  !a && `opacity-40`,
                  l && `scale-95`,
                ),
                children: [
                  o
                    ? (0, w.jsx)(c, { className: `h-3.5 w-3.5` })
                    : (0, w.jsx)(te, { className: `h-3.5 w-3.5` }),
                  o ? `Vídeo baixado` : `Baixar vídeo`,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, w.jsx)(`div`, {
        className: `grid grid-cols-5 gap-1 text-center text-[9px] text-rec-ink`,
        children: [`Instagram`, `TikTok`, `Pinterest`, `Facebook`, `Shopee Video`].map((e) =>
          (0, w.jsxs)(
            `span`,
            {
              className: d(
                `flex flex-col items-center gap-1 rounded-md py-1 transition-colors`,
                e === n.platform && `bg-rec-pink-soft`,
              ),
              children: [
                e === `Shopee Video`
                  ? (0, w.jsx)(`img`, {
                      src: U,
                      alt: ``,
                      width: `20`,
                      height: `20`,
                      className: `h-5 w-5 object-contain`,
                    })
                  : (0, w.jsx)(Nn, {
                      icon:
                        e === `Instagram` ? On : e === `TikTok` ? An : e === `Pinterest` ? kn : Dn,
                    }),
                e,
              ],
            },
            e,
          ),
        ),
      }),
      t >= 12 &&
        t < 28 &&
        (0, w.jsx)(x, {
          className: d(
            `absolute z-10 h-6 w-6 fill-rec-card text-rec-ink transition-all duration-500 motion-reduce:transition-none`,
            t < 19 ? `right-2 top-7` : `right-7 top-[112px]`,
            (s || l) && `scale-75 text-rec-pink`,
          ),
        }),
    ],
  });
}
function Z({ className: e = `` }: { className?: string }) {
  return (0, w.jsx)(`svg`, {
    viewBox: `0 0 24 24`,
    fill: `currentColor`,
    className: e,
    "aria-hidden": `true`,
    children: (0, w.jsx)(`path`, {
      d: `M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z`,
    }),
  });
}
function nr({ w: e = `w-full`, c: t = `bg-rec-line` }: { w?: string; c?: string }) {
  return (0, w.jsx)(`span`, { className: d(`block h-2 rounded-full`, e, t) });
}
var rr = [
    (0, w.jsxs)(`div`, {
      className: `rounded-2xl bg-rec-card p-3`,
      children: [
        (0, w.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2 border-b border-rec-border pb-2`,
          children: [
            (0, w.jsx)(`span`, {
              className: `text-[13px] font-bold text-rec-ink`,
              children: `Automação de ofertas`,
            }),
            (0, w.jsxs)(`span`, {
              className: `inline-flex items-center gap-1 rounded-full bg-rec-wa px-2 py-0.5 text-[11px] font-semibold text-rec-wa-ink`,
              children: [
                (0, w.jsx)(`span`, {
                  className: `h-1.5 w-1.5 rounded-full bg-rec-wa-ink`,
                }),
                `Automação ativa`,
              ],
            }),
          ],
        }),
        (0, w.jsxs)(`div`, {
          className: `mt-3 grid grid-cols-[1.2fr_1fr] gap-3`,
          children: [
            (0, w.jsxs)(`div`, {
              className: `rounded-xl bg-rec-wa p-2`,
              children: [
                (0, w.jsxs)(`p`, {
                  className: `flex items-center gap-1 text-[11px] font-semibold text-rec-ink`,
                  children: [
                    (0, w.jsx)(Z, { className: `h-3.5 w-3.5 text-rec-wa-ink` }),
                    `Oferta no WhatsApp`,
                  ],
                }),
                (0, w.jsxs)(`div`, {
                  className: `mt-2 flex gap-2 rounded-lg bg-rec-card p-1.5`,
                  children: [
                    (0, w.jsx)(`img`, {
                      src: W,
                      alt: ``,
                      width: `48`,
                      height: `48`,
                      loading: `lazy`,
                      className: `h-12 w-12 rounded-md object-contain`,
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `flex flex-1 flex-col justify-center gap-1.5`,
                      children: [(0, w.jsx)(nr, {}), (0, w.jsx)(nr, { w: `w-3/4` })],
                    }),
                  ],
                }),
              ],
            }),
            (0, w.jsxs)(`div`, {
              className: `space-y-2`,
              children: [
                (0, w.jsx)(`p`, {
                  className: `text-[11px] font-semibold text-rec-ink`,
                  children: `Enviar para`,
                }),
                [`Grupos`, `Comunidades`].map((e) =>
                  (0, w.jsxs)(
                    `span`,
                    {
                      className: `flex items-center gap-1.5 rounded-lg border border-rec-rose-border px-2 py-1.5 text-[11px] font-semibold text-rec-ink`,
                      children: [
                        (0, w.jsx)(`span`, {
                          className: `grid h-3.5 w-3.5 place-items-center rounded bg-rec-pink`,
                          children: (0, w.jsx)(c, {
                            className: `h-2.5 w-2.5 text-rec-card`,
                            strokeWidth: 3,
                          }),
                        }),
                        (0, w.jsx)(u, { className: `h-3 w-3` }),
                        e,
                      ],
                    },
                    e,
                  ),
                ),
              ],
            }),
          ],
        }),
      ],
    }),
    (0, w.jsxs)(`div`, {
      className: `h-full rounded-2xl bg-rec-peach p-3`,
      children: [
        (0, w.jsxs)(`div`, {
          className: `flex items-end justify-between gap-2`,
          children: [
            (0, w.jsxs)(`span`, {
              className: `flex items-center gap-1.5 text-[15px] font-bold text-rec-ink`,
              children: [
                (0, w.jsx)(`img`, {
                  src: U,
                  alt: ``,
                  width: `22`,
                  height: `22`,
                  loading: `lazy`,
                  className: `h-[22px] w-[22px] object-contain`,
                }),
                `Shopee`,
              ],
            }),
            (0, w.jsxs)(`span`, {
              className: `text-[11px] text-rec-ink`,
              children: [
                `Período`,
                (0, w.jsxs)(`span`, {
                  className: `mt-0.5 flex w-28 items-center justify-between rounded-md border border-rec-border bg-rec-card px-2 py-1`,
                  children: [
                    (0, w.jsx)(`span`, { children: `30 dias` }),
                    (0, w.jsx)(l, { className: `h-3 w-3 rotate-90` }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, w.jsx)(`div`, {
          className: `rec-metrics mt-3 grid grid-cols-2 gap-2`,
          children: (
            [
              [`Faturamento`, `R$ 10.530,25`, ce],
              [`Cliques`, `5.000`, x],
            ] as [string, string, ComponentType<{ className?: string }>][]
          ).map(([e, t, n]) =>
            (0, w.jsxs)(
              `div`,
              {
                className: `rounded-xl bg-rec-peach-2 p-2.5 sm:p-3`,
                children: [
                  (0, w.jsxs)(`p`, {
                    className: `flex items-center gap-1.5 text-[12px] font-semibold text-rec-ink`,
                    children: [
                      (0, w.jsx)(n, {
                        className: `h-4 w-4 text-rec-peach-ink`,
                      }),
                      e,
                    ],
                  }),
                  (0, w.jsx)(`p`, {
                    className: `rec-metric-value mt-2 whitespace-nowrap font-extrabold text-rec-ink`,
                    children: t,
                  }),
                ],
              },
              e,
            ),
          ),
        }),
      ],
    }),
    (0, w.jsx)(Fn, {}, `status`),
    (0, w.jsxs)(`div`, {
      className: `flex h-full min-h-[190px] flex-col justify-between gap-2 overflow-hidden rounded-2xl bg-rec-chat p-2.5`,
      children: [
        (0, w.jsxs)(`div`, {
          className: `flex items-center gap-2 border-b border-rec-border pb-1.5`,
          children: [
            (0, w.jsx)(`span`, {
              className: `grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rec-group`,
              children: (0, w.jsx)(u, {
                className: `h-3.5 w-3.5 text-rec-card`,
              }),
            }),
            (0, w.jsx)(`span`, {
              className: `min-w-0 flex-1 text-[11px] font-bold text-rec-ink`,
              children: `Garimpo Diário 🔥`,
            }),
            (0, w.jsx)(Z, { className: `h-4 w-4 shrink-0 text-rec-wa-ink` }),
          ],
        }),
        (0, w.jsxs)(`div`, {
          className: `ml-auto w-[96%] rounded-lg rounded-tr-none bg-rec-wa p-1.5`,
          children: [
            (0, w.jsxs)(`div`, {
              className: `flex items-center gap-2 overflow-hidden rounded-md border border-rec-wa-ink/10 bg-rec-card p-1.5`,
              children: [
                (0, w.jsx)(`div`, {
                  className: `grid h-16 w-16 shrink-0 place-items-center rounded bg-rec-panel`,
                  children: (0, w.jsx)(`img`, {
                    src: W,
                    alt: ``,
                    width: `64`,
                    height: `64`,
                    loading: `lazy`,
                    className: `h-16 w-16 object-contain`,
                  }),
                }),
                (0, w.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, w.jsx)(`p`, {
                      className: `text-[12px] font-bold leading-tight text-rec-ink`,
                      children: `Air Fryer 4L`,
                    }),
                    (0, w.jsx)(`p`, {
                      className: `mt-1 text-[10px] leading-tight text-rec-desc`,
                      children: `Confira a oferta e os detalhes do produto`,
                    }),
                    (0, w.jsxs)(`p`, {
                      className: `mt-1.5 flex items-center gap-1 text-[9px] text-rec-blue-ink`,
                      children: [
                        (0, w.jsx)(y, { className: `h-2.5 w-2.5 shrink-0` }),
                        `app.vupia.com.br`,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, w.jsx)(`p`, {
              className: `mt-1.5 break-all text-[10px] leading-tight text-rec-blue-ink underline underline-offset-2`,
              children: `https://app.vupia.com.br/s/9YVaHbQ`,
            }),
            (0, w.jsxs)(`div`, {
              className: `mt-1 flex items-center justify-between gap-1`,
              children: [
                (0, w.jsx)(`span`, {
                  className: `text-[9px] text-rec-wa-ink`,
                  children: `Oferta garimpada pela Vupia`,
                }),
                (0, w.jsxs)(`span`, {
                  className: `flex items-center gap-0.5 text-[9px] text-rec-desc`,
                  children: [
                    `09:11 `,
                    (0, w.jsxs)(`span`, {
                      className: `flex -space-x-1.5 text-rec-blue-ink`,
                      children: [
                        (0, w.jsx)(c, { className: `h-3 w-3` }),
                        (0, w.jsx)(c, { className: `h-3 w-3` }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, w.jsxs)(`div`, {
          className: `flex items-center gap-1.5`,
          children: [
            (0, w.jsx)(oe, { className: `h-3.5 w-3.5 shrink-0 text-rec-desc` }),
            (0, w.jsx)(`span`, {
              className: `flex h-6 min-w-0 flex-1 items-center rounded-full border border-rec-border bg-rec-card px-2 text-[9px] text-rec-desc`,
              children: `Digite uma mensagem`,
            }),
            (0, w.jsx)(`span`, {
              className: `grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rec-wa-ink`,
              children: (0, w.jsx)(se, { className: `h-3 w-3 text-rec-card` }),
            }),
          ],
        }),
      ],
    }),
    (0, w.jsx)(In, {}, `templates`),
    (0, w.jsxs)(`div`, {
      className: `flex h-full min-h-[220px] flex-col justify-between gap-2 rounded-2xl bg-rec-green-soft p-2.5`,
      children: [
        (0, w.jsxs)(`div`, {
          className: `flex items-center gap-2 border-b border-rec-border pb-1.5`,
          children: [
            (0, w.jsx)(`span`, {
              className: `grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rec-group`,
              children: (0, w.jsx)(u, {
                className: `h-3.5 w-3.5 text-rec-card`,
              }),
            }),
            (0, w.jsx)(`span`, {
              className: `flex-1 text-[11px] font-bold text-rec-ink`,
              children: `Achadinhos no Radar`,
            }),
            (0, w.jsx)(Z, { className: `h-4 w-4 text-rec-wa-ink` }),
          ],
        }),
        (0, w.jsxs)(`div`, {
          className: `ml-auto w-[96%] rounded-lg rounded-tr-none bg-rec-wa p-2`,
          children: [
            (0, w.jsxs)(`p`, {
              className: `text-[10px] leading-relaxed text-rec-ink`,
              children: [
                (0, w.jsx)(`span`, {
                  className: `mr-1 rounded bg-rec-pink px-1.5 py-0.5 font-bold text-rec-card`,
                  children: `@todos`,
                }),
                `Olha esse achadinho! 🔥`,
              ],
            }),
            (0, w.jsxs)(`div`, {
              className: `mt-2 flex items-center gap-2 rounded-md bg-rec-card p-1.5`,
              children: [
                (0, w.jsx)(`img`, {
                  src: Tn,
                  alt: ``,
                  width: `56`,
                  height: `56`,
                  loading: `lazy`,
                  className: `h-14 w-14 shrink-0 rounded bg-rec-panel object-contain`,
                }),
                (0, w.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, w.jsx)(`p`, {
                      className: `text-[12px] font-bold text-rec-ink`,
                      children: `Smartwatch`,
                    }),
                    (0, w.jsx)(`p`, {
                      className: `mt-0.5 text-[10px] leading-tight text-rec-desc`,
                      children: `Um toque de tecnologia no seu dia.`,
                    }),
                    (0, w.jsxs)(`p`, {
                      className: `mt-1 flex items-center gap-1 text-[9px] text-rec-blue-ink`,
                      children: [(0, w.jsx)(y, { className: `h-2.5 w-2.5` }), `app.vupia.com.br`],
                    }),
                  ],
                }),
              ],
            }),
            (0, w.jsx)(`p`, {
              className: `mt-1.5 break-all text-[10px] text-rec-blue-ink underline`,
              children: `app.vupia.com.br/s/relogio`,
            }),
            (0, w.jsxs)(`div`, {
              className: `mt-1 flex items-center justify-between gap-1`,
              children: [
                (0, w.jsx)(`span`, {
                  className: `text-[9px] text-rec-wa-ink`,
                  children: `Oferta garimpada pela Vupia`,
                }),
                (0, w.jsxs)(`span`, {
                  className: `flex items-center gap-1 text-[9px] text-rec-desc`,
                  children: [
                    `09:13 `,
                    (0, w.jsxs)(`span`, {
                      className: `flex -space-x-1.5 text-rec-blue-ink`,
                      children: [
                        (0, w.jsx)(c, { className: `h-3 w-3` }),
                        (0, w.jsx)(c, { className: `h-3 w-3` }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, w.jsxs)(`div`, {
          className: `flex items-center gap-1.5`,
          children: [
            (0, w.jsx)(oe, { className: `h-3.5 w-3.5 text-rec-desc` }),
            (0, w.jsx)(`span`, {
              className: `flex h-6 flex-1 items-center rounded-full border border-rec-border bg-rec-card px-2 text-[9px] text-rec-desc`,
              children: `Digite uma mensagem`,
            }),
            (0, w.jsx)(`span`, {
              className: `grid h-6 w-6 place-items-center rounded-full bg-rec-wa-ink`,
              children: (0, w.jsx)(se, { className: `h-3 w-3 text-rec-card` }),
            }),
          ],
        }),
      ],
    }),
    (0, w.jsx)(Jn, {}, `download`),
    (0, w.jsx)(Vn, {}),
    (0, w.jsx)(Kn, {}),
  ],
  ir = [
    {
      icon: S,
      title: `Ofertas automáticas`,
      desc: `Divulgue em grupos e comunidades.`,
      iconBg: `bg-rec-pink-soft`,
      iconInk: `text-rec-pink`,
    },
    {
      icon: re,
      title: `Métricas da Shopee`,
      desc: `Acompanhe faturamento e cliques.`,
      iconBg: `bg-rec-peach`,
      iconInk: `text-rec-peach-ink`,
    },
    {
      icon: Z,
      title: `Ofertas nos Status`,
      desc: `Mais um espaço para divulgar.`,
      iconBg: `bg-rec-mint`,
      iconInk: `text-rec-wa-ink`,
    },
    {
      icon: y,
      title: `Prévia de link`,
      desc: `Veja a oferta sem baixar imagem.`,
      iconBg: `bg-rec-green-soft`,
      iconInk: `text-rec-wa-ink`,
    },
    {
      icon: ne,
      title: `Templates com rotação`,
      desc: `Alterne seus modelos a cada envio.`,
      iconBg: `bg-rec-rose`,
      iconInk: `text-rec-pink`,
    },
    {
      icon: _,
      title: `Marque todos`,
      desc: `Chame a atenção para sua oferta.`,
      iconBg: `bg-rec-rose`,
      iconInk: `text-rec-pink`,
    },
    {
      icon: te,
      title: `Download de vídeos`,
      desc: `Baixe vídeos para sua divulgação.`,
      iconBg: `bg-rec-slate`,
      iconInk: `text-rec-ink`,
    },
    {
      icon: S,
      title: `Conversão de links`,
      desc: `Gere seu link de afiliado.`,
      iconBg: `bg-rec-rose`,
      iconInk: `text-rec-pink`,
    },
    {
      icon: x,
      title: `Links curtos e cliques`,
      desc: `Encurte e acompanhe seus links.`,
      iconBg: `bg-rec-rose`,
      iconInk: `text-rec-pink`,
    },
  ];
function ar() {
  return (0, w.jsx)(`section`, {
    id: `beneficios`,
    className: `bg-rec-bg px-4 py-12 text-rec-ink sm:px-6 md:py-16 lg:py-[72px]`,
    children: (0, w.jsxs)(`div`, {
      className: `mx-auto w-full max-w-[1280px]`,
      children: [
        (0, w.jsxs)(`h2`, {
          className: `text-balance text-center text-[32px] font-extrabold leading-[1.1] md:text-[40px] lg:text-[46px]`,
          children: [
            `Mais recursos para divulgar.`,
            (0, w.jsx)(`br`, { className: `hidden md:block` }),
            ` `,
            (0, w.jsx)(`span`, {
              className: `text-rec-pink`,
              children: `Mais controle da sua operação.`,
            }),
          ],
        }),
        (0, w.jsx)(`p`, {
          className: `mx-auto mt-4 max-w-[640px] text-center text-base text-rec-desc lg:text-lg`,
          children: `Conheça o que a Vupia reúne para facilitar sua rotina.`,
        }),
        (0, w.jsx)(`div`, {
          className: `mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6`,
          children: ir.map(({ icon: e, title: t, desc: n, iconBg: r, iconInk: i }, a) => {
            let o = a === 0;
            return (0, w.jsxs)(
              `article`,
              {
                className: d(
                  `flex h-full min-w-0 flex-col rounded-[22px] border p-5 shadow-rec sm:p-6`,
                  o ? `border-rec-dark bg-rec-dark` : `border-rec-border bg-rec-card`,
                ),
                children: [
                  (0, w.jsxs)(`div`, {
                    className: `flex min-w-0 items-start gap-3.5`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: d(
                          `grid h-12 w-12 shrink-0 place-items-center rounded-[14px]`,
                          r,
                        ),
                        children: (0, w.jsx)(e, {
                          className: d(`h-[23px] w-[23px]`, i),
                          strokeWidth: 1.8,
                          "aria-hidden": `true`,
                        }),
                      }),
                      (0, w.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, w.jsx)(`h3`, {
                            className: d(
                              `text-[20px] font-bold leading-tight lg:text-[22px]`,
                              o ? `text-rec-card` : `text-rec-ink`,
                            ),
                            children: t,
                          }),
                          (0, w.jsx)(`p`, {
                            className: d(
                              `mt-1 text-[15px] leading-snug`,
                              o ? `text-rec-dark-desc` : `text-rec-desc`,
                            ),
                            children: n,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, w.jsx)(`div`, {
                    className: `mt-5 flex-1 lg:min-h-[190px]`,
                    "aria-hidden": `true`,
                    children: rr[a],
                  }),
                ],
              },
              t,
            );
          }),
        }),
        (0, w.jsx)(`div`, {
          className: `mt-10 flex justify-center`,
          children: (0, w.jsxs)(`a`, {
            href: `#oferta`,
            className: `inline-flex min-h-[56px] w-full max-w-[480px] items-center justify-center gap-2 rounded-full bg-rec-pink px-8 text-[17px] font-bold text-rec-card shadow-rec transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rec-pink`,
            children: [`Quero meu robô de achadinhos `, (0, w.jsx)(g, { className: `h-5 w-5` })],
          }),
        }),
      ],
    }),
  });
}

export { ar as AnimatedResources };
