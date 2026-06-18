import Link from "next/link";
import {
  Zap,
  Sun,
  ShieldCheck,
  Network,
  MoveVertical,
  ClipboardList,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

const SERVICES: Service[] = [
  {
    id: "power",
    icon: Zap,
    title: "Power Solutions",
    description:
      "Reliable power supply, backup systems, and distribution engineering tailored to keep your operations running without interruption.",
    href: "/services/power-solutions",
  },
  {
    id: "solar",
    icon: Sun,
    title: "Solar System Solutions",
    description:
      "End-to-end solar design, installation, and maintenance for homes, businesses, and large-scale facilities seeking sustainable energy.",
    href: "/services/solar-systems",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Security System Solutions",
    description:
      "CCTV, access control, and integrated surveillance systems engineered to protect people, property, and assets around the clock.",
    href: "/services/security-systems",
  },
  {
    id: "it",
    icon: Network,
    title: "IT Solutions",
    description:
      "Network infrastructure, system integration, and IT support designed to keep your organization connected, secure, and efficient.",
    href: "/services/it-solutions",
  },
  {
    id: "elevator",
    icon: MoveVertical,
    title: "Escalator & Elevator Solutions",
    description:
      "Installation, maintenance, and modernization of vertical transport systems built for safety, reliability, and long-term performance.",
    href: "/services/elevator-escalator",
  },
  {
    id: "consultation",
    icon: ClipboardList,
    title: "Consultation Services",
    description:
      "Expert engineering and technical consultation to guide your project from concept through execution with confidence.",
    href: "/services/consultation",
  },
];

export function OurServices() {
  return (
    <section className="px-6 py-20 md:px-12 md:py-28">
      {/* Eyebrow */}
      <div className="mb-3 flex items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-red-500">
          Services
        </span>
        <span className="h-px flex-1 bg-neutral-200" />
      </div>

      <h2 className="mb-12 text-4xl font-semibold text-neutral-900 md:text-5xl">
        Our Services
      </h2>

      {/* Bordered, divided grid — container provides the top/left edge,
          each cell provides its own bottom/right edge, so the lines line
          up correctly no matter how many columns wrap per breakpoint */}
      <div className="grid grid-cols-1 border-l border-t border-neutral-200 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className="flex flex-col gap-4 border-b border-r border-neutral-200 p-8"
            >
              <Icon className="h-7 w-7 text-red-400" strokeWidth={1.5} />

              <h3 className="text-lg font-semibold text-neutral-900">
                {service.title}
              </h3>

              <p className="text-sm leading-relaxed text-neutral-600">
                {service.description}
              </p>

              <Link
                href={service.href}
                className="mt-2 flex w-fit items-center gap-1.5 rounded-md border border-neutral-300 px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                Learn More
                <ChevronRight size={12} />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}