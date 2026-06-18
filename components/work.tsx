"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Project = {
  id: string;
  title: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Rooftop Solar Installation",
    image: "/rooftop.jpg",
  },
  {
    id: "2",
    title: "Substation Power Upgrade",
    image: "/work8.jpeg",
  },
  {
    id: "3",
    title: "Advanced Solar Inverter and Battery",
    image: "/work3.jpeg",
  },
  {
    id: "4",
    title: "Industrial Solar Energy Storage System",
    image: "/work4.jpeg",
  },
  {
    id: "5",
    title: "Smart Solar Surveillance System",
    image: "/work5.jpeg",
  },
];

export function OurWork() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Figures out which card sits closest to the center of the visible track
  // and marks it as active, so it can be scaled up and brought to front.
  const updateActiveIndex = () => {
    const container = scrollRef.current;
    if (!container) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>("[data-card]")
    );
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - containerCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  useEffect(() => {
    updateActiveIndex();
    // Recalculate on resize too, since card widths/center shift on breakpoints
    window.addEventListener("resize", updateActiveIndex);
    return () => window.removeEventListener("resize", updateActiveIndex);
  }, []);

  const scrollByCard = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.querySelector<HTMLElement>("[data-card]");
    const cardWidth = card ? card.offsetWidth + 24 : 400; // + gap
    container.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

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
        {/* Carousel track */}
        <div
          ref={scrollRef}
          onScroll={updateActiveIndex}
          className="flex gap-6 overflow-x-auto scroll-smooth px-6 py-6 [scrollbar-width:none] md:px-[10%] [&::-webkit-scrollbar]:hidden"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <article
                key={project.id}
                data-card
                className={`relative h-[280px] w-[85%] flex-shrink-0 overflow-hidden rounded-sm transition-all duration-300 ease-out sm:w-[420px] ${
                  isActive
                    ? "z-10 scale-105 opacity-100 shadow-xl"
                    : "z-0 scale-90 opacity-60"
                }`}
                style={{ scrollSnapAlign: "start" }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 px-6 py-5 text-center">
                  <h3 className="text-xl font-semibold text-white md:text-2xl">
                    {project.title}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>

        {/* Arrow controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => scrollByCard("left")}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            onClick={() => scrollByCard("right")}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={direction === "left" ? "rotate-180" : ""}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}