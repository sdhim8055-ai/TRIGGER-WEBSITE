import { InstagramLogo, WhatsappLogo, YoutubeLogo } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-[#050505] border-t border-white/10 pt-16 pb-8"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="marquee-huge outline-text pointer-events-none select-none mb-10 opacity-70">
          TRIGGER.GG
        </div>

        <div className="grid md:grid-cols-4 gap-10 pb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-[#FF2A2A]" />
              <span className="font-display font-bold text-2xl uppercase text-white">
                Trigger
              </span>
            </div>
            <p className="text-white/60 text-sm max-w-md">
              A gaming lounge built by gamers, for gamers. Manipal&apos;s home base for
              esports, tournaments, and late-night squads.
            </p>
          </div>

          <div>
            <div className="font-mono-label text-[10px] text-white/40 mb-3">
              Navigate
            </div>
            <ul className="space-y-2 text-sm">
              {["Games", "Rigs", "Pricing", "Tournaments", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-white/80 hover:text-[#FF2A2A] transition-colors"
                    data-testid={`footer-link-${l.toLowerCase()}`}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-mono-label text-[10px] text-white/40 mb-3">
              Contact
            </div>
            <div className="text-white/80 text-sm space-y-1">
              <div>MS Apartments, Manipal</div>
              <div>Udupi, Karnataka 576104</div>
              <div>+91 96639 01700</div>
              <div>9 AM — 11:30 PM · Daily</div>
            </div>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://wa.me/919663901700"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-social-whatsapp"
                className="text-white/70 hover:text-[#39FF14]"
              >
                <WhatsappLogo size={22} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-social-instagram"
                className="text-white/70 hover:text-[#FF2A2A]"
              >
                <InstagramLogo size={22} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                data-testid="footer-social-youtube"
                className="text-white/70 hover:text-[#FF2A2A]"
              >
                <YoutubeLogo size={22} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 font-mono-label text-[10px] text-white/40">
          <div>© {new Date().getFullYear()} TRIGGER Gaming Cafe. All rights reserved.</div>
          <div>Made in Manipal · Powered by rage & respawns</div>
        </div>
      </div>
    </footer>
  );
}
