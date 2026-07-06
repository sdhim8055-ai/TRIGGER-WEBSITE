import { GameController, Target, Sword, Trophy } from "@phosphor-icons/react";

const games = [
  { name: "Valorant", genre: "Tactical FPS", featured: true, icon: Target,
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80" },
  { name: "CS2", genre: "FPS", icon: Sword },
  { name: "GTA V", genre: "Open World" },
  { name: "FIFA 24", genre: "Sports" },
  { name: "PUBG", genre: "Battle Royale" },
  { name: "Fortnite", genre: "BR / Build", featured: true,
    img: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1200&q=80" },
  { name: "Apex Legends", genre: "Hero Shooter" },
  { name: "Call of Duty", genre: "FPS", icon: Sword },
  { name: "League of Legends", genre: "MOBA", icon: Trophy },
  { name: "Dota 2", genre: "MOBA" },
  { name: "Rocket League", genre: "Arcade Sport" },
  { name: "EA WRC / F1", genre: "Racing" },
];

export default function Games() {
  return (
    <section
      id="games"
      data-testid="games-section"
      className="relative py-24 md:py-32 bg-[#050505]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4 reveal">
          <div>
            <div className="font-mono-label text-xs text-[#FF2A2A] mb-3">
              /01 · Arsenal
            </div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-6xl text-white tracking-tight">
              The Full Loadout
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-sm md:text-base">
            Every title patched, updated and pre-installed. Log in with your account
            or use a house profile — grab a seat, load in, drop the hammer.
          </p>
        </div>

        {/* Tetris-ish grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[180px] gap-4 reveal">
          {games.map((g, i) => {
            const featured = g.featured;
            const Icon = g.icon || GameController;
            return (
              <div
                key={g.name}
                data-testid={`game-card-${i}`}
                className={`group relative overflow-hidden border border-white/10 bg-[#0F0F13] p-5 flex flex-col justify-between hover:border-[#FF2A2A]/60 hover:-translate-y-1 transition-all duration-300 ${
                  featured ? "row-span-2 col-span-2" : ""
                }`}
                style={
                  g.img
                    ? {
                        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(5,5,5,0.9) 100%), url(${g.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              >
                <div className="flex items-start justify-between">
                  <Icon
                    size={featured ? 32 : 22}
                    weight="duotone"
                    className="text-[#FF2A2A]"
                  />
                  <span className="font-mono-label text-[10px] text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <div className="font-mono-label text-[10px] text-[#00F0FF] mb-1">
                    {g.genre}
                  </div>
                  <div
                    className={`font-display font-bold uppercase text-white ${
                      featured ? "text-3xl md:text-4xl" : "text-lg md:text-xl"
                    }`}
                  >
                    {g.name}
                  </div>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#FF2A2A] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </div>
            );
          })}
        </div>

        <p className="mt-10 font-mono-label text-[10px] text-white/40 reveal">
          + Minecraft, Fall Guys, Overwatch 2, Warzone, Elden Ring, Tekken 8, Street Fighter 6, and more on request.
        </p>
      </div>
    </section>
  );
}
