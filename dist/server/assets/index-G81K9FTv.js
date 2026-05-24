import { r as reactExports, U as jsxRuntimeExports } from "./server-D64igdPw.js";
import { c as createLucideIcon, L as Link } from "./router-ZMie9g67.js";
import { u as useQuery } from "./useQuery-BDnXX5wf.js";
import { s as supabase } from "./client-foua2xB-.js";
import { r as resolveImage, f as formatNGN } from "./products-B76V13cy.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
const hero1 = "/assets/hero-1-Ctt9s0zT.jpg";
const hero2 = "/assets/hero-2-CH8MHyIH.jpg";
const hero3 = "/assets/hero-3-B54o8Mho.jpg";
const hero4 = "/assets/hero-4-dOpXbISU.jpg";
const hero5 = "/assets/hero-5-CKo-oXvM.jpg";
const hero6 = "/assets/hero-6-CCtcIvDs.jpg";
const hero7 = "/assets/hero-7-CoY0bQxS.jpg";
const hero8 = "/assets/hero-8-D_fDBzWq.jpg";
const hero9 = "/assets/hero-9-BmdcNCy7.jpg";
const hero10 = "/assets/hero-10-CbD8wkCv.jpg";
const hero11 = "/assets/hero-11-n43rBNB0.jpg";
const heroImages = [hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8, hero9, hero10, hero11];
function Home() {
  const [currentHero, setCurrentHero] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 4e3);
    return () => clearInterval(timer);
  }, []);
  const {
    data: featured
  } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("products").select("*").eq("featured", true).order("created_at");
      if (error) throw error;
      return data;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative overflow-hidden bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl gap-8 px-4 md:px-6 py-16 md:py-24 md:grid-cols-2 md:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "order-2 md:order-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-gold", children: "New Collection" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-4 font-serif text-4xl md:text-6xl leading-[1.05] text-primary", children: [
          "Modesty,",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "refined."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-md text-base text-muted-foreground leading-relaxed", children: "Heavyweight oversized tees, hoodies and sweatshirts finished with hand-drawn Arabic calligraphy prints. Made for everyday wear, built to last." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products", className: "inline-flex items-center gap-2 bg-primary px-7 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors", children: [
            "Shop Collection ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "inline-flex items-center px-7 py-3 text-sm uppercase tracking-wider text-primary border border-primary/20 hover:border-gold hover:text-gold transition-colors", children: "Discover SAFWAH" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "order-1 md:order-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/5] overflow-hidden", children: [
        heroImages.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: img, alt: "SAFWAH collection", className: `absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === currentHero ? "opacity-100" : "opacity-0"}` }, i)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2", children: heroImages.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setCurrentHero(i), className: `h-1.5 rounded-full transition-all duration-300 ${i === currentHero ? "w-6 bg-gold" : "w-1.5 bg-white/60"}` }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4 bg-background/90 backdrop-blur px-4 py-2 text-xs uppercase tracking-wider text-primary", children: "Bismillah Oversized Tee · ₦15,000" })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-7xl px-4 md:px-6 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-gold", children: "Featured" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-2 font-serif text-3xl md:text-4xl text-primary", children: "Pieces of the season" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "hidden md:inline text-sm uppercase tracking-wider text-primary hover:text-gold", children: "View all →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8", children: featured?.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$slug", params: {
        slug: p.slug
      }, className: "group block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4] overflow-hidden bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: resolveImage(p.image_url), alt: p.name, width: 900, height: 1100, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg text-primary", children: p.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: formatNGN(p.price) })
        ] })
      ] }, p.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "border-y border-border bg-accent/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 md:px-6 py-16 grid gap-8 md:grid-cols-3 text-center", children: [{
      t: "Premium Garments",
      d: "Heavyweight cotton and fleece, garment-dyed for depth, built to hold shape wash after wash."
    }, {
      t: "Arabic Calligraphy",
      d: "Original hand-drawn calligraphy prints, screen-printed and embroidered for lasting detail."
    }, {
      t: "Made to Wear",
      d: "Boxy, oversized cuts designed for everyday comfort without sacrificing the silhouette."
    }].map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-primary", children: b.t }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: b.d })
    ] }, b.t)) }) })
  ] });
}
export {
  Home as component
};
