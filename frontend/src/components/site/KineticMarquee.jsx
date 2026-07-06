import Marquee from "react-fast-marquee";

export default function KineticMarquee({ text }) {
  const content = text || "TRIGGER · MANIPAL · ";
  return (
    <div
      data-testid="kinetic-marquee"
      className="relative py-6 md:py-10 border-y border-white/10 bg-[#050505] overflow-hidden"
    >
      <Marquee gradient={false} speed={60} className="marquee-huge">
        <span className="outline-text px-6">{content}</span>
        <span className="text-[#FF2A2A] px-6">{content}</span>
        <span className="outline-text px-6">{content}</span>
        <span className="text-[#00F0FF] px-6">{content}</span>
      </Marquee>
    </div>
  );
}
