import Image from "next/image";
import Link from "next/link";

export function WorkTogether() {
  return (
    <section className="relative flex h-[450px] w-full items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/1.jpg"
        alt="Bayan Technologies project site"
        fill
        className="object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
          Trusted &amp; Reliable
        </p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
          Let&apos;s Work Together
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="rounded-md bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wide text-black transition-colors hover:bg-white/90"
          >
            Contact Us
          </Link>
          <Link
            href="/projects"
            className="rounded-md border border-white/70 bg-black/30 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-black"
          >
            Our Projects
          </Link>
        </div>
      </div>
    </section>
  );
}