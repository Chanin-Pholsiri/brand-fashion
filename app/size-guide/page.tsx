import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Size Guide — Brand Fashion",
  description: "Find your perfect fit with our size guide.",
};

const tops = [
  { size: "XS", bust: "80–84", waist: "62–66", hip: "86–90" },
  { size: "S",  bust: "84–88", waist: "66–70", hip: "90–94" },
  { size: "M",  bust: "88–92", waist: "70–74", hip: "94–98" },
  { size: "L",  bust: "92–98", waist: "74–80", hip: "98–104" },
];

const bottoms = [
  { size: "XS", waist: "62–66", hip: "86–90", length: "98–100" },
  { size: "S",  waist: "66–70", hip: "90–94", length: "100–102" },
  { size: "M",  waist: "70–74", hip: "94–98", length: "102–104" },
  { size: "L",  waist: "74–80", hip: "98–104", length: "104–106" },
];

export default function SizeGuidePage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-14">
          <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink">Size Guide</span>
          </div>
          <h1 className="font-display font-light text-ink tracking-wide" style={{ fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.95 }}>
            Size Guide
          </h1>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="max-w-2xl">
          {/* How to measure */}
          <div className="mb-14">
            <h2 className="font-display font-light text-2xl text-ink mb-6">How to Measure</h2>
            <div className="space-y-4">
              {[
                { part: "Bust", desc: "Measure around the fullest part of your chest, keeping the tape parallel to the floor." },
                { part: "Waist", desc: "Measure around your natural waistline, at the narrowest point of your torso." },
                { part: "Hip", desc: "Stand with feet together. Measure around the fullest part of your hips and seat." },
              ].map((m) => (
                <div key={m.part} className="flex gap-4 py-4 border-b border-border">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-ink font-medium w-16 shrink-0 pt-0.5">{m.part}</p>
                  <p className="text-[13px] text-ink-light leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tops table */}
          <div className="mb-14">
            <h2 className="font-display font-light text-2xl text-ink mb-6">Tops & Dresses</h2>
            <p className="text-[11px] text-muted mb-4">All measurements in centimetres (cm)</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-border">
                    {["Size", "Bust", "Waist", "Hip"].map((h) => (
                      <th key={h} className="text-left text-[10px] tracking-[0.2em] uppercase text-muted font-normal py-3 pr-6">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tops.map((row) => (
                    <tr key={row.size} className="border-b border-border/60 hover:bg-off-white transition-colors">
                      <td className="py-4 pr-6 font-medium text-ink">{row.size}</td>
                      <td className="py-4 pr-6 text-ink-light">{row.bust}</td>
                      <td className="py-4 pr-6 text-ink-light">{row.waist}</td>
                      <td className="py-4 pr-6 text-ink-light">{row.hip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottoms table */}
          <div className="mb-14">
            <h2 className="font-display font-light text-2xl text-ink mb-6">Trousers & Skirts</h2>
            <p className="text-[11px] text-muted mb-4">All measurements in centimetres (cm)</p>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-border">
                    {["Size", "Waist", "Hip", "Length"].map((h) => (
                      <th key={h} className="text-left text-[10px] tracking-[0.2em] uppercase text-muted font-normal py-3 pr-6">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bottoms.map((row) => (
                    <tr key={row.size} className="border-b border-border/60 hover:bg-off-white transition-colors">
                      <td className="py-4 pr-6 font-medium text-ink">{row.size}</td>
                      <td className="py-4 pr-6 text-ink-light">{row.waist}</td>
                      <td className="py-4 pr-6 text-ink-light">{row.hip}</td>
                      <td className="py-4 pr-6 text-ink-light">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-off-white p-8">
            <p className="text-[13px] text-ink-light leading-relaxed mb-4">
              Not sure which size to choose? Our pieces are designed with a relaxed fit — if you are between sizes, we recommend sizing down for a more fitted look.
            </p>
            <Link href="/contact" className="text-[11px] tracking-[0.2em] uppercase text-ink border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors">
              Ask Us for Advice →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
