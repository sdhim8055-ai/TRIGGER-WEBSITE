import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MapPin, Phone, Clock, WhatsappLogo, InstagramLogo, PaperPlaneTilt } from "@phosphor-icons/react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const initial = { name: "", email: "", phone: "", interest: "Booking", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Fill your name, email and message first.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      toast.success("Message sent! We'll ping you back soon.");
      setForm(initial);
    } catch (err) {
      const msg =
        err?.response?.data?.detail?.[0]?.msg ||
        err?.response?.data?.detail ||
        "Something went wrong. Try WhatsApp instead.";
      toast.error(typeof msg === "string" ? msg : "Please check your inputs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 bg-[#050505]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="reveal mb-14">
          <div className="font-mono-label text-xs text-[#FF2A2A] mb-3">
            /05 · Coordinates
          </div>
          <h2 className="font-display font-bold uppercase text-4xl md:text-6xl text-white tracking-tight">
            Find The Arena
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12">
          {/* Info + Map */}
          <div className="reveal">
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <InfoBlock
                icon={MapPin}
                label="Address"
                lines={[
                  "MS Apartments, Manipal",
                  "Vidyaratna Nagar, Udupi",
                  "Karnataka 576104",
                ]}
              />
              <InfoBlock
                icon={Phone}
                label="Phone"
                lines={["+91 96639 01700"]}
                href="tel:+919663901700"
              />
              <InfoBlock
                icon={Clock}
                label="Hours"
                lines={["Mon — Sun", "9:00 AM — 11:30 PM"]}
              />
              <InfoBlock
                icon={WhatsappLogo}
                label="WhatsApp"
                lines={["Fastest way to book"]}
                href="https://wa.me/919663901700"
              />
            </div>

            <div className="relative border border-white/10 overflow-hidden aspect-[16/10]">
              <iframe
                title="TRIGGER Gaming Cafe Location"
                src="https://www.google.com/maps?q=MS+Apartments+Manipal+Vidyaratna+Nagar+Udupi+Karnataka+576104&output=embed"
                className="w-full h-full grayscale contrast-125"
                style={{ filter: "invert(0.9) hue-rotate(180deg) contrast(0.9)" }}
                loading="lazy"
                data-testid="location-map"
              />
              <div className="pointer-events-none absolute inset-0 border border-[#FF2A2A]/20" />
            </div>
          </div>

          {/* Form */}
          <div className="reveal">
            <form
              onSubmit={onSubmit}
              data-testid="contact-form"
              className="border border-white/10 bg-[#0F0F13] p-6 md:p-8 space-y-5"
            >
              <div>
                <div className="font-mono-label text-[10px] text-[#00F0FF] mb-1">
                  /Transmission
                </div>
                <div className="font-display font-bold uppercase text-2xl md:text-3xl text-white">
                  Drop us a message
                </div>
              </div>

              <Field label="Name" name="name" value={form.name} onChange={onChange} placeholder="Your gamer tag or real name" />
              <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@domain.com" />
              <Field label="Phone (optional)" name="phone" value={form.phone} onChange={onChange} placeholder="+91 ..." />

              <div>
                <div className="font-mono-label text-[10px] text-white/40 mb-2">
                  Interest
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Booking", "Tournament", "Group Party", "General"].map((i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setForm((f) => ({ ...f, interest: i }))}
                      data-testid={`interest-${i.toLowerCase().replace(/\s/g, "-")}`}
                      className={`font-mono-label text-[10px] px-3 py-2 border transition-colors ${
                        form.interest === i
                          ? "border-[#FF2A2A] bg-[#FF2A2A]/10 text-[#FF2A2A]"
                          : "border-white/15 text-white/60 hover:border-white/40"
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-label text-[10px] text-white/40 mb-2">
                  Message
                </div>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  data-testid="contact-input-message"
                  placeholder="How many players, when, what game..."
                  className="w-full bg-black/40 border border-white/10 focus:border-[#FF2A2A] outline-none px-4 py-3 text-white placeholder:text-white/30 text-sm"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  data-testid="contact-submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#FF2A2A] hover:bg-[#FF5252] disabled:opacity-60 text-white font-mono-label text-xs px-6 py-3 glow-red transition-all"
                >
                  <PaperPlaneTilt size={16} weight="bold" />
                  {loading ? "Sending..." : "Send Message"}
                </button>
                <a
                  href="https://wa.me/919663901700"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-whatsapp"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#00F0FF] hover:text-[#00F0FF] text-white font-mono-label text-xs px-6 py-3 transition-colors"
                >
                  <WhatsappLogo size={16} weight="bold" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-3 pt-2 font-mono-label text-[10px] text-white/40">
                Follow:
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FF2A2A] inline-flex items-center gap-1"
                  data-testid="contact-instagram"
                >
                  <InstagramLogo size={14} /> @trigger.gg
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, type = "text", placeholder }) {
  return (
    <div>
      <div className="font-mono-label text-[10px] text-white/40 mb-2">{label}</div>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        data-testid={`contact-input-${name}`}
        className="w-full bg-black/40 border border-white/10 focus:border-[#FF2A2A] outline-none px-4 py-3 text-white placeholder:text-white/30 text-sm"
      />
    </div>
  );
}

function InfoBlock({ icon: Icon, label, lines, href }) {
  const inner = (
    <>
      <div className="flex items-center gap-2 font-mono-label text-[10px] text-white/40 mb-2">
        <Icon size={14} className="text-[#FF2A2A]" /> {label}
      </div>
      {lines.map((l) => (
        <div key={l} className="text-white text-sm md:text-base">
          {l}
        </div>
      ))}
    </>
  );
  const cls =
    "block border border-white/10 bg-[#0F0F13] p-5 hover:border-[#FF2A2A]/40 transition-colors";
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
