import { ClipboardList, Compass, Wrench, LifeBuoy } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Consultation",
    description:
      "We start by understanding your site, requirements, and goals — no two projects get the same template.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Design",
    description:
      "Our engineers plan the right solution for your needs, balancing performance, cost, and long-term reliability.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Installation",
    description:
      "Certified technicians handle execution on-site, with senior staff involved at every stage of the build.",
  },
  {
    number: "04",
    icon: LifeBuoy,
    title: "Ongoing Support",
    description:
      "We don't disappear after handover — maintenance and support keep your systems running long-term.",
  },
];

export function HowWeWork() {
  return (
    <section className="bg-[#f3f4ef] py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
          Our Process
        </p>
        <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
          How We Work
        </h2>
      </div>

      <div className="mx-auto mt-16 grid max-w-6xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(({ number, icon: Icon, title, description }, index) => (
          <div key={title} className="relative">
            {/* Connecting line (desktop only, between steps) */}
            {index < STEPS.length - 1 && (
              <div className="absolute left-[52px] top-6 hidden h-px w-[calc(100%-40px)] bg-neutral-300 lg:block" />
            )}

            <div className="relative z-10 flex flex-col items-start">
              <span className="mb-5 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900">
                <Icon size={20} />
              </span>
              <p className="mb-1 text-xs font-semibold tracking-wide text-red-600">
                {number}
              </p>
              <h3 className="text-lg font-semibold text-neutral-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}