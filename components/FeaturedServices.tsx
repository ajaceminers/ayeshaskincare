"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const services = [
  {
    name: "Laser Hair Removal",
    desc: "Permanent hair reduction with advanced laser technology safe for all skin tones.",
    price: "From $50",
    tag: "Most Popular",
  },
  {
    name: "HydraFacial",
    desc: "Deep-cleansing, hydrating infusion treatment for instantly radiant, glowing skin.",
    price: "$250",
    tag: null,
  },
  {
    name: "Microneedling",
    desc: "Collagen-stimulating treatment with growth factors to resurface and rejuvenate.",
    price: "From $550",
    tag: null,
  },
  {
    name: "IPL Photo Facial",
    desc: "Intense pulsed light therapy targeting pigmentation, sun damage, and redness.",
    price: "$450",
    tag: null,
  },
  {
    name: "SmoothGlo™",
    desc: "Sequential combination treatment addressing skin texture, tone, and volume.",
    price: "$875",
    tag: "Premium",
  },
  {
    name: "IV Therapy",
    desc: "Customized vitamin infusions for beauty, immunity, energy, and overall wellness.",
    price: "From $269",
    tag: null,
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group relative border border-charcoal/10 bg-white p-8 hover:border-gold transition-all duration-500 hover:shadow-xl hover:shadow-charcoal/5 cursor-default"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${index * 80}ms, transform 0.6s ease ${index * 80}ms, border-color 0.3s, box-shadow 0.3s`,
      }}
    >
      {service.tag && (
        <span className="absolute top-6 right-6 font-sans text-[10px] tracking-[0.2em] uppercase text-gold border border-gold px-2 py-1">
          {service.tag}
        </span>
      )}
      <div className="mb-6">
        <div className="h-px w-8 bg-gold mb-6 group-hover:w-16 transition-all duration-500" />
        <h3 className="font-serif text-2xl text-charcoal mb-3 font-medium">
          {service.name}
        </h3>
        <p className="font-sans text-sm text-muted leading-relaxed">
          {service.desc}
        </p>
      </div>
      <div className="flex items-center justify-between mt-auto">
        <span className="font-serif text-xl text-gold">{service.price}</span>
        <Link
          href="/services"
          className="font-sans text-xs tracking-widest uppercase text-muted-light hover:text-gold transition-colors flex items-center gap-2"
        >
          Details
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default function FeaturedServices() {
  return (
    <section className="bg-cream py-24 lg:py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-4">
              What We Offer
            </p>
            <h2 className="font-serif text-charcoal leading-tight"
              style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)" }}>
              Treatments Designed
              <br />
              <em className="not-italic text-muted">For Your Skin</em>
            </h2>
          </div>
          <Link
            href="/services"
            className="self-start lg:self-auto inline-flex h-12 items-center border border-charcoal/20 px-6 font-sans text-xs tracking-[0.2em] uppercase text-charcoal hover:border-gold hover:text-gold transition-all duration-300"
          >
            Full Menu →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-charcoal/10">
          {services.map((s, i) => (
            <ServiceCard key={s.name} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
