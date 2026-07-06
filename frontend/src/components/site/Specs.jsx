import { Cpu, GraphicsCard, Monitor, Keyboard, Mouse, Headphones } from "@phosphor-icons/react";

const specs = [
  { label: "CPU", value: "Intel Core i7-14700KF", icon: Cpu },
  { label: "GPU", value: "NVIDIA RTX 4070 Ti", icon: GraphicsCard },
  { label: "Display", value: '27" 240Hz 1ms IPS', icon: Monitor },
  { label: "Keyboard", value: "Mechanical · Hot-Swap", icon: Keyboard },
  { label: "Mouse", value: "Logitech G Pro X Superlight", icon: Mouse },
  { label: "Audio", value: "HyperX Cloud III · 7.1", icon: Headphones },
  { label: "RAM", value: "32GB DDR5 6000MHz" },
  { label: "Storage", value: "2TB NVMe Gen4 SSD" },
];

export default function Specs() {
  return (
    <section
      id="specs"
      data-testid="specs-section"
      className="relative py-24 md:py-32 bg-[#0A0A0F] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
          <div className="reveal">
            <div className="font-mono-label text-xs text-[#00F0FF] mb-3">
              /02 · Machinery
            </div>
            <h2 className="font-display font-bold uppercase text-4xl md:text-6xl text-white tracking-tight leading-none">
              Built To <br />
              <span className="text-[#FF2A2A]">Frag.</span>
            </h2>
            <p className="mt-6 text-white/60 text-base md:text-lg max-w-lg">
              Every rig is a match-ready weapon. Zero bottlenecks, zero lag, zero
              excuses. Latency measured in milliseconds — wins measured in K/D.
            </p>

            <div
              className="mt-10 aspect-[4/3] w-full bg-cover bg-center border border-white/10"
              style={{
                backgroundImage:
                  "url('https://images.pexels.com/photos/4317157/pexels-photo-4317157.jpeg')",
              }}
            />
          </div>

          {/* Control Room Grid */}
          <div className="reveal">
            <div className="grid grid-cols-2 border-l border-t border-white/10">
              {specs.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    data-testid={`spec-${s.label.toLowerCase()}`}
                    className="border-r border-b border-white/10 p-6 md:p-8 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center gap-2 font-mono-label text-[10px] text-white/40 mb-4">
                      {Icon && <Icon size={14} weight="duotone" className="text-[#FF2A2A]" />}
                      {s.label}
                    </div>
                    <div className="font-display text-lg md:text-2xl text-white">
                      {s.value}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-6 border border-[#FF2A2A]/40 bg-[#FF2A2A]/5">
              <div className="font-mono-label text-[10px] text-[#FF2A2A] mb-1">
                Console Bay
              </div>
              <div className="font-display text-xl md:text-2xl text-white">
                PS5 · Xbox Series X · Nintendo Switch OLED
              </div>
              <div className="text-white/60 text-sm mt-2">
                Split-screen sessions and party racing setups on 55&quot; 4K OLED panels.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
