"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { products as baseProducts, type Product } from "@/lib/products";

const STORAGE_KEY = "brand-custom-products";

type ProductsContextType = {
  allProducts: Product[];
  customProducts: Product[];
  addProduct: (p: Omit<Product, "id" | "isCustom">) => Product;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: number) => void;
};

const ProductsContext = createContext<ProductsContextType | null>(null);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [customProducts, setCustomProducts] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setCustomProducts(JSON.parse(stored));
    } catch {}
    setHydrated(true);
  }, []);

  const persist = (list: Product[]) => {
    setCustomProducts(list);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  };

  const addProduct = (p: Omit<Product, "id" | "isCustom">): Product => {
    const newProduct: Product = { ...p, id: Date.now(), isCustom: true };
    persist([...customProducts, newProduct]);
    return newProduct;
  };

  const updateProduct = (p: Product) => {
    persist(customProducts.map((x) => (x.id === p.id ? p : x)));
  };

  const deleteProduct = (id: number) => {
    persist(customProducts.filter((x) => x.id !== id));
  };

  return (
    <ProductsContext.Provider
      value={{
        allProducts: hydrated ? [...baseProducts, ...customProducts] : baseProducts,
        customProducts,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be within ProductsProvider");
  return ctx;
}
