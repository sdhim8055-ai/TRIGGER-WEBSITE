import { ArrowRight, MapPin, Clock } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen w-full overflow-hidden flex items-end"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-[#050505]" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Corner labels */}
      <div className="absolute top-24 left-6 md:left-10 font-mono-label text-[10px] text-white/50">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#39FF14] animate-pulse" />
          LIVE · 32 RIGS ONLINE
        </div>
      </div>
      <div className="absolute top-24 right-6 md:right-10 font-mono-label text-[10px] text-white/50 text-right hidden md:block">
        LAT 13.3525°N <br /> LON 74.7869°E
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pb-20 md:pb-28 w-full">
        <div className="font-mono-label text-xs text-[#FF2A2A] mb-6">
          [ EST · 2024 · MANIPAL / UDUPI ]
        </div>

        <h1 className="font-display font-bold uppercase text-white leading-[0.85] tracking-tighter">
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-[10rem]">
            Trigger
          </span>
          <span className="block text-2xl sm:text-3xl md:text-5xl text-white/60 mt-2">
            Pull it. Play it. Own it.
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-white/70 text-base md:text-lg leading-relaxed">
          Manipal&apos;s loudest esports lounge — 240Hz rigs, mechanical peripherals,
          and lobbies that don&apos;t sleep. Walk in a player. Walk out a legend.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <a
            href="#pricing"
            data-testid="hero-primary-cta"
            className="inline-flex items-center justify-center gap-2 bg-[#FF2A2A] hover:bg-[#FF5252] text-white font-mono-label text-xs px-8 py-4 glow-red glow-red-hover transition-all"
          >
            See Pricing <ArrowRight size={16} weight="bold" />
          </a>
          <a
            href="#contact"
            data-testid="hero-secondary-cta"
            className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#00F0FF] hover:text-[#00F0FF] text-white font-mono-label text-xs px-8 py-4 transition-colors"
          >
            Find Us
          </a>
        </div>

        {/* Info strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          <Stat label="Open" value="09:00 — 23:30" icon={<Clock size={14} />} />
          <Stat label="City" value="Manipal, KA" icon={<MapPin size={14} />} />
          <Stat label="Rigs" value="32 High-End PCs" />
          <Stat label="Titles" value="60+ Games" />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div>
      <div className="font-mono-label text-[10px] text-white/40 flex items-center gap-2">
        {icon} {label}
      </div>
      <div className="font-display text-lg md:text-xl text-white mt-1">
        {value}
      </div>
    </div>
  );
}
