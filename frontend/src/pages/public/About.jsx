import { Link } from "react-router-dom";
import { ShieldCheck, Users, Target, MapPin, ArrowRight } from "lucide-react";
import PageHero from "../../components/ui/PageHero";

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            Built on the road,
            <br />
            <span className="italic text-pine">not in a boardroom.</span>
          </>
        }
        sub="SwiftCargo started when a few dispatch riders in Lagos got tired of the industry's favourite excuse: 'your package is on the way.' We made a simple promise instead."
      />

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Our mission",
                desc: "Move your goods reliably, with clear communication at every stage — no status updates invented to look busy.",
              },
              {
                icon: ShieldCheck,
                title: "Our promise",
                desc: "Every shipment is manually verified by our team before any status change appears on your screen.",
              },
              {
                icon: Users,
                title: "Our team",
                desc: "A grounded crew of dispatchers, drivers, and hub staff who answer their phones and own every parcel end to end.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-card border border-line bg-paper p-7 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-btn bg-ember text-white">
                  <item.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkSoft">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="eyebrow">How we think</p>
            <h2 className="display mt-4 text-4xl leading-tight">
              Logistics runs on
              <span className="italic text-ember"> trust,</span> not apps.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-inkSoft">
              The software we built is only half the story. The other half is the habit of
              telling people the truth about their cargo — including when the news isn't good.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-0">
              {[
                { year: "2021", title: "Two riders, one promise", desc: "Started moving parcels between Lagos markets on a single motorbike, with phone-number tracking." },
                { year: "2023", title: "The tracking system goes live", desc: "Built our own verification-first tracking so clients stop relying on guesswork." },
                { year: "2024", title: "Hubs in 12 states", desc: "Expanded to inter-state runs with checked-and-sealed loads between major cities." },
                { year: "2026", title: "36 states, one desk", desc: "Nationwide coverage from a single dispatch desk that still answers the phone." },
              ].map((m, i) => (
                <div key={m.year} className="relative flex gap-6 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-pine bg-cream font-mono text-[10px] font-bold text-pine">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < 3 && <span className="mt-2 w-px flex-1 bg-lineDark" />}
                  </div>
                  <div className="pt-1">
                    <p className="font-mono text-xs font-semibold tracking-tight text-ember">{m.year}</p>
                    <h3 className="mt-1 text-lg font-bold tracking-tight text-ink">{m.title}</h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-inkSoft">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pine-deep">
        <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <MapPin className="mx-auto h-8 w-8 text-ember" strokeWidth={1.6} />
          <h2 className="display mx-auto mt-4 max-w-2xl text-3xl leading-tight text-cream sm:text-4xl">
            From Lagos to Maiduguri — a parcel should never be an adventure.
          </h2>
          <Link to="/services" className="btn-primary mt-8 inline-flex px-6 py-3 text-[15px]">
            See what we ship <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
