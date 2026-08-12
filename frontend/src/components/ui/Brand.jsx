export default function Brand({ inverse = false, mark = "pine", size = "md" }) {
  const dims = size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`relative grid shrink-0 place-items-center rounded-[10px] ${dims} ${
          mark === "pine" ? "bg-pine" : "bg-ember"
        }`}
      >
        <svg viewBox="0 0 40 40" fill="none" className="h-4/5 w-4/5" aria-hidden="true">
          <circle cx="11" cy="10" r="3" fill={mark === "pine" ? "#FBF9F3" : "#FBF9F3"} />
          <circle cx="29" cy="30" r="3" fill="#E4572E" />
          <path
            d="M11 10 C 16 14, 21 6, 26 12 S 27 26, 29 30"
            stroke={mark === "pine" ? "#FBF9F3" : "#FBF9F3"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 5"
          />
        </svg>
      </span>
      <span
        className={`font-display font-semibold tracking-tight ${text} ${
          inverse ? "text-cream" : "text-ink"
        }`}
      >
        Swift<span className="text-ember">Cargo</span>
      </span>
    </span>
  );
}
