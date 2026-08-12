import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AuthShell from "../../components/ui/AuthShell";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    country: "",
    city: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Join the desk"
      title={
        <>
          Ship with people
          <br />
          <span className="italic text-pine">you can call.</span>
        </>
      }
      sub="Create your account to place orders, upload payment proof, and follow every parcel on a live map."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">Full name *</label>
            <input name="name" value={form.name} onChange={handleChange} className="input" placeholder="Ada Okafor" required />
          </div>
          <div>
            <label className="field-label">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="input" placeholder="+234…" />
          </div>
        </div>

        <div>
          <label className="field-label">Email address *</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} className="input" placeholder="you@example.com" required />
        </div>

        <div>
          <label className="field-label">Password *</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="input"
            placeholder="At least 6 characters"
            minLength={6}
            required
          />
        </div>

        <div>
          <label className="field-label">Delivery address</label>
          <input name="address" value={form.address} onChange={handleChange} className="input" placeholder="Street, building, nearest landmark" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label">Country</label>
            <input name="country" value={form.country} onChange={handleChange} className="input" placeholder="Nigeria" />
          </div>
          <div>
            <label className="field-label">City</label>
            <input name="city" value={form.city} onChange={handleChange} className="input" placeholder="Lagos" />
          </div>
        </div>

        {error && (
          <p className="rounded-input border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
          {loading ? "Setting up your desk…" : "Create account"}
        </button>
      </form>

      <p className="mt-7 border-t border-line pt-6 text-center text-sm text-inkSoft">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-ember hover:underline">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
