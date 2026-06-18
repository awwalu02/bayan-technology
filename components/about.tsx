import Link from "next/link";

const STATS = [
  { value: "10+", label: "Years of Experience" },
  { value: "200+", label: "Successful Projects" },
  { value: "150+", label: "Satisfied Clients" },
];

export function About() {
  return (
    <section className="relative overflow-hidden bg-[#f3f4ef] py-20 md:py-28">
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:gap-16">
        {/* Left column */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-red-500">
            About Bayan Technologies Ltd.
          </p>
          <h2 className="text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
            Powering Nigeria&apos;s Future,
            <br />
            Built on Innovation
          </h2>

          <div className="mt-10 flex gap-10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-red-600 sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 max-w-[110px] text-xs text-neutral-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-5 text-sm leading-relaxed text-neutral-700">
          <p>
            Bayan Technologies Ltd. is a leading provider of integrated
            technology solutions across Nigeria, specializing in power
            systems, solar installations, security infrastructure, IT
            services, and elevator/escalator solutions. Our clients include
            commercial businesses, government institutions, and private
            developers. We deliver cost-effective, reliable solutions that
            meet functional and operational objectives.
          </p>
          <p>
            Our experienced team of engineers and technicians ensures every
            client need is met efficiently, minimizing downtime and delays.
            With senior staff involved at every project stage, we provide
            innovative, dependable solutions backed by ongoing investment in
            new technology and training.
          </p>

          <Link
            href="/about"
            className="mt-4 inline-flex w-fit items-center rounded-md bg-neutral-900 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-neutral-700"
          >
            About Us
          </Link>
        </div>
      </div>

      {/* Skyline silhouette background accent */}
      <SkylineBackground />
    </section>
  );
}

function SkylineBackground() {
  return (
    <svg
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-32 w-full text-neutral-300/60 md:h-40"
      fill="currentColor"
    >
      <rect x="40" y="60" width="60" height="120" />
      <rect x="120" y="30" width="50" height="150" />
      <rect x="190" y="80" width="40" height="100" />
      <rect x="250" y="10" width="70" height="170" />
      <rect x="340" y="100" width="45" height="80" />
      <rect x="410" y="50" width="55" height="130" />
      <rect x="490" y="70" width="40" height="110" />
      <rect x="560" y="20" width="65" height="160" />
      <rect x="650" y="90" width="50" height="90" />
      <rect x="730" y="40" width="60" height="140" />
      <polyline
        points="800,180 800,90 900,40 1000,90 1000,180"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <rect x="1040" y="60" width="50" height="120" />
      <rect x="1110" y="20" width="60" height="160" />
      <rect x="1190" y="80" width="40" height="100" />
      <rect x="1250" y="50" width="55" height="130" />
      <rect x="1330" y="100" width="45" height="80" />
    </svg>
  );
}