import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "ติดต่อ Brand Fashion — สอบถามสินค้า สั่งซื้อ หรือนัดลอง ผ่าน LINE OA, อีเมล หรือแบบฟอร์มออนไลน์",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Brand Fashion",
    description: "ติดต่อ Brand Fashion ผ่านช่องทางที่คุณสะดวก",
    url: "/contact",
  },
};

const channels = [
  {
    name: "Instagram",
    handle: "@brandfashion",
    desc: "Daily lookbooks, behind-the-scenes, and new arrivals.",
    href: "https://instagram.com",
    cta: "Follow Us",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: "LINE OA",
    handle: "@brand-fashion",
    desc: "สั่งซื้อ สอบถาม รับโปรโมชั่น และ exclusive drops ก่อนใคร",
    href: "https://line.me",
    cta: "Add LINE",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M21 11.5C21 16.75 16.75 21 11.5 21c-.9 0-1.77-.12-2.6-.34l-4.4 1.34 1.34-4.4A9.5 9.5 0 1 1 21 11.5z"/>
      </svg>
    ),
  },
  {
    name: "Shopee",
    handle: "BrandFashionOfficial",
    desc: "ซื้อสินค้า ส่งไว ส่วนลดพิเศษ และ voucher เฉพาะบน Shopee",
    href: "https://shopee.co.th",
    cta: "Visit Shop",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── HEADER ───────────────────────── */}
      <section className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-14 md:py-18">
          <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink">Contact</span>
          </div>
          <h1 className="font-display font-light text-ink tracking-wide"
            style={{ fontSize: "clamp(48px, 9vw, 100px)", lineHeight: 0.9 }}>
            Let&apos;s<br />Talk.
          </h1>
        </div>
      </section>

      {/* ── CHANNELS ─────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-10">Find Us On</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {channels.map((ch) => (
            <a
              key={ch.name}
              href={ch.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-border p-7 flex flex-col hover:border-ink-light transition-all duration-300 hover:shadow-[0_4px_24px_0_rgba(0,0,0,0.06)]"
            >
              <div className="text-ink-light mb-5 group-hover:text-ink transition-colors">{ch.icon}</div>
              <p className="font-display font-light text-2xl text-ink mb-0.5">{ch.name}</p>
              <p className="text-[10px] text-muted tracking-widest mb-4">{ch.handle}</p>
              <p className="text-[13px] text-ink-light leading-relaxed mb-7 flex-1">{ch.desc}</p>
              <span className="text-[11px] tracking-[0.2em] uppercase text-ink border-b border-border group-hover:border-ink pb-0.5 w-fit transition-colors">
                {ch.cta} →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ── CONTACT FORM + INFO ───────────── */}
      <section className="bg-off-white py-16 md:py-20">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
            {/* Info */}
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-8">Direct Contact</p>
              <h2 className="font-display font-light text-ink mb-10" style={{ fontSize: "clamp(26px, 3.5vw, 42px)" }}>
                Drop Us<br />a Line
              </h2>

              <div className="space-y-8">
                <div className="border-t border-border pt-6">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-2">Email</p>
                  <a href="mailto:hello@brandfashion.co.th" className="text-[15px] text-ink hover:text-muted transition-colors">
                    hello@brandfashion.co.th
                  </a>
                </div>
                <div className="border-t border-border pt-6">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-3">Business Hours</p>
                  <div className="space-y-2">
                    {[
                      { day: "Monday – Friday", time: "09:00 – 18:00" },
                      { day: "Saturday", time: "10:00 – 16:00" },
                      { day: "Sunday", time: "Closed" },
                    ].map((r) => (
                      <div key={r.day} className="flex justify-between text-[13px]">
                        <span className="text-ink">{r.day}</span>
                        <span className="text-muted">{r.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border pt-6">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-2">Showroom</p>
                  <p className="text-[13px] text-ink-light leading-relaxed">
                    123 Charoen Krung Road<br />
                    Bang Rak, Bangkok 10500<br />
                    Thailand
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-10">
              <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-8">Send a Message</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
