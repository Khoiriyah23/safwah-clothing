import { r as reactExports, U as jsxRuntimeExports } from "./server-D64igdPw.js";
import { R as Route, u as useNavigate, a as useCart, L as Link, t as toast } from "./router-ZMie9g67.js";
import { u as useQuery } from "./useQuery-BDnXX5wf.js";
import { s as supabase } from "./client-foua2xB-.js";
import { r as resolveImage, f as formatNGN, w as whatsappOrderUrl } from "./products-B76V13cy.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function ProductDetail() {
  const {
    slug
  } = Route.useParams();
  const navigate = useNavigate();
  const {
    add
  } = useCart();
  const [size, setSize] = reactExports.useState(null);
  const {
    data: product,
    isLoading
  } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("products").select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    }
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 py-16 text-sm text-muted-foreground", children: "Loading…" });
  }
  if (!product) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Product not found." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "mt-4 inline-block text-sm uppercase tracking-wider text-gold", children: "← Back to collection" })
    ] });
  }
  const handleAdd = () => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }
    add({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: Number(product.price),
      size,
      image_url: product.image_url
    });
    toast.success("Added to bag");
  };
  const handleBuy = () => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }
    add({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: Number(product.price),
      size,
      image_url: product.image_url
    });
    navigate({
      to: "/checkout"
    });
  };
  const sizes = Array.isArray(product.sizes) ? product.sizes : ["S", "M", "L", "XL", "XXL"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "text-xs uppercase tracking-wider text-muted-foreground hover:text-gold", children: "← Collection" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 grid gap-10 md:grid-cols-2 md:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[3/4] overflow-hidden bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: resolveImage(product.image_url), alt: product.name, width: 900, height: 1100, className: "h-full w-full object-cover" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:pt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-gold", children: product.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-serif text-3xl md:text-4xl text-primary", children: product.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-serif text-2xl text-primary", children: formatNGN(product.price) }),
        !product.is_available && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-2 inline-block bg-red-50 px-3 py-1 text-xs uppercase tracking-wider text-red-600", children: "Out of Stock" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-sm leading-relaxed text-muted-foreground", children: product.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wider text-primary", children: "Size" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "text-xs text-muted-foreground hover:text-gold", children: "Size guide" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: sizes.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSize(s), className: `min-w-12 border px-4 py-3 text-sm transition-colors ${size === s ? "border-primary bg-primary text-primary-foreground" : "border-border text-primary hover:border-primary"}`, children: s }, s)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex flex-col gap-3", children: !product.is_available ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full border border-border bg-muted py-4 text-center text-sm uppercase tracking-wider text-muted-foreground", children: "Out of Stock — Check back soon" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleAdd, className: "w-full bg-primary py-4 text-sm uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90", children: "Add to bag" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleBuy, className: "w-full border border-gold py-4 text-sm uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-gold-foreground", children: "Buy now" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappOrderUrl(product.name, size ?? "—"), target: "_blank", rel: "noopener noreferrer", onClick: (e) => {
            if (!size) {
              e.preventDefault();
              toast.error("Please select a size");
            }
          }, className: "inline-flex w-full items-center justify-center gap-2 bg-[#25D366] py-4 text-sm uppercase tracking-wider text-white transition-colors hover:bg-[#1ebe5a]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" }) }),
            "Order via WhatsApp"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 space-y-2 border-t border-border pt-6 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Free shipping on orders over ₦100,000" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Easy 30-day returns" })
        ] })
      ] })
    ] })
  ] });
}
export {
  ProductDetail as component
};
