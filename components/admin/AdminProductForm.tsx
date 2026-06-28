"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProducts } from "@/contexts/ProductsContext";
import type { Product } from "@/lib/products";
import AdminShell from "./AdminShell";

const TYPES = ["Tops", "Dresses", "Skirts", "Trousers", "Outerwear", "Accessories"];
const COLLECTIONS = ["SS 2025", "AW 2024", "Signature"];
const TAGS = ["", "New", "Bestseller", "Pre-order"];
const STANDARD_SIZES = ["XS", "S", "M", "L", "XL", "One Size"];
const BG_PRESETS = [
  "#EBE7DF", "#E0DDD5", "#E7E3DA", "#ECE9E2",
  "#D8D4CA", "#E2DED6", "#E6E2DA", "#DEDAD2",
  "#D4D0C8", "#DDD9D0", "#C8C4BC", "#F0EDE6",
  "#18180F", "#2E2C24", "#1A1A18", "#3D3D3B",
];

type Props = { mode: "new" } | { mode: "edit"; productId: number };

const emptyForm = {
  name: "", type: "Tops", collection: "SS 2025",
  price: "", tag: "", bg: "#EBE7DF",
  description: "", sizes: [] as string[], details: [""] as string[],
};

export default function AdminProductForm(props: Props) {
  const router = useRouter();
  const { addProduct, updateProduct, customProducts } = useProducts();
  const isEdit = props.mode === "edit";

  const [form, setForm] = useState(emptyForm);
  const [customSize, setCustomSize] = useState("");
  const [touched, setTouched] = useState(false);
  const [saved, setSaved] = useState(false);

  // Load existing product for edit mode
  useEffect(() => {
    if (!isEdit) return;
    const product = customProducts.find((p) => p.id === (props as { mode: "edit"; productId: number }).productId);
    if (product) {
      setForm({
        name: product.name,
        type: product.type,
        collection: product.collection,
        price: String(product.price),
        tag: product.tag,
        bg: product.bg,
        description: product.description,
        sizes: [...product.sizes],
        details: product.details.length ? [...product.details] : [""],
      });
    }
  }, [isEdit, customProducts, props]);

  const errors = {
    name: !form.name ? "กรุณากรอกชื่อสินค้า" : "",
    price: !form.price ? "กรุณากรอกราคา" : isNaN(Number(form.price)) || Number(form.price) <= 0 ? "ราคาไม่ถูกต้อง" : "",
    sizes: form.sizes.length === 0 ? "กรุณาเลือกอย่างน้อย 1 size" : "",
    description: !form.description ? "กรุณากรอกคำอธิบาย" : "",
  };
  const hasErrors = Object.values(errors).some(Boolean);

  // Size helpers
  const toggleSize = (size: string) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(size) ? f.sizes.filter((s) => s !== size) : [...f.sizes, size],
    }));
  };

  const addCustomSize = () => {
    const s = customSize.trim().toUpperCase();
    if (s && !form.sizes.includes(s)) {
      setForm((f) => ({ ...f, sizes: [...f.sizes, s] }));
    }
    setCustomSize("");
  };

  // Detail bullet helpers
  const setDetail = (i: number, val: string) => {
    setForm((f) => {
      const details = [...f.details];
      details[i] = val;
      return { ...f, details };
    });
  };

  const addDetail = () => setForm((f) => ({ ...f, details: [...f.details, ""] }));

  const removeDetail = (i: number) =>
    setForm((f) => ({ ...f, details: f.details.filter((_, idx) => idx !== i) }));

  const generateSlug = (name: string) =>
    name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") + "-" + Date.now();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (hasErrors) return;

    const productData: Omit<Product, "id" | "isCustom"> = {
      slug: generateSlug(form.name),
      name: form.name.trim(),
      type: form.type,
      collection: form.collection,
      price: Number(form.price),
      tag: form.tag,
      bg: form.bg,
      description: form.description.trim(),
      sizes: form.sizes,
      details: form.details.filter((d) => d.trim()),
    };

    if (isEdit) {
      const id = (props as { mode: "edit"; productId: number }).productId;
      updateProduct({ ...productData, id, isCustom: true });
    } else {
      addProduct(productData);
    }

    setSaved(true);
    setTimeout(() => router.push("/admin/products"), 800);
  };

  return (
    <AdminShell>
      <div className="p-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()}
            className="text-muted hover:text-ink transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M19 12H5M12 5l-7 7 7 7"/>
            </svg>
          </button>
          <h1 className="font-display font-light text-3xl text-ink">
            {isEdit ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
          </h1>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* ── Basic Info ────────────────────── */}
          <Section title="ข้อมูลพื้นฐาน">
            <FormField label="ชื่อสินค้า *" error={touched ? errors.name : ""}>
              <input type="text" value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="เช่น Linen Overshirt"
                className={inputCls(touched && !!errors.name)} />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="ประเภท *">
                <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                  className={inputCls(false)}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </FormField>
              <FormField label="คอลเลกชัน *">
                <select value={form.collection} onChange={(e) => setForm((f) => ({ ...f, collection: e.target.value }))}
                  className={inputCls(false)}>
                  {COLLECTIONS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="ราคา (฿) *" error={touched ? errors.price : ""}>
                <input type="number" value={form.price} min={0}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  placeholder="0"
                  className={inputCls(touched && !!errors.price)} />
              </FormField>
              <FormField label="Tag">
                <select value={form.tag} onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
                  className={inputCls(false)}>
                  {TAGS.map((t) => <option key={t} value={t}>{t || "— ไม่มี —"}</option>)}
                </select>
              </FormField>
            </div>
          </Section>

          {/* ── Sizes ────────────────────────── */}
          <Section title="Size" error={touched ? errors.sizes : ""}>
            <div className="flex flex-wrap gap-2 mb-4">
              {STANDARD_SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSize(s)}
                  className={`min-w-[48px] h-10 px-3 text-[12px] tracking-widests border transition-colors font-medium ${
                    form.sizes.includes(s)
                      ? "border-ink bg-ink text-white"
                      : "border-border text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Custom size input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={customSize}
                onChange={(e) => setCustomSize(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomSize(); }}}
                placeholder="เพิ่ม size เอง เช่น XXL, 2XL…"
                className="flex-1 border border-border text-sm text-ink px-4 py-2.5 outline-none focus:border-ink-light transition-colors bg-transparent"
              />
              <button type="button" onClick={addCustomSize}
                className="border border-border text-[11px] tracking-widests uppercase text-ink-light px-4 py-2.5 hover:border-ink hover:text-ink transition-colors">
                + เพิ่ม
              </button>
            </div>

            {/* Selected sizes */}
            {form.sizes.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                <p className="text-[10px] tracking-widests uppercase text-muted w-full">Size ที่เลือก:</p>
                {form.sizes.map((s) => (
                  <div key={s} className="flex items-center gap-1 border border-ink bg-ink text-white text-[11px] px-2.5 py-1">
                    {s}
                    <button type="button" onClick={() => toggleSize(s)}
                      className="hover:opacity-70 transition-opacity ml-1">×</button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          {/* ── Background Color ─────────────── */}
          <Section title="สีพื้นหลัง (placeholder)">
            <div className="flex flex-wrap gap-2 mb-3">
              {BG_PRESETS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, bg: color }))}
                  className={`w-8 h-8 rounded-sm border-2 transition-all ${
                    form.bg === color ? "border-ink scale-110" : "border-transparent hover:border-ink-light"
                  }`}
                  style={{ background: color }}
                  title={color}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-sm border border-border" style={{ background: form.bg }} />
              <input
                type="color"
                value={form.bg}
                onChange={(e) => setForm((f) => ({ ...f, bg: e.target.value }))}
                className="border border-border rounded px-1 py-1 h-9 w-16 cursor-pointer"
              />
              <input
                type="text"
                value={form.bg}
                onChange={(e) => setForm((f) => ({ ...f, bg: e.target.value }))}
                className="border border-border text-sm text-ink px-3 py-2 w-28 outline-none focus:border-ink-light transition-colors"
              />
            </div>

            {/* Preview */}
            <div className="mt-4 aspect-[3/4] max-w-[120px] flex items-center justify-center text-[10px] tracking-widests uppercase"
              style={{ background: form.bg, color: "#9A9890" }}>
              Preview
            </div>
          </Section>

          {/* ── Description ──────────────────── */}
          <Section title="คำอธิบาย">
            <FormField label="คำอธิบายสินค้า *" error={touched ? errors.description : ""}>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                rows={4}
                placeholder="บรรยายสินค้า วัสดุ ความรู้สึก การใช้งาน…"
                className={`${inputCls(touched && !!errors.description)} resize-none`}
              />
            </FormField>
          </Section>

          {/* ── Product Details ───────────────── */}
          <Section title="รายละเอียดสินค้า (bullet points)">
            <div className="space-y-2">
              {form.details.map((d, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={d}
                    onChange={(e) => setDetail(i, e.target.value)}
                    placeholder={`เช่น 100% Linen · Made in Thailand`}
                    className={inputCls(false)}
                  />
                  <button type="button" onClick={() => removeDetail(i)}
                    disabled={form.details.length === 1}
                    className="text-muted hover:text-red-400 transition-colors disabled:opacity-30">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={addDetail}
              className="mt-3 flex items-center gap-1.5 text-[11px] tracking-widests uppercase text-ink-light hover:text-ink transition-colors">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              เพิ่มรายละเอียด
            </button>
          </Section>

          {/* ── Submit ───────────────────────── */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="submit"
              disabled={saved}
              className={`flex items-center gap-2 px-8 py-4 text-[11px] tracking-[0.28em] uppercase transition-all ${
                saved ? "bg-green-700 text-white" : "bg-ink text-white hover:bg-ink-light"
              }`}
            >
              {saved ? (
                <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg> บันทึกแล้ว</>
              ) : (
                isEdit ? "บันทึกการแก้ไข" : "เพิ่มสินค้า"
              )}
            </button>
            <button type="button" onClick={() => router.back()}
              className="text-[11px] tracking-widests uppercase text-muted hover:text-ink transition-colors">
              ยกเลิก
            </button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}

function Section({ title, children, error }: { title: string; children: React.ReactNode; error?: string }) {
  return (
    <div className="bg-white border border-border p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <h2 className="text-[11px] tracking-[0.22em] uppercase text-ink font-medium">{title}</h2>
        {error && <p className="text-[11px] text-red-400">{error}</p>}
      </div>
      {children}
    </div>
  );
}

function FormField({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-[11px] text-red-400">{error}</p>}
    </div>
  );
}

function inputCls(hasError: boolean) {
  return `w-full border text-sm text-ink px-4 py-2.5 outline-none transition-colors bg-transparent ${
    hasError ? "border-red-300 focus:border-red-400" : "border-border focus:border-ink-light"
  }`;
}
