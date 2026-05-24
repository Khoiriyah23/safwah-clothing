import { U as jsxRuntimeExports } from "./server-D64igdPw.js";
import { c as createLucideIcon, a as useCart, L as Link, X } from "./router-ZMie9g67.js";
import { r as resolveImage, f as formatNGN } from "./products-B76V13cy.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
function Cart() {
  const {
    items,
    setQty,
    remove,
    subtotal
  } = useCart();
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-4 md:px-6 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-4xl text-primary", children: "Your bag is empty" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Discover pieces made to be loved." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "mt-8 inline-block bg-primary px-8 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90", children: "Shop the collection" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl px-4 md:px-6 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-serif text-4xl text-primary mb-10", children: "Your bag" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-10 md:grid-cols-[1fr_360px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-4 py-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-32 w-24 flex-shrink-0 overflow-hidden bg-accent", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: resolveImage(it.image_url), alt: it.name, className: "h-full w-full object-cover" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-lg text-primary", children: it.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-xs uppercase tracking-wider text-muted-foreground", children: [
                "Size ",
                it.size
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(it.id, it.size), "aria-label": "Remove", className: "text-muted-foreground hover:text-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "p-2 hover:text-gold", onClick: () => setQty(it.id, it.size, it.quantity - 1), "aria-label": "Decrease", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-3 text-sm", children: it.quantity }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "p-2 hover:text-gold", onClick: () => setQty(it.id, it.size, it.quantity + 1), "aria-label": "Increase", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-serif text-lg text-primary", children: formatNGN(it.price * it.quantity) })
          ] })
        ] })
      ] }, `${it.id}-${it.size}`)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "bg-accent/50 p-6 h-fit", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-primary", children: "Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatNGN(subtotal) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shipping" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: subtotal >= 1e5 ? "Free" : formatNGN(2500) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border-t border-border pt-4 flex justify-between font-serif text-lg text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatNGN(subtotal + (subtotal >= 1e5 ? 0 : 2500)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/checkout", className: "mt-6 block w-full bg-primary text-center py-4 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90", children: "Checkout" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "mt-3 block text-center text-xs uppercase tracking-wider text-muted-foreground hover:text-gold", children: "Continue shopping" })
      ] })
    ] })
  ] });
}
export {
  Cart as component
};
