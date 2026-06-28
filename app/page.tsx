import type { Metadata } from "next";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Brand Fashion",
  url: "https://www.brandfashion.th",
  description: "แฟชั่นร่วมสมัย สไตล์มินิมอล ดีไซน์เรียบหรู — เสื้อผ้าและเครื่องแต่งกายคุณภาพสูงสำหรับผู้หญิงยุคใหม่",
  sameAs: ["https://www.instagram.com/brandfashion"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", availableLanguage: "Thai" },
};

const newArrivals = [
  { id: 1, name: "Linen Overshirt", type: "Tops", price: "2,490", tag: "New", bg: "#EBE7DF" },
  { id: 2, name: "Wide Leg Trousers", type: "Trousers", price: "2,190", tag: "New", bg: "#E0DDD5" },
  { id: 3, name: "Essential Midi Dress", type: "Dresses", price: "3,290", tag: "Pre-order", bg: "#E7E3DA" },
  { id: 4, name: "Relaxed Tee", type: "Tops", price: "1,290", tag: "", bg: "#ECE9E2" },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative w-full h-[94vh] min-h-[560px] bg-[#18180F] overflow-hidden flex items-end">
        {/* Background texture */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 80% 80% at 60% 40%, #2E2C24 0%, #18180F 100%)"
        }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(255,255,255,.4) 40px, rgba(255,255,255,.4) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,.4) 40px, rgba(255,255,255,.4) 41px)"
        }} />

        {/* Hero text */}
        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-8 md:px-14 pb-14 md:pb-20">
          <p className="animate-fade-up text-[#B8A48C] text-[10px] tracking-[0.5em] uppercase mb-5">
            Spring / Summer 2025
          </p>
          <h1 className="animate-fade-up animate-fade-up-delay-1 font-display font-light text-white leading-[0.9] tracking-[-0.01em] mb-10"
            style={{ fontSize: "clamp(64px, 13vw, 160px)" }}>
            Silence<br />
            <em className="not-italic opacity-40">&</em><br />
            Form.
          </h1>
          <div className="animate-fade-up animate-fade-up-delay-2 flex items-center gap-6">
            <Link
              href="/collections"
              className="inline-block bg-white text-ink text-[11px] tracking-[0.28em] uppercase px-7 py-3.5 hover:bg-off-white transition-colors duration-200"
            >
              Explore Collection
            </Link>
            <Link href="/about" className="text-white/50 text-[11px] tracking-[0.2em] uppercase hover:text-white/80 transition-colors">
              Our Story →
            </Link>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 opacity-30">
          <div className="w-px h-10 bg-white animate-pulse" />
          <span className="text-white text-[9px] tracking-[0.3em] uppercase rotate-90 mt-2">Scroll</span>
        </div>
      </section>

      {/* ── TICKER ──────────────────────────────────────── */}
      <div className="bg-off-white border-b border-border overflow-hidden py-3">
        <div className="flex gap-12 whitespace-nowrap" style={{ animation: "ticker 20s linear infinite" }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-[10px] tracking-[0.35em] uppercase text-muted flex items-center gap-12">
              <span>New Arrivals SS2025</span>
              <span className="text-border">·</span>
              <span>Free Shipping ฿2,500+</span>
              <span className="text-border">·</span>
              <span>Shop on Shopee</span>
              <span className="text-border">·</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* ── NEW ARRIVALS ─────────────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 pt-20 pb-16">
        <div className="flex items-baseline justify-between mb-10">
          <div>
            <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-2">SS 2025</p>
            <h2 className="font-display font-light text-[38px] md:text-5xl text-ink tracking-wide">New Arrival</h2>
          </div>
          <Link href="/collections" className="text-[11px] tracking-[0.2em] uppercase text-muted hover:text-ink transition-colors border-b border-transparent hover:border-ink pb-0.5">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {newArrivals.map((item, i) => (
            <Link key={item.id} href="/collections" className="group block">
              {/* Image */}
              <div className="aspect-[3/4] relative img-zoom mb-4" style={{ background: item.bg }}>
                {item.tag && (
                  <span className="absolute top-3 left-3 z-10 text-[9px] tracking-[0.2em] uppercase bg-white text-ink px-2.5 py-1 font-medium">
                    {item.tag}
                  </span>
                )}
                {/* Quick view */}
                <div className="absolute inset-x-0 bottom-0 bg-white/95 py-3 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] tracking-[0.25em] uppercase text-ink">Quick View</span>
                </div>
              </div>
              <p className="text-[10px] text-muted tracking-[0.22em] uppercase mb-1">{item.type}</p>
              <p className="text-[13px] text-ink mb-1.5">{item.name}</p>
              <p className="text-[13px] text-ink-light">฿{item.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── DIVIDER ──────────────────────────────────── */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="border-t border-border" />
      </div>

      {/* ── EDITORIAL SPLIT ──────────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left — tall dark card */}
          <Link href="/collections" className="group block relative img-zoom aspect-[3/4] md:aspect-auto md:row-span-2" style={{ background: "#1E1C16", minHeight: 480 }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-[10px] tracking-[0.4em] uppercase text-white/40 mb-3">Collection</p>
              <h3 className="font-display font-light text-white text-4xl md:text-5xl tracking-wide mb-5">SS 2025</h3>
              <span className="inline-block text-[10px] tracking-[0.25em] uppercase text-white border-b border-white/40 pb-0.5 group-hover:border-white transition-colors">
                Shop Now
              </span>
            </div>
          </Link>

          {/* Right — 2 shorter cards stacked */}
          <Link href="/collections" className="group block relative img-zoom aspect-[4/3]" style={{ background: "#E8E4DB" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-[10px] tracking-[0.4em] uppercase text-white/70 mb-2">Tops</p>
              <h3 className="font-display font-light text-white text-2xl tracking-wide">Linen Edit</h3>
            </div>
          </Link>

          <Link href="/collections" className="group block relative img-zoom aspect-[4/3]" style={{ background: "#D4D0C6" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-[10px] tracking-[0.4em] uppercase text-white/70 mb-2">Signature</p>
              <h3 className="font-display font-light text-white text-2xl tracking-wide">Macramé</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* ── BRAND QUOTE ──────────────────────────────── */}
      <section className="bg-off-white py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <svg width="32" height="24" viewBox="0 0 32 24" fill="none" className="mx-auto mb-8 opacity-20">
            <path d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0l1.6 2.4C10.4 3.6 7.2 6 6.4 10.4H12V24H0zm20 0V14.4C20 6.4 24.8 1.6 34.4 0l1.6 2.4C30.4 3.6 27.2 6 26.4 10.4H32V24H20z" fill="currentColor"/>
          </svg>
          <p className="font-display font-light text-ink leading-snug" style={{ fontSize: "clamp(22px, 4vw, 44px)" }}>
            Designed for the woman who collects<br className="hidden md:block" /> experiences, not things.
          </p>
          <Link href="/about" className="inline-block mt-10 text-[11px] tracking-[0.28em] uppercase text-ink border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors">
            Our Story
          </Link>
        </div>
      </section>

      {/* ── INSTAGRAM ────────────────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-light text-3xl text-ink">@brandfashion</h2>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
            className="text-[11px] tracking-[0.2em] uppercase text-muted hover:text-ink transition-colors border-b border-transparent hover:border-ink pb-0.5">
            Follow Us
          </a>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-1.5">
          {[...Array(6)].map((_, i) => (
            <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="group aspect-square block img-zoom"
              style={{ background: ["#EBE7DF","#E0DDD5","#E7E3DA","#ECE9E2","#DDD9CF","#E4E0D8"][i] }}>
              <div className="w-full h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none"/>
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ───────────────────────────────── */}
      <section className="bg-ink text-white py-16 md:py-20 px-6">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-[10px] tracking-[0.45em] uppercase text-white/30 mb-4">Stay Connected</p>
          <h3 className="font-display font-light text-4xl mb-3 tracking-wide">
            Join the Circle
          </h3>
          <p className="text-white/40 text-sm mb-10 leading-relaxed">
            New arrivals, exclusive offers, and stories behind each piece — delivered to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
