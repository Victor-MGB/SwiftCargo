const STATUS_STYLES = {
  pending_approval: { label: "Pending review", dot: "bg-amber-500", cls: "bg-amber-50 text-amber-800 border-amber-200" },
  awaiting_payment: { label: "Awaiting payment", dot: "bg-orange-500", cls: "bg-orange-50 text-orange-800 border-orange-200" },
  paid_pending_confirmation: { label: "Payment under review", dot: "bg-sky-500", cls: "bg-sky-50 text-sky-800 border-sky-200" },
  approved: { label: "Approved", dot: "bg-emerald-500", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  in_transit: { label: "In transit", dot: "bg-pine", cls: "bg-pine/10 text-pine border-pine/25" },
  delivered: { label: "Delivered", dot: "bg-emerald-500", cls: "bg-emerald-600 text-white border-emerald-600" },
  rejected: { label: "Rejected", dot: "bg-red-500", cls: "bg-red-50 text-red-800 border-red-200" },
};

export default function StatusBadge({ status, subtle = false }) {
  const s = STATUS_STYLES[status] || {
    label: status || "Unknown",
    dot: "bg-gray-400",
    cls: "bg-gray-50 text-gray-700 border-gray-300",
  };

  return (
    <span className={`pill border ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot} ${subtle ? "" : "animate-pulse"}`} />
      {s.label}
    </span>
  );
}
