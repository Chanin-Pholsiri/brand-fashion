"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const SESSION_KEY = "bf-admin-auth";

const navItems = [
  { href: "/admin/products", label: "สินค้า", icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  )},
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) !== "1") {
      router.replace("/admin");
    } else {
      setAuthed(true);
    }
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    router.push("/admin");
  };

  if (!authed) return null;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="bg-ink text-white h-12 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-display font-light text-lg tracking-[0.3em] uppercase hover:opacity-70 transition-opacity">
            Brand
          </Link>
          <span className="text-white/20">|</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" target="_blank" className="text-[10px] tracking-widest uppercase text-white/40 hover:text-white transition-colors">
            ดูเว็บไซต์ ↗
          </Link>
          <button onClick={logout} className="text-[10px] tracking-widests uppercase text-white/40 hover:text-white transition-colors">
            ออกจากระบบ
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-52 bg-white border-r border-border shrink-0">
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 text-[11px] tracking-[0.15em] uppercase rounded transition-colors ${
                  pathname.startsWith(item.href)
                    ? "bg-ink text-white"
                    : "text-ink-light hover:text-ink hover:bg-light"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
