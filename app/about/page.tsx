import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "เรื่องราวและปรัชญาของ Brand Fashion — แบรนด์แฟชั่นไทยที่เชื่อในความเรียบง่ายและคุณภาพที่ยั่งยืน",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Brand Fashion",
    description: "เรื่องราวและปรัชญาของ Brand Fashion",
    url: "/about",
  },
};

const values = [
  { num: "01", title: "Restraint", body: "We remove until there is nothing left to take away. Every stitch, seam, and silhouette earns its place on the body." },
  { num: "02", title: "Longevity", body: "Cut and constructed to outlast seasons — pieces that grow more personal with every wear, more yours over time." },
  { num: "03", title: "Honesty", body: "Natural fabrics, transparent sourcing, fair production. No shortcuts, no greenwashing — just well-made clothes." },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HEADER ──────────────────────── */}
      <section className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-14 md:py-18">
          <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink">About</span>
          </div>
          <h1 className="font-display font-light text-ink tracking-wide"
            style={{ fontSize: "clamp(48px, 9vw, 100px)", lineHeight: 0.9 }}>
            Our<br />Story.
          </h1>
        </div>
      </section>

      {/* ── HERO IMAGE ───────────────────────── */}
      <div className="w-full aspect-[16/7] md:aspect-[21/8] bg-[#18180F] relative overflow-hidden flex items-center justify-center">
        <span className="font-display font-light text-white/[0.04] select-none"
          style={{ fontSize: "clamp(80px, 18vw, 220px)", letterSpacing: "0.1em" }}>
          Brand
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
          <p className="text-white/40 text-[10px] tracking-[0.4em] uppercase">Bangkok, Thailand · Est. 2022</p>
        </div>
      </div>

      {/* ── BRAND STORY ──────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Sticky image */}
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] sticky top-24" style={{ background: "#EBE7DF" }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-border font-display text-sm tracking-widest uppercase">Founder Portrait</span>
              </div>
            </div>
          </div>

          {/* Story text */}
          <div className="lg:col-span-7 lg:pt-8 flex flex-col justify-center">
            <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-6">
              Founded 2022, Bangkok
            </p>
            <h2 className="font-display font-light text-ink leading-snug mb-10"
              style={{ fontSize: "clamp(28px, 4vw, 48px)" }}>
              Born from a desire<br />to own less, but better.
            </h2>
            <div className="space-y-5 text-ink-light leading-relaxed text-[15px]">
              <p>
                Brand Fashion was founded with a simple premise: that a wardrobe of well-made
                essentials beats a closet full of noise. We grew up watching fashion accelerate
                — and chose to go the other direction.
              </p>
              <p>
                Each collection is intentionally small. We work with a single atelier in Chiang Mai,
                revisiting the same base patterns season after season — refining proportions, sourcing
                better fabrics, keeping only what works.
              </p>
              <p>
                The result is clothing with no expiry date. Pieces you reach for every day because
                they fit into the life you are already living.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-14 pt-10 border-t border-border grid grid-cols-3 gap-6">
              {[
                { stat: "2022", label: "Founded" },
                { stat: "12", label: "Pieces / season" },
                { stat: "100%", label: "Natural fabrics" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display font-light text-ink mb-1" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>{s.stat}</p>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────── */}
      <section className="bg-off-white py-20 md:py-28">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10">
          <div className="flex items-baseline justify-between mb-14">
            <h2 className="font-display font-light text-ink" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>
              What We Stand For
            </h2>
          </div>
          {values.map((v, i) => (
            <div
              key={v.num}
              className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 ${
                i < values.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <span className="md:col-span-1 font-display text-5xl font-light text-border leading-none">
                {v.num}
              </span>
              <h3 className="md:col-span-3 font-display font-light text-2xl md:text-3xl text-ink self-center">
                {v.title}
              </h3>
              <p className="md:col-span-8 text-ink-light leading-relaxed text-[15px] self-center">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────── */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="aspect-[4/3]" style={{ background: "#D8D4CA" }} />
          <div className="flex flex-col justify-end p-8 md:p-10" style={{ background: "#18180F" }}>
            <p className="text-[10px] tracking-[0.4em] uppercase text-white/30 mb-4">Our Process</p>
            <p className="font-display font-light text-white leading-snug" style={{ fontSize: "clamp(22px, 3vw, 36px)" }}>
              Every piece begins with a question: Does this need to exist?
            </p>
            <Link href="/collections" className="inline-block mt-8 text-[11px] tracking-[0.25em] uppercase text-white border-b border-white/30 pb-0.5 w-fit hover:border-white transition-colors">
              Shop the Collection
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────── */}
      <section className="border-t border-border py-16 md:py-20 px-6 text-center">
        <h2 className="font-display font-light text-ink mb-8" style={{ fontSize: "clamp(28px, 4vw, 44px)" }}>
          Ready to explore?
        </h2>
        <Link href="/collections" className="inline-block bg-ink text-white text-[11px] tracking-[0.28em] uppercase px-10 py-4 hover:bg-ink-light transition-colors">
          Shop Collections
        </Link>
      </section>
    </>
  );
}
