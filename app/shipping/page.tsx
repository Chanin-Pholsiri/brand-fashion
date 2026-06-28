import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping & Returns — Brand Fashion",
  description: "Shipping rates, delivery times, and return policy.",
};

const sections = [
  {
    title: "Shipping",
    items: [
      { q: "Standard Shipping (Thailand)", a: "฿80 · 3–5 business days" },
      { q: "Express Shipping (Thailand)", a: "฿150 · 1–2 business days" },
      { q: "Free Shipping", a: "Complimentary on all orders over ฿2,500" },
      { q: "International Shipping", a: "Starting at ฿350 · 7–14 business days depending on destination" },
    ],
  },
  {
    title: "Returns",
    items: [
      { q: "Return Window", a: "14 days from the date of delivery" },
      { q: "Condition", a: "Items must be unworn, unwashed, and with all original tags attached" },
      { q: "Non-returnable Items", a: "Accessories, sale items, and pre-orders are final sale" },
      { q: "Return Shipping", a: "Customers are responsible for return shipping costs unless the item is defective" },
    ],
  },
  {
    title: "Exchange",
    items: [
      { q: "Size Exchange", a: "We offer one free size exchange per order within 14 days of delivery" },
      { q: "How to Request", a: "Contact us at hello@brandfashion.co.th or via LINE OA with your order number and preferred size" },
      { q: "Processing Time", a: "Exchanges are processed within 3–5 business days of receiving your return" },
    ],
  },
];

export default function ShippingPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-14">
          <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink">Shipping & Returns</span>
          </div>
          <h1 className="font-display font-light text-ink tracking-wide" style={{ fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.95 }}>
            Shipping &<br />Returns
          </h1>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="max-w-2xl space-y-16">
          {sections.map((sec) => (
            <div key={sec.title}>
              <h2 className="font-display font-light text-2xl md:text-3xl text-ink mb-8">{sec.title}</h2>
              <div className="space-y-0">
                {sec.items.map((item) => (
                  <div key={item.q} className="grid grid-cols-1 md:grid-cols-2 gap-2 py-5 border-b border-border">
                    <p className="text-[11px] tracking-[0.15em] uppercase text-ink font-medium">{item.q}</p>
                    <p className="text-[13px] text-ink-light leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-off-white p-8">
            <p className="text-[10px] tracking-[0.3em] uppercase text-muted mb-3">Need Help?</p>
            <p className="text-[13px] text-ink-light leading-relaxed mb-5">
              If you have questions about your order or a return, we&apos;re happy to help.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="mailto:hello@brandfashion.co.th"
                className="text-[11px] tracking-[0.2em] uppercase text-ink border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors">
                Email Us
              </a>
              <Link href="/contact"
                className="text-[11px] tracking-[0.2em] uppercase text-ink border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors">
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
