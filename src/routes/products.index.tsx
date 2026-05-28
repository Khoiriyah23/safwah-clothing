import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage, formatNGN } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  component: Products,
  head: () => ({
    meta: [
      { title: "Collection — SAFWAH" },
      { name: "description", content: "Browse the full SAFWAH collection of Arabic calligraphy oversized t-shirts, hoodies and sweatshirts." },
    ],
  }),
});

function Products() {
  const { data, isLoading } = useQuery({
    queryKey: ["products", "all"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").order("created_at");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16">
      <div className="mb-10 md:mb-14">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">Collection</p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl text-primary">All pieces</h1>
        <p className="mt-3 text-sm text-muted-foreground max-w-lg">
          A curated edit of SAFWAH calligraphy essentials. Each piece is made to be worn, loved, and kept.
        </p>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
        {data?.map((p) => (
          <Link
            key={p.id}
            to="/products/$slug"
            params={{ slug: p.slug }}
            className="group block"
          >
            {/* Updated: Added rounded corners and hover shadow to the image container */}
            <div className="aspect-[3/4] overflow-hidden bg-accent rounded-[1.5rem] shadow-md group-hover:shadow-xl transition-shadow duration-300">
              <img
                src={resolveImage(p.image_url)}
                alt={p.name}
                width={900}
                height={1100}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-4">
              <p className="text-[10px] uppercase tracking-wider text-gold">{p.category}</p>
              <h3 className="font-serif text-lg text-primary mt-1">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{formatNGN(p.price)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}