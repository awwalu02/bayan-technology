"use client";

import Link from "next/link";
import { ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
        <Image src={"/logo.png"} width={150} height={150} alt="" />
          
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-white hover:underline decoration-red-700 decoration-3 underline-offset-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact button (desktop) */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-md border border-white/70 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black md:flex"
        >
          Contact us
          <ChevronRight size={14} />
        </Link>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          className="text-white md:hidden"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <div className="relative z-20 flex flex-col gap-4 bg-black/90 px-6 py-6 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-base font-medium text-white/90"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="flex w-fit items-center gap-2 rounded-md border border-white/70 px-5 py-2.5 text-sm font-medium text-white"
          >
            Contact us
            <ChevronRight size={14} />
          </Link>
        </div>
      )}
    </>
  );
}