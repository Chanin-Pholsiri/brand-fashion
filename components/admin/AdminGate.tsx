"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const PASSWORD = "admin1234";
const SESSION_KEY = "bf-admin-auth";

export default function AdminGate() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "1") {
      router.replace("/admin/products");
    } else {
      setChecking(false);
    }
  }, [router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "1");
      router.push("/admin/products");
    } else {
      setError(true);
      setPw("");
    }
  };

  if (checking) return null;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <p className="font-display font-light text-3xl text-ink text-center mb-2">Admin</p>
        <p className="text-[11px] tracking-widest uppercase text-muted text-center mb-10">Brand Fashion</p>

        <form onSubmit={handleLogin} className="bg-white border border-border p-8 space-y-4">
          <div>
            <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">Password</label>
            <input
              type="password"
              value={pw}
              onChange={(e) => { setPw(e.target.value); setError(false); }}
              autoFocus
              className={`w-full border text-sm text-ink px-4 py-3 outline-none transition-colors bg-transparent ${
                error ? "border-red-300" : "border-border focus:border-ink-light"
              }`}
            />
            {error && <p className="mt-1.5 text-[11px] text-red-400">รหัสผ่านไม่ถูกต้อง</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-3.5 hover:bg-ink-light transition-colors"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        <p className="text-center text-[11px] text-muted mt-6">
          Default password: <span className="font-mono">admin1234</span>
        </p>
      </div>
    </div>
  );
}
