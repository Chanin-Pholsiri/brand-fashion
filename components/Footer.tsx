import Link from "next/link";

const shopLinks = ["New Arrival", "Tops", "Dresses", "Skirts", "Trousers", "Outerwear"];
const infoLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/shipping", label: "Shipping & Returns" },
  { href: "/size-guide", label: "Size Guide" },
  { href: "/privacy", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className="bg-off-white border-t border-border">
      {/* Main grid */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 pt-14 pb-10 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand column */}
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="inline-block font-display font-light text-2xl tracking-[0.4em] uppercase text-ink mb-4 hover:opacity-60 transition-opacity">
            Brand
          </Link>
          <p className="text-[13px] text-muted leading-relaxed max-w-[200px] mb-6">
            Contemporary fashion rooted in restraint and intention.
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-4">
            {[
              { label: "Instagram", href: "https://instagram.com",
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> },
              { label: "LINE", href: "https://line.me",
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5C21 16.75 16.75 21 11.5 21c-.9 0-1.77-.12-2.6-.34l-4.4 1.34 1.34-4.4A9.5 9.5 0 1 1 21 11.5z"/></svg> },
              { label: "Shopee", href: "https://shopee.co.th",
                icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg> },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="text-muted hover:text-ink transition-colors">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-ink font-medium mb-5">Shop</p>
          <nav className="space-y-3">
            {shopLinks.map((l) => (
              <Link key={l} href="/collections" className="block text-[13px] text-muted hover:text-ink transition-colors">{l}</Link>
            ))}
          </nav>
        </div>

        {/* Collections */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-ink font-medium mb-5">Collections</p>
          <nav className="space-y-3">
            {["SS 2025", "AW 2024", "Signature"].map((l) => (
              <Link key={l} href="/collections" className="block text-[13px] text-muted hover:text-ink transition-colors">{l}</Link>
            ))}
          </nav>
        </div>

        {/* Info */}
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-ink font-medium mb-5">Info</p>
          <nav className="space-y-3">
            {infoLinks.map((l) => (
              <Link key={l.label} href={l.href} className="block text-[13px] text-muted hover:text-ink transition-colors">{l.label}</Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-muted tracking-wide">
            © {new Date().getFullYear()} Brand Fashion · All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[11px] text-muted">
            <a href="https://shopee.co.th" target="_blank" rel="noopener noreferrer"
              className="hover:text-ink transition-colors tracking-widest uppercase">Shopee</a>
            <span className="text-border">·</span>
            <span className="tracking-wide">Thailand · THB ฿</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
