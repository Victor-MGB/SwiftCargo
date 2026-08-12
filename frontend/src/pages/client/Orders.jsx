import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../../api/orders";
import StatusBadge from "../../components/ui/StatusBadge";
import { Boxes, ArrowRight, ArrowUpRight } from "lucide-react";

const FILTERS = [
  { value: "", label: "All shipments" },
  { value: "active", label: "Active" },
  { value: "delivered", label: "Delivered" },
];

export default function ClientOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    orderApi
      .myOrders()
      .then((res) => {
        let list = res.data.orders;
        if (filter === "active") list = list.filter((o) => !["delivered", "rejected"].includes(o.status));
        if (filter === "delivered") list = list.filter((o) => o.status === "delivered");
        setOrders(list);
      })
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <div>
      <p className="eyebrow">Shipment history</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">My orders</h1>
      <p className="mt-1.5 text-inkSoft">Every parcel we've moved for you, newest first.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full border px-4 py-1.5 text-xs font-bold tracking-tight transition-colors ${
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
            <p className="mt-3 font-semibold text-ink">
              {filter ? "No shipments match this view." : "You haven't placed any orders yet."}
            </p>
            <Link to="/services" className="btn-primary mt-5 inline-flex px-5">
              Browse the shop <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {orders.map((o) => (
              <li key={o._id}>
                <Link
                  to={`/dashboard/orders/${o._id}`}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-sm font-semibold tracking-tight text-pine">
                        {o.trackingCode}
                      </span>
                      <span className="text-xs text-inkSoft">
                        {o.items?.length || 0} item{o.items?.length === 1 ? "" : "s"} · $
                        {o.totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-inkSoft">
                      {o.shippingCountry || ""}
                      {o.shippingCity ? ` · ${o.shippingCity}` : ""} ·{" "}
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
