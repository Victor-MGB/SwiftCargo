import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import PageHero from "../../components/ui/PageHero";

export default function Contact() {
  return (
    <div>
      <PageHero
        eyebrow="Talk to a human"
        title={
          <>
            Questions, quotes, or
            <br />
            <span className="italic text-pine">a tricky parcel?</span>
          </>
        }
        sub="The dispatch desk answers fast — on the phone, on WhatsApp, or on Telegram. No ticket numbers, no 'your call is important to us' hold music."
      />

      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Phone, title: "Call the desk", value: "+234 800 000 0000", note: "Mon–Sat, 8am–8pm WAT" },
              { icon: MessageCircle, title: "WhatsApp", value: "Chat with dispatch", note: "Usually replies within minutes" },
              { icon: Mail, title: "Email", value: "support@swiftcargo.com", note: "For receipts & formal requests" },
              { icon: MapPin, title: "Head office", value: "Lagos, Nigeria", note: "14 Adeola Odeku St, Victoria Island" },
            ].map((item) => (
              <div key={item.title} className="group rounded-card border border-line bg-paper p-6 shadow-soft transition-colors hover:border-ember/40">
                <span className="grid h-11 w-11 place-items-center rounded-btn bg-ember text-white">
                  <item.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base font-bold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-pine">{item.value}</p>
                <p className="mt-1 text-xs text-inkSoft">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-card border border-line bg-pine-deep text-cream shadow-soft">
            <div className="dot-grid-light grid grid-cols-1 gap-8 p-8 sm:p-10 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <p className="eyebrow">Before you write to us</p>
                <h2 className="display mt-3 text-3xl leading-tight">
                  Here's how arranging a shipment actually works.
                </h2>
                <ol className="mt-6 space-y-3">
                  {[
                    "Send your parcel details on WhatsApp or Telegram — or place an order in the shop.",
                    "Our team confirms price and pickup time with you directly.",
                    "We collect, check, and seal your parcel. You get a tracking code.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ember font-mono text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="text-[15px] leading-relaxed text-cream/85">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex flex-col justify-center gap-3">
                <a href="tel:+2348000000000" className="btn-primary justify-center px-6 py-3">
                  <Phone className="h-4 w-4" /> Call the desk
                </a>
                <a href="#" className="btn-outline justify-center !border-cream/30 px-6 py-3 !text-cream hover:!border-ember-soft hover:!text-ember-soft">
                  <MessageCircle className="h-4 w-4" /> Message on WhatsApp
                </a>
                <p className="mt-1 text-center text-xs text-cream/50">
                  Orders are finalized directly with our team — that's what keeps it fast.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-inkSoft">
            Prefer to do it yourself?
            <Link to="/register" className="inline-flex items-center gap-1 font-bold text-ember hover:underline">
              Create an account <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
