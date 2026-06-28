import { Suspense } from "react";
import CollectionsClient from "@/components/CollectionsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collections",
  description: "เลือกชมคอลเลกชันเสื้อผ้าผู้หญิงสไตล์มินิมอล ดีไซน์เรียบหรู — Tops, Dresses, Skirts, Trousers, Outerwear และ Accessories",
  keywords: ["collections", "เสื้อผ้าผู้หญิง", "minimal fashion", "SS 2025", "AW 2024"],
  alternates: { canonical: "/collections" },
  openGraph: {
    title: "Collections | Brand Fashion",
    description: "เลือกชมคอลเลกชันเสื้อผ้าผู้หญิงสไตล์มินิมอล",
    url: "/collections",
  },
};

export default function CollectionsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-20 text-center">
        <p className="text-[11px] tracking-widests uppercase text-muted">Loading…</p>
      </div>
    }>
      <CollectionsClient />
    </Suspense>
  );
}
