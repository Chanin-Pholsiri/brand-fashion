"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { href: "/account/orders", label: "ประวัติการสั่งซื้อ" },
  { href: "/account/addresses", label: "ที่อยู่จัดส่ง" },
  { href: "/account/profile", label: "ข้อมูลส่วนตัว" },
];

export default function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.replace("/account/login");
  }, [user, loading, router]);

  if (loading || !user) return null;

  return (
    <div className="min-h-screen bg-off-white">
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="md:w-[220px] shrink-0">
            <div className="mb-8">
              <p className="text-[10px] tracking-[0.3em] uppercase text-muted mb-1">บัญชีของคุณ</p>
              <p className="font-display font-light text-2xl text-ink">{user.name}</p>
              <p className="text-[11px] text-muted mt-1">{user.email}</p>
            </div>
            <nav className="border-t border-border">
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link key={item.href} href={item.href}
                    className={`flex items-center justify-between py-4 text-[11px] tracking-[0.18em] uppercase border-b border-border transition-colors ${
                      isActive ? "text-ink" : "text-ink-light hover:text-ink"
                    }`}>
                    {item.label}
                    {isActive && (
                      <div className="w-1.5 h-1.5 rounded-full bg-ink" />
                    )}
                  </Link>
                );
              })}
              <button onClick={logout}
                className="w-full text-left py-4 text-[11px] tracking-[0.18em] uppercase text-muted hover:text-ink transition-colors border-b border-border">
                ออกจากระบบ
              </button>
            </nav>
          </aside>

          {/* Main */}
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
