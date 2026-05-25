export default function CtaBanner() {
  return (
    <section
      id="contact"
      className="relative bg-charcoal py-24 lg:py-32 px-6 lg:px-10 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-6">
          Begin Your Journey
        </p>
        <h2
          className="font-serif text-cream leading-tight mb-8"
          style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
        >
          Ready to Transform
          <br />
          <em className="not-italic text-gold">Your Skin?</em>
        </h2>
        <p className="font-sans text-cream/50 text-sm leading-relaxed max-w-xl mx-auto mb-12">
          Book a personalized consultation with Ayesha and receive a customized
          treatment plan designed specifically for your skin&apos;s needs.
          Available at our Fairfax or McLean location.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:7034953006"
            className="inline-flex h-14 items-center justify-center bg-gold px-10 font-sans text-sm tracking-[0.15em] uppercase text-charcoal font-medium hover:bg-gold-light transition-colors duration-300"
          >
            Call 703-495-3006
          </a>
          <a
            href="mailto:ayeshaskincare.info@gmail.com"
            className="inline-flex h-14 items-center justify-center border border-cream/20 px-10 font-sans text-sm tracking-[0.15em] uppercase text-cream hover:border-gold hover:text-gold transition-all duration-300"
          >
            Send an Email
          </a>
        </div>
      </div>
    </section>
  );
}
