export default function StatCard({ label, value, icon: Icon, tone = "pine", hint }) {
  const tones = {
    pine: "bg-pine text-cream",
    ember: "bg-ember text-white",
    amber: "bg-amber-100 text-amber-800",
    green: "bg-emerald-100 text-emerald-800",
    gray: "bg-paper text-ink",
  };

  return (
    <div className="group relative overflow-hidden rounded-card border border-line bg-cream p-5 shadow-soft transition-shadow hover:shadow-lift">
      <div className="flex items-center justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-btn ${tones[tone]}`}>
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </span>
      </div>
      <p className="display mt-4 text-3xl text-ink">{value ?? "—"}</p>
      <p className="mt-1 text-[13px] font-semibold tracking-tight text-inkSoft">{label}</p>
      {hint && <p className="mt-1 text-[11px] text-inkSoft/70">{hint}</p>}
    </div>
  );
}
