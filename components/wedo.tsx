import Image from "next/image";

type Category = {
  id: string;
  title: string;
  image: string;
};

const CATEGORIES: Category[] = [
  {
    id: "power",
    title: "Power Solutions",
    image: "/3.jpg",
  },
  {
    id: "solar",
    title: "Solar Systems",
    image: "/hero.png",
  },
  {
    id: "security",
    title: "Security Systems",
    image: "/9.jpg",
  },
  {
    id: "it",
    title: "IT Solutions",
    image: "/it-solutions.jpg",
  },
  {
    id: "elevator",
    title: "Escalator & Elevator",
    image: "/elevator.jpg",
  },
  {
    id: "consultation",
    title: "Consultation",
    image: "/consultation.jpg",
  },
];

export function WhatWeDo() {
  return (
    <section className="bg-neutral-50 px-6 py-16 md:px-12">
      <h2 className="mb-8 text-3xl font-semibold text-red-600 md:text-4xl">
        What We Do
      </h2>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="group relative h-70 overflow-hidden rounded-sm "
          >
            <Image
              src={category.image}
              alt={category.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-4">
              <h3 className="text-base font-semibold leading-snug text-white group-hover:text-red-500">
                {category.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}