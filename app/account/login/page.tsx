"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { user, login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace("/account/orders");
  }, [user, loading, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const result = login(email.trim(), password);
    if (result.ok) {
      router.push("/account/orders");
    } else {
      setError(result.error || "เกิดข้อผิดพลาด");
      setSubmitting(false);
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen bg-off-white flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/" className="font-display font-light text-[26px] tracking-[0.4em] uppercase text-ink hover:opacity-60 transition-opacity">
            Brand
          </Link>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted mt-3">เข้าสู่ระบบ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="border border-red-200 bg-red-50 px-4 py-3 text-[12px] text-red-600">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">อีเมล</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="your@email.com"
              className="w-full border border-border text-sm text-ink px-4 py-3 outline-none focus:border-ink-light transition-colors bg-white"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">รหัสผ่าน</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full border border-border text-sm text-ink px-4 py-3 outline-none focus:border-ink-light transition-colors bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-4 hover:bg-ink-light transition-colors disabled:opacity-60 mt-2"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        <p className="text-center text-[11px] text-muted mt-6">
          ยังไม่มีบัญชี?{" "}
          <Link href="/account/register" className="text-ink underline underline-offset-2 hover:text-ink-light transition-colors">
            สมัครสมาชิก
          </Link>
        </p>
      </div>
    </div>
  );
}
