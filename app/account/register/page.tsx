"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function RegisterPage() {
  const router = useRouter();
  const { user, register, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace("/account/orders");
  }, [user, loading, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("รหัสผ่านไม่ตรงกัน"); return; }
    if (form.password.length < 6) { setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"); return; }
    setSubmitting(true);
    const result = register({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), password: form.password });
    if (result.ok) {
      router.push("/account/orders");
    } else {
      setError(result.error || "เกิดข้อผิดพลาด");
      setSubmitting(false);
    }
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  if (loading) return null;

  return (
    <div className="min-h-screen bg-off-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <Link href="/" className="font-display font-light text-[26px] tracking-[0.4em] uppercase text-ink hover:opacity-60 transition-opacity">
            Brand
          </Link>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-3">สมัครสมาชิก</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-600">
              {error}
            </div>
          )}

          {[
            { key: "name", label: "ชื่อ-นามสกุล", type: "text", placeholder: "กรุณากรอกชื่อ", auto: "name" },
            { key: "email", label: "อีเมล", type: "email", placeholder: "your@email.com", auto: "email" },
            { key: "phone", label: "เบอร์โทรศัพท์", type: "tel", placeholder: "0xx-xxx-xxxx", auto: "tel" },
            { key: "password", label: "รหัสผ่าน", type: "password", placeholder: "อย่างน้อย 6 ตัวอักษร", auto: "new-password" },
            { key: "confirm", label: "ยืนยันรหัสผ่าน", type: "password", placeholder: "••••••••", auto: "new-password" },
          ].map(({ key, label, type, placeholder, auto }) => (
            <div key={key}>
              <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">{label}</label>
              <input
                type={type}
                value={form[key as keyof typeof form]}
                onChange={set(key as keyof typeof form)}
                required
                autoComplete={auto}
                placeholder={placeholder}
                className="w-full border border-border text-sm text-ink px-4 py-3 outline-none focus:border-ink-light transition-colors bg-white"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-4 hover:bg-ink-light transition-colors disabled:opacity-60 mt-2"
          >
            สมัครสมาชิก
          </button>
        </form>

        <p className="text-center text-[11px] text-muted mt-6">
          มีบัญชีแล้ว?{" "}
          <Link href="/account/login" className="text-ink underline underline-offset-2 hover:text-ink-light transition-colors">
            เข้าสู่ระบบ
          </Link>
        </p>
      </div>
    </div>
  );
}
