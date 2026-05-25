export default function Locations() {
  const locations = [
    {
      city: "Fairfax",
      address: "10530 Warwick Ave",
      suite: "Suite C-6",
      zip: "Fairfax, VA 22030",
    },
    {
      city: "McLean",
      address: "6255 Old Dominion Dr",
      suite: "Suite 206",
      zip: "McLean, VA 22101",
    },
  ];

  return (
    <section id="locations" className="bg-charcoal-light py-24 lg:py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-gold mb-4">
            Find Us
          </p>
          <h2
            className="font-serif text-cream leading-tight"
            style={{ fontSize: "clamp(2rem, 3.5vw, 3.5rem)" }}
          >
            Two Convenient{" "}
            <em className="not-italic text-cream/50">Locations</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {locations.map((loc) => (
            <div
              key={loc.city}
              className="border border-white/10 p-10 hover:border-gold/50 transition-colors duration-300 group"
            >
              <div className="h-px w-8 bg-gold mb-8 group-hover:w-16 transition-all duration-500" />
              <h3 className="font-serif text-3xl text-cream mb-6">{loc.city}</h3>
              <address className="not-italic font-sans text-sm text-cream/50 leading-loose">
                {loc.address}
                <br />
                {loc.suite}
                <br />
                {loc.zip}
              </address>
            </div>
          ))}
        </div>

        {/* Contact row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 border-t border-white/10 pt-12">
          <a
            href="tel:7034953006"
            className="group flex items-center gap-4"
          >
            <div className="w-10 h-10 border border-gold/40 flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold group-hover:text-charcoal transition-colors">
                <path d="M14.5 11.5l-3-1.5-1 1.5C8.5 11 5 7.5 4.5 5.5L6 4.5 4.5 1.5C3 1.5 1.5 3 1.5 3c0 6.5 5 11.5 11.5 11.5 0 0 1.5-1.5 1.5-3z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-cream/30">Call Us</p>
              <p className="font-sans text-sm text-cream/80 group-hover:text-gold transition-colors">703-495-3006</p>
            </div>
          </a>

          <div className="hidden md:block h-12 w-px bg-white/10" />

          <a
            href="mailto:ayeshaskincare.info@gmail.com"
            className="group flex items-center gap-4"
          >
            <div className="w-10 h-10 border border-gold/40 flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-gold group-hover:text-charcoal transition-colors">
                <rect x="1.5" y="3.5" width="13" height="9" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M1.5 5l6.5 4.5L14.5 5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p className="font-sans text-xs tracking-widest uppercase text-cream/30">Email Us</p>
              <p className="font-sans text-sm text-cream/80 group-hover:text-gold transition-colors">ayeshaskincare.info@gmail.com</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
