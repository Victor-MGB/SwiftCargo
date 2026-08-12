import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../../api/orders";
import StatusBadge from "../../components/ui/StatusBadge";
import { Boxes, ArrowRight, PlusCircle, ListFilter } from "lucide-react";

const FILTERS = [
  { value: "", label: "All" },
  { value: "pending_approval", label: "Pending approval" },
  { value: "awaiting_payment", label: "Awaiting payment" },
  { value: "paid_pending_confirmation", label: "Payment review" },
  { value: "approved", label: "Approved" },
  { value: "in_transit", label: "In transit" },
  { value: "delivered", label: "Delivered" },
  { value: "rejected", label: "Rejected" },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    orderApi
      .adminList(filter || undefined)
      .then((res) => setOrders(res.data.orders))
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Queue</p>
          <h1 className="display mt-2 text-3xl sm:text-4xl">All orders</h1>
          <p className="mt-1.5 text-inkSoft">Registered and guest shipments in one place.</p>
        </div>
        <Link to="/admin/orders/new" className="btn-primary">
          <PlusCircle className="h-4 w-4" /> Create guest order
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <ListFilter className="h-4 w-4 text-inkSoft" />
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold tracking-tight transition-colors ${
              filter === f.value
                ? "border-pine bg-pine text-cream"
                : "border-line bg-cream text-inkSoft hover:border-lineDark hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded-input bg-paper" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <Boxes className="h-9 w-9 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-3 font-semibold text-ink">Nothing matches this filter.</p>
            <p className="mt-1 text-sm text-inkSoft">Try a different status, or come back after new orders land.</p>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {orders.map((o) => (
              <li key={o._id}>
                <Link
                  to={`/admin/orders/${o._id}`}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm font-semibold tracking-tight text-pine">
                        {o.trackingCode}
                      </span>
                      <span className={`pill ${o.source === "guest" ? "border-purple-200 bg-purple-50 text-purple-800" : "border-sky-200 bg-sky-50 text-sky-800"}`}>
                        {o.source === "guest" ? "Guest" : "Registered"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-inkSoft">
                      {o.source === "guest" ? o.guestDetails?.name : o.client?.name || "—"} · $
                      {o.totalAmount.toFixed(2)} ·{" "}
                      {new Date(o.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <StatusBadge status={o.status} />
                    <ArrowRight className="h-4 w-4 text-inkSoft opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
