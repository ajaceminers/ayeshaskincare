"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="bg-charcoal py-24 lg:py-32" ref={ref}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <div
            className="relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-32px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://static.wixstatic.com/media/034bdb_d2a93b7491544b4da1ac88c73e7e256e~mv2.png"
                alt="Ayesha Hussain, Master Aesthetician"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            </div>
            {/* Credential badge */}
            <div className="absolute -bottom-6 -right-6 bg-gold p-6 hidden md:block">
              <p className="font-serif text-4xl text-charcoal font-light leading-none">15+</p>
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-charcoal/70 mt-1">Years</p>
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-charcoal/70">Experience</p>
            </div>
          </div>

          {/* Text side */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(32px)",
              transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
            }}
          >
            <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-6">
              About Ayesha
            </p>
            <h2
              className="font-serif text-cream leading-tight mb-8"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)" }}
            >
              Your Trusted Guide
              <br />
              <em className="not-italic text-cream/60">in Your Skincare Journey</em>
            </h2>

            <blockquote className="border-l-2 border-gold pl-6 mb-8">
              <p className="font-serif text-xl text-cream/80 italic leading-relaxed">
                &ldquo;My mission is to be your trusted guide in your skincare
                journey — providing individualized treatments that deliver real,
                lasting results.&rdquo;
              </p>
            </blockquote>

            <p className="font-sans text-cream/60 leading-relaxed mb-6 text-sm">
              Ayesha Hussain is a Master Aesthetician and Laser Specialist with
              over 15 years of experience. She specializes in individualized
              treatment approaches for acne, hair removal, discoloration, and
              skin maintenance — empowering each client with a customized plan
              built around their unique skin.
            </p>
            <p className="font-sans text-cream/60 leading-relaxed mb-10 text-sm">
              Committed to continuous professional training and advanced
              technology, Ayesha ensures every client receives the safest, most
              effective treatments available — across two convenient Northern
              Virginia locations.
            </p>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                "Master Aesthetician",
                "Laser Specialist",
                "15+ Years Experience",
                "Advanced Training",
              ].map((c) => (
                <div key={c} className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                  <span className="font-sans text-xs tracking-wide text-cream/60 uppercase">
                    {c}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex h-12 items-center bg-gold px-8 font-sans text-xs tracking-[0.2em] uppercase text-charcoal font-medium hover:bg-gold-light transition-colors duration-300"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
