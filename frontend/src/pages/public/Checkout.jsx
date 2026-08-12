import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, MessageCircle } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { orderApi } from "../../api/orders";

export default function Checkout() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    shippingAddress: "",
    shippingCountry: "",
    shippingCity: "",
    recipientName: "",
    recipientPhone: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.shippingAddress || !form.shippingCountry) {
      setError("Address and country are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await orderApi.checkout({
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        ...form,
      });
      clearCart();
      navigate(`/dashboard/orders/${res.data.order._id}`, {
        state: { justCreated: true },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Checkout failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <button onClick={() => navigate("/cart")} className="inline-flex items-center gap-1.5 text-sm font-semibold text-inkSoft hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to cart
      </button>

      <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="lg:col-span-2">
          <p className="eyebrow">Almost there</p>
          <h1 className="display mt-3 text-4xl">Where's this headed?</h1>
          <p className="mt-2 text-inkSoft">
            Fill in the destination. Payment is arranged directly with our team after you place the order.
          </p>

          <div className="mt-8 rounded-card border border-line bg-cream p-6 shadow-soft sm:p-7">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">Destination</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="field-label">Street address *</label>
                <input name="shippingAddress" value={form.shippingAddress} onChange={handleChange} className="input" placeholder="House number, street, nearest landmark" required />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">Country *</label>
                  <input name="shippingCountry" value={form.shippingCountry} onChange={handleChange} className="input" placeholder="Nigeria" required />
                </div>
                <div>
                  <label className="field-label">City</label>
                  <input name="shippingCity" value={form.shippingCity} onChange={handleChange} className="input" placeholder="Abuja" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">Recipient name</label>
                  <input name="recipientName" value={form.recipientName} onChange={handleChange} className="input" placeholder="Who should receive it?" />
                </div>
                <div>
                  <label className="field-label">Recipient phone</label>
                  <input name="recipientPhone" value={form.recipientPhone} onChange={handleChange} className="input" placeholder="+234…" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-card border border-amber-300/60 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
            <p className="flex items-start gap-2.5">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
              Payment is handled directly with our team via WhatsApp or Telegram after your order is
              placed. Once you've paid, upload proof from your dashboard and we'll confirm it.
            </p>
          </div>

          {error && (
            <p className="mt-5 rounded-input border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button type="submit" className="btn-primary mt-6 w-full py-3" disabled={loading}>
            {loading ? "Placing your order…" : "Place order"}
          </button>
        </form>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-card border border-line bg-cream p-6 shadow-soft">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">Order summary</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {items.map((i) => (
                <li key={i.productId} className="flex justify-between gap-3 text-inkSoft">
                  <span className="truncate">
                    {i.quantity}× {i.name}
                  </span>
                  <span className="shrink-0 font-semibold text-ink">
                    ${(i.price * i.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="font-bold text-ink">Total</span>
              <span className="display text-3xl text-pine">${totalAmount.toFixed(2)}</span>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-inkSoft">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
              Your order is pending until our team confirms it. You'll receive a tracking code once approved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
