import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { adminApi } from "../../api/admin";
import { Users, Search } from "lucide-react";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    adminApi
      .listClients()
      .then((res) => setClients(res.data.clients))
      .finally(() => setLoading(false));
  }, []);

  const filtered = clients.filter(
    (c) =>
      !query.trim() ||
      c.name?.toLowerCase().includes(query.toLowerCase()) ||
      c.email?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <p className="eyebrow">Accounts</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">Clients</h1>
      <p className="mt-1.5 text-inkSoft">Everyone registered with the desk, and their activity.</p>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-inkSoft" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email…"
            className="input pl-9"
          />
        </div>
        <p className="text-sm text-inkSoft">
          <span className="font-bold text-ink">{filtered.length}</span> client{filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mt-5 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        {loading ? (
          <div className="space-y-3 p-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 animate-pulse rounded-input bg-paper" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <Users className="h-9 w-9 text-inkSoft" strokeWidth={1.5} />
            <p className="mt-3 font-semibold text-ink">
              {clients.length === 0 ? "No registered clients yet." : "No clients match that search."}
            </p>
            <p className="mt-1 text-sm text-inkSoft">
              {clients.length === 0 ? "New accounts will appear here as people register." : "Try a different name or email."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="tbl w-full min-w-[640px] text-sm">
              <thead className="border-b border-line bg-paper/60">
                <tr>
                  <th>Client</th>
                  <th>Email</th>
                  <th>Country</th>
                  <th className="text-center">Orders</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((c) => (
                  <tr key={c._id} className="transition-colors hover:bg-paper">
                    <td>
                      <Link to={`/admin/clients/${c._id}`} className="group flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-pine font-display text-xs font-semibold text-cream">
                          {initials(c.name)}
                        </span>
                        <span className="font-semibold text-pine group-hover:underline">{c.name}</span>
                      </Link>
                    </td>
                    <td className="text-inkSoft">{c.email}</td>
                    <td className="text-inkSoft">{c.country || "—"}</td>
                    <td className="text-center">
                      <span className="inline-flex min-w-[2rem] justify-center rounded-full bg-paper px-2 py-0.5 text-xs font-bold text-ink">
                        {c.orderCount}
                      </span>
                    </td>
                    <td className="text-inkSoft">
                      {new Date(c.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
