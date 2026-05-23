import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatNGN } from "@/lib/products";

export const Route = createFileRoute("/order/$id")({
  component: OrderConfirmation,
  head: () => ({ meta: [{ title: "Order confirmed — SAFWAH" }] }),
});

type OrderItem = { name: string; size: string; quantity: number; price: number };

function OrderConfirmation() {
  const { id } = Route.useParams();
  const { data: order, isLoading } = useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("orders").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <div className="mx-auto max-w-3xl px-4 py-20 text-sm text-muted-foreground">Loading…</div>;
  if (!order) return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-muted-foreground">Order not found.</p>
      <Link to="/" className="mt-4 inline-block text-sm uppercase tracking-wider text-gold">Return home</Link>
    </div>
  );

  const items = (order.items as unknown as OrderItem[]) ?? [];

  return (
    <div className="mx-auto max-w-2xl px-4 md:px-6 py-16 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
        <Check size={26} />
      </div>
      <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold">Order confirmed</p>
      <h1 className="mt-3 font-serif text-4xl text-primary">Thank you, {order.customer_name.split(" ")[0]}.</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Your order has been received. A confirmation has been sent to {order.customer_email}.
      </p>
      <p className="mt-2 text-xs text-muted-foreground">
        Order ref: <span className="font-mono text-primary">{order.id.slice(0, 8).toUpperCase()}</span>
      </p>

      <div className="mt-10 text-left bg-accent/50 p-6">
        <h2 className="font-serif text-xl text-primary">Order details</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((it, idx) => (
            <li key={idx} className="flex justify-between">
              <span className="text-muted-foreground">
                {it.name} <span className="text-xs">({it.size}) × {it.quantity}</span>
              </span>
              <span className="text-primary">{formatNGN(it.price * it.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-border pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span><span>{formatNGN(Number(order.subtotal))}</span>
          </div>
          <div className="flex justify-between font-serif text-lg text-primary border-t border-border pt-3">
            <span>Total</span><span>{formatNGN(Number(order.total))}</span>
          </div>
        </div>
        <div className="mt-6 text-sm">
          <h3 className="text-xs uppercase tracking-wider text-primary">Shipping to</h3>
          <p className="mt-2 text-muted-foreground">
            {order.customer_name}<br />
            {order.shipping_address}<br />
            {order.city}, {order.postal_code}<br />
            {order.country}
          </p>
        </div>
      </div>

      <Link
        to="/products"
        className="mt-10 inline-block bg-primary px-8 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
      >
        Continue shopping
      </Link>
    </div>
  );
}
