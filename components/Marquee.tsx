export default function Marquee() {
  const items = [
    "Laser Hair Removal",
    "HydraFacial",
    "Microneedling",
    "IPL Photo Facial",
    "Botox & Injectables",
    "SmoothGlo™",
    "IV Therapy",
    "Chemical Peels",
    "triLift",
    "Carbon Laser",
    "Lash Lift",
    "Melasma Treatment",
  ];

  const repeated = [...items, ...items];

  return (
    <div className="bg-gold overflow-hidden py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal font-medium px-8 flex items-center gap-8"
          >
            {item}
            <span className="inline-block w-1 h-1 rounded-full bg-charcoal/40 ml-8" />
          </span>
        ))}
      </div>
    </div>
  );
}
