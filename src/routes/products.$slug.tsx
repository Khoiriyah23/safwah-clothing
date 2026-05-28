import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage, formatNGN, whatsappOrderUrl } from "@/lib/products";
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

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-sm text-muted-foreground">
          Product not found.
        </p>

        <Link
          to="/products"
          className="mt-4 inline-block text-sm uppercase tracking-wider text-gold"
        >
          ← Back to collection
        </Link>
      </div>
    );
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
      image_url: product.image_url,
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
      image_url: product.image_url,
    });

    navigate({ to: "/checkout" });
  };

  const sizes = Array.isArray(product.sizes)
    ? product.sizes
    : ["S", "M", "L", "XL", "XXL"];

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
      <Link
        to="/products"
        className="text-xs uppercase tracking-wider text-muted-foreground hover:text-gold"
      >
        ← Collection
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-16">
        {/* Product Image */}
        <div className="aspect-[3/4] overflow-hidden bg-accent">
          <img
            src={resolveImage(product.image_url)}
            alt={product.name}
            width={900}
            height={1100}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="md:pt-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gold">
            {product.category}
          </p>

          <h1 className="mt-3 font-serif text-3xl md:text-4xl text-primary">
            {product.name}
          </h1>

         <p className="mt-3 font-serif text-2xl text-primary">
            {formatNGN(product.price)}
          </p>

          {!product.is_available && (
            <span className="mt-2 inline-block bg-red-50 text-red-600 text-xs uppercase tracking-wider px-3 py-1">
              Out of Stock
            </span>
          )}

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground"> {product.description}
          </p>
          {/* Sizes */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-primary font-medium">
                Size
              </span>

              <button className="text-xs text-muted-foreground hover:text-gold transition-colors">
                Size guide
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-[3rem] h-12 flex items-center justify-center rounded-xl border text-sm font-medium transition-all duration-200 ${
                    size === s
                      ? "border-primary bg-primary text-primary-foreground shadow-md scale-105"
                      : "border-border text-primary hover:border-primary/50 hover:bg-accent"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex flex-col gap-4">
            {!product.is_available ? (
              <div className="w-full rounded-2xl border border-border bg-muted py-4 text-center text-sm uppercase tracking-wider text-muted-foreground">
                Out of Stock — Check back soon
              </div>
            ) : (
              <>
                <button
                  onClick={handleAdd}
                  className="w-full rounded-2xl bg-primary py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground shadow-md transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5"
                >
                  Add to bag
                </button>

                <button
                  onClick={handleBuy}
                  className="w-full rounded-2xl border-2 border-gold py-4 text-sm font-medium uppercase tracking-widest text-gold transition-all duration-300 hover:bg-gold hover:text-white hover:shadow-lg hover:-translate-y-0.5"
                >
                  Buy now
                </button>

                <a
                  href={whatsappOrderUrl(product.name, size ?? "—")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!size) {
                      e.preventDefault();
                      toast.error("Please select a size");
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 text-sm font-medium uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:bg-[#1ebe5a] hover:shadow-lg hover:-translate-y-0.5"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.81 11.81 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                  </svg>
                  Order via WhatsApp
                </a>
              </>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-8 space-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
            <p>Free shipping on orders over ₦100,000</p>
            <p>Easy 30-day returns</p>
          </div>
        </div>
      </div>
    </div>
  );
}