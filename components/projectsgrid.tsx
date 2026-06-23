import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  span: string; // tailwind col/row span classes
};

const CATEGORY_STYLES: Record<string, string> = {
  Power: "bg-amber-500 text-black",
  Solar: "bg-yellow-400 text-black",
  Security: "bg-blue-500 text-white",
  IT: "bg-indigo-500 text-white",
  Escalator: "bg-purple-500 text-white",
  Consultation: "bg-emerald-500 text-white",
};

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Rooftop Solar Installation",
    category: "Solar",
    image: "/rooftop.jpg",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    id: "2",
    title: "Substation Power Upgrade",
    category: "Power",
    image: "/3.jpg",
    span: "sm:col-span-1 sm:row-span-1",
  },
  {
    id: "3",
    title: "Mall Security Integration",
    category: "Security",
    image: "/work5.jpeg",
    span: "sm:col-span-1 sm:row-span-2",
  },
  {
    id: "4",
    title: "IT Infrastructure Overhaul",
    category: "IT",
    image: "/it.jpg",
    span: "sm:col-span-1 sm:row-span-1",
  },
  {
    id: "5",
    title: "Escalator Modernization",
    category: "Escalator",
    image: "/escalator.jpg",
    span: "sm:col-span-2 sm:row-span-1",
  },
  {
    id: "6",
    title: "Government Facility Consultation",
    category: "Consultation",
    image: "/gov.jpg",
    span: "sm:col-span-1 sm:row-span-1",
  },
  {
    id: "7",
    title: "Solar Farm Development",
    category: "Solar",
    image: "/1.jpg",
    span: "sm:col-span-1 sm:row-span-1",
  },
  {
    id: "8",
    title: "Corporate Network Security",
    category: "Security",
    image: "/infastructure.jpg",
    span: "sm:col-span-2 sm:row-span-1",
  },
];

export function ProjectsGrid() {
  return (
    <section className="bg-white py-10 md:py-10">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
          Engineering Projects
        </p>
        <h1 className="text-4xl font-bold text-neutral-900 sm:text-5xl">
          Our Work
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600">
          A look at the systems we&apos;ve designed, installed, and
          maintained across power, solar, security, IT, and vertical
          transport.
        </p>
      </div>

      <div className="mx-auto mt-16 grid auto-rows-[220px] grid-cols-1 gap-4 px-6 sm:grid-cols-3 sm:gap-5 lg:max-w-6xl lg:auto-rows-[240px]">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className={`group relative overflow-hidden rounded-md ${project.span}`}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            {/* Category tag */}
            <span
              className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${
                CATEGORY_STYLES[project.category] ?? "bg-white text-black"
              }`}
            >
              {project.category}
            </span>

            {/* Title + arrow */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <h3 className="text-base font-semibold leading-snug text-white sm:text-lg">
                {project.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}