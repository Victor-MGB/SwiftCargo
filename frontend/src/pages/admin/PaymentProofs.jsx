import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, XCircle, Receipt, ArrowUpRight } from "lucide-react";
import { orderApi } from "../../api/orders";
import { assetUrl } from "../../config";

const FILTERS = [
  { value: "pending", label: "Pending review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "", label: "All" },
];

export default function AdminPaymentProofs() {
  const [proofs, setProofs] = useState([]);
  const [filter, setFilter] = useState("pending");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await orderApi.listPaymentProofs(filter || undefined);
    setProofs(res.data.paymentProofs);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function handleReview(id, status) {
    await orderApi.reviewPaymentProof(id, status);
    load();
  }

  return (
    <div>
      <p className="eyebrow">Reviews</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">Payment proofs</h1>
      <p className="mt-1.5 text-inkSoft">
        Screenshots clients upload after paying us. Approve them to keep orders moving.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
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

      <div className="mt-5 space-y-4">
        {loading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-28 animate-pulse rounded-card border border-line bg-cream" />
            ))}
          </div>
        ) : proofs.length === 0 ? (
          <div className="flex flex-col items-center rounded-card border border-dashed border-lineDark bg-cream py-16 text-center">
            <Receipt className="h-9 w-9 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-3 font-semibold text-ink">Nothing here right now.</p>
            <p className="mt-1 text-sm text-inkSoft">Proofs will show up here as clients upload them.</p>
          </div>
        ) : (
          proofs.map((p) => (
            <div
              key={p._id}
              className="flex flex-col gap-4 rounded-card border border-line bg-cream p-5 shadow-soft sm:flex-row sm:items-center"
            >
              <a href={assetUrl(p.fileUrl)} target="_blank" rel="noreferrer" className="shrink-0">
                <img src={assetUrl(p.fileUrl)} alt="Payment proof" className="h-16 w-16 rounded-input border border-line object-cover" />
              </a>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    to={`/admin/orders/${p.order?._id}`}
                    className="inline-flex items-center gap-1 font-mono text-sm font-semibold tracking-tight text-pine hover:underline"
                  >
                    {p.order?.trackingCode} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className={`pill ${p.status === "pending" ? "border-amber-200 bg-amber-50 text-amber-800" : p.status === "approved" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-red-200 bg-red-50 text-red-800"}`}>
                    {p.status === "pending" ? "Pending review" : p.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink">
                  {p.client?.name || "Guest"} · <span className="text-inkSoft">{p.client?.email || "—"}</span>
                </p>
                {p.note && <p className="mt-0.5 text-xs text-inkSoft">"{p.note}"</p>}
              </div>
              {p.status === "pending" && (
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => handleReview(p._id, "approved")} className="btn-primary px-4 py-2 text-xs">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button onClick={() => handleReview(p._id, "rejected")} className="btn-outline px-4 py-2 text-xs">
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
