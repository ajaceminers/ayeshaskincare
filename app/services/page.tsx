import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Pricing | Ayesha's Skincare & Laser",
  description:
    "Full menu of medical-grade skincare treatments: laser hair removal, HydraFacial, microneedling, IPL, Botox, IV therapy, and more. Serving Fairfax & McLean, VA.",
};

const categories = [
  {
    name: "Laser Hair Removal",
    desc: "Advanced laser technology for permanent hair reduction, safe for all skin tones.",
    services: [
      { name: "Small Area", price: "$50" },
      { name: "Medium Area", price: "$100" },
      { name: "Large Area", price: "$150" },
    ],
  },
  {
    name: "Facial Treatments",
    desc: "Medical-grade procedures to cleanse, resurface, and restore your skin's radiance.",
    services: [
      { name: "HydraFacial", price: "$250" },
      { name: "Medical-Grade Chemical Peel", price: "$350" },
      { name: "IPL Photo Facial", price: "$450" },
      { name: "Microneedling with Growth Factors", price: "$550" },
      { name: "Carbon Hollywood Laser Treatment", price: "$650" },
      { name: "Microneedling with Radiofrequency", price: "$650" },
      { name: "SmoothGlo™ Treatment", price: "$875" },
    ],
  },
  {
    name: "Advanced Procedures",
    desc: "Cutting-edge treatments for comprehensive skin transformation.",
    services: [
      { name: "triLift: Facial Muscle Stimulation", price: "From $1,200" },
      { name: "Melasma Treatment", price: "$750" },
      { name: "Tattoo Removal", price: "From $350" },
      { name: "Fat Reduction", price: "$400" },
    ],
  },
  {
    name: "Specialized Treatments",
    desc: "Targeted solutions for specific skin and body concerns.",
    services: [
      { name: "Skin Tag Removal", price: "From $250" },
      { name: "Spider Vein Laser Treatment", price: "$250" },
      { name: "Toenail Fungus Laser Treatment", price: "$100" },
    ],
  },
  {
    name: "Botox & Injectables",
    desc: "Smooth fine lines and restore youthful volume with expert injectable treatments.",
    services: [{ name: "Botox Per Unit", price: "$12/unit" }],
  },
  {
    name: "IV Therapy",
    desc: "Customized intravenous vitamin infusions for beauty, wellness, and vitality.",
    services: [
      { name: "Beauty & Glow IV", price: "$290" },
      { name: "Immunity Boost IV", price: "$270" },
      { name: "Meyers Cocktail IV", price: "$399" },
      { name: "Energy Burst IV", price: "$269" },
      { name: "B12 Shot", price: "$69" },
      { name: "Glutathione Shot", price: "$69" },
      { name: "Biotin Shot", price: "$69" },
      { name: "Lipo-Mino Skinny Shot", price: "$69" },
      { name: "Vitamin D Shot", price: "$60" },
      { name: "Taurine Shot", price: "$50" },
      { name: "B-Complex Shot", price: "$69" },
    ],
  },
  {
    name: "Lash Services",
    desc: "Enhance your natural lashes for a beautifully lifted, defined look.",
    services: [{ name: "Lash Lift", price: "$100" }],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      {/* Page header */}
      <section className="bg-charcoal pt-40 pb-20 px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-cream/30 hover:text-gold transition-colors mb-10"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M13 7H1M7 1L1 7l6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Home
          </Link>
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-4">
            Full Treatment Menu
          </p>
          <h1
            className="font-serif text-cream leading-tight"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
          >
            Services &amp;{" "}
            <em className="not-italic text-cream/50">Pricing</em>
          </h1>
          <p className="font-sans text-cream/50 mt-6 text-sm max-w-xl leading-relaxed">
            Every treatment at Ayesha&apos;s is tailored to your unique skin.
            Book a consultation to receive a personalized plan.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <main className="bg-cream py-20 lg:py-28 px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="bg-white border border-charcoal/8 p-8 lg:p-10"
              >
                <div className="h-px w-8 bg-gold mb-6" />
                <h2 className="font-serif text-2xl text-charcoal mb-2">
                  {cat.name}
                </h2>
                <p className="font-sans text-xs text-muted leading-relaxed mb-8">
                  {cat.desc}
                </p>
                <ul className="space-y-3">
                  {cat.services.map((s) => (
                    <li
                      key={s.name}
                      className="flex items-center justify-between py-3 border-b border-charcoal/5 last:border-0"
                    >
                      <span className="font-sans text-sm text-charcoal/80">
                        {s.name}
                      </span>
                      <span className="font-serif text-lg text-gold ml-4 shrink-0">
                        {s.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Package note */}
          <p className="mt-10 text-center font-sans text-xs text-muted tracking-wider">
            * Package pricing available on select treatments. Prices subject to
            change. Contact us for a personalized quote.
          </p>
        </div>
      </main>

      <CtaBanner />
      <Footer />
    </>
  );
}
