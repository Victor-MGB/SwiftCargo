import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  Save,
  MapPin,
  Receipt,
  Truck,
  Copy,
  User,
  Mail,
  Phone,
  Package,
  ClipboardCheck,
} from "lucide-react";
import { orderApi } from "../../api/orders";
import { assetUrl } from "../../config";
import StatusBadge from "../../components/ui/StatusBadge";
import AdminMapPicker from "../../components/map/AdminMapPicker";

const STATUS_OPTIONS = [
  "pending_approval",
  "awaiting_payment",
  "paid_pending_confirmation",
  "approved",
  "in_transit",
  "delivered",
  "rejected",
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

function Panel({ icon: Icon, title, hint, children }) {
  return (
    <section className="rounded-card border border-line bg-cream shadow-soft">
      <div className="border-b border-line px-6 py-4">
        <h2 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
          <Icon className="h-4 w-4 text-ember" strokeWidth={1.9} />
          {title}
        </h2>
        {hint && <p className="mt-0.5 text-xs text-inkSoft">{hint}</p>}
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}

export default function AdminOrderDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [statusDraft, setStatusDraft] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);
  const [statusSaved, setStatusSaved] = useState(false);

  const [newLocation, setNewLocation] = useState(null);
  const [locationNote, setLocationNote] = useState("");
  const [savingLocation, setSavingLocation] = useState(false);

  async function load() {
    setLoading(true);
    const res = await orderApi.adminGet(id);
    setData(res.data);
    setStatusDraft(res.data.order.status);
    setNoteDraft(res.data.order.adminNote || "");
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleStatusSave() {
    setSavingStatus(true);
    setStatusSaved(false);
    try {
      await orderApi.updateStatus(id, { status: statusDraft, adminNote: noteDraft });
      await load();
      setStatusSaved(true);
      setTimeout(() => setStatusSaved(false), 2000);
    } finally {
      setSavingStatus(false);
    }
  }

  async function handleProposeLocation() {
    if (!newLocation) return;
    setSavingLocation(true);
    try {
      await orderApi.proposeLocation(id, { ...newLocation, statusNote: locationNote });
      setLocationNote("");
      setNewLocation(null);
      await load();
    } finally {
      setSavingLocation(false);
    }
  }

  async function handleApproveLocation(locId) {
    await orderApi.approveLocation(locId);
    await load();
  }

  async function handleDiscardLocation(locId) {
    await orderApi.deleteLocation(locId);
    await load();
  }

  async function handleReviewProof(proofId, status) {
    await orderApi.reviewPaymentProof(proofId, status);
    await load();
  }

  if (loading || !data) return <p className="py-10 text-sm text-inkSoft">Loading…</p>;

  const { order, locationHistory, paymentProofs } = data;
  const clientInfo = order.source === "guest" ? order.guestDetails : order.client;

  return (
    <div>
      <Link to="/admin/orders" className="inline-flex items-center gap-1.5 text-sm font-semibold text-inkSoft hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to queue
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-inkSoft">Tracking code</p>
          <h1 className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-pine sm:text-3xl">
            {order.trackingCode}
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <span className={`pill ${order.source === "guest" ? "border-purple-200 bg-purple-50 text-purple-800" : "border-sky-200 bg-sky-50 text-sky-800"}`}>
            {order.source === "guest" ? "Guest order" : "Registered client"}
          </span>
          <StatusBadge status={order.status} />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left column */}
        <div className="space-y-6">
          <Panel icon={User} title={order.source === "guest" ? "Guest details" : "Client details"}>
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pine font-display text-base font-semibold text-cream">
                {initials(clientInfo?.name)}
              </span>
              <div className="min-w-0 flex-1 space-y-2.5">
                <p className="text-base font-bold tracking-tight text-ink">{clientInfo?.name}</p>
                <p className="flex items-center gap-2 text-sm text-inkSoft">
                  <Mail className="h-4 w-4 text-inkSoft/70" /> {clientInfo?.email || "—"}
                </p>
                <p className="flex items-center gap-2 text-sm text-inkSoft">
                  <Phone className="h-4 w-4 text-inkSoft/70" /> {clientInfo?.phone || "—"}
                </p>
                <p className="flex items-start gap-2 text-sm text-inkSoft">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-inkSoft/70" />
                  {order.shippingAddress}
                  {order.shippingCity ? `, ${order.shippingCity}` : ""} · {order.shippingCountry}
                </p>
              </div>
            </div>
          </Panel>

          <Panel icon={Package} title="Contents">
            <ul className="divide-y divide-line">
              {order.items.map((item, i) => (
                <li key={i} className="flex items-center justify-between py-2.5 text-sm first:pt-0">
                  <span className="text-ink">
                    {item.quantity}× {item.nameSnapshot}
                  </span>
                  <span className="font-semibold text-ink">
                    ${(item.priceSnapshot * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-baseline justify-between border-t border-line pt-3.5">
              <span className="font-bold text-ink">Total</span>
              <span className="display text-2xl text-pine">${order.totalAmount.toFixed(2)}</span>
            </div>
          </Panel>

          {paymentProofs.length > 0 && (
            <Panel icon={Receipt} title="Payment proofs">
              <div className="space-y-4">
                {paymentProofs.map((p) => (
                  <div key={p._id} className="rounded-input border border-line bg-paper p-4">
                    <div className="flex items-start gap-3">
                      <a href={assetUrl(p.fileUrl)} target="_blank" rel="noreferrer" className="shrink-0">
                        <img
                          src={assetUrl(p.fileUrl)}
                          alt="Payment proof"
                          className="h-16 w-16 rounded-input border border-line object-cover"
                        />
                      </a>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">{p.note || "No note provided"}</p>
                        <p className="mt-0.5 text-xs text-inkSoft">
                          {new Date(p.createdAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      {p.status === "pending" ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleReviewProof(p._id, "approved")}
                            className="btn-primary px-4 py-1.5 text-xs"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleReviewProof(p._id, "rejected")}
                            className="btn-outline px-4 py-1.5 text-xs"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Reject
                          </button>
                        </div>
                      ) : (
                        <StatusBadge status={p.status === "approved" ? "approved" : "rejected"} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          <Panel icon={Truck} title="Location history" hint="Approved updates are what clients see.">
            <ol className="relative ml-2 space-y-0">
              {locationHistory.length === 0 ? (
                <p className="py-2 text-sm text-inkSoft">No location updates yet.</p>
              ) : (
                locationHistory.map((loc, i) => (
                  <li key={loc._id} className="relative flex gap-3.5 pb-6 last:pb-0">
                    <span
                      className={`z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                        loc.isApproved
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-amber-400 bg-amber-50 text-amber-600"
                      }`}
                    >
                      {loc.isApproved ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-bold tracking-tight text-ink">{loc.label}</p>
                        {loc.isApproved ? (
                          <span className="pill border-emerald-200 bg-emerald-50 text-emerald-800">Approved</span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="pill border-amber-200 bg-amber-50 text-amber-800">Pending</span>
                            <button
                              onClick={() => handleApproveLocation(loc._id)}
                              className="text-xs font-bold text-pine hover:underline"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleDiscardLocation(loc._id)}
                              className="text-xs font-bold text-inkSoft hover:text-red-600 hover:underline"
                            >
                              Discard
                            </button>
                          </div>
                        )}
                      </div>
                      {loc.statusNote && <p className="mt-0.5 text-xs text-inkSoft">{loc.statusNote}</p>}
                      <p className="mt-0.5 text-[11px] text-inkSoft/70">
                        {new Date(loc.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))
              )}
            </ol>
          </Panel>
        </div>

        {/* Right column — controls */}
        <div className="space-y-6">
          <Panel icon={ClipboardCheck} title="Order status" hint="Approving makes the order visible to the client.">
            <div className="space-y-4">
              <div>
                <label className="field-label">Status</label>
                <select
                  value={statusDraft}
                  onChange={(e) => setStatusDraft(e.target.value)}
                  className="select"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Note to client</label>
                <textarea
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  className="textarea"
                  rows={3}
                  placeholder="e.g. Cleared at Oshodi hub, moving to Abuja next"
                />
              </div>
              <button onClick={handleStatusSave} className="btn-primary w-full" disabled={savingStatus}>
                {savingStatus ? (
                  "Saving…"
                ) : statusSaved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> Saved
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save status & note
                  </>
                )}
              </button>
            </div>
          </Panel>

          <Panel icon={MapPin} title="Update location" hint="Search or click the map. Updates stay pending until you approve them.">
            <AdminMapPicker onChange={setNewLocation} />
            <input
              value={locationNote}
              onChange={(e) => setLocationNote(e.target.value)}
              placeholder="Optional note — e.g. checkpoint, customs clearance"
              className="input mt-3"
            />
            <button
              onClick={handleProposeLocation}
              className="btn-dark mt-3 w-full"
              disabled={!newLocation || savingLocation}
            >
              {savingLocation ? "Saving…" : "Propose location update"}
            </button>
            {newLocation && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-pine">
                <MapPin className="h-3.5 w-3.5" /> {newLocation.label}
              </p>
            )}
          </Panel>

          <div className="rounded-card border border-dashed border-lineDark bg-paper p-5">
            <div className="flex items-start gap-3">
              <Copy className="mt-0.5 h-4 w-4 shrink-0 text-inkSoft" />
              <p className="text-xs leading-relaxed text-inkSoft">
                Share <span className="font-mono font-bold text-pine">{order.trackingCode}</span> with the
                client so they can follow this shipment. Status changes stay hidden until you approve the order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
