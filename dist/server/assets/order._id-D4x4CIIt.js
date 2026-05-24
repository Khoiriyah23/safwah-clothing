import { U as jsxRuntimeExports } from "./server-D64igdPw.js";
import { c as createLucideIcon, b as Route, L as Link } from "./router-ZMie9g67.js";
import { u as useQuery } from "./useQuery-BDnXX5wf.js";
import { s as supabase } from "./client-foua2xB-.js";
import { f as formatNGN } from "./products-B76V13cy.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode);
const WHATSAPP = "2349131578384";
function PaymentSection({
  orderId,
  total
}) {
  const ref = orderId.slice(0, 8).toUpperCase();
  const msg = `Asalaamu alaikum, I just placed order ${ref} on SAFWAH for ${formatNGN(total)}. I have made the transfer. Please confirm.`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 text-left bg-primary/5 border border-gold/30 p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-serif text-xl text-primary", children: "Complete your payment" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Transfer the exact amount to the account below and send proof of payment via WhatsApp." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-2 text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-b border-border pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Bank" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: "Opay" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-b border-border pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Account Number" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: "9131578384" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-b border-border pb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Account Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: "Imran O. Mustapha" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-serif text-lg text-gold font-bold", children: formatNGN(total) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, target: "_blank", rel: "noopener noreferrer", className: "mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#25D366] py-4 text-sm uppercase tracking-wider text-white hover:bg-[#1ebe5a] transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" }) }),
      "Send Payment Proof on WhatsApp"
    ] })
  ] });
}
function OrderConfirmation() {
  const {
    id
  } = Route.useParams();
  const {
    data: order,
    isLoading
  } = useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("orders").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    }
  });
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-3xl px-4 py-20 text-sm text-muted-foreground", children: "Loading…" });
  if (!order) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 md:px-6 py-16 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 26 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-xs uppercase tracking-[0.3em] text-gold", children: "Order confirmed" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-3 font-serif text-4xl text-primary", children: "Thank you!" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Your order has been received and we will contact you shortly via WhatsApp." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "mt-10 inline-block bg-primary px-8 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90", children: "Continue shopping" })
  ] });
  const items = order.items ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl px-4 md:px-6 py-16 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 26 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-xs uppercase tracking-[0.3em] text-gold", children: "Order confirmed" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-3 font-serif text-4xl text-primary", children: [
      "Thank you, ",
      order.customer_name.split(" ")[0],
      "."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Your order has been received. We will contact you shortly via WhatsApp." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-xs text-muted-foreground", children: [
      "Order ref: ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary", children: order.id.slice(0, 8).toUpperCase() })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 text-left bg-accent/50 p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-serif text-xl text-primary", children: "Order details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-4 space-y-3 text-sm", children: items.map((it, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          it.name,
          " (",
          it.size,
          ") x",
          it.quantity
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: formatNGN(it.price * it.quantity) })
      ] }, idx)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border-t border-border pt-4 space-y-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatNGN(Number(order.subtotal)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-serif text-lg text-primary border-t border-border pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatNGN(Number(order.total)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs uppercase tracking-wider text-primary", children: "Shipping to" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-muted-foreground", children: [
          order.customer_name,
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          order.shipping_address,
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          order.city,
          ", ",
          order.postal_code,
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          order.country
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentSection, { orderId: order.id, total: Number(order.total) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/products", className: "mt-10 inline-block bg-primary px-8 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90", children: "Continue shopping" })
  ] });
}
export {
  OrderConfirmation as component
};
