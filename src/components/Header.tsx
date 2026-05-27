import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import logo from "@/assets/safwah_nav_logo.svg";

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const navLink =
    "text-sm tracking-wide uppercase text-primary/80 hover:text-gold transition-colors";

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <button
          aria-label="Menu"
          className="md:hidden text-primary"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Link to="/" className="flex items-center">
<img
  src={logo}
  alt="SAFWAH"
  className="h-16 w-auto"
/>
</Link>

        <nav className="hidden md:flex items-center gap-10">
          <Link to="/" className={navLink} activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>
            Home
          </Link>
          <Link to="/products" className={navLink} activeProps={{ className: "text-gold" }}>
            Collection
          </Link>
        </nav>

        <Link
          to="/cart"
          className="relative text-primary hover:text-gold transition-colors"
          aria-label="Cart"
        >
          <ShoppingBag size={20} />
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-gold-foreground">
              {count}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border/60 bg-background px-4 py-4 flex flex-col gap-4">
          <Link to="/" className={navLink} onClick={() => setOpen(false)}>Home</Link>
          <Link to="/products" className={navLink} onClick={() => setOpen(false)}>Collection</Link>
        </nav>
      )}
    </header>
  );
}
