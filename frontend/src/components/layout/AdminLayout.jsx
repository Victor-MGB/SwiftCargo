import { useState } from "react";
import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Boxes,
  PlusCircle,
  ShoppingBag,
  Receipt,
  Users,
  LogOut,
  X,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../notifications/NotificationBell";

const links = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/orders", label: "Order queue", icon: Boxes, end: false },
  { to: "/admin/orders/new", label: "Create guest order", icon: PlusCircle, end: false },
  { to: "/admin/products", label: "Products", icon: ShoppingBag, end: false },
  { to: "/admin/payment-proofs", label: "Payment proofs", icon: Receipt, end: false },
  { to: "/admin/clients", label: "Clients", icon: Users, end: false },
];

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-cream/10 px-5">
        <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-[10px] bg-ember">
            <svg viewBox="0 0 40 40" fill="none" className="h-4/5 w-4/5" aria-hidden="true">
              <circle cx="11" cy="10" r="3" fill="#FBF9F3" />
              <circle cx="29" cy="30" r="3" fill="#FBF9F3" />
              <path
                d="M11 10 C 16 14, 21 6, 26 12 S 27 26, 29 30"
                stroke="#FBF9F3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 5"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-cream">
            Swift<span className="text-ember">Cargo</span>
          </span>
        </Link>
        <span className="rounded-full border border-cream/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream/60">
          Dispatch
        </span>
      </div>

      <div className="px-5 pt-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cream/40">Console</p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-btn px-3 py-2.5 text-sm font-semibold tracking-tight transition-colors ${
                isActive
                  ? "bg-ember text-white shadow-soft"
                  : "text-cream/65 hover:bg-cream/10 hover:text-cream"
              }`
            }
          >
            <link.icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-cream/10 p-4">
        <div className="rounded-card bg-cream/5 p-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cream/40">Signed in as</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ember font-display text-sm font-semibold text-white">
              {initials(user?.name)}
            </span>
            <p className="min-w-0 truncate text-sm font-bold tracking-tight text-cream">{user?.name}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-btn border border-cream/15 py-2.5 text-sm font-semibold text-cream/70 transition-colors hover:border-ember/50 hover:text-ember-soft"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 bg-pine-deep lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-pine-deep/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-pine-deep shadow-pop">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 z-10 grid h-9 w-9 place-items-center rounded-btn border border-cream/15 text-cream"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-cream px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-btn border border-line bg-paper text-ink lg:hidden"
              aria-label="Open menu"
            >
              <span className="flex flex-col gap-1">
                <span className="h-0.5 w-4 bg-current" />
                <span className="h-0.5 w-4 bg-current" />
                <span className="h-0.5 w-2.5 bg-current" />
              </span>
            </button>
            <div>
              <p className="text-sm font-bold tracking-tight text-ink">Dispatch console</p>
              <p className="hidden text-xs text-inkSoft sm:block">
                Managing deliveries as <span className="font-semibold text-ink">{user?.name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-inkSoft sm:flex">
              <ShieldCheck className="h-3.5 w-3.5 text-ember" /> Admin access
            </span>
            <NotificationBell />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
