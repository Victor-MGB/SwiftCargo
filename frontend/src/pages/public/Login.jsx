import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AuthShell from "../../components/ui/AuthShell";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      const next = searchParams.get("next");
      navigate(next || (user.role === "admin" ? "/admin" : "/dashboard"));
    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title={
        <>
          Log in to your
          <br />
          <span className="italic text-pine">shipment desk.</span>
        </>
      }
      sub="Your parcels, tracking codes, and payment history — all in one calm, simple place."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="field-label">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="field-label !mb-0">Password</label>
            <span className="text-xs font-medium text-inkSoft">min. 6 characters</span>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            placeholder="••••••••"
            required
          />
        </div>

        {error && (
          <p className="rounded-input border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
          {loading ? "Signing you in…" : "Log in"}
        </button>
      </form>

      <div className="mt-7 space-y-2.5 border-t border-line pt-6 text-center text-sm">
        <p className="text-inkSoft">
          New to SwiftCargo?{" "}
          <Link to="/register" className="font-bold text-ember hover:underline">
            Create an account
          </Link>
        </p>
        <p className="text-[13px] text-inkSoft/80">
          Just have a tracking code?{" "}
          <Link to="/track" className="font-semibold text-pine hover:underline">
            Track without logging in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
