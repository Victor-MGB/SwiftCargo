import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil, X, ImagePlus, Save, PackageX } from "lucide-react";
import { productApi } from "../../api/products";
import { assetUrl } from "../../config";

const emptyForm = { name: "", description: "", price: "", category: "" };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    const res = await productApi.adminList();
    setProducts(res.data.products);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setForm(emptyForm);
    setImageFile(null);
    setEditingId(null);
    setShowForm(true);
    setError("");
  }

  function openEdit(product) {
    setForm({ name: product.name, description: product.description, price: product.price, category: product.category });
    setImageFile(null);
    setEditingId(product._id);
    setShowForm(true);
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!editingId && !imageFile) {
      setError("Please choose a product image.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (imageFile) formData.append("image", imageFile);

      if (editingId) {
        await productApi.update(editingId, formData);
      } else {
        await productApi.create(formData);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save product.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product? This can't be undone.")) return;
    await productApi.remove(id);
    load();
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Catalogue</p>
          <h1 className="display mt-2 text-3xl sm:text-4xl">Products</h1>
          <p className="mt-1.5 text-inkSoft">Goods clients can order from the storefront.</p>
        </div>
        <button onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" /> Post new item
        </button>
      </div>

      {showForm && (
        <div className="mt-6 rounded-card border border-pine/40 bg-cream shadow-lift">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <h2 className="text-sm font-bold tracking-tight text-ink">
              {editingId ? "Edit item" : "New item"}
            </h2>
            <button onClick={() => setShowForm(false)} className="text-inkSoft hover:text-ink" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label">Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="e.g. 5kg Electronics Box" required />
              </div>
              <div>
                <label className="field-label">Category</label>
                <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input" placeholder="Electronics" />
              </div>
            </div>
            <div className="mt-4">
              <label className="field-label">Description *</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="textarea" rows={3} placeholder="What is it, and what makes it worth shipping?" required />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label">Price (USD) *</label>
                <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input" required />
              </div>
              <div>
                <label className="field-label">Image {editingId ? "(leave blank to keep current)" : "*"}</label>
                <label className="flex cursor-pointer items-center gap-2 rounded-input border border-dashed border-lineDark bg-paper px-3.5 py-2.5 text-sm text-inkSoft transition-colors hover:border-pine">
                  <ImagePlus className="h-4 w-4" />
                  {imageFile ? imageFile.name : "Choose image…"}
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} />
                </label>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-input border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>
            )}

            <button type="submit" className="btn-primary mt-6 px-6" disabled={saving}>
              {saving ? "Saving…" : editingId ? "Save changes" : "Post item"}
            </button>
          </form>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          [1, 2, 3].map((i) => <div key={i} className="h-72 animate-pulse rounded-card border border-line bg-cream" />)
        ) : products.length === 0 ? (
          <div className="col-span-full flex flex-col items-center rounded-card border border-dashed border-lineDark bg-cream py-16 text-center">
            <PackageX className="h-9 w-9 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-3 font-semibold text-ink">No products yet.</p>
            <p className="mt-1 text-sm text-inkSoft">Post your first item so clients have something to order.</p>
          </div>
        ) : (
          products.map((p) => (
            <div key={p._id} className="group flex flex-col overflow-hidden rounded-card border border-line bg-cream shadow-soft transition-shadow hover:shadow-lift">
              <div className="relative h-40 overflow-hidden bg-paper">
                <img src={assetUrl(p.imageUrl)} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                {!p.isAvailable && (
                  <span className="absolute left-3 top-3 rounded-full bg-pine-deep/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
                    Hidden
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold tracking-tight text-ink">{p.name}</h3>
                  <span className="display shrink-0 text-pine">${p.price.toFixed(2)}</span>
                </div>
                {p.category && (
                  <span className="mt-1.5 w-fit rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-inkSoft">
                    {p.category}
                  </span>
                )}
                <p className="mt-2 flex-1 text-xs leading-relaxed text-inkSoft line-clamp-2">{p.description}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => openEdit(p)} className="btn-outline flex-1 py-2 text-xs">
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="grid h-9 w-9 place-items-center rounded-btn border border-line text-inkSoft transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    aria-label="Delete product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
