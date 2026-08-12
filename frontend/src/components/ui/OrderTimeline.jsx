import { CheckCircle2 } from "lucide-react";

export const ORDER_STEPS = [
  { key: "pending_approval", label: "Order placed", note: "We're checking your details" },
  { key: "awaiting_payment", label: "Awaiting payment", note: "Arranging payment with you" },
  { key: "paid_pending_confirmation", label: "Payment review", note: "Confirming your payment" },
  { key: "approved", label: "Approved", note: "Parcel checked & sealed" },
  { key: "in_transit", label: "In transit", note: "On the road to you" },
  { key: "delivered", label: "Delivered", note: "Handed over & confirmed" },
];

const STEP_INDEX = Object.fromEntries(ORDER_STEPS.map((s, i) => [s.key, i]));

export default function OrderTimeline({ status, horizontal = true }) {
  const idx = STEP_INDEX[status];
  if (idx === undefined) return null;

  if (!horizontal) {
    return (
      <ol className="relative ml-2 space-y-0">
        {ORDER_STEPS.map((s, i) => {
          const done = status === "delivered" ? i < idx : i < idx || (status === "approved" && i < idx);
          const reached = status !== "rejected" && i <= idx;
          return (
            <li key={s.key} className="relative flex gap-3.5 pb-6 last:pb-0">
              <span
                className={`z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                  done
                    ? "border-emerald-500 bg-emerald-500 text-white"
                    : reached
                    ? "border-ember bg-ember-wash text-ember"
                    : "border-lineDark bg-cream text-inkSoft"
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : reached ? (
                  <span className="h-2 w-2 rounded-full bg-ember" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-lineDark" />
                )}
              </span>
              <div className="pt-0.5">
                <p className={`text-sm font-bold tracking-tight ${reached ? "text-ink" : "text-inkSoft/60"}`}>
                  {s.label}
                </p>
                {reached && <p className="text-xs text-inkSoft">{s.note}</p>}
              </div>
              {i < ORDER_STEPS.length - 1 && (
                <span className="absolute left-[11px] top-6 h-[calc(100%-1.25rem)] w-px bg-line" />
              )}
            </li>
          );
        })}
      </ol>
    );
  }

  const active = idx;
  const done = (i) => (status === "delivered" ? i < idx : i < idx) || (status === "rejected" ? false : false);

  return (
    <div className="mt-6">
      <div className="flex">
        {ORDER_STEPS.map((s, i) => {
          const isDone = done(i);
          const isCurrent = i === active && status !== "delivered";
          return (
            <div key={s.key} className="relative flex-1">
              <div className="flex items-center">
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                    isDone
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : isCurrent
                      ? "border-ember bg-ember-wash text-ember"
                      : "border-lineDark bg-cream text-inkSoft"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : isCurrent ? (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-ember" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-lineDark" />
                  )}
                </span>
                {i < ORDER_STEPS.length - 1 && (
                  <span className={`h-0.5 flex-1 ${isDone ? "bg-emerald-500" : "bg-lineDark"}`} />
                )}
              </div>
              <p
                className={`mt-2 hidden text-[11px] font-bold tracking-tight sm:block ${
                  isCurrent || isDone ? "text-ink" : "text-inkSoft/70"
                }`}
              >
                {s.label}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-inkSoft sm:hidden">
        {ORDER_STEPS[Math.min(idx, ORDER_STEPS.length - 1)].label}
      </p>
    </div>
  );
}
