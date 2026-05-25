"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/services", label: "Services" },
    { href: "/#about", label: "About" },
    { href: "/#locations", label: "Locations" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl font-light tracking-[0.2em] text-cream group-hover:text-gold transition-colors duration-300">
            AYESHA&apos;S
          </span>
          <span className="font-sans text-[10px] font-medium tracking-[0.35em] text-gold uppercase">
            Skincare &amp; Laser
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="font-sans text-sm tracking-widest uppercase text-cream/80 hover:text-gold transition-colors duration-300"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:7034953006"
            className="font-sans text-sm tracking-wider text-cream/70 hover:text-gold transition-colors duration-300"
          >
            703-495-3006
          </a>
          <a
            href="#contact"
            className="inline-flex h-10 items-center gap-2 border border-gold px-6 font-sans text-xs tracking-[0.2em] uppercase text-gold hover:bg-gold hover:text-charcoal transition-all duration-300"
          >
            Book Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-cream transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-cream transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-cream transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-charcoal/98 border-t border-white/10`}
      >
        <ul className="flex flex-col px-6 py-6 gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-sans text-sm tracking-widest uppercase text-cream/80 hover:text-gold transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-10 items-center border border-gold px-6 font-sans text-xs tracking-[0.2em] uppercase text-gold"
            >
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
