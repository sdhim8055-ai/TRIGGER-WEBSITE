import { Check, Lightning, MoonStars, Crown } from "@phosphor-icons/react";

const tiers = [
  {
    name: "Quick Play",
    tag: "Casual",
    price: "₹80",
    unit: "/ hour",
    icon: Lightning,
    features: [
      "Standard PC access",
      "Basic peripherals",
      "Café seating",
      "Free Wi-Fi",
    ],
    cta: "Walk-in Anytime",
  },
  {
    name: "Gamer Pass",
    tag: "Popular",
    price: "₹350",
    unit: "/ 5 hours",
    icon: Crown,
    highlight: true,
    features: [
      "VIP PC access",
      "240Hz gaming monitors",
      "Mechanical keyboards",
      "1 free soft drink",
      "Priority seating",
    ],
    cta: "Reserve on WhatsApp",
  },
  {
    name: "Night Owl",
    tag: "Overnight",
    price: "₹600",
    unit: "/ 10 PM — 8 AM",
    icon: MoonStars,
    features: [
      "Full VIP setup",
      "Energy drink included",
      "Unlimited snacks refill",
      "LAN party friendly",
    ],
    cta: "Book Overnight",
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative py-24 md:py-32 bg-[#050505]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16 reveal">
          <div className="font-mono-label text-xs text-[#FF2A2A] mb-3">
            /03 · Packages
          </div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-6xl text-white tracking-tight">
            Pick Your Battle Pass
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            Transparent pricing. No hidden fees. Pay for the seat, keep the glory.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 reveal">
          {tiers.map((t) => {
            const Icon = t.icon;
            const highlight = t.highlight;
            return (
              <div
                key={t.name}
                data-testid={`pricing-tier-${t.name.toLowerCase().replace(/\s/g, "-")}`}
                className={`relative p-8 border transition-all duration-300 hover:-translate-y-2 ${
                  highlight
                    ? "border-[#FF2A2A] bg-gradient-to-b from-[#1A0507] to-[#0F0F13] glow-red"
                    : "border-white/10 bg-[#0F0F13] hover:border-white/30"
                }`}
              >
                {highlight && (
                  <div className="absolute -top-3 left-8 bg-[#FF2A2A] text-black font-mono-label text-[10px] px-3 py-1">
                    MOST PICKED
                  </div>
                )}

                <div className="flex items-center justify-between mb-6">
                  <Icon size={28} weight="duotone" className="text-[#FF2A2A]" />
                  <span className="font-mono-label text-[10px] text-white/40">
                    {t.tag}
                  </span>
                </div>

                <div className="font-display font-bold uppercase text-2xl md:text-3xl text-white">
                  {t.name}
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display font-bold text-5xl md:text-6xl text-white">
                    {t.price}
                  </span>
                  <span className="text-white/50 text-sm">{t.unit}</span>
                </div>

                <ul className="mt-8 space-y-3">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-white/80 text-sm"
                    >
                      <Check
                        size={16}
                        weight="bold"
                        className="text-[#00F0FF] mt-0.5 shrink-0"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/919663901700?text=Hi%20TRIGGER!%20I%27d%20like%20to%20book%20the%20"
                  target="_blank"
                  rel="noreferrer"
                  data-testid={`pricing-cta-${t.name.toLowerCase().replace(/\s/g, "-")}`}
                  className={`mt-10 block text-center font-mono-label text-xs px-6 py-3 transition-all ${
                    highlight
                      ? "bg-[#FF2A2A] hover:bg-[#FF5252] text-white"
                      : "border border-white/20 hover:border-[#00F0FF] hover:text-[#00F0FF] text-white"
                  }`}
                >
                  {t.cta}
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center font-mono-label text-[10px] text-white/40 reveal">
          Console rates: ₹100/hr · Group bookings & birthday parties on request
        </div>
      </div>
    </section>
  );
}
