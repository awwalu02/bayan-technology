"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, Send } from "lucide-react";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import Image from "next/image";

const FOOTER_LINKS = [
  { label: "What We Do", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: "+234 806 016 9504, +234 807 670 0602",
    href: "",
  },
  {
    icon: Mail,
    label: "bayantechnologieslimited@gmail.com",
    href: "mailto:bayantechnologieslimited@gmail.com",
  },
  {
    icon: SiWhatsapp,
    label: "Message on Whatsapp",
    href: "https://wa.me/2348060169504",
  },
];

export function Footer() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // TODO: wire this up to your actual contact endpoint / email service
    console.log("Message submitted:", message);

    setSent(true);
    setMessage("");
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <footer className="bg-white pt-16">
      {/* Contact details row */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 sm:flex-row sm:justify-center sm:gap-12">
        {CONTACT_DETAILS.map(({ icon: Icon, label, href }) => (
          <Link
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            className="flex items-center gap-3 text-sm text-neutral-700 transition-colors hover:text-neutral-900"
          >
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-neutral-300">
              <Icon size={15} />
            </span>
            {label}
          </Link>
        ))}
      </div>

      {/* Send us a message bar */}
      <div className="mx-auto mt-12 max-w-2xl px-6">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-2 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Send us a message..."
            className="flex-1 bg-transparent px-4 py-3 text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-neutral-700"
          >
            {sent ? "Sent!" : "Send"}
            <Send size={14} />
          </button>
        </form>
      </div>

      {/* Nav links + logo */}
      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-6 border-t border-neutral-200 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium uppercase tracking-wide text-neutral-600 transition-colors hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
         <Image src={"/logo.png"} width={150} height={150} alt="" />
        </div>
      </div>

      <div className="border-t border-neutral-100 py-5 text-center text-[11px] text-neutral-400">
        © {new Date().getFullYear()} Bayan Technologies Ltd. All rights
        reserved.
      </div>
    </footer>
  );
}