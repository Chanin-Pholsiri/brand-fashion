"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useQuickView } from "@/contexts/QuickViewContext";
import { useCart } from "@/contexts/CartContext";

export default function QuickViewModal() {
  const { product, close } = useQuickView();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  // Reset when product changes
  useEffect(() => {
    setSelectedSize("");
    setAdded(false);
    setSizeError(false);
  }, [product]);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = product ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [product]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: selectedSize,
      bg: product.bg,
      type: product.type,
    });
    setAdded(true);
    setTimeout(() => close(), 900);
  };

  if (!product) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-[2px] animate-fade-up"
        style={{ animation: "none", opacity: 1 }}
        onClick={close}
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-[90] flex items-end md:items-center justify-center p-0 md:p-6"
        onClick={close}
      >
        <div
          className="relative bg-white w-full max-w-2xl max-h-[90vh] md:max-h-[85vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
          style={{ animation: "slideUp 0.35s cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center text-muted hover:text-ink transition-colors bg-white/80"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image */}
            <div className="aspect-[3/4] md:aspect-auto md:min-h-[420px] flex items-center justify-center relative" style={{ background: product.bg }}>
              {product.tag && (
                <span className="absolute top-4 left-4 text-[9px] tracking-[0.2em] uppercase bg-white text-ink px-2.5 py-1 font-medium">
                  {product.tag}
                </span>
              )}
              <span className="text-border font-display text-sm tracking-widest uppercase">Image</span>
            </div>

            {/* Details */}
            <div className="p-7 md:p-8 flex flex-col">
              <p className="text-[10px] text-muted tracking-[0.25em] uppercase mb-2">{product.type} — {product.collection}</p>
              <h2 className="font-display font-light text-3xl text-ink mb-1">{product.name}</h2>
              <p className="text-[15px] text-ink mb-6">฿{product.price.toLocaleString()}</p>

              <p className="text-[13px] text-ink-light leading-relaxed mb-6">{product.description}</p>

              {/* Size selector */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-ink">Size</p>
                  <Link
                    href="/size-guide"
                    onClick={close}
                    className="text-[10px] tracking-widest uppercase text-muted hover:text-ink underline underline-offset-2 transition-colors"
                  >
                    Size Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setSizeError(false); }}
                      className={`min-w-[44px] h-10 px-3 text-[11px] tracking-widest border transition-colors ${
                        selectedSize === size
                          ? "border-ink bg-ink text-white"
                          : sizeError
                          ? "border-red-300 text-muted hover:border-ink hover:text-ink"
                          : "border-border text-muted hover:border-ink hover:text-ink"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && (
                  <p className="mt-2 text-[11px] text-red-400">Please select a size</p>
                )}
              </div>

              {/* CTA */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 text-[11px] tracking-[0.28em] uppercase transition-all duration-300 mb-3 ${
                  added
                    ? "bg-green-700 text-white"
                    : "bg-ink text-white hover:bg-ink-light"
                }`}
              >
                {added ? "✓ Added to Bag" : "Add to Bag"}
              </button>

              <Link
                href={`/products/${product.slug}`}
                onClick={close}
                className="w-full border border-border text-ink text-[11px] tracking-[0.28em] uppercase py-4 text-center hover:border-ink transition-colors block"
              >
                View Full Details
              </Link>

              {/* Details list */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-3">Product Details</p>
                <ul className="space-y-1.5">
                  {product.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[12px] text-ink-light">
                      <span className="text-border mt-1">—</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
