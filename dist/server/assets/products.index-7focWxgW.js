import { U as jsxRuntimeExports } from "./server-D64igdPw.js";
import { L as Link } from "./router-ZMie9g67.js";
import { u as useQuery } from "./useQuery-BDnXX5wf.js";
import { s as supabase } from "./client-foua2xB-.js";
import { r as resolveImage, f as formatNGN } from "./products-B76V13cy.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function Products() {
  const {
    data,
    isLoading
  } = useQuery({
    queryKey: ["products", "all"],
    queryFn: async () => {
      const {
        data: data2,
        error
      } = await supabase.from("products").select("*").order("created_at");
      if (error) throw error;
      return data2;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 md:mb-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-gold", children: "Collection" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 font-serif text-4xl md:text-5xl text-primary", children: "All pieces" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground max-w-lg", children: "A curated edit of SAFWAH calligraphy essentials. Each piece is made to be worn, loved, and kept." })
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Loading…" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8", children: data?.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/products/$slug", params: {
      slug: p.slug
    }, className: "group block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4] overflow-hidden bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: resolveImage(p.image_url), alt: p.name, width: 900, height: 1100, loading: "lazy", className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] uppercase tracking-wider text-gold", children: p.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg text-primary mt-1", children: p.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: formatNGN(p.price) })
      ] })
    ] }, p.id)) })
  ] });
}
export {
  Products as component
};
