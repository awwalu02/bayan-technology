"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { Header } from "@/components/header";
import { SiWhatsapp, SiGmail } from '@icons-pack/react-simple-icons';

const INFO_BLOCKS = [
  {
    icon: MapPin,
    title: "Head Office",
    lines: ["Suite 331/332 3rd Floor, The King Plaza, Opp. NAF Conference Center, Kado District", "Abuja, Nigeria"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["bayantechnologieslimited@gmail.com"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["Phone: +234 806 016 9504", "Whatsapp: +234 806 016 9504"],
  },
];

const SOCIAL_LINKS = [
  { icon: SiWhatsapp, href: "https://wa.me/2348060169504" },
  { icon: SiGmail, href: "mailto:bayantechnologieslimited@gmail.com" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in Name, Email and Message.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setSent(true);
        setForm({ name: "", company: "", phone: "", email: "", subject: "", message: "" });
        setTimeout(() => setSent(false), 5000);
      } else {
        setError(data.error || "Failed to send message.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative flex h-[420px] w-full flex-col overflow-hidden bg-black md:h-[460px]">
        <Image
          src="/4.jpg"
          alt="Bayan Technologies support team"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-blue-950/70" />

        <div className="relative z-10">
          <Header />
        </div>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Contact Us</h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            Bayan Technologies is ready to provide the right solution according to your needs.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="relative z-20 -mt-20 px-6">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-xl bg-white shadow-xl md:grid-cols-2">
          {/* Left Side - Get In Touch */}
          <div className="bg-neutral-50 p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-neutral-900">Get In Touch</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Reach out directly or send a message — our team typically responds within 24 hours.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {INFO_BLOCKS.map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-600 text-white">
                    <Icon size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">{title}</p>
                    {lines.map((line, i) => (
                      <p key={i} className="text-sm text-neutral-600">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-neutral-200 pt-6">
              <p className="mb-3 text-sm font-semibold text-neutral-900">Follow Our Social Media</p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map(({ icon: Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-white hover:opacity-90 transition-opacity"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-neutral-900">Send Us A Message</h2>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-neutral-600">Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-sm focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-neutral-600">Company</label>
                  <input type="text" name="company" value={form.company} onChange={handleChange} className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-sm focus:border-red-600 focus:outline-none" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-neutral-600">Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-sm focus:border-red-600 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-neutral-600">Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-sm focus:border-red-600 focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-neutral-600">Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} className="w-full rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-sm focus:border-red-600 focus:outline-none" />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-neutral-600">Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="w-full resize-y rounded-md border border-neutral-300 bg-neutral-50 px-4 py-2.5 text-sm focus:border-red-600 focus:outline-none" />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-3 w-full rounded-md bg-red-600 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-red-700 disabled:bg-gray-400"
              >
                {loading ? "Sending..." : sent ? "Message Sent Successfully!" : "Send Message"}
              </button>

              {error && <p className="text-red-600 text-sm text-center mt-2">{error}</p>}
              {sent && <p className="text-green-600 text-sm text-center mt-2">Thank you! We'll get back to you soon.</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="mt-16">
        <iframe
          title="Bayan Technologies Location"
          src="https://www.google.com/maps?q=Garki,Abuja,Nigeria&output=embed"
          className="h-80 w-full border-0 sm:h-96"
          loading="lazy"
        />
      </section>
    </div>
  );
}