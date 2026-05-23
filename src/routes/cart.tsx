import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { resolveImage, formatNGN } from "@/lib/products";
import { Minus, Plus, X } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: Cart,
  head: () => ({ meta: [{ title: "Bag — SAFWAH" }] }),
});

function Cart() {
  const { items, setQty, remove, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 md:px-6 py-20 text-center">
        <h1 className="font-serif text-4xl text-primary">Your bag is empty</h1>
        <p className="mt-3 text-sm text-muted-foreground">Discover pieces made to be loved.</p>
        <Link
          to="/products"
          className="mt-8 inline-block bg-primary px-8 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-6 py-12">
      <h1 className="font-serif text-4xl text-primary mb-10">Your bag</h1>

      <div className="grid gap-10 md:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-border">
          {items.map((it) => (
            <li key={`${it.id}-${it.size}`} className="flex gap-4 py-6">
              <div className="h-32 w-24 flex-shrink-0 overflow-hidden bg-accent">
                <img src={resolveImage(it.image_url)} alt={it.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg text-primary">{it.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">Size {it.size}</p>
                  </div>
                  <button onClick={() => remove(it.id, it.size)} aria-label="Remove" className="text-muted-foreground hover:text-primary">
                    <X size={18} />
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="inline-flex items-center border border-border">
                    <button
                      className="p-2 hover:text-gold"
                      onClick={() => setQty(it.id, it.size, it.quantity - 1)}
                      aria-label="Decrease"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 text-sm">{it.quantity}</span>
                    <button
                      className="p-2 hover:text-gold"
                      onClick={() => setQty(it.id, it.size, it.quantity + 1)}
                      aria-label="Increase"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-serif text-lg text-primary">{formatNGN(it.price * it.quantity)}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="bg-accent/50 p-6 h-fit">
          <h2 className="font-serif text-xl text-primary">Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatNGN(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{subtotal >= 100000 ? "Free" : formatNGN(2500)}</span>
            </div>
          </div>
          <div className="mt-4 border-t border-border pt-4 flex justify-between font-serif text-lg text-primary">
            <span>Total</span>
            <span>{formatNGN(subtotal + (subtotal >= 100000 ? 0 : 2500))}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block w-full bg-primary text-center py-4 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
          >
            Checkout
          </Link>
          <Link
            to="/products"
            className="mt-3 block text-center text-xs uppercase tracking-wider text-muted-foreground hover:text-gold"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
