import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { assetUrl } from "../../config";

export default function Cart() {
  const { items, updateQuantity, removeItem, totalAmount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  function handleCheckout() {
    if (!user) {
      navigate("/login?next=/checkout");
      return;
    }
    navigate("/checkout");
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-paper">
          <ShoppingBag className="h-7 w-7 text-inkSoft" strokeWidth={1.6} />
        </div>
        <h1 className="display mt-6 text-3xl">Your cart is empty.</h1>
        <p className="mx-auto mt-2 max-w-sm text-inkSoft">
          Browse the shop and add something — or just describe your own parcel at checkout.
        </p>
        <Link to="/services" className="btn-primary mt-8 inline-flex px-6">
          Browse the shop <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="eyebrow">Before you ship</p>
      <h1 className="display mt-3 text-4xl">Your cart</h1>
      <p className="mt-2 text-inkSoft">Everything here will be confirmed by a person before it moves.</p>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center gap-4 rounded-card border border-line bg-cream p-4 shadow-soft sm:gap-5"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-input border border-line bg-paper">
                <img src={assetUrl(item.imageUrl)} alt={item.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-bold tracking-tight text-ink">{item.name}</h3>
                <p className="text-sm text-inkSoft">${item.price.toFixed(2)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="grid h-8 w-8 place-items-center rounded-btn border border-line bg-paper hover:bg-paper/70"
                  aria-label="Decrease"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="grid h-8 w-8 place-items-center rounded-btn border border-line bg-paper hover:bg-paper/70"
                  aria-label="Increase"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="display w-20 shrink-0 text-right text-lg text-pine">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                onClick={() => removeItem(item.productId)}
                className="text-inkSoft transition-colors hover:text-red-500"
                aria-label="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-card border border-line bg-cream p-6 shadow-soft">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-inkSoft">Summary</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-inkSoft">
                <dt>Items</dt>
                <dd>{items.reduce((n, i) => n + i.quantity, 0)}</dd>
              </div>
              <div className="flex justify-between text-inkSoft">
                <dt>Delivery</dt>
                <dd>Quoted on confirmation</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="font-bold text-ink">Total</span>
              <span className="display text-3xl text-pine">${totalAmount.toFixed(2)}</span>
            </div>

            <button onClick={handleCheckout} className="btn-primary mt-6 w-full py-3">
              Proceed to checkout <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-inkSoft">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
              Your order stays pending until our team confirms payment and details. Nothing ships on guesswork.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
