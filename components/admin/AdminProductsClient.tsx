"use client";

import { useState } from "react";
import Link from "next/link";
import { useProducts } from "@/contexts/ProductsContext";
import { products as baseProducts } from "@/lib/products";
import AdminShell from "./AdminShell";

export default function AdminProductsClient() {
  const { allProducts, deleteProduct } = useProducts();
  const [search, setSearch] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const filtered = allProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.type.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: number) => {
    deleteProduct(id);
    setConfirmDelete(null);
  };

  return (
    <AdminShell>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-light text-3xl text-ink">สินค้าทั้งหมด</h1>
            <p className="text-[11px] text-muted mt-1">{allProducts.length} รายการ · {baseProducts.length} default · {allProducts.length - baseProducts.length} เพิ่มเอง</p>
          </div>
          <Link
            href="/admin/products/new"
            className="flex items-center gap-2 bg-ink text-white text-[11px] tracking-[0.22em] uppercase px-5 py-3 hover:bg-ink-light transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            เพิ่มสินค้า
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            placeholder="ค้นหาชื่อ หรือ ประเภทสินค้า…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-border pl-10 pr-4 py-2.5 text-sm text-ink outline-none focus:border-ink-light transition-colors bg-white"
          />
        </div>

        {/* Table */}
        <div className="bg-white border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-off-white">
                {["สินค้า", "ประเภท", "คอลเลกชัน", "Size", "ราคา", "Tag", ""].map((h) => (
                  <th key={h} className="text-left text-[10px] tracking-[0.2em] uppercase text-muted font-normal px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-off-white transition-colors group">
                  {/* Product */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-12 shrink-0 rounded-sm" style={{ background: product.bg }} />
                      <div>
                        <p className="text-[13px] text-ink font-medium">{product.name}</p>
                        {product.isCustom && (
                          <span className="text-[9px] tracking-widest uppercase text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                            Custom
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-ink-light">{product.type}</td>
                  <td className="px-4 py-3 text-[12px] text-ink-light">{product.collection}</td>
                  {/* Sizes */}
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {product.sizes.map((s) => (
                        <span key={s} className="text-[9px] tracking-widest border border-border px-1.5 py-0.5 text-muted">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-ink">฿{product.price.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    {product.tag && (
                      <span className="text-[9px] tracking-widests uppercase bg-ink text-white px-2 py-1">
                        {product.tag}
                      </span>
                    )}
                  </td>
                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {product.isCustom ? (
                        <>
                          <Link
                            href={`/admin/products/${product.id}`}
                            className="text-[10px] tracking-widests uppercase text-ink-light hover:text-ink border border-border px-3 py-1.5 hover:border-ink transition-colors"
                          >
                            แก้ไข
                          </Link>
                          {confirmDelete === product.id ? (
                            <div className="flex items-center gap-1">
                              <button onClick={() => handleDelete(product.id)}
                                className="text-[10px] tracking-widests uppercase text-white bg-red-500 px-3 py-1.5 hover:bg-red-600 transition-colors">
                                ยืนยัน
                              </button>
                              <button onClick={() => setConfirmDelete(null)}
                                className="text-[10px] tracking-widests uppercase text-muted border border-border px-3 py-1.5 hover:border-ink transition-colors">
                                ยกเลิก
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDelete(product.id)}
                              className="text-[10px] tracking-widests uppercase text-red-400 hover:text-red-600 transition-colors"
                            >
                              ลบ
                            </button>
                          )}
                        </>
                      ) : (
                        <span className="text-[10px] text-muted">Default</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="py-16 text-center text-muted text-sm">ไม่พบสินค้าที่ค้นหา</div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
