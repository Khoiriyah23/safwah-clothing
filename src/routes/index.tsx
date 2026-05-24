import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage, formatNGN } from "@/lib/products";
import { ArrowRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import hero5 from "@/assets/hero-5.jpg";
import hero6 from "@/assets/hero-6.jpg";
import hero7 from "@/assets/hero-7.jpg";
import hero8 from "@/assets/hero-8.jpg";
import hero9 from "@/assets/hero-9.jpg";
import hero10 from "@/assets/hero-10.jpg";
import hero11 from "@/assets/hero-11.jpg";

const heroImages = [
  hero1, hero2, hero3, hero4, hero5,
  hero6, hero7, hero8, hero9, hero10, hero11
];

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "SAFWAH — Premium Islamic Clothing" },
      { name: "description", content: "Premium Arabic calligraphy streetwear. Oversized t-shirts, hoodies and sweatshirts crafted from heavyweight fabrics." },
    ],
  }),
});

function Home() {
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const { data: featured } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("featured", true)
        .order("created_at");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-accent">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:px-6 py-16 md:py-24 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">New Collection</p>
            <h1 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05] text-primary">
              Modesty,<br />refined.
            </h1>
            <p className="mt-6 max-w-md text-base text-muted-foreground leading-relaxed">
              Heavyweight oversized tees, hoodies and sweatshirts finished with hand-drawn Arabic calligraphy prints. Made for everyday wear, built to last.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-primary px-7 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Shop Collection <ArrowRight size={16} />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center px-7 py-3 text-sm uppercase tracking-wider text-primary border border-primary/20 hover:border-gold hover:text-gold transition-colors"
              >
                Discover SAFWAH
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative aspect-[4/5] overflow-hidden">
              {heroImages.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="SAFWAH collection"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                    i === currentHero ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              {/* Dot indicators */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentHero(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === currentHero ? "w-6 bg-gold" : "w-1.5 bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur px-4 py-2 text-xs uppercase tracking-wider text-primary">
                Bismillah Oversized Tee · ₦15,000
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Featured</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl text-primary">Pieces of the season</h2>
          </div>
          <Link to="/products" className="hidden md:inline text-sm uppercase tracking-wider text-primary hover:text-gold">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
          {featured?.map((p) => (
            <Link
              key={p.id}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group block"
            >
              <div className="aspect-[3/4] overflow-hidden bg-accent">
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
                <h3 className="font-serif text-lg text-primary">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{formatNGN(p.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="border-y border-border bg-accent/40">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 grid gap-8 md:grid-cols-3 text-center">
          {[
            { t: "Premium Garments", d: "Heavyweight cotton and fleece, garment-dyed for depth, built to hold shape wash after wash." },
            { t: "Arabic Calligraphy", d: "Original hand-drawn calligraphy prints, screen-printed and embroidered for lasting detail." },
            { t: "Made to Wear", d: "Boxy, oversized cuts designed for everyday comfort without sacrificing the silhouette." },
          ].map((b) => (
            <div key={b.t}>
              <h3 className="font-serif text-xl text-primary">{b.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}