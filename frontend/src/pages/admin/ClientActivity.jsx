import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { adminApi } from "../../api/admin";
import StatusBadge from "../../components/ui/StatusBadge";
import { ArrowLeft, ArrowRight, Mail, Phone, MapPin, Package, Building2 } from "lucide-react";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function AdminClientActivity() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    adminApi.getClientActivity(id).then((res) => setData(res.data));
  }, [id]);

  if (!data) return <p className="py-10 text-sm text-inkSoft">Loading…</p>;

  const { client, orders } = data;

  return (
    <div>
      <Link to="/admin/clients" className="inline-flex items-center gap-1.5 text-sm font-semibold text-inkSoft hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to clients
      </Link>

      <div className="mt-5 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        <div className="flex flex-col gap-4 border-b border-line bg-paper p-6 sm:flex-row sm:items-center">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ember font-display text-lg font-semibold text-white">
            {initials(client.name)}
          </span>
          <div>
            <h1 className="display text-2xl text-ink">{client.name}</h1>
            <p className="text-sm text-inkSoft">
              {client.country || client.city ? `${client.city ? client.city + ", " : ""}${client.country || ""}` : "Client account"}
            </p>
          </div>
          <div className="sm:ml-auto">
            <span className="pill border-emerald-200 bg-emerald-50 text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Active client
            </span>
          </div>
        </div>

        <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2">
          <div className="flex items-center gap-3 p-5">
            <Mail className="h-4 w-4 shrink-0 text-ember" />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-inkSoft">Email</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{client.email}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 p-5">
            <Phone className="h-4 w-4 shrink-0 text-ember" />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-inkSoft">Phone</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{client.phone || "—"}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 p-5">
            <MapPin className="h-4 w-4 shrink-0 text-ember" />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-inkSoft">Address</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{client.address || "—"}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 p-5">
            <Building2 className="h-4 w-4 shrink-0 text-ember" />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-inkSoft">Country</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">{client.country || "—"}</dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
            <Package className="h-5 w-5 text-ember" /> Order history
          </h2>
          <p className="text-sm text-inkSoft">
            <span className="font-bold text-ink">{orders.length}</span> shipment{orders.length === 1 ? "" : "s"} on file
          </p>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        {orders.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-inkSoft">No orders from this client yet.</p>
        ) : (
          <ul className="divide-y divide-line">
            {orders.map((o) => (
              <li key={o._id}>
                <Link
                  to={`/admin/orders/${o._id}`}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-paper"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-semibold tracking-tight text-pine">{o.trackingCode}</p>
                    <p className="mt-0.5 text-[13px] text-inkSoft">
                      ${o.totalAmount.toFixed(2)} ·{" "}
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
