import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, PackageX, ScanLine } from "lucide-react";
import { orderApi } from "../../api/orders";
import TrackingMapView from "../../components/map/TrackingMapView";
import StatusBadge from "../../components/ui/StatusBadge";
import OrderTimeline from "../../components/ui/OrderTimeline";

export default function TrackShipment() {
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState(searchParams.get("code") || "");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function runTrack(trackCode) {
    if (!trackCode.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await orderApi.track(trackCode.trim());
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not find that tracking code.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (searchParams.get("code")) runTrack(searchParams.get("code"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    runTrack(code);
  }

  return (
    <div>
      <section className="border-b border-line bg-paper">
        <div className="dot-grid mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <p className="eyebrow justify-center">Parcel lookup</p>
          <h1 className="display mt-4 text-4xl leading-tight sm:text-5xl">
            Where is it <span className="italic text-pine">right now?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-inkSoft">
            Type in the tracking code you received from our team and we'll show you exactly what we've confirmed.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-xl gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-inkSoft" />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. SC-7K4P9QRT"
                className="input py-3 pl-10 uppercase tracking-wide"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0 px-6" disabled={loading}>
              {loading ? <span className="animate-pulse">Locating…</span> : <ScanLine className="h-5 w-5" />}
              <span className="hidden sm:inline">Track</span>
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {error && (
          <div className="flex flex-col items-center rounded-card border border-dashed border-lineDark bg-cream py-14 text-center">
            <PackageX className="h-10 w-10 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-4 font-semibold text-ink">{error}</p>
            <p className="mt-1 text-sm text-inkSoft">Double-check the code, or ring the desk if you believe this is a mistake.</p>
          </div>
        )}

        {result && (
          <div className="space-y-6">
            <div className="rounded-card border border-line bg-cream p-6 shadow-soft sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-inkSoft">Tracking code</p>
                  <p className="mt-1 font-mono text-2xl font-semibold tracking-tight text-pine">{result.order.trackingCode}</p>
                </div>
                <StatusBadge status={result.order.status} />
              </div>

              <OrderTimeline status={result.order.status} />

              {result.order.status === "pending_approval" && (
                <p className="mt-5 rounded-input border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                  This shipment is still pending our team's approval. Location details will appear here once it's confirmed.
                </p>
              )}

              {result.order.items?.length > 0 && (
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-sm font-bold tracking-tight text-ink">Contents</p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-inkSoft">
                    {result.order.items.map((item, i) => (
                      <li key={i} className="flex justify-between">
                        <span>
                          {item.quantity}× {item.nameSnapshot}
                        </span>
                        <span className="font-semibold text-ink">
                          ${(item.priceSnapshot * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {result.order.adminNote && (
                <p className="mt-5 rounded-input border border-line bg-paper px-4 py-3 text-sm text-inkSoft">
                  <span className="font-bold text-ink">Note from SwiftCargo: </span>
                  {result.order.adminNote}
                </p>
              )}
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-bold tracking-tight text-ink">Confirmed location</p>
                {result.location && (
                  <p className="text-[11px] text-inkSoft">
                    Updated {new Date(result.location.updatedAt).toLocaleString()}
                  </p>
                )}
              </div>
              <TrackingMapView location={result.location} />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
