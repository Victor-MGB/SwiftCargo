import { useAuth } from "../../context/AuthContext";
import { User, Mail, Phone, MapPin, ShieldCheck, Building2 } from "lucide-react";

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function ClientProfile() {
  const { user } = useAuth();

  const details = [
    { icon: User, label: "Full name", value: user?.name },
    { icon: Mail, label: "Email", value: user?.email },
    { icon: Phone, label: "Phone", value: user?.phone || "—" },
    { icon: MapPin, label: "Address", value: user?.address || "—" },
    { icon: Building2, label: "City", value: user?.city || "—" },
    { icon: Building2, label: "Country", value: user?.country || "—" },
  ];

  return (
    <div>
      <p className="eyebrow">Account</p>
      <h1 className="display mt-2 text-3xl sm:text-4xl">Profile & details</h1>
      <p className="mt-1.5 text-inkSoft">The details our dispatch team uses to reach you.</p>

      <div className="mt-8 overflow-hidden rounded-card border border-line bg-cream shadow-soft">
        <div className="flex flex-col gap-4 border-b border-line bg-paper p-6 sm:flex-row sm:items-center">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-ember font-display text-xl font-semibold text-white">
            {initials(user?.name)}
          </span>
          <div>
            <p className="display text-2xl text-ink">{user?.name}</p>
            <p className="mt-0.5 flex items-center gap-2 text-sm text-inkSoft">
              {user?.country || user?.city ? `${user.city ? user.city + ", " : ""}${user.country || ""}` : "Client account"}
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Active
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {details.map((d) => (
            <div key={d.label} className="flex items-start gap-3 p-5">
              <d.icon className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={1.9} />
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-inkSoft">{d.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold text-ink">{d.value || "—"}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-card border border-line bg-cream p-5 text-sm shadow-soft">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ember" strokeWidth={1.9} />
        <p className="leading-relaxed text-inkSoft">
          Need to update these details? Message our desk on WhatsApp or Telegram and we'll sort it
          with you directly — keeps it fast and keeps your account safe.
        </p>
      </div>
    </div>
  );
}
