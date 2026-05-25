import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <p className="font-serif text-2xl font-light tracking-[0.2em] text-cream">
                AYESHA&apos;S
              </p>
              <p className="font-sans text-[10px] font-medium tracking-[0.35em] text-gold uppercase">
                Skincare &amp; Laser
              </p>
            </div>
            <p className="font-sans text-xs text-cream/40 leading-relaxed max-w-xs">
              Premium medical-grade skincare by Master Aesthetician Ayesha
              Hussain. Serving Fairfax &amp; McLean, Virginia.
            </p>
            {/* Social */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/ayeshaskincare"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-white/10 flex items-center justify-center text-cream/40 hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@ayeshaskincare4"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-white/10 flex items-center justify-center text-cream/40 hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="TikTok"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.53V6.77a4.85 4.85 0 01-1.01-.08z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-cream/30 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/#about", label: "About" },
                { href: "/#locations", label: "Locations" },
                { href: "/#contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-sans text-sm text-cream/50 hover:text-gold transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.3em] uppercase text-cream/30 mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:7034953006"
                  className="font-sans text-sm text-cream/50 hover:text-gold transition-colors"
                >
                  703-495-3006
                </a>
              </li>
              <li>
                <a
                  href="mailto:ayeshaskincare.info@gmail.com"
                  className="font-sans text-sm text-cream/50 hover:text-gold transition-colors"
                >
                  ayeshaskincare.info@gmail.com
                </a>
              </li>
              <li className="pt-2">
                <p className="font-sans text-xs text-cream/30 uppercase tracking-wider mb-1">Fairfax</p>
                <p className="font-sans text-sm text-cream/50">10530 Warwick Ave, Suite C-6</p>
              </li>
              <li>
                <p className="font-sans text-xs text-cream/30 uppercase tracking-wider mb-1">McLean</p>
                <p className="font-sans text-sm text-cream/50">6255 Old Dominion Dr, Suite 206</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream/20">
            © {year} Ayesha&apos;s Skincare &amp; Laser. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cream/20">
            Fairfax &amp; McLean, Virginia
          </p>
        </div>
      </div>
    </footer>
  );
}
