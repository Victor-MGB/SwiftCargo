import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, Boxes, Clock, Receipt, Truck, ArrowRight, CheckCircle2 } from "lucide-react";
import { adminApi } from "../../api/admin";
import { orderApi } from "../../api/orders";
import StatusBadge from "../../components/ui/StatusBadge";
import StatCard from "../../components/ui/StatCard";

export default function AdminOverview() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminApi.dashboardStats(),
      orderApi.adminList(),
    ])
      .then(([s, o]) => {
        setStats(s.data);
        setRecentOrders(o.data.orders.slice(0, 6));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <p className="eyebrow">Console</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">Dispatch overview</h1>
      <p className="mt-1.5 text-inkSoft">A snapshot of everything moving through the desk.</p>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total clients" value={stats?.totalClients} icon={Users} tone="gray" />
        <StatCard label="Total orders" value={stats?.totalOrders} icon={Boxes} tone="pine" />
        <StatCard label="Awaiting approval" value={stats?.pendingOrders} icon={Clock} tone="amber" />
        <StatCard label="Proofs to review" value={stats?.pendingProofs} icon={Receipt} tone="ember" />
        <StatCard label="In transit" value={stats?.ordersInTransit} icon={Truck} tone="green" />
      </div>

      <div className="mt-10 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-ink">Latest orders</h2>
          <p className="text-sm text-inkSoft">Newest arrivals in the queue.</p>
        </div>
        <Link
          to="/admin/orders"
          className="inline-flex items-center gap-1 text-sm font-bold text-ember hover:underline"
        >
          Open full queue <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-4 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-input bg-paper" />
            ))}
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <Boxes className="h-9 w-9 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-3 font-semibold text-ink">No orders yet.</p>
            <p className="mt-1 text-sm text-inkSoft">Create a guest order or wait for registered clients.</p>
            <Link to="/admin/orders/new" className="btn-primary mt-5 inline-flex px-5">
              Create guest order
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {recentOrders.map((o) => (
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
                      {new Date(o.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })}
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

      {stats?.pendingProofs > 0 && (
        <Link
          to="/admin/payment-proofs"
          className="mt-6 flex items-center gap-3 rounded-card border border-amber-300/60 bg-amber-50 px-5 py-4 text-sm text-amber-900 transition-colors hover:bg-amber-100"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>
            <span className="font-bold">{stats.pendingProofs} payment proof{stats.pendingProofs === 1 ? "" : "s"}</span>{" "}
            waiting for your review. Approving them keeps payments moving.
          </span>
          <ArrowRight className="ml-auto h-4 w-4 shrink-0" />
        </Link>
      )}
    </div>
  );
}
