export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 grid gap-12 md:grid-cols-3 md:items-start">
        
        {/* Brand */}
        <div>
          <img
            src="/src/assets/safwah_logo.svg"
            alt="SAFWAH"
            className="h-16 w-auto brightness-0 invert"
          />
          <p className="mt-4 text-sm text-primary-foreground/70 max-w-xs leading-relaxed">
            Premium Arabic calligraphy streetwear. Heavyweight tees, hoodies and sweatshirts, made to last.
          </p>
        </div>

        {/* Shop */}
        <div className="text-sm">
          <h4 className="text-gold uppercase tracking-[0.2em] text-xs mb-4">Shop</h4>
          <ul className="space-y-3 text-primary-foreground/70">
            <li className="hover:text-gold cursor-pointer transition-colors">Oversized T-shirts</li>
            <li className="hover:text-gold cursor-pointer transition-colors">Hoodies</li>
            <li className="hover:text-gold cursor-pointer transition-colors">Sweatshirts</li>
          </ul>
        </div>

        {/* Care */}
        <div className="text-sm">
          <h4 className="text-gold uppercase tracking-[0.2em] text-xs mb-4">Care</h4>
          <ul className="space-y-3 text-primary-foreground/70">
            <li className="hover:text-gold cursor-pointer transition-colors">Shipping & Returns</li>
            <li className="hover:text-gold cursor-pointer transition-colors">Size Guide</li>
            <li className="hover:text-gold cursor-pointer transition-colors">Contact</li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10 py-6 px-4">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/50">
          <span>© {new Date().getFullYear()} SAFWAH. All rights reserved.</span>
          <span>Premium Islamic Clothing · Lagos, Nigeria 🇳🇬</span>
        </div>
      </div>
    </footer>
  );
}