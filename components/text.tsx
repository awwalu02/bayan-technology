import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Header } from "./header";
import { Herobg } from "./herobackground";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-black">
      {/* Background image */}
      <Herobg />

      {/* Dark gradient overlay — stronger on the left where the text sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-black/20" />

      <Header />

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 items-center px-6 py-12 md:px-12">
        <div className="max-w-2xl border-l-2 border-white/30 pl-6 md:pl-10">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
            Bayan Technologies Ltd.
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            Powering Progress with
            <br />
            Integrated{" "}
            <span className="text-red-600">Technology Solutions</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80">
            From solar and power systems to security, IT, and vertical
            transport — we deliver end-to-end engineering solutions you can
            trust.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-white px-6 py-3 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-black"
          >
            Contact us
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}