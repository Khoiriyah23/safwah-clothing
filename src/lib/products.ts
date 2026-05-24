import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";

const map: Record<string, string> = {
  "/src/assets/p1.jpg": p1,
  "/src/assets/p2.jpg": p2,
  "/src/assets/p3.jpg": p3,
  "/src/assets/p4.jpg": p4,
  "/src/assets/p5.jpg": p5,
};

export function resolveImage(url: string): string {
  // If it's a full URL (Supabase Storage) use it directly
  if (url.startsWith("http")) return url;
  // Otherwise resolve from local assets map
  return map[url] ?? url;
}

export const WHATSAPP_NUMBER = "2349131578384";

export function formatNGN(value: number | string): string {
  const n = typeof value === "string" ? Number(value) : value;
  return `₦${Math.round(n).toLocaleString("en-NG")}`;
}

export function whatsappOrderUrl(productName: string, size: string): string {
  const message = `Asalaamu alaikum, I'd like to order: ${productName} (Size: ${size}). Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}