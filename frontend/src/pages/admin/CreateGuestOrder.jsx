import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, User, MapPin, Package, ClipboardList, CheckCircle2, ArrowLeft } from "lucide-react";
import { orderApi } from "../../api/orders";

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-card border border-line bg-cream p-6 shadow-soft">
      <h2 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
        <Icon className="h-4 w-4 text-ember" strokeWidth={1.9} /> {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function AdminCreateGuestOrder() {
  const navigate = useNavigate();
  const [guest, setGuest] = useState({ name: "", phone: "", email: "", address: "", country: "", city: "" });
  const [shipping, setShipping] = useState({ shippingAddress: "", shippingCountry: "", shippingCity: "", recipientName: "", recipientPhone: "" });
  const [items, setItems] = useState([{ nameSnapshot: "", priceSnapshot: "", quantity: 1 }]);
  const [adminNote, setAdminNote] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdCode, setCreatedCode] = useState("");

  function updateItem(index, field, value) {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, [field]: value } : it)));
  }

  function addItem() {
    setItems((prev) => [...prev, { nameSnapshot: "", priceSnapshot: "", quantity: 1 }]);
  }

  function removeItem(index) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!guest.name || !guest.address || !guest.country) {
      setError("Guest name, address, and country are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await orderApi.createGuestOrder({
        guestDetails: guest,
        items: items.filter((it) => it.nameSnapshot),
        shippingAddress: shipping.shippingAddress || guest.address,
        shippingCountry: shipping.shippingCountry || guest.country,
        shippingCity: shipping.shippingCity || guest.city,
        recipientName: shipping.recipientName,
        recipientPhone: shipping.recipientPhone,
        adminNote,
      });
      setCreatedCode(res.data.order.trackingCode);
    } catch (err) {
      setError(err.response?.data?.message || "Could not create the order.");
    } finally {
      setLoading(false);
    }
  }

  if (createdCode) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="relative overflow-hidden rounded-card border border-line bg-cream p-8 text-center shadow-soft">
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-600">
              <CheckCircle2 className="h-7 w-7 text-white" />
            </span>
            <h1 className="display mt-5 text-3xl">Guest order created</h1>
            <p className="mt-2 text-sm text-inkSoft">
              Share this tracking code with the client so they can follow their shipment.
            </p>
            <p className="mt-6 rounded-input border-2 border-dashed border-pine/40 bg-paper py-4 font-mono text-2xl font-semibold tracking-tight text-pine">
              {createdCode}
            </p>
            <p className="mt-3 text-xs text-inkSoft">
              The order is pending approval — the client won't see any status until you approve it.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={() => navigate("/admin/orders")} className="btn-outline">
                Go to orders
              </button>
              <button
                onClick={() => {
                  setCreatedCode("");
                  setGuest({ name: "", phone: "", email: "", address: "", country: "", city: "" });
                  setItems([{ nameSnapshot: "", priceSnapshot: "", quantity: 1 }]);
                }}
                className="btn-primary"
              >
                Create another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="eyebrow">New entry</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">Create a guest order</h1>
      <p className="mt-1.5 text-inkSoft">
        For clients who'd rather not register — collect their details and generate a tracking code to share.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-6">
        <Section icon={User} title="Guest details">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label">Full name *</label>
              <input value={guest.name} onChange={(e) => setGuest({ ...guest, name: e.target.value })} className="input" placeholder="Client's full name" required />
            </div>
            <div>
              <label className="field-label">Phone</label>
              <input value={guest.phone} onChange={(e) => setGuest({ ...guest, phone: e.target.value })} className="input" placeholder="+234…" />
            </div>
            <div>
              <label className="field-label">Email</label>
              <input type="email" value={guest.email} onChange={(e) => setGuest({ ...guest, email: e.target.value })} className="input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="field-label">Country *</label>
              <input value={guest.country} onChange={(e) => setGuest({ ...guest, country: e.target.value })} className="input" placeholder="Nigeria" required />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label">Address *</label>
              <input value={guest.address} onChange={(e) => setGuest({ ...guest, address: e.target.value })} className="input" placeholder="Street, building, nearest landmark" required />
            </div>
            <div>
              <label className="field-label">City</label>
              <input value={guest.city} onChange={(e) => setGuest({ ...guest, city: e.target.value })} className="input" placeholder="Lagos" />
            </div>
          </div>
        </Section>

        <Section icon={MapPin} title="Recipient & shipping">
          <p className="mb-4 text-xs text-inkSoft">Leave blank to ship to the guest's own address.</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label">Recipient name</label>
              <input value={shipping.recipientName} onChange={(e) => setShipping({ ...shipping, recipientName: e.target.value })} className="input" />
            </div>
            <div>
              <label className="field-label">Recipient phone</label>
              <input value={shipping.recipientPhone} onChange={(e) => setShipping({ ...shipping, recipientPhone: e.target.value })} className="input" />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label">Shipping address</label>
              <input value={shipping.shippingAddress} onChange={(e) => setShipping({ ...shipping, shippingAddress: e.target.value })} className="input" placeholder="Defaults to guest address" />
            </div>
          </div>
        </Section>

        <Section icon={Package} title="Parcel contents">
          <div className="space-y-4">
            {items.map((item, i) => (
              <div key={i} className="rounded-input border border-line bg-paper p-4">
                <div className="flex items-end gap-3">
                  <div className="flex-1">
                    <label className="field-label">Description</label>
                    <input
                      value={item.nameSnapshot}
                      onChange={(e) => updateItem(i, "nameSnapshot", e.target.value)}
                      className="input"
                      placeholder="e.g. Documents parcel"
                    />
                  </div>
                  <div className="w-28">
                    <label className="field-label">Price ($)</label>
                    <input
                      type="number"
                      min="0"
                      value={item.priceSnapshot}
                      onChange={(e) => updateItem(i, "priceSnapshot", e.target.value)}
                      className="input"
                    />
                  </div>
                  <div className="w-20">
                    <label className="field-label">Qty</label>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateItem(i, "quantity", e.target.value)}
                      className="input"
                    />
                  </div>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(i)}
                      className="mb-1 grid h-9 w-9 place-items-center rounded-btn border border-line text-inkSoft transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button type="button" onClick={addItem} className="inline-flex items-center gap-1.5 text-sm font-bold text-ember hover:underline">
              <Plus className="h-4 w-4" /> Add another item
            </button>
          </div>
        </Section>

        <Section icon={ClipboardList} title="Internal note">
          <input
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
            className="input"
            placeholder="e.g. Paid via WhatsApp, confirmed with client directly"
          />
        </Section>

        {error && (
          <p className="rounded-input border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="btn-primary px-7 py-3" disabled={loading}>
            {loading ? "Creating…" : "Create order & generate code"}
          </button>
          <button type="button" onClick={() => navigate("/admin/orders")} className="inline-flex items-center gap-1.5 text-sm font-semibold text-inkSoft hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
