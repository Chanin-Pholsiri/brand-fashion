"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import AccountShell from "@/components/AccountShell";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name ?? "", email: user?.email ?? "", phone: user?.phone ?? "" });
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setSaved(false);
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  return (
    <AccountShell>
      <h1 className="font-display font-light text-3xl text-ink mb-8">ข้อมูลส่วนตัว</h1>

      <div className="bg-white border border-border p-6 max-w-md">
        <form onSubmit={handleSubmit} className="space-y-5">
          {[
            { key: "name", label: "ชื่อ-นามสกุล", type: "text", auto: "name" },
            { key: "email", label: "อีเมล", type: "email", auto: "email" },
            { key: "phone", label: "เบอร์โทรศัพท์", type: "tel", auto: "tel" },
          ].map(({ key, label, type, auto }) => (
            <div key={key}>
              <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">{label}</label>
              <input
                type={type}
                value={form[key as keyof typeof form]}
                onChange={set(key as keyof typeof form)}
                autoComplete={auto}
                required
                className="w-full border border-border text-sm text-ink px-4 py-3 outline-none focus:border-ink-light transition-colors bg-transparent"
              />
            </div>
          ))}

          <div className="pt-2">
            <button type="submit"
              className={`flex items-center gap-2 px-8 py-3 text-[10px] tracking-[0.28em] uppercase transition-all ${
                saved ? "bg-green-700 text-white" : "bg-ink text-white hover:bg-ink-light"
              }`}>
              {saved ? (
                <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg> บันทึกแล้ว</>
              ) : "บันทึกข้อมูล"}
            </button>
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-1">สมัครสมาชิกเมื่อ</p>
          <p className="text-[12px] text-ink-light">
            {new Date(user.createdAt).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>
    </AccountShell>
  );
}
