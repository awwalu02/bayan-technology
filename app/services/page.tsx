import { HowWeWork } from "@/components/howework";
import { HeaderLight } from "@/components/headerlight";
import Link from "next/link";
import {
  Zap,
  Sun,
  ShieldCheck,
  Server,
  ArrowUpDown,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import { ServiceSpotlight } from "@/components/servicespotlight";
import { Footer } from "@/components/footer";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

const SERVICES: Service[] = [
  {
    icon: Zap,
    title: "Power Solutions",
    description:
      "Reliable power generation, distribution, and backup systems designed to keep your business running without interruption.",
    href: "/contact",
  },
  {
    icon: Sun,
    title: "Solar System Solutions",
    description:
      "End-to-end solar design and installation — from rooftop systems to large-scale solar farms — built for long-term efficiency.",
    href: "/contact",
  },
  {
    icon: ShieldCheck,
    title: "Security System Solutions",
    description:
      "CCTV, access control, and integrated surveillance systems that protect your people, assets, and property around the clock.",
    href: "/contact",
  },
  {
    icon: Server,
    title: "IT Solutions",
    description:
      "Network infrastructure, system integration, and IT support services that keep your organization connected and secure.",
    href: "/contact",
  },
  {
    icon: ArrowUpDown,
    title: "Elevator & Escalator Solutions",
    description:
      "Installation, maintenance, and modernization of elevators and escalators for commercial and residential buildings.",
    href: "/contact",
  },
  {
    icon: ClipboardList,
    title: "Consultation Services",
    description:
      "Expert technical guidance and project consultation to help you plan, design, and execute the right solution from day one.",
    href: "/contact",
  },
];

export default function ServicesGrid() {
  return (
    <div>
        <HeaderLight />
    <section className="bg-[#f3f4ef] py-10 md:py-10">
        
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-red-600">
          What We Do
        </p>
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
          Solutions Built Around Your Needs
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600">
          From power and solar to security, IT, and vertical transport,
          Bayan Technologies delivers integrated engineering solutions
          backed by experienced, hands-on teams.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, description, href }) => (
          <article
            key={title}
            className="flex flex-col rounded-sm border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
          >
            <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full text-white">
              <Icon className="text-blue-600" size={32} />
            </span>

            <h3 className="text-lg font-semibold text-neutral-900">
              {title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
              {description}
            </p>

            <Link
              href={href}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-md border border-neutral-300 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-neutral-800 transition-colors hover:bg-neutral-900 hover:text-white"
            >
              Learn More
              <ChevronRightIcon />
            </Link>
          </article>
        ))}
      </div>
    </section>

    <ServiceSpotlight />
    <HowWeWork />
    <Footer />
    </div>

    
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 6 15 12 9 18" />
    </svg>
  );
}