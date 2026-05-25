"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "Ayesha is incredibly efficient and the process was nearly painless. I've tried other places before but nothing compares to her expertise and the results I've seen.",
    name: "Verified Client",
    treatment: "Brazilian Laser",
    stars: 5,
  },
  {
    quote:
      "As someone with darker skin, I was nervous about laser treatments. After just three sessions there's already a huge difference — no pigmentation issues at all. Ayesha really knows what she's doing.",
    name: "Verified Client",
    treatment: "Laser Hair Removal",
    stars: 5,
  },
  {
    quote:
      "I've done laser, IPL, and microneedling with Ayesha over the past year. Every single treatment has been professional and I've seen visible results each time. Wouldn't go anywhere else.",
    name: "Verified Client",
    treatment: "Multiple Treatments",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-gold">
          <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.3l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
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
    <section className="bg-cream-dark py-24 lg:py-32 px-6 lg:px-10" ref={ref}>
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-4">
            Client Stories
          </p>
          <h2
            className="font-serif text-charcoal leading-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)" }}
          >
            Real Results,{" "}
            <em className="not-italic text-muted">Real Transformations</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-8 relative"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.7s ease ${i * 120}ms, transform 0.7s ease ${i * 120}ms`,
              }}
            >
              {/* Large quote mark */}
              <span className="absolute top-6 right-8 font-serif text-7xl text-charcoal/5 leading-none select-none">
                &ldquo;
              </span>

              <Stars count={t.stars} />

              <p className="font-serif text-lg text-charcoal/80 leading-relaxed mt-5 mb-6 italic relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="border-t border-charcoal/10 pt-4">
                <p className="font-sans text-sm font-medium text-charcoal">
                  {t.name}
                </p>
                <p className="font-sans text-xs tracking-wider uppercase text-gold mt-1">
                  {t.treatment}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-center">
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl text-charcoal">5.0</span>
            <Stars count={5} />
            <span className="font-sans text-xs tracking-wider uppercase text-muted mt-1">Average Rating</span>
          </div>
          <div className="hidden md:block h-12 w-px bg-charcoal/10" />
          <div className="flex flex-col items-center">
            <span className="font-serif text-3xl text-charcoal">100%</span>
            <span className="font-sans text-xs tracking-wider uppercase text-muted mt-1">Satisfied Clients</span>
          </div>
          <div className="hidden md:block h-12 w-px bg-charcoal/10" />
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/ayeshaskincare"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs tracking-widest uppercase text-charcoal/50 hover:text-gold transition-colors"
            >
              @ayeshaskincare
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
