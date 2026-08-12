import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingCart, ArrowUpRight, Phone } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import Brand from "../ui/Brand";

const navLinks = [
  { to: "/services", label: "Shop & services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      {/* Utility strip */}
      <div className="hidden border-b border-line bg-pine-deep text-cream lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-[11px] font-medium tracking-tight lg:px-8">
          <span className="text-cream/80">Door-to-door delivery across Nigeria's 36 states</span>
          <div className="flex items-center gap-5">
            <Link to="/track" className="flex items-center gap-1.5 hover:text-ember-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" /> Track a parcel
            </Link>
            <span className="flex items-center gap-1.5 text-cream/80">
              <Phone className="h-3 w-3" /> +234 800 000 0000
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="SwiftCargo home">
          <Brand />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-tight transition-colors ${
                  isActive ? "text-ink" : "text-inkSoft hover:text-ink"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-btn border border-line bg-cream text-ink transition-colors hover:border-lineDark"
            aria-label="Cart"
          >
            <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={1.9} />
            {totalCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-ember px-1 text-[10px] font-bold text-white">
                {totalCount}
              </span>
            )}
          </Link>

          {user ? (
            <button
              onClick={() => navigate(user.role === "admin" ? "/admin" : "/dashboard")}
              className="btn-dark py-2.5"
            >
              {user.role === "admin" ? "Open admin console" : "My dashboard"}
              <ArrowUpRight className="h-4 w-4" />
            </button>
          ) : (
            <>
              <Link to="/login" className="btn-ghost py-2.5">
                Log in
              </Link>
              <Link to="/register" className="btn-primary py-2.5">
                Ship with us
              </Link>
            </>
          )}
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-btn border border-line bg-cream md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5 text-ink" /> : <Menu className="h-5 w-5 text-ink" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-btn px-3 py-2.5 text-sm font-semibold text-inkSoft hover:bg-cream"
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/track"
              onClick={() => setOpen(false)}
              className="rounded-btn px-3 py-2.5 text-sm font-semibold text-inkSoft hover:bg-cream"
            >
              Track a parcel
            </NavLink>
            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="rounded-btn px-3 py-2.5 text-sm font-semibold text-inkSoft hover:bg-cream"
            >
              Cart {totalCount > 0 && `(${totalCount})`}
            </Link>
          </nav>
          <div className="mt-4 flex flex-col gap-2.5">
            {user ? (
              <Link
                to={user.role === "admin" ? "/admin" : "/dashboard"}
                onClick={() => setOpen(false)}
                className="btn-dark"
              >
                {user.role === "admin" ? "Open admin console" : "My dashboard"}
              </Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-outline">
                  Log in
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary">
                  Ship with us
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
