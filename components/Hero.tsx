"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://static.wixstatic.com/media/8000f6_cbc16430c3464618a02e03faf76395e9~mv2.jpg"
          alt="Ayesha's Skincare studio"
          fill
          className="object-cover object-center opacity-40"
          priority
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p
            className={`font-sans text-xs tracking-[0.4em] uppercase text-gold mb-6 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            Master Aesthetician &amp; Laser Specialist
          </p>

          {/* Headline */}
          <h1
            className={`font-serif text-cream leading-[1.05] mb-8 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{
              fontSize: "clamp(3rem, 7vw, 6.5rem)",
              transitionDelay: "200ms",
            }}
          >
            Your Skin Deserves
            <br />
            <em className="text-gold not-italic">Expert Care</em>
          </h1>

          {/* Sub */}
          <p
            className={`font-sans text-cream/70 leading-relaxed mb-10 max-w-xl transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ fontSize: "1.1rem", transitionDelay: "350ms" }}
          >
            15+ years of transformative treatments tailored to your unique skin.
            Medical-grade procedures with a personal touch — in Fairfax &amp;
            McLean, VA.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "500ms" }}
          >
            <a
              href="#contact"
              className="inline-flex h-14 items-center bg-gold px-8 font-sans text-sm tracking-[0.15em] uppercase text-charcoal font-medium hover:bg-gold-light transition-colors duration-300"
            >
              Book a Consultation
            </a>
            <Link
              href="/services"
              className="inline-flex h-14 items-center border border-cream/30 px-8 font-sans text-sm tracking-[0.15em] uppercase text-cream hover:border-gold hover:text-gold transition-all duration-300"
            >
              Explore Services
            </Link>
          </div>

          {/* Stats */}
          <div
            className={`mt-16 flex flex-wrap gap-10 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: "650ms" }}
          >
            {[
              { num: "15+", label: "Years Experience" },
              { num: "2", label: "Locations" },
              { num: "20+", label: "Treatments" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span className="font-serif text-4xl text-gold font-light">
                  {s.num}
                </span>
                <span className="font-sans text-xs tracking-widest uppercase text-cream/50 mt-1">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-sans text-[10px] tracking-widest uppercase text-cream/40">
          Scroll
        </span>
        <div className="h-12 w-px bg-gradient-to-b from-cream/30 to-transparent" />
      </div>
    </section>
  );
}
