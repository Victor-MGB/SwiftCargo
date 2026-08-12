import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Boxes, Clock, CheckCircle2, ArrowRight, PlusCircle } from "lucide-react";
import { orderApi } from "../../api/orders";
import StatusBadge from "../../components/ui/StatusBadge";
import StatCard from "../../components/ui/StatCard";

export default function ClientOverview() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderApi
      .myOrders()
      .then((res) => setOrders(res.data.orders))
      .finally(() => setLoading(false));
  }, []);

  const pending = orders.filter((o) => !["delivered", "rejected"].includes(o.status)).length;
  const delivered = orders.filter((o) => o.status === "delivered").length;
  const inTransit = orders.filter((o) => o.status === "in_transit").length;

  return (
    <div>
      <p className="eyebrow">Dashboard</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">Good to see you.</h1>
      <p className="mt-1.5 text-inkSoft">Here's how your shipments are doing today.</p>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total orders" value={orders.length} icon={Boxes} tone="pine" />
        <StatCard label="In progress" value={pending} icon={Clock} tone="amber" hint={inTransit > 0 ? `${inTransit} on the road now` : undefined} />
        <StatCard label="Delivered" value={delivered} icon={CheckCircle2} tone="green" />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-ink">Recent shipments</h2>
          <p className="text-sm text-inkSoft">Your latest activity, in one glance.</p>
        </div>
        <Link
          to="/dashboard/orders"
          className="inline-flex items-center gap-1 text-sm font-bold text-ember hover:underline"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-input bg-paper" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <Boxes className="mx-auto h-9 w-9 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-3 font-semibold text-ink">No shipments yet.</p>
            <p className="mt-1 text-sm text-inkSoft">Place your first order and we'll take it from there.</p>
            <Link to="/services" className="btn-primary mt-5 inline-flex px-5">
              <PlusCircle className="h-4 w-4" /> Start a shipment
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {orders.slice(0, 5).map((o) => (
              <li key={o._id}>
                <Link
                  to={`/dashboard/orders/${o._id}`}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-semibold tracking-tight text-pine">
                        {o.trackingCode}
                      </span>
                      <span className="hidden text-xs text-inkSoft sm:inline">
                        {o.items?.length || 0} item{o.items?.length === 1 ? "" : "s"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-inkSoft">
                      ${o.totalAmount.toFixed(2)} · {new Date(o.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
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
