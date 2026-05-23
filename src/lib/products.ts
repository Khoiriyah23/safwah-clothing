import hero from "@/assets/hero.jpg";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";

// Map DB-stored paths to imported asset URLs.
const map: Record<string, string> = {
  "/src/assets/hero.jpg": hero,
  "/src/assets/product-1.jpg": p1,
  "/src/assets/product-2.jpg": p2,
  "/src/assets/product-3.jpg": p3,
  "/src/assets/product-4.jpg": p4,
  "/src/assets/product-5.jpg": p5,
  "/src/assets/product-6.jpg": p6,
};

export function resolveImage(url: string): string {
  return map[url] ?? url;
}

export const heroImage = hero;
