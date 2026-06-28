"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useCart } from "@/contexts/CartContext";
import { useQuickView } from "@/contexts/QuickViewContext";
import { useProducts } from "@/contexts/ProductsContext";
import { useAuth } from "@/contexts/AuthContext";

const shopLinks = ["Tops", "Dresses", "Skirts", "Trousers", "Outerwear", "Accessories"];
const collectionLinks = ["SS 2025", "AW 2024", "Signature"];

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const { open: openQuickView } = useQuickView();
  const { allProducts: products } = useProducts();
  const { user, logout } = useAuth();
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [colOpen, setColOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      setSearchQuery("");
      document.body.style.overflow = "";
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setSearchOpen(false); setMobileOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = searchQuery.length > 1
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.collection.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-ink text-white text-center text-[11px] tracking-[0.22em] uppercase py-2.5 px-4">
        Complimentary shipping on orders over ฿2,500
      </div>

      {/* Header */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_0_0_#E4E2DC]" : "border-b border-border"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 h-[52px] flex items-center">

          {/* Left nav */}
          <nav className="hidden md:flex items-center gap-8 flex-1">
            <Link href="/collections" className="nav-link">New Arrival</Link>

            {/* Shop */}
            <div
              className="relative"
              onMouseEnter={() => { setShopOpen(true); setColOpen(false); }}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button className="nav-link flex items-center gap-1">
                Shop
                <svg width="9" height="5" viewBox="0 0 9 5" fill="none" className={`transition-transform duration-200 ${shopOpen ? "rotate-180" : ""}`}>
                  <path d="M1 1l3.5 3L8 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                </svg>
              </button>
              <div className={`absolute top-full left-0 pt-4 transition-all duration-200 ${shopOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-1"}`}>
                <div className="bg-white border border-border shadow-lg py-3 min-w-[160px]">
                  {shopLinks.map((item) => (
                    <Link key={item} href={`/collections?category=${item}`}
                      className="block px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase text-ink-light hover:text-ink hover:bg-off-white transition-colors">
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Collections */}
            <div
              className="relative"
              onMouseEnter={() => { setColOpen(true); setShopOpen(false); }}
              onMouseLeave={() => setColOpen(false)}
            >
              <button className="nav-link flex items-center gap-1">
                Collections
                <svg width="9" height="5" viewBox="0 0 9 5" fill="none" className={`transition-transform duration-200 ${colOpen ? "rotate-180" : ""}`}>
                  <path d="M1 1l3.5 3L8 1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                </svg>
              </button>
              <div className={`absolute top-full left-0 pt-4 transition-all duration-200 ${colOpen ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 pointer-events-none -translate-y-1"}`}>
                <div className="bg-white border border-border shadow-lg py-3 min-w-[160px]">
                  {collectionLinks.map((item) => (
                    <Link key={item} href={`/collections?collection=${encodeURIComponent(item)}`}
                      className="block px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase text-ink-light hover:text-ink hover:bg-off-white transition-colors">
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/about" className="nav-link">About</Link>
          </nav>

          {/* Logo */}
          <Link href="/" className="font-display font-light text-[22px] tracking-[0.4em] uppercase text-ink absolute left-1/2 -translate-x-1/2 hover:opacity-60 transition-opacity">
            Brand
          </Link>

          {/* Right icons */}
          <div className="hidden md:flex items-center gap-5 flex-1 justify-end">
            <Link href="/contact" className="nav-link">Contact</Link>

            {/* Search */}
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="icon-btn">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </button>

            {/* Account */}
            <div className="relative">
              {user ? (
                <>
                  <button onClick={() => setAccountOpen(!accountOpen)} className="icon-btn flex-row items-center gap-1.5">
                    <span className="w-6 h-6 rounded-full bg-ink text-white text-[10px] flex items-center justify-center font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </button>
                  {accountOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setAccountOpen(false)} />
                      <div className="absolute top-full right-0 pt-3 z-50">
                        <div className="bg-white border border-border shadow-lg py-2 min-w-[180px]">
                          <div className="px-4 py-2.5 border-b border-border mb-1">
                            <p className="text-[12px] font-medium text-ink">{user.name}</p>
                            <p className="text-[10px] text-muted">{user.email}</p>
                          </div>
                          {[
                            { href: "/account/orders", label: "ประวัติการสั่งซื้อ" },
                            { href: "/account/addresses", label: "ที่อยู่จัดส่ง" },
                            { href: "/account/profile", label: "ข้อมูลส่วนตัว" },
                          ].map((item) => (
                            <Link key={item.href} href={item.href} onClick={() => setAccountOpen(false)}
                              className="block px-4 py-2.5 text-[11px] tracking-[0.15em] uppercase text-ink-light hover:text-ink hover:bg-off-white transition-colors">
                              {item.label}
                            </Link>
                          ))}
                          <div className="border-t border-border mt-1 pt-1">
                            <button onClick={() => { logout(); setAccountOpen(false); }}
                              className="w-full text-left block px-4 py-2.5 text-[11px] tracking-[0.15em] uppercase text-muted hover:text-ink hover:bg-off-white transition-colors">
                              ออกจากระบบ
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <Link href="/account/login" aria-label="Account" className="icon-btn">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                </Link>
              )}
            </div>

            {/* Cart */}
            <button onClick={openCart} aria-label="Cart" className="icon-btn relative">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-ink text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile right */}
          <div className="md:hidden flex items-center gap-3 ml-auto">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="icon-btn">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </button>
            <button onClick={openCart} aria-label="Cart" className="icon-btn relative">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-ink text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </button>
            <button className="icon-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              <span className={`block w-[18px] h-px bg-ink transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[5px]" : "mb-1"}`} />
              <span className={`block w-[18px] h-px bg-ink transition-all duration-300 ${mobileOpen ? "opacity-0" : "mb-1"}`} />
              <span className={`block w-[18px] h-px bg-ink transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setMobileOpen(false)} />
          <div className="md:hidden fixed top-[88px] left-0 right-0 bg-white border-b border-border z-50">
            {[
              { href: "/collections", label: "New Arrival" },
              ...shopLinks.map((s) => ({ href: `/collections?category=${s}`, label: s })),
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((item, i) => (
              <Link key={i} href={item.href} onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-6 py-4 text-[11px] tracking-[0.2em] uppercase text-ink-light hover:text-ink border-b border-border/60 transition-colors">
                {item.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            ))}
            <div className="border-t border-border">
              {user ? (
                <>
                  <div className="px-6 py-3 text-[10px] tracking-[0.2em] uppercase text-muted">
                    {user.name}
                  </div>
                  {[
                    { href: "/account/orders", label: "ประวัติการสั่งซื้อ" },
                    { href: "/account/addresses", label: "ที่อยู่จัดส่ง" },
                    { href: "/account/profile", label: "ข้อมูลส่วนตัว" },
                  ].map((item) => (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-6 py-4 text-[11px] tracking-[0.2em] uppercase text-ink-light hover:text-ink border-b border-border/60 transition-colors">
                      {item.label}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </Link>
                  ))}
                  <button onClick={() => { logout(); setMobileOpen(false); }}
                    className="w-full text-left flex items-center justify-between px-6 py-4 text-[11px] tracking-[0.2em] uppercase text-muted hover:text-ink transition-colors">
                    ออกจากระบบ
                  </button>
                </>
              ) : (
                <Link href="/account/login" onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-6 py-4 text-[11px] tracking-[0.2em] uppercase text-ink-light hover:text-ink transition-colors">
                  เข้าสู่ระบบ / สมัครสมาชิก
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col">
          <div className="flex items-center gap-4 px-6 md:px-10 border-b border-border h-[52px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="text-muted shrink-0">
              <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products…"
              className="flex-1 text-[15px] text-ink placeholder:text-muted outline-none bg-transparent"
            />
            <button onClick={() => setSearchOpen(false)} className="text-muted hover:text-ink transition-colors shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8">
            {searchQuery.length < 2 ? (
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-muted mb-6">Browse</p>
                <div className="flex flex-wrap gap-3">
                  {["Tops", "Dresses", "Skirts", "Trousers", "Outerwear", "Accessories", "SS 2025", "Signature"].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="border border-border text-[11px] tracking-[0.18em] uppercase text-ink-light px-4 py-2 hover:border-ink hover:text-ink transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : searchResults.length === 0 ? (
              <p className="text-muted text-[13px]">No results for &ldquo;{searchQuery}&rdquo;</p>
            ) : (
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-muted mb-6">
                  {searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for &ldquo;{searchQuery}&rdquo;
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {searchResults.map((p) => (
                    <button
                      key={p.id}
                      className="group text-left"
                      onClick={() => { setSearchOpen(false); openQuickView(p); }}
                    >
                      <div className="aspect-[3/4] mb-3" style={{ background: p.bg }} />
                      <p className="text-[10px] text-muted tracking-widest uppercase mb-1">{p.type}</p>
                      <p className="text-[13px] text-ink group-hover:underline underline-offset-2">{p.name}</p>
                      <p className="text-[12px] text-ink-light mt-0.5">฿{p.price.toLocaleString()}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .nav-link { font-size:11px; letter-spacing:.16em; text-transform:uppercase; color:#4A4A42; transition:color .2s; }
        .nav-link:hover { color:#18180F; }
        .icon-btn { color:#4A4A42; transition:color .2s; display:flex; align-items:center; flex-direction:column; }
        .icon-btn:hover { color:#18180F; }
      `}</style>
    </>
  );
}
