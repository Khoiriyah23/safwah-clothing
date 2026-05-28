import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage, formatNGN } from "@/lib/products";
import { ArrowRight,Shirt, Feather, HeartHandshake} from "lucide-react";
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

          <div className="order-1 md:order-2 flex justify-center md:justify-end">
  {/* Image Container: Reduced size with max-width, square aspect ratio, and large border radius */}
  <div className="relative w-full max-w-[500px] aspect-square overflow-hidden rounded-[2.5rem] shadow-2xl border border-primary/5 group">
    {heroImages.map((img, i) => (
      <img
        key={i}
        src={img}
        alt="SAFWAH collection"
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out ${
          i === currentHero ? "opacity-100 scale-100" : "opacity-0 scale-110"
        }`}
      />
    ))}

    {/* Modernized Floating Label: Glassmorphism effect */}
    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
      <div className="bg-background/40 backdrop-blur-md border border-white/20 px-5 py-3 rounded-2xl text-[10px] md:text-xs uppercase tracking-[0.2em] text-primary shadow-lg">
        <span className="opacity-60 block mb-1">Featured Item</span>
        <span className="font-medium">Bismillah Oversized Tee · ₦15,000</span>
      </div>

      {/* Repositioned Dot indicators: More subtle and integrated */}
      <div className="flex gap-1.5 mb-2 mr-2">
        {heroImages.slice(0, 5).map((_, i) => ( // Showing first 5 for cleaner UI
          <button
            key={i}
            onClick={() => setCurrentHero(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 transition-all duration-500 rounded-full ${
              i === currentHero ? "w-8 bg-gold" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>

    {/* Subtle Overlay Gradient for better text readability */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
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
      <h3 className="font-serif text-lg text-primary">{p.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{formatNGN(p.price)}</p>
    </div>
  </Link>
))}
        </div>
      </section>

      {/* Promise */}
            {/* Promise */}
      <section className="border-y border-border bg-accent/40">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 grid gap-8 md:grid-cols-3">
          {[
            { t: "Premium Garments", d: "Heavyweight cotton and fleece, garment-dyed for depth, built to hold shape wash after wash.", icon: Shirt },
            { t: "Arabic Calligraphy", d: "Original hand-drawn calligraphy prints, screen-printed and embroidered for lasting detail.", icon: Feather },
            { t: "Made to Wear", d: "Boxy, oversized cuts designed for everyday comfort without sacrificing the silhouette.", icon: HeartHandshake },
          ].map((b) => (
            <div key={b.t} className="bg-background/50 p-8 rounded-[1.5rem] shadow-lg text-center border border-primary/5 transition-all duration-300 hover:shadow-xl hover:border-gold/20">
              {b.icon && <b.icon className="mx-auto h-10 w-10 text-gold mb-4" />}
              <h3 className="font-serif text-xl text-primary">{b.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}