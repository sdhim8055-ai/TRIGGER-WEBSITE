import { Trophy, Calendar, Users, CurrencyInr } from "@phosphor-icons/react";

const events = [
  {
    title: "Valorant Manipal Open",
    date: "SAT · JAN 25",
    prize: "₹25,000",
    slots: "16 teams · 5v5",
    status: "REGISTRATION OPEN",
    highlight: true,
  },
  {
    title: "CS2 1v1 Aim Wars",
    date: "SUN · FEB 02",
    prize: "₹5,000",
    slots: "32 solo players",
    status: "REGISTRATION OPEN",
  },
  {
    title: "FIFA 24 Kings Cup",
    date: "FRI · FEB 14",
    prize: "₹8,000",
    slots: "24 players · Bracket",
    status: "COMING SOON",
  },
  {
    title: "BGMI Squad Showdown",
    date: "SAT · FEB 22",
    prize: "₹15,000",
    slots: "12 squads",
    status: "COMING SOON",
  },
];

export default function Tournaments() {
  return (
    <section
      id="tournaments"
      data-testid="tournaments-section"
      className="relative py-24 md:py-32 bg-[#0A0A0F] overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/14266493/pexels-photo-14266493.jpeg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0A0A0F]/70 to-[#0A0A0F]" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6 reveal">
          <div>
            <div className="font-mono-label text-xs text-[#FF2A2A] mb-3">
              /04 · Events
            </div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-6xl text-white tracking-tight leading-none">
              Tournaments <br />
              <span className="text-white/40">every weekend</span>
            </h2>
          </div>
          <p className="max-w-md text-white/70 text-sm md:text-base">
            Cash prizes. Live shoutcasting. Streamed on our socials. Register your
            squad, show up, dominate the leaderboard.
          </p>
        </div>

        <div className="grid gap-4 reveal">
          {events.map((e, i) => (
            <div
              key={e.title}
              data-testid={`tournament-${i}`}
              className={`group relative border p-6 md:p-8 grid grid-cols-2 md:grid-cols-5 gap-6 items-center transition-all duration-300 hover:-translate-y-1 ${
                e.highlight
                  ? "border-[#FF2A2A] bg-[#FF2A2A]/5"
                  : "border-white/10 bg-black/40 backdrop-blur-sm hover:border-white/30"
              }`}
            >
              <div className="col-span-2 flex items-center gap-4">
                <Trophy
                  size={32}
                  weight="duotone"
                  className={e.highlight ? "text-[#FF2A2A]" : "text-white/60"}
                />
                <div>
                  <div className="font-display font-bold uppercase text-xl md:text-2xl text-white leading-tight">
                    {e.title}
                  </div>
                  <div className="font-mono-label text-[10px] text-white/40 mt-1">
                    {e.status}
                  </div>
                </div>
              </div>

              <MetaCell icon={Calendar} label="Date" value={e.date} />
              <MetaCell icon={CurrencyInr} label="Prize Pool" value={e.prize} accent />
              <MetaCell icon={Users} label="Format" value={e.slots} />
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 reveal">
          <a
            href="https://wa.me/919663901700?text=Hi!%20I%20want%20to%20register%20for%20a%20tournament."
            target="_blank"
            rel="noreferrer"
            data-testid="tournament-register-cta"
            className="inline-flex items-center gap-2 bg-[#FF2A2A] hover:bg-[#FF5252] text-white font-mono-label text-xs px-6 py-3 glow-red glow-red-hover transition-all"
          >
            Register Your Squad
          </a>
          <span className="font-mono-label text-[10px] text-white/40">
            Or DM us on Instagram · @trigger.gg
          </span>
        </div>
      </div>
    </section>
  );
}

function MetaCell({ icon: Icon, label, value, accent }) {
  return (
    <div>
      <div className="flex items-center gap-2 font-mono-label text-[10px] text-white/40 mb-1">
        <Icon size={12} /> {label}
      </div>
      <div
        className={`font-display text-base md:text-lg ${
          accent ? "text-[#00F0FF]" : "text-white"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
