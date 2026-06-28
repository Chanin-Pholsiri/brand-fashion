"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const handleAdd = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    addItem({ id: product.id, slug: product.slug, name: product.name, price: product.price, size: selectedSize, bg: product.bg, type: product.type });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div>
      {/* Size selector */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] tracking-[0.25em] uppercase text-ink">Select Size</p>
          <Link href="/size-guide" className="text-[10px] tracking-widests uppercase text-muted hover:text-ink underline underline-offset-2 transition-colors">Size Guide</Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <button key={size} onClick={() => { setSelectedSize(size); setSizeError(false); }}
              className={`min-w-[50px] h-11 px-3 text-[11px] tracking-widests border transition-colors ${
                selectedSize === size ? "border-ink bg-ink text-white"
                : sizeError ? "border-red-300 text-muted hover:border-ink hover:text-ink"
                : "border-border text-muted hover:border-ink hover:text-ink"
              }`}>
              {size}
            </button>
          ))}
        </div>
        {sizeError && <p className="mt-2 text-[11px] text-red-400">Please select a size</p>}
      </div>

      <button onClick={handleAdd}
        className={`w-full py-4 text-[11px] tracking-[0.28em] uppercase transition-all duration-300 ${
          added ? "bg-green-700 text-white" : "bg-ink text-white hover:bg-ink-light"
        }`}>
        {added ? "✓ Added to Bag" : "Add to Bag"}
      </button>
    </div>
  );
}
