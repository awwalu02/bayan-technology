import { HeaderLight } from "@/components/headerlight";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Footer } from "@/components/footer";
const STATS = [
  { value: "10+", label: "Years of Experience" },
  { value: "200+", label: "Successful Projects" },
  { value: "150+", label: "Satisfied Clients" },
];

const GOALS = [
  "Deliver cost-effective, reliable engineering solutions on time, every time.",
  "Maintain transparent communication with clients at every project stage.",
  "Continuously invest in new technology and team training to stay ahead.",
];

export default function About() {
  return (
    <>
      {/* Intro */}
      <div>
        <HeaderLight />
      <section className="bg-white py-10 md:py-10">
        
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="relative h-80 w-full overflow-hidden rounded-sm sm:h-[420px]">
            <Image
              src="/hero.png"
              alt="Bayan Technologies team on site"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              About Bayan Technologies Ltd.
            </p>
            <h2 className="text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
              Engineering Reliable Solutions, Built on Trust
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Bayan Technologies Ltd. delivers integrated power, solar,
              security, IT, and elevator/escalator solutions across Nigeria.
              We work with commercial businesses, government institutions,
              and private developers, combining technical expertise with a
              hands-on approach to every project we take on.
            </p>

            <Link
              href="/projects"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-900 transition-colors hover:text-red-600"
            >
              Our Work
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden bg-[#f3f4ef] py-20 md:py-28">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle, #d4d6cf 1.5px, transparent 1.5px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-neutral-900 sm:text-4xl">
            Powering Progress Across Nigeria
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            A track record built on consistent delivery — from solar
            installations to full-scale power and security infrastructure.
          </p>

          <div className="mt-14 grid grid-cols-3 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-red-600 sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-neutral-600 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Goal */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Our Goal
            </p>
            <h2 className="text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">
              Engineering Solutions You Can Depend On
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Our goal is simple: deliver dependable technology solutions
              that keep businesses, institutions, and communities running,
              without compromise on quality or safety.
            </p>

            <ul className="mt-6 flex flex-col gap-3">
              {GOALS.map((goal) => (
                <li key={goal} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-neutral-700">
                    {goal}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-neutral-900 transition-colors hover:text-red-600"
            >
              Contact Us
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="relative h-80 w-full overflow-hidden rounded-sm sm:h-[420px]">
            <Image
              src="/work4.jpeg"
              alt="Bayan Technologies engineers reviewing plans"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <Footer />
      </div>
    </>
  );
}