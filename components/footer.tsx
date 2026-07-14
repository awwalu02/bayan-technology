"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, } from "lucide-react";
import { SiFacebook, SiWhatsapp, SiX } from "@icons-pack/react-simple-icons";
import Image from "next/image";
const QUICK_LINKS = [
  { label: "What We Do", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const CONTACT_DETAILS = [
  {
    icon: Phone,
    label: "+234 806 016 9504",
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
  {
    icon: MapPin,
    label: "Suite 331/332, The King Plaza, Kado District, Abuja",
    href: "https://www.google.com/maps?q=The+King+Plaza,+Kado+District,+Abuja",
  },
];

const SOCIAL_LINKS = [
  { icon: SiFacebook, href: "#", label: "Facebook" },
  { icon: SiX, href: "#", label: "X" },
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
    <footer className="bg-[#0B0F1A] pt-16 text-neutral-300">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Image src="/logo.png" width={40} height={40} alt="" />
              <span className="text-lg font-semibold text-white">
                Bayan Technologies
              </span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-neutral-400">
              Delivering reliable technology solutions that help businesses
              build, grow, and operate with confidence.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Contact</h3>
            <ul className="space-y-3">
              {CONTACT_DETAILS.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    className="flex items-start gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    <Icon size={15} className="mt-0.5 flex-shrink-0" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-white">
              Get In Touch
            </h3>
            <p className="mb-4 text-sm text-neutral-400">
              Send us a quick message and we&apos;ll get back to you.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message"
                className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-neutral-500 outline-none focus:border-red-500"
              />
              <button
                type="submit"
                className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
              >
                {sent ? "Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Bayan Technologies Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}