"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, totalItems, totalPrice } = useCart();
  const router = useRouter();

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/30 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[400px] z-[70] bg-white flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <div className="flex items-center gap-2">
            <h2 className="text-[11px] tracking-[0.28em] uppercase text-ink font-medium">Your Bag</h2>
            {totalItems > 0 && (
              <span className="bg-ink text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">{totalItems}</span>
            )}
          </div>
          <button onClick={closeCart} className="text-muted hover:text-ink transition-colors p-1">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 px-6 text-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-border">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <div>
                <p className="font-display font-light text-xl text-ink mb-1">Your bag is empty</p>
                <p className="text-[13px] text-muted">Add something beautiful.</p>
              </div>
              <button
                onClick={closeCart}
                className="mt-2 text-[11px] tracking-[0.22em] uppercase text-ink border-b border-ink pb-0.5"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-4 px-6 py-5">
                  {/* Image placeholder */}
                  <div className="w-20 h-[106px] shrink-0 flex items-center justify-center" style={{ background: item.bg }}>
                    <span className="text-border text-[9px] tracking-widest uppercase">IMG</span>
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <p className="text-[10px] text-muted tracking-widest uppercase mb-0.5">{item.type}</p>
                      <p className="text-[13px] text-ink leading-snug">{item.name}</p>
                      <p className="text-[11px] text-muted mt-1">Size: {item.size}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      {/* Qty */}
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQty(item.id, item.size, item.qty - 1)}
                          className="w-7 h-7 flex items-center justify-center text-ink-light hover:text-ink hover:bg-off-white transition-colors text-sm"
                        >−</button>
                        <span className="w-7 h-7 flex items-center justify-center text-[12px] text-ink">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.size, item.qty + 1)}
                          className="w-7 h-7 flex items-center justify-center text-ink-light hover:text-ink hover:bg-off-white transition-colors text-sm"
                        >+</button>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="text-[13px] text-ink">฿{(item.price * item.qty).toLocaleString()}</p>
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-muted hover:text-ink transition-colors"
                          aria-label="Remove"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-6 space-y-4">
            <div className="flex justify-between text-[13px]">
              <span className="text-muted">Subtotal</span>
              <span className="text-ink font-medium">฿{totalPrice.toLocaleString()}</span>
            </div>
            <p className="text-[11px] text-muted">Shipping calculated at checkout · Free on orders ฿2,500+</p>
            <button
              onClick={() => { closeCart(); router.push("/checkout"); }}
              className="w-full bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-4 hover:bg-ink-light transition-colors"
            >
              Checkout
            </button>
            <a
              href="https://shopee.co.th"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full border border-[#EE4D2D] text-[#EE4D2D] text-[11px] tracking-[0.22em] uppercase py-3.5 hover:bg-[#EE4D2D] hover:text-white transition-colors"
            >
              Checkout via Shopee
            </a>
          </div>
        )}
      </div>
    </>
  );
}
