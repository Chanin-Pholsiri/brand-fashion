"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AccountShell from "@/components/AccountShell";
import type { Address } from "@/contexts/AuthContext";

type FormData = Omit<Address, "id" | "isDefault"> & { isDefault: boolean };

const emptyForm: FormData = {
  label: "", name: "", phone: "",
  address: "", subdistrict: "", district: "", province: "", postcode: "",
  isDefault: false,
};

export default function AddressesPage() {
  const { user, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = () => {
    const e: Partial<Record<keyof FormData, string>> = {};
    if (!form.name) e.name = "กรุณากรอกชื่อ";
    if (!form.phone) e.phone = "กรุณากรอกเบอร์โทร";
    if (!form.address) e.address = "กรุณากรอกที่อยู่";
    if (!form.subdistrict) e.subdistrict = "กรุณากรอกแขวง/ตำบล";
    if (!form.district) e.district = "กรุณากรอกเขต/อำเภอ";
    if (!form.province) e.province = "กรุณากรอกจังหวัด";
    if (!form.postcode) e.postcode = "กรุณากรอกรหัสไปรษณีย์";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const openNew = () => {
    setEditId(null);
    setForm(emptyForm);
    setErrors({});
    setShowForm(true);
  };

  const openEdit = (addr: Address) => {
    setEditId(addr.id);
    setForm({ label: addr.label, name: addr.name, phone: addr.phone, address: addr.address, subdistrict: addr.subdistrict, district: addr.district, province: addr.province, postcode: addr.postcode, isDefault: addr.isDefault });
    setErrors({});
    setShowForm(true);
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editId) {
      updateAddress({ ...form, id: editId });
    } else {
      addAddress(form);
    }
    setShowForm(false);
  };

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const addresses = user?.addresses ?? [];

  return (
    <AccountShell>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display font-light text-3xl text-ink">ที่อยู่จัดส่ง</h1>
        {!showForm && (
          <button onClick={openNew}
            className="border border-ink text-[10px] tracking-[0.28em] uppercase px-5 py-2.5 hover:bg-ink hover:text-white transition-colors">
            + เพิ่มที่อยู่
          </button>
        )}
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white border border-border p-6 mb-6">
          <h2 className="text-[11px] tracking-[0.25em] uppercase text-muted mb-6">
            {editId ? "แก้ไขที่อยู่" : "เพิ่มที่อยู่ใหม่"}
          </h2>
          <div className="space-y-4">
            <Field label="ชื่อที่อยู่ (เช่น บ้าน, ที่ทำงาน)" error={errors.label}>
              <input value={form.label} onChange={set("label")} placeholder="บ้าน"
                className={inputCls(!!errors.label)} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="ชื่อผู้รับ *" error={errors.name}>
                <input value={form.name} onChange={set("name")} placeholder="ชื่อ-นามสกุล"
                  className={inputCls(!!errors.name)} />
              </Field>
              <Field label="เบอร์โทรศัพท์ *" error={errors.phone}>
                <input value={form.phone} onChange={set("phone")} placeholder="0xx-xxx-xxxx"
                  className={inputCls(!!errors.phone)} />
              </Field>
            </div>
            <Field label="ที่อยู่ *" error={errors.address}>
              <input value={form.address} onChange={set("address")} placeholder="บ้านเลขที่ ถนน ซอย"
                className={inputCls(!!errors.address)} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="แขวง/ตำบล *" error={errors.subdistrict}>
                <input value={form.subdistrict} onChange={set("subdistrict")}
                  className={inputCls(!!errors.subdistrict)} />
              </Field>
              <Field label="เขต/อำเภอ *" error={errors.district}>
                <input value={form.district} onChange={set("district")}
                  className={inputCls(!!errors.district)} />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="จังหวัด *" error={errors.province}>
                <input value={form.province} onChange={set("province")}
                  className={inputCls(!!errors.province)} />
              </Field>
              <Field label="รหัสไปรษณีย์ *" error={errors.postcode}>
                <input value={form.postcode} onChange={set("postcode")}
                  className={inputCls(!!errors.postcode)} />
              </Field>
            </div>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" checked={form.isDefault}
                onChange={(e) => setForm((f) => ({ ...f, isDefault: e.target.checked }))}
                className="accent-ink" />
              <span className="text-[11px] text-ink-light">ตั้งเป็นที่อยู่หลัก</span>
            </label>
          </div>
          <div className="flex gap-3 mt-6">
            <button onClick={handleSave}
              className="bg-ink text-white text-[10px] tracking-[0.28em] uppercase px-6 py-3 hover:bg-ink-light transition-colors">
              {editId ? "บันทึกการแก้ไข" : "บันทึกที่อยู่"}
            </button>
            <button onClick={() => setShowForm(false)}
              className="text-[10px] tracking-[0.2em] uppercase text-muted hover:text-ink transition-colors px-4 py-3">
              ยกเลิก
            </button>
          </div>
        </div>
      )}

      {/* Address List */}
      {addresses.length === 0 && !showForm ? (
        <div className="text-center py-20 border border-border bg-white">
          <p className="font-display font-light text-2xl text-ink mb-3">ยังไม่มีที่อยู่</p>
          <p className="text-[12px] text-muted mb-8">เพิ่มที่อยู่จัดส่งเพื่อความสะดวกในการสั่งซื้อครั้งถัดไป</p>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map((addr) => (
            <div key={addr.id} className={`bg-white border p-6 ${addr.isDefault ? "border-ink" : "border-border"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {addr.label && (
                      <span className="text-[10px] tracking-[0.2em] uppercase text-muted border border-border px-2 py-0.5">{addr.label}</span>
                    )}
                    {addr.isDefault && (
                      <span className="text-[10px] tracking-[0.2em] uppercase text-white bg-ink px-2 py-0.5">ที่อยู่หลัก</span>
                    )}
                  </div>
                  <p className="text-[13px] font-medium text-ink">{addr.name}</p>
                  <p className="text-[12px] text-muted mt-0.5">{addr.phone}</p>
                  <p className="text-[12px] text-muted mt-1">
                    {addr.address} {addr.subdistrict} {addr.district} {addr.province} {addr.postcode}
                  </p>
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <button onClick={() => openEdit(addr)}
                    className="text-[10px] tracking-[0.15em] uppercase text-ink-light hover:text-ink transition-colors underline underline-offset-2">
                    แก้ไข
                  </button>
                  {!addr.isDefault && (
                    <button onClick={() => setDefaultAddress(addr.id)}
                      className="text-[10px] tracking-[0.15em] uppercase text-ink-light hover:text-ink transition-colors underline underline-offset-2">
                      ตั้งเป็นหลัก
                    </button>
                  )}
                  <button onClick={() => deleteAddress(addr.id)}
                    className="text-[10px] tracking-[0.15em] uppercase text-muted hover:text-red-500 transition-colors underline underline-offset-2">
                    ลบ
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AccountShell>
  );
}

function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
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
