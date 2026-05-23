export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="font-serif text-2xl tracking-[0.25em]">SAFWAH</div>
          <p className="mt-3 text-sm text-primary-foreground/70 max-w-xs">
            Premium Arabic calligraphy streetwear. Heavyweight tees, hoodies and sweatshirts, made to last.
          </p>
        </div>
        <div className="text-sm">
          <h4 className="text-gold uppercase tracking-wider text-xs mb-3">Shop</h4>
          <ul className="space-y-2 text-primary-foreground/70">
            <li>Oversized T-shirts</li>
            <li>Hoodies</li>
            <li>Sweatshirts</li>
          </ul>
        </div>
        <div className="text-sm">
          <h4 className="text-gold uppercase tracking-wider text-xs mb-3">Care</h4>
          <ul className="space-y-2 text-primary-foreground/70">
            <li>Shipping & Returns</li>
            <li>Size Guide</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} SAFWAH. All rights reserved.
      </div>
    </footer>
  );
}
