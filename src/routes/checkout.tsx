import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useCart } from "@/lib/cart";
import { formatNGN } from "@/lib/products";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
  head: () => ({ meta: [{ title: "Checkout — SAFWAH" }] }),
});

const schema = z.object({
  customer_name: z.string().trim().min(1, "Name is required").max(100),
  customer_email: z.string().trim().email("Invalid email").max(255),
  customer_phone: z.string().trim().max(30).optional().or(z.literal("")),
  shipping_address: z.string().trim().min(1, "Address is required").max(255),
  city: z.string().trim().min(1, "City is required").max(100),
  postal_code: z.string().trim().min(1, "Postal code is required").max(20),
  country: z.string().trim().min(1, "Country is required").max(100),
});

function Field({
  label,
  name,
  type = "text",
  error,
  ...rest
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-primary">{label}</span>
      <input
        name={name}
        type={type}
        {...rest}
        className="mt-2 w-full border border-border bg-background px-3 py-3 text-sm text-primary focus:border-primary focus:outline-none"
      />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clear } = useCart();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [ordered, setOrdered] = useState(false);

  useEffect(() => {
    if (items.length === 0 && !ordered) navigate({ to: "/cart" });
  }, [items, navigate, ordered]);

  const shipping = subtotal >= 100000 ? 0 : 2500;
  const total = subtotal + shipping;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0] as string] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const { data, error } = await supabase
      .from("orders")
      .insert({
        customer_name: parsed.data.customer_name,
        customer_email: parsed.data.customer_email,
        customer_phone: parsed.data.customer_phone || null,
        shipping_address: parsed.data.shipping_address as string,
        city: parsed.data.city,
        postal_code: parsed.data.postal_code,
        country: parsed.data.country,
        items: items as never,
        subtotal,
        total,
        payment_status: "pending" as never,
    })
  .select("id")
  .single();

 if (error) throw error;
setOrdered(true);
// Auto notify you on WhatsApp
const orderSummary = items.map(i => `${i.name} (${i.size}) x${i.quantity}`).join(", ");
const notifyUrl = `https://wa.me/2349131578384?text=${encodeURIComponent(
  `🛍️ NEW SAFWAH ORDER!\n\nCustomer: ${parsed.data.customer_name}\nPhone: ${parsed.data.customer_phone || "Not provided"}\nAddress: ${parsed.data.shipping_address}, ${parsed.data.city}\n\nItems: ${orderSummary}\n\nTotal: ₦${total.toLocaleString()}\n\nOrder ID: ${data.id.slice(0,8).toUpperCase()}`
)}`;
window.open(notifyUrl, "_blank");
navigate({ to: "/order/$id", params: { id: data.id } });
setTimeout(() => clear(), 500);
    } catch (err) {
      console.error(err);
      toast.error("Could not place order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-6 py-12">
      <h1 className="font-serif text-4xl text-primary mb-10">Checkout</h1>

      <form onSubmit={onSubmit} className="grid gap-10 md:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section>
            <h2 className="font-serif text-xl text-primary mb-4">Contact</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" name="customer_name" required error={errors.customer_name} />
              <Field label="Email" name="customer_email" type="email" required error={errors.customer_email} />
              <div className="md:col-span-2">
                <Field label="Phone (optional)" name="customer_phone" error={errors.customer_phone} />
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-xl text-primary mb-4">Shipping</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <Field label="Address" name="shipping_address" required error={errors.shipping_address} />
              </div>
              <Field label="City" name="city" required error={errors.city} />
              <Field label="Postal code" name="postal_code" required error={errors.postal_code} />
              <div className="md:col-span-2">
                <Field label="Country" name="country" required error={errors.country} />
              </div>
            </div>
          </section>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary py-4 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {submitting ? "Placing order…" : `Place order · ${formatNGN(total)}`}
          </button>
        </div>

        <aside className="bg-accent/50 p-6 h-fit">
          <h2 className="font-serif text-xl text-primary">Order summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {items.map((it) => (
              <li key={`${it.id}-${it.size}`} className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  {it.name} <span className="text-xs">({it.size}) × {it.quantity}</span>
                </span>
                <span className="text-primary">{formatNGN(it.price * it.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-border pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span><span>{formatNGN(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span><span>{shipping === 0 ? "Free" : formatNGN(shipping)}</span>
            </div>
            <div className="flex justify-between font-serif text-lg text-primary border-t border-border pt-3">
              <span>Total</span><span>{formatNGN(total)}</span>
            </div>
          </div>
          <Link to="/cart" className="mt-4 block text-center text-xs uppercase tracking-wider text-muted-foreground hover:text-gold">
            Edit bag
          </Link>
        </aside>
      </form>
    </div>
  );
}
