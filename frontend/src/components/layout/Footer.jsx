import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-pine-deep text-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight">
              Swift<span className="text-ember">Cargo</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70">
              We move parcels and goods across Nigeria the honest way — every shipment verified by a
              real person, and tracked from pickup to doorstep.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold tracking-tight text-cream/80">
                Dispatch desk online · Lagos, Mon–Sat
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream/50">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li><Link to="/about" className="hover:text-ember-soft">About us</Link></li>
              <li><Link to="/services" className="hover:text-ember-soft">Shop &amp; services</Link></li>
              <li><Link to="/contact" className="hover:text-ember-soft">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream/50">Track &amp; account</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li><Link to="/track" className="hover:text-ember-soft">Track a shipment</Link></li>
              <li><Link to="/login" className="hover:text-ember-soft">Client login</Link></li>
              <li><Link to="/register" className="hover:text-ember-soft">Create an account</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-cream/50">Reach us</h4>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" /> 14 Adeola Odeku St, Lagos, Nigeria
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-ember" /> +234 800 000 0000
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-ember" /> support@swiftcargo.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <span>© {new Date().getFullYear()} SwiftCargo Logistics. All rights reserved.</span>
          <Link to="/track" className="flex items-center gap-1 font-semibold text-cream/70 hover:text-ember-soft">
            Got a tracking code? Look it up <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
