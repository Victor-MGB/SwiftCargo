import { useEffect, useState } from "react";
import { ShoppingCart, PackageSearch, ArrowUpRight, ShieldCheck } from "lucide-react";
import { productApi } from "../../api/products";
import { useCart } from "../../context/CartContext";
import { assetUrl } from "../../config";
import PageHero from "../../components/ui/PageHero";

export default function Services() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    productApi
      .list()
      .then((res) => setProducts(res.data.products))
      .finally(() => setLoading(false));
  }, []);

  function handleAdd(product) {
    addItem(product);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1500);
  }

  return (
    <div>
      <PageHero
        eyebrow="The shop"
        title={
          <>
            Goods you can order,
            <br />
            <span className="italic text-pine">delivered to your door.</span>
          </>
        }
        sub="Add anything below to your cart, or simply describe your own parcel when you check out. Every order is confirmed by a person before it ships."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 animate-pulse rounded-card border border-line bg-cream" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center rounded-card border border-dashed border-lineDark bg-cream py-20 text-center">
            <PackageSearch className="h-10 w-10 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-4 font-semibold text-ink">The shelves are being restocked.</p>
            <p className="mt-1 text-sm text-inkSoft">Check back soon — or message us on WhatsApp with what you need.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="group flex flex-col overflow-hidden rounded-card border border-line bg-cream shadow-soft transition-shadow hover:shadow-lift"
              >
                <div className="relative h-52 overflow-hidden bg-paper">
                  <img
                    src={assetUrl(p.imageUrl)}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {p.category && (
                    <span className="absolute left-3 top-3 rounded-full bg-pine-deep/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
                      {p.category}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold tracking-tight text-ink">{p.name}</h3>
                    <span className="display shrink-0 text-xl text-pine">${p.price.toFixed(2)}</span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-inkSoft line-clamp-3">{p.description}</p>
                  <button
                    onClick={() => handleAdd(p)}
                    className={`mt-5 w-full py-2.5 ${
                      addedId === p._id ? "btn-dark" : "btn-primary"
                    }`}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {addedId === p._id ? "Added — good to go" : "Add to cart"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 grid grid-cols-1 gap-5 rounded-card border border-line bg-pine-deep p-8 text-cream sm:grid-cols-3 sm:p-10">
          {[
            { t: "Prices are final", d: "What you see is what you pay. No surprise 'handling fees' at pickup." },
            { t: "Parcel-only shipping", d: "We move goods and documents — never people, never pets." },
            { t: "Verified at every step", d: "A team member confirms each update before it hits your screen." },
          ].map((c) => (
            <div key={c.t} className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ember" strokeWidth={1.8} />
              <div>
                <p className="font-bold tracking-tight text-cream">{c.t}</p>
                <p className="mt-1 text-sm leading-relaxed text-cream/70">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
