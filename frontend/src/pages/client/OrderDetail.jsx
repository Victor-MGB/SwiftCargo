import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { UploadCloud, CheckCircle2, Copy, ArrowLeft, MapPin, Package, User, Phone, CalendarDays, FileImage } from "lucide-react";
import { orderApi } from "../../api/orders";
import StatusBadge from "../../components/ui/StatusBadge";
import TrackingMapView from "../../components/map/TrackingMapView";
import OrderTimeline from "../../components/ui/OrderTimeline";

export default function ClientOrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [trackData, setTrackData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const [proofFile, setProofFile] = useState(null);
  const [note, setNote] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");

  async function load() {
    setLoading(true);
    const mine = await orderApi.myOrders();
    const found = mine.data.orders.find((o) => o._id === id);
    setOrder(found || null);

    if (found) {
      const t = await orderApi.track(found.trackingCode).catch(() => null);
      setTrackData(t?.data || null);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  function copyCode() {
    navigator.clipboard.writeText(order.trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleUploadProof(e) {
    e.preventDefault();
    if (!proofFile) return;
    setUploading(true);
    setUploadMessage("");
    try {
      const formData = new FormData();
      formData.append("proof", proofFile);
      formData.append("note", note);
      await orderApi.uploadPaymentProof(order._id, formData);
      setUploadMessage("Payment proof uploaded. Our team will review it shortly.");
      setProofFile(null);
      setNote("");
      load();
    } catch (err) {
      setUploadMessage(err.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  if (loading) return <p className="py-10 text-sm text-inkSoft">Loading…</p>;
  if (!order) return <p className="py-10 text-sm text-inkSoft">Order not found.</p>;

  const canUploadProof = ["pending_approval", "awaiting_payment"].includes(order.status);

  return (
    <div>
      <Link to="/dashboard/orders" className="inline-flex items-center gap-1.5 text-sm font-semibold text-inkSoft hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to orders
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-inkSoft">Tracking code</p>
          <div className="mt-1.5 flex items-center gap-2.5">
            <h1 className="font-mono text-2xl font-semibold tracking-tight text-pine sm:text-3xl">
              {order.trackingCode}
            </h1>
            <button
              onClick={copyCode}
              className="grid h-9 w-9 place-items-center rounded-btn border border-line bg-cream text-inkSoft transition-colors hover:text-pine"
              aria-label="Copy tracking code"
            >
              {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mt-6 rounded-card border border-line bg-cream p-6 shadow-soft sm:p-7">
        <p className="text-sm font-bold tracking-tight text-ink">Shipment progress</p>
        <OrderTimeline status={order.status} horizontal={false} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-card border border-line bg-cream p-6 shadow-soft">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">
            <Package className="h-4 w-4 text-ember" /> Contents
          </h2>
          <ul className="mt-4 divide-y divide-line">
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
        </div>

        <div className="rounded-card border border-line bg-cream p-6 shadow-soft">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">
            <MapPin className="h-4 w-4 text-ember" /> Delivery details
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-inkSoft" />
              <div>
                <p className="font-semibold text-ink">Shipping to</p>
                <p className="text-inkSoft">
                  {order.shippingAddress}, {order.shippingCity ? `${order.shippingCity}, ` : ""}{order.shippingCountry}
                </p>
              </div>
            </div>
            {order.recipientName && (
              <div className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-inkSoft" />
                <div>
                  <p className="font-semibold text-ink">Recipient</p>
                  <p className="text-inkSoft">
                    {order.recipientName}
                    {order.recipientPhone ? ` · ${order.recipientPhone}` : ""}
                  </p>
                </div>
              </div>
            )}
            <div className="flex items-start gap-2.5">
              <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-inkSoft" />
              <div>
                <p className="font-semibold text-ink">Placed on</p>
                <p className="text-inkSoft">
                  {new Date(order.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
            </div>
            {order.adminNote && (
              <div className="rounded-input border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">
                <span className="font-bold">Note from SwiftCargo: </span>
                {order.adminNote}
              </div>
            )}
          </dl>
        </div>
      </div>

      {canUploadProof && (
        <div className="mt-6 rounded-card border border-line bg-cream p-6 shadow-soft sm:p-7">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">
            <FileImage className="h-4 w-4 text-ember" /> Upload payment proof
          </h2>
          <p className="mt-2 text-sm text-inkSoft">
            Paid us via WhatsApp or Telegram? Drop a screenshot here so our team can confirm it.
          </p>
          <form onSubmit={handleUploadProof} className="mt-5 space-y-4">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-input border-2 border-dashed border-lineDark bg-paper px-6 py-8 text-center transition-colors hover:border-ember/50">
              <UploadCloud className="h-6 w-6 text-inkSoft" strokeWidth={1.6} />
              {proofFile ? (
                <span className="text-sm font-bold text-pine">{proofFile.name}</span>
              ) : (
                <>
                  <span className="text-sm font-bold text-ink">Choose a screenshot</span>
                  <span className="text-xs text-inkSoft">PNG or JPG of your transfer receipt</span>
                </>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => setProofFile(e.target.files[0])} />
            </label>
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Optional note — e.g. Paid via WhatsApp, ref #1234"
              className="input"
            />
            {uploadMessage && (
              <p className="rounded-input border border-line bg-paper px-4 py-2.5 text-sm text-inkSoft">{uploadMessage}</p>
            )}
            <button type="submit" className="btn-primary px-6" disabled={!proofFile || uploading}>
              {uploading ? "Uploading…" : "Submit for review"}
            </button>
          </form>
        </div>
      )}

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">
            <MapPin className="h-4 w-4 text-ember" /> Confirmed location
          </h2>
          {trackData?.location && (
            <p className="text-[11px] text-inkSoft">
              Updated {new Date(trackData.location.updatedAt).toLocaleString()}
            </p>
          )}
        </div>
        <TrackingMapView location={trackData?.location} />
        {!order.isOrderApproved && (
          <p className="mt-3 rounded-input border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-800">
            Your order is still pending approval. Location updates will appear here once confirmed.
          </p>
        )}
      </div>
    </div>
  );
}
