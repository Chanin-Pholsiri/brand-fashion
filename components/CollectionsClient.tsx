"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useQuickView } from "@/contexts/QuickViewContext";
import { useProducts } from "@/contexts/ProductsContext";

const CATEGORIES = ["All", "Tops", "Dresses", "Skirts", "Trousers", "Outerwear", "Accessories"];
const COLLECTIONS = ["All Collections", "SS 2025", "AW 2024", "Signature"];
const SIZES = ["XS", "S", "M", "L"];
const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "asc" },
  { label: "Price: High to Low", value: "desc" },
  { label: "New Arrivals", value: "new" },
];

export default function CollectionsClient() {
  const { open: openQuickView } = useQuickView();
  const { allProducts: products } = useProducts();
  const searchParams = useSearchParams();

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCollection, setActiveCollection] = useState("All Collections");
  const [activeSize, setActiveSize] = useState<string | null>(null);
  const [sort, setSort] = useState("featured");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sync URL params (from Navbar dropdown links)
  useEffect(() => {
    const cat = searchParams.get("category");
    const col = searchParams.get("collection");
    if (cat && CATEGORIES.includes(cat)) setActiveCategory(cat);
    if (col && COLLECTIONS.includes(col)) setActiveCollection(col);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeCategory !== "All") list = list.filter((p) => p.type === activeCategory);
    if (activeCollection !== "All Collections") list = list.filter((p) => p.collection === activeCollection);
    if (activeSize) list = list.filter((p) => p.sizes.includes(activeSize));
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    if (sort === "new") list = [...list.filter((p) => p.tag === "New"), ...list.filter((p) => p.tag !== "New")];
    return list;
  }, [activeCategory, activeCollection, activeSize, sort]);

  const hasFilters = activeCategory !== "All" || activeCollection !== "All Collections" || !!activeSize;
  const clearFilters = () => { setActiveCategory("All"); setActiveCollection("All Collections"); setActiveSize(null); };

  return (
    <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
        <Link href="/" className="hover:text-ink transition-colors">Home</Link>
        <span>/</span>
        <span className="text-ink">Collections</span>
        {activeCategory !== "All" && <><span>/</span><span className="text-ink">{activeCategory}</span></>}
      </div>

      {/* Page header */}
      <div className="mb-10 md:mb-14">
        <p className="text-[10px] tracking-[0.4em] uppercase text-muted mb-2">
          {activeCollection !== "All Collections" ? activeCollection : "SS 2025"}
        </p>
        <h1 className="font-display font-light text-5xl md:text-6xl text-ink tracking-wide">
          {activeCategory !== "All" ? activeCategory : "All Products"}
        </h1>
      </div>

      {/* Mobile filter bar */}
      <div className="lg:hidden mb-6 flex items-center justify-between border-y border-border py-3.5">
        <button onClick={() => setSidebarOpen(true)} className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-ink-light hover:text-ink transition-colors">
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.3">
            <line x1="0" y1="2" x2="16" y2="2"/>
            <line x1="3" y1="6" x2="13" y2="6"/>
            <line x1="6" y1="10" x2="10" y2="10"/>
          </svg>
          Filter {hasFilters && <span className="bg-ink text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">{[activeCategory !== "All", activeCollection !== "All Collections", !!activeSize].filter(Boolean).length}</span>}
        </button>
        <p className="text-[11px] text-muted">{filtered.length} results</p>
      </div>

      <div className="flex gap-10 lg:gap-14">
        {/* Sidebar */}
        <>
          {/* Mobile backdrop */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40 bg-black/30" onClick={() => setSidebarOpen(false)} />
          )}
          <aside className={`
            w-[240px] shrink-0
            lg:block
            ${sidebarOpen
              ? "fixed inset-y-0 left-0 z-50 bg-white p-6 overflow-y-auto shadow-xl"
              : "hidden"}
          `}>
            <div className="flex items-center justify-between mb-8 lg:hidden">
              <p className="text-[11px] tracking-[0.2em] uppercase font-medium text-ink">Filters</p>
              <button onClick={() => setSidebarOpen(false)} className="text-muted hover:text-ink transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>

            <div className="sticky top-24 space-y-8">
              <FilterSection title="Category">
                {CATEGORIES.map((cat) => (
                  <FilterButton key={cat} label={cat} active={activeCategory === cat}
                    onClick={() => { setActiveCategory(cat); setSidebarOpen(false); }} />
                ))}
              </FilterSection>

              <FilterSection title="Collection">
                {COLLECTIONS.map((col) => (
                  <FilterButton key={col} label={col} active={activeCollection === col}
                    onClick={() => { setActiveCollection(col); setSidebarOpen(false); }} />
                ))}
              </FilterSection>

              <FilterSection title="Size">
                <div className="flex flex-wrap gap-2 mt-1">
                  {SIZES.map((size) => (
                    <button key={size} onClick={() => setActiveSize(activeSize === size ? null : size)}
                      className={`min-w-[40px] h-9 px-2 text-[11px] tracking-widest border transition-colors ${
                        activeSize === size ? "border-ink bg-ink text-white" : "border-border text-muted hover:border-ink hover:text-ink"
                      }`}>
                      {size}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {hasFilters && (
                <button onClick={clearFilters}
                  className="text-[11px] tracking-[0.18em] uppercase text-muted hover:text-ink transition-colors border-b border-muted/40 pb-0.5">
                  Clear all filters
                </button>
              )}
            </div>
          </aside>
        </>

        {/* Main */}
        <div className="flex-1 min-w-0">
          {/* Sort bar */}
          <div className="hidden lg:flex items-center justify-between mb-8 pb-4 border-b border-border">
            <p className="text-[11px] text-muted tracking-wide">{filtered.length} products</p>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-muted tracking-[0.15em] uppercase">Sort:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}
                className="text-[11px] tracking-[0.15em] uppercase text-ink bg-transparent border-none outline-none cursor-pointer">
                {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Active filters tags */}
          {hasFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {activeCategory !== "All" && (
                <button onClick={() => setActiveCategory("All")}
                  className="flex items-center gap-1.5 border border-ink text-[10px] tracking-widest uppercase text-ink px-3 py-1.5 hover:bg-ink hover:text-white transition-colors">
                  {activeCategory} ×
                </button>
              )}
              {activeCollection !== "All Collections" && (
                <button onClick={() => setActiveCollection("All Collections")}
                  className="flex items-center gap-1.5 border border-ink text-[10px] tracking-widest uppercase text-ink px-3 py-1.5 hover:bg-ink hover:text-white transition-colors">
                  {activeCollection} ×
                </button>
              )}
              {activeSize && (
                <button onClick={() => setActiveSize(null)}
                  className="flex items-center gap-1.5 border border-ink text-[10px] tracking-widest uppercase text-ink px-3 py-1.5 hover:bg-ink hover:text-white transition-colors">
                  Size {activeSize} ×
                </button>
              )}
            </div>
          )}

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="py-24 text-center">
              <p className="text-muted text-sm mb-4">No products match your filters.</p>
              <button onClick={clearFilters}
                className="text-[11px] tracking-widest uppercase text-ink border-b border-ink pb-0.5">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10">
              {filtered.map((item) => (
                <div key={item.id} className="group block">
                  {/* Image card */}
                  <div className="aspect-[3/4] relative img-zoom mb-3.5 cursor-pointer"
                    style={{ background: item.bg }}
                    onClick={() => openQuickView(item)}>
                    {item.tag && (
                      <span className="absolute top-3 left-3 z-10 text-[9px] tracking-[0.2em] uppercase bg-white text-ink px-2.5 py-1 font-medium">
                        {item.tag}
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-white/95 py-3 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-[10px] tracking-[0.25em] uppercase text-ink">Quick View</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-muted tracking-[0.22em] uppercase mb-1">{item.type} — {item.collection}</p>
                  <Link href={`/products/${item.slug}`}
                    className="text-[13px] text-ink mb-1.5 block hover:underline underline-offset-2 transition-all">
                    {item.name}
                  </Link>
                  <p className="text-[13px] text-ink-light">฿{item.price.toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}

          {/* Shopee CTA */}
          <div className="mt-20 pt-10 border-t border-border">
            <div className="bg-off-white p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-muted mb-2">Also available on</p>
                <p className="font-display font-light text-2xl text-ink">Shop on Shopee</p>
                <p className="text-sm text-muted mt-1">Fast shipping · Easy returns · Exclusive offers</p>
              </div>
              <a href="https://shopee.co.th" target="_blank" rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2.5 bg-[#EE4D2D] text-white text-[11px] tracking-[0.22em] uppercase px-8 py-3.5 hover:bg-[#D4432A] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Visit Shopee Store
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] tracking-[0.28em] uppercase text-ink font-medium mb-4 pb-3 border-b border-border">{title}</p>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function FilterButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`flex items-center gap-2.5 text-[11px] tracking-[0.15em] uppercase w-full text-left transition-colors ${active ? "text-ink font-medium" : "text-muted hover:text-ink"}`}>
      <span className={`w-3 h-3 border flex-shrink-0 flex items-center justify-center transition-colors ${active ? "border-ink bg-ink" : "border-border"}`}>
        {active && (
          <svg width="7" height="5" viewBox="0 0 8 6" fill="none">
            <path d="M1 3l2 2 4-4" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
      {label}
    </button>
  );
}
