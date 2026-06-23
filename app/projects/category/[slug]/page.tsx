import { notFound } from "next/navigation";
import Image from "next/image";
import { HeaderLight } from "@/components/headerlight";
import { Footer } from "@/components/footer";
import { PROJECT_CATEGORIES } from "@/lib/project-categories";

export function generateStaticParams() {
  return PROJECT_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export default function ProjectCategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug;

  const category = PROJECT_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <main>
      <HeaderLight />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Our Work
          </p>
          <h1 className="text-4xl font-bold text-neutral-900 sm:text-5xl">
            {category.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {category.description}
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {category.images.map((img, index) => (
            <div
              key={index}
              className="relative h-64 overflow-hidden rounded-sm sm:h-72 group"
            >
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <p className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white">
                {img.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}