"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

type Project = {
  id: string;
  title: string;
  image: string;
  category: string;
};

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Rooftop Solar Installation",
    image: "/rooftop.jpg",
    category: "solar",
  },
  {
    id: "2",
    title: "Substation Power Upgrade",
    image: "/work8.jpeg",
    category: "power",
  },
  {
    id: "3",
    title: "Advanced Solar Inverter and Battery",
    image: "/work3.jpeg",
    category: "solar",
  },
  {
    id: "4",
    title: "Industrial Solar Energy Storage System",
    image: "/work4.jpeg",
    category: "solar",
  },
  {
    id: "5",
    title: "Smart Solar Surveillance System",
    image: "/work5.jpeg",
    category: "solar",
  },
];

export function OurWork() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
    slidesToScroll: 1,
    duration: 35,
    skipSnaps: true,
  });

  useEffect(() => {
    if (emblaApi) {
      emblaApi.reInit();
    }
  }, [emblaApi]);

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-red-500">
          Recent Projects
        </p>
        <h2 className="font-serif text-4xl text-neutral-900 md:text-5xl">
          Our Work
        </h2>
      </div>

      <div className="relative mt-14">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 px-6 md:px-12">
            {PROJECTS.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.category}`}   // ← Simple clean link
                className="group relative h-[320px] w-[380px] flex-shrink-0 overflow-hidden rounded-sm shadow-md"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 px-6 pb-6">
                  <h3 className="text-2xl font-semibold text-white leading-tight">
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Left Arrow */}
        <button
          onClick={() => emblaApi?.scrollPrev()}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 h-14 w-14 flex items-center justify-center rounded-full bg-white/95 border border-neutral-200 text-neutral-700 hover:bg-white hover:text-black shadow-xl transition-all hover:scale-105"
          aria-label="Previous"
        >
          <ChevronLeft size={30} strokeWidth={2.75} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => emblaApi?.scrollNext()}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 h-14 w-14 flex items-center justify-center rounded-full bg-white/95 border border-neutral-200 text-neutral-700 hover:bg-white hover:text-black shadow-xl transition-all hover:scale-105"
          aria-label="Next"
        >
          <ChevronRight size={30} strokeWidth={2.75} />
        </button>
      </div>
    </section>
  );
}