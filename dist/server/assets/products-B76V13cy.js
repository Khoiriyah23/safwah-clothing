const p1 = "/assets/p1-DI8bpG8t.jpg";
const p2 = "/assets/p2-7K-okQpa.jpg";
const p3 = "/assets/p3-DjOnCK_-.jpg";
const p4 = "/assets/p4-ByH4iq3_.jpg";
const p5 = "/assets/p5-gJJi4FoQ.jpg";
const map = {
  "/src/assets/p1.jpg": p1,
  "/src/assets/p2.jpg": p2,
  "/src/assets/p3.jpg": p3,
  "/src/assets/p4.jpg": p4,
  "/src/assets/p5.jpg": p5
};
function resolveImage(url) {
  if (url.startsWith("http")) return url;
  return map[url] ?? url;
}
const WHATSAPP_NUMBER = "2349131578384";
function formatNGN(value) {
  const n = typeof value === "string" ? Number(value) : value;
  return `₦${Math.round(n).toLocaleString("en-NG")}`;
}
function whatsappOrderUrl(productName, size) {
  const message = `Asalaamu alaikum, I'd like to order: ${productName} (Size: ${size}). Is it available?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export {
  formatNGN as f,
  resolveImage as r,
  whatsappOrderUrl as w
};
