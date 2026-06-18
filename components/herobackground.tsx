"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

// Add as many images as you want — they'll cycle in this order
const SLIDES = ["/4.jpg", "/1.jpg", "/6.jpg", "/5.jpg"];

export function Herobg() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);

  return (
    <div
      className="embla absolute inset-0 h-full w-full overflow-hidden"
      ref={emblaRef}
    >
      <div className="embla__container flex h-full">
        {SLIDES.map((src) => (
          <div
            key={src}
            className="embla__slide relative h-full min-w-0 flex-[0_0_100%]"
          >
            <Image
              src={src}
              alt="Solar panel field"
              fill
              priority
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}