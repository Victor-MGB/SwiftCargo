import { useState } from "react";
import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Boxes, Search, User, LogOut, X, ArrowUpRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import NotificationBell from "../notifications/NotificationBell";
import Brand from "../ui/Brand";

const links = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/dashboard/orders", label: "My orders", icon: Boxes, end: false },
  { to: "/dashboard/profile", label: "Profile & details", icon: User, end: false },
  { to: "/track", label: "Track a parcel", icon: Search, end: false },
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
      <div className="flex h-16 items-center border-b border-line px-5">
        <Link to="/" onClick={onNavigate}>
          <Brand size="sm" />
        </Link>
      </div>

      <div className="px-5 pt-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-inkSoft">My desk</p>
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
                  ? "bg-pine text-cream shadow-soft"
                  : "text-inkSoft hover:bg-cream hover:text-ink"
              }`
            }
          >
            <link.icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-line p-4">
        <div className="flex items-center gap-3 rounded-card bg-paper p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ember font-display text-sm font-semibold text-white">
            {initials(user?.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold tracking-tight text-ink">{user?.name}</p>
            <p className="truncate text-[11px] text-inkSoft">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-btn border border-line py-2.5 text-sm font-semibold text-inkSoft transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </div>
  );
}

export default function ClientLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-line bg-cream lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-pine-deep/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-cream shadow-pop">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 z-10 grid h-9 w-9 place-items-center rounded-btn border border-line bg-cream text-ink"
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
            <p className="text-sm text-inkSoft">
              Welcome back, <span className="font-bold text-ink">{user?.name?.split(" ")[0]}</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/services"
              className="hidden items-center gap-1.5 rounded-btn border border-line px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-lineDark sm:flex"
            >
              Ship something <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <NotificationBell />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
