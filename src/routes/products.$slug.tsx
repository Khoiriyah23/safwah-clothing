import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$slug")({
  component: ProductDetail,
});

function ProductDetail() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(null);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted-foreground">Loading…</div>;
  if (!product) return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <p className="text-sm text-muted-foreground">Product not found.</p>
      <Link to="/products" className="mt-4 inline-block text-sm uppercase tracking-wider text-gold">← Back to collection</Link>
    </div>
  );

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
      image_url: product.image_url,
    });
    toast.success("Added to bag");
  };

  const handleBuy = () => {
    if (!size) return toast.error("Please select a size");
    add({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: Number(product.price),
      size,
      image_url: product.image_url,
    });
    navigate({ to: "/checkout" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
      <Link to="/products" className="text-xs uppercase tracking-wider text-muted-foreground hover:text-gold">
        ← Collection
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="aspect-[3/4] overflow-hidden bg-accent">
          <img
            src={resolveImage(product.image_url)}
            alt={product.name}
            width={900}
            height={1100}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="md:pt-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">{product.category}</p>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-primary">{product.name}</h1>
          <p className="mt-3 font-serif text-2xl text-primary">${Number(product.price).toFixed(2)}</p>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-primary">Size</span>
              <button className="text-xs text-muted-foreground hover:text-gold">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-12 px-4 py-3 text-sm border transition-colors ${
                    size === s
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-primary hover:border-primary"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={handleAdd}
              className="w-full bg-primary py-4 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Add to bag
            </button>
            <button
              onClick={handleBuy}
              className="w-full border border-gold py-4 text-sm uppercase tracking-wider text-gold hover:bg-gold hover:text-gold-foreground transition-colors"
            >
              Buy now
            </button>
          </div>

          <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground space-y-2">
            <p>Free shipping on orders over $150</p>
            <p>Easy 30-day returns</p>
          </div>
        </div>
      </div>
    </div>
  );
}
