"use client";

import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export function HeaderLight() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="relative z-20 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-2 md:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={"/logo.png"}
            width={120}
            height={120}
            alt="Bayan Technologies Ltd."
            className=""
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium decoration-red-700 decoration-3 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline ${
                  isActive ? "text-neutral-900 underline" : "text-neutral-700"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Contact button (desktop) */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-md border border-neutral-800 px-5 py-2 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-900 hover:text-white md:flex"
        >
          Contact us
          <ChevronRight size={14} />
        </Link>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          className="text-neutral-800 md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <div className="relative z-20 flex flex-col gap-4 border-b border-neutral-200 bg-white px-6 py-6 md:hidden">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-base font-medium decoration-red-700 decoration-3 underline-offset-4 ${
                  isActive ? "text-neutral-900 underline" : "text-neutral-700"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="flex w-fit items-center gap-2 rounded-md border border-neutral-800 px-5 py-2.5 text-sm font-medium text-neutral-800"
          >
            Contact us
            <ChevronRight size={14} />
          </Link>
        </div>
      )}
    </>
  );
}