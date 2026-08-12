import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  PhoneCall,
  Warehouse,
  MapPin,
  CheckCircle2,
  Package,
  ScanLine,
} from "lucide-react";

export default function Landing() {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  function handleTrack(e) {
    e.preventDefault();
    if (!code.trim()) return;
    navigate(`/track?code=${encodeURIComponent(code.trim())}`);
  }

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full border border-lineDark/40" />
        <div className="pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full border border-lineDark/30" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow">Nigeria's honest delivery desk</p>
            <h1 className="display mt-5 text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">
              We move what matters.
              <br />
              <span className="italic text-pine">And tell you exactly</span>
              <br />
              <span className="text-ember">where it is.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-inkSoft">
              No silent shipments. Every parcel is checked by a real person, and you get a live
              map view from pickup to doorstep — across all 36 states.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary px-6 py-3 text-[15px]">
                Book a shipment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="btn-outline px-6 py-3 text-[15px]">
                See what we ship
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-line">
              {[
                { v: "12,400+", l: "parcels moved" },
                { v: "36", l: "states covered" },
                { v: "48 hrs", l: "avg. delivery" },
              ].map((s) => (
                <div key={s.l} className="px-4 first:pl-0">
                  <p className="display text-2xl text-ink sm:text-3xl">{s.v}</p>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-inkSoft">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tracking card visual */}
          <div className="lg:col-span-5">
            <div className="rise relative mx-auto max-w-sm">
              <div className="absolute -inset-3 -z-10 rotate-2 rounded-card bg-pine/90" />
              <div className="rounded-card border border-line bg-cream p-6 shadow-pop">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-inkSoft">
                      Tracking code
                    </p>
                    <p className="mt-1 font-mono text-lg font-semibold tracking-tight text-ink">
                      SC-7K4P9QRT
                    </p>
                  </div>
                  <span className="pill border-ember/40 bg-ember-wash text-ember">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember" /> In transit
                  </span>
                </div>

                {/* Route mini-map */}
                <div className="relative mt-5 h-40 overflow-hidden rounded-input border border-line bg-pine-deep dot-grid-light">
                  <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full" fill="none">
                    <path
                      d="M28 128 C 80 128, 70 40, 120 44 S 180 44, 172 30"
                      stroke="#F08B5E"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="route-dash"
                    />
                    <circle cx="28" cy="128" r="5" fill="#FBF9F3" />
                    <circle cx="172" cy="30" r="6" fill="#E4572E" />
                    <text x="12" y="146" fill="#FBF9F3" fontSize="10" fontFamily="Archivo" fontWeight="600">
                      LAGOS
                    </text>
                    <text x="150" y="22" fill="#FBF9F3" fontSize="10" fontFamily="Archivo" fontWeight="600">
                      ABUJA
                    </text>
                  </svg>
                </div>

                <div className="mt-5 space-y-3.5">
                  {[
                    { label: "Picked up in Lagos", note: "Confirmed by dispatch desk · Tue 09:14", done: true },
                    { label: "Cleared at Oshodi hub", note: "Checked & sealed · Tue 15:02", done: true },
                    { label: "Arriving in Abuja", note: "ETA tomorrow before 4pm", done: false },
                  ].map((s, i) => (
                    <div key={s.label} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        {s.done ? (
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-600">
                            <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                          </span>
                        ) : (
                          <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-dashed border-ember/60">
                            <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                          </span>
                        )}
                        {i < 2 && <span className="mt-1 w-px flex-1 bg-line" />}
                      </div>
                      <div className="pb-1">
                        <p className={`text-sm font-semibold tracking-tight ${s.done ? "text-ink" : "text-inkSoft"}`}>
                          {s.label}
                        </p>
                        <p className="text-xs text-inkSoft">{s.note}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleTrack} className="mt-6 flex gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-inkSoft" />
                    <input
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="Track your own parcel"
                      className="input pl-9 uppercase"
                    />
                  </div>
                  <button type="submit" className="btn-dark shrink-0 px-4" aria-label="Track">
                    <ScanLine className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Simple by design</p>
              <h2 className="display mt-4 text-4xl leading-tight">
                Three steps.
                <br />
                No runaround.
              </h2>
              <p className="mt-4 max-w-sm text-inkSoft">
                We kept the process deliberately boring on purpose — because reliable should be
                boring. Predictable. Dependable.
              </p>
              <Link to="/register" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ember hover:underline">
                Create an account <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <div className="relative">
                <div className="absolute left-6 top-4 hidden h-px w-[calc(100%-6rem)] bg-line lg:block" />
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {[
                    {
                      n: "01",
                      icon: Package,
                      title: "Request a shipment",
                      desc: "Pick from our catalog or just describe what you're sending. Tell us where it's headed.",
                    },
                    {
                      n: "02",
                      icon: ShieldCheck,
                      title: "We confirm & move it",
                      desc: "A real person checks your payment and details before your parcel is ever loaded.",
                    },
                    {
                      n: "03",
                      icon: MapPin,
                      title: "Follow it live",
                      desc: "Get a tracking code and watch your parcel move on the map until it's at the door.",
                    },
                  ].map((s) => (
                    <div key={s.n} className="relative rounded-card border border-line bg-paper p-6 shadow-soft">
                      <span className="font-display text-sm italic text-ember">Step {s.n}</span>
                      <span className="mt-4 grid h-11 w-11 place-items-center rounded-btn border border-line bg-cream">
                        <s.icon className="h-5 w-5 text-pine" strokeWidth={1.8} />
                      </span>
                      <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-inkSoft">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHAT WE SHIP ============ */}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">The cargo desk</p>
              <h2 className="display mt-4 text-4xl leading-tight">Whatever it is, we get it there.</h2>
            </div>
            <Link to="/services" className="btn-outline shrink-0">
              Browse the shop <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Package, title: "Documents & parcels", desc: "Envelopes, contracts, IDs and small boxes — handled gently, priced fairly." },
              { icon: ShoppingBags, title: "Goods & marketplace items", desc: "From Jumia pickups to market runs, we collect and deliver to the door." },
              { icon: Warehouse, title: "Warehouse & bulking", desc: "Consolidate multiple small orders into one shipment and save on cost." },
              { icon: PhoneCall, title: "Marketplace pickups", desc: "We buy or collect on your behalf, check it, and ship it — receipts included." },
            ].map((f) => (
              <div key={f.title} className="group rounded-card border border-line bg-cream p-6 shadow-soft transition-colors hover:border-pine/40">
                <span className="grid h-11 w-11 place-items-center rounded-btn bg-pine text-cream">
                  <f.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base font-bold tracking-tight text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkSoft">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHY US / SPLIT ============ */}
      <section className="border-b border-line bg-pine-deep text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="eyebrow">Why we're different</p>
            <h2 className="display mt-4 text-4xl leading-tight">
              Your parcel is never
              <span className="italic text-ember-soft"> a mystery.</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-cream/75">
              Most tracking pages just guess. Ours can't — because a human on our team has to check
              a parcel and approve each update before you ever see it. If it hasn't moved, we'll
              tell you it hasn't moved.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Every update verified by a real person before it's shown to you",
                "Direct line to the dispatch desk — real humans, not bots",
                "Payment confirmed before a single box is loaded",
              ].map((t) => (
                <div key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ember" strokeWidth={1.8} />
                  <p className="text-[15px] leading-relaxed text-cream/90">{t}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dispatch note card */}
          <div className="flex items-center">
            <div className="relative ml-0 w-full rounded-card border border-cream/15 bg-pine p-7 shadow-pop lg:ml-8">
              <span className="absolute -top-3 left-6 rounded-full bg-ember px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                Dispatch note
              </span>
              <blockquote className="font-display text-xl italic leading-relaxed text-cream/90 sm:text-2xl">
                "We don't update a parcel's location 'just in case'. When you see Lagos → Abuja on
                your screen, it's because our driver already cleared the last checkpoint."
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-cream font-display text-sm font-semibold text-pine">
                  AD
                </span>
                <div>
                  <p className="text-sm font-bold text-cream">Ada Okafor</p>
                  <p className="text-xs text-cream/60">Dispatch lead, Lagos hub</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-card border border-line bg-cream p-10 shadow-soft sm:p-14">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="eyebrow">Ready when you are</p>
                <h2 className="display mt-4 text-4xl leading-tight">
                  First shipment? We'll walk you through it.
                </h2>
                <p className="mt-4 text-inkSoft">
                  Set up an account in under a minute, or just send us your parcel details on
                  WhatsApp and we'll take it from there.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <Link to="/register" className="btn-primary px-6 py-3 text-[15px]">
                  Create free account <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/track" className="btn-outline px-6 py-3 text-[15px]">
                  Track a parcel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ShoppingBags({ className, strokeWidth }) {
  return (
    <svg
      className={className}
      strokeWidth={strokeWidth}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d="M4 7h16l-1.5 13.5a2 2 0 0 1-2 1.5h-9a2 2 0 0 1-2-1.5L4 7z" />
      <path d="M8.5 7V6a3.5 3.5 0 0 1 7 0v1" />
    </svg>
  );
}
