import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Spotlight = {
  title: string;
  description: string;
  image: string;
  href: string;
};

const SPOTLIGHTS: Spotlight[] = [
  {
    title: "Power Solutions",
    description:
      "We design and install power generation, distribution, and backup systems for commercial and government facilities — engineered for uptime, not just installed and forgotten.",
    image: "/3.jpg",
    href: "/contact",
  },
  {
    title: "Solar System Solutions",
    description:
      "From single rooftop arrays to multi-site solar farms, our team handles design, installation, and commissioning end-to-end, with a focus on long-term performance.",
    image: "/hero.png",
    href: "/contact",
  },
  {
    title: "Security System Solutions",
    description:
      "Integrated CCTV, access control, and surveillance systems built around how your facility actually operates — not a one-size-fits-all package.",
    image: "/work5.jpeg",
    href: "/contact",
  },
  {
    title: "IT Solutions",
    description:
      "Network infrastructure, system integration, and ongoing IT support that keeps offices, sites, and teams connected without the downtime.",
    image: "/consultation.jpg",
    href: "/contact",
  },
  {
    title: "Elevator & Escalator Solutions",
    description:
      "Installation, maintenance, and modernization of vertical transport systems, carried out with the safety and reliability standards your building depends on.",
    image: "/elevator.jpg",
    href: "/contact",
  },
  {
    title: "Consultation Services",
    description:
      "Technical guidance from people who've actually built these systems — helping you plan the right solution before a single cable or panel goes in.",
    image: "/it-solutions.jpg",
    href: "/contact",
  },
];

export function ServiceSpotlight() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
          Our Work In Action
        </p>
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
          See What We Deliver
        </h2>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-20 px-6">
        {SPOTLIGHTS.map((item, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <div
              key={item.title}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-16"
            >
              {/* Image */}
              <div
                className={`relative h-72 w-full overflow-hidden rounded-sm sm:h-96 ${
                  imageFirst ? "md:order-1" : "md:order-2"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text */}
              <div className={imageFirst ? "md:order-2" : "md:order-1"}>
                <h3 className="text-2xl font-bold text-neutral-900 sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-900 transition-colors hover:text-red-600"
                >
                  Learn More
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}