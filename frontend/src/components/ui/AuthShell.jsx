import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Brand from "../ui/Brand";

export default function AuthShell({ eyebrow, title, sub, children }) {
  return (
    <div className="flex min-h-[calc(100vh-73px)] items-stretch bg-paper">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 overflow-hidden lg:grid-cols-2">
        {/* Story panel */}
        <div className="relative hidden overflow-hidden bg-pine-deep p-10 lg:flex lg:flex-col">
          <div className="dot-grid-light pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-cream/10" />
          <div className="relative">
            <Brand inverse />
          </div>

          <div className="relative mt-auto">
            <p className="font-display text-2xl italic leading-relaxed text-cream/90 sm:text-3xl">
              "Tracking used to mean guessing. With SwiftCargo, I watch my parcel cross the country
              — and every ping is real."
            </p>
            <p className="mt-5 text-sm font-semibold text-cream/60">— Tolu A., regular client since 2023</p>

            <div className="mt-10 space-y-3 border-t border-cream/10 pt-8">
              {["Verified updates — never invented", "Direct line to a real dispatch team", "Delivered to all 36 states"].map((t) => (
                <p key={t} className="flex items-center gap-2.5 text-sm text-cream/75">
                  <CheckCircle2 className="h-4 w-4 text-ember" strokeWidth={2} /> {t}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="flex items-center justify-center px-4 py-12 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8 lg:hidden">
              <Link to="/" aria-label="SwiftCargo home">
                <Brand />
              </Link>
            </div>

            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display mt-3 text-3xl leading-tight sm:text-4xl">{title}</h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-inkSoft">{sub}</p>

            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
