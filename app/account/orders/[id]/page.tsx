"use client";

import { use } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/contexts/OrdersContext";
import AccountShell from "@/components/AccountShell";

const STATUS_LABEL: Record<string, string> = {
  pending: "รอดำเนินการ",
  confirmed: "ยืนยันแล้ว",
  shipped: "กำลังจัดส่ง",
  delivered: "จัดส่งแล้ว",
  cancelled: "ยกเลิกแล้ว",
};

const STATUS_COLOR: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  shipped: "bg-purple-50 text-purple-700 border-purple-200",
  delivered: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-600 border-red-200",
};

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useAuth();
  const { orders } = useOrders();
  const order = orders.find((o) => o.id === id && o.userId === user?.id);

  return (
    <AccountShell>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/account/orders" className="text-muted hover:text-ink transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </Link>
        <h1 className="font-display font-light text-3xl text-ink">
          {order ? `คำสั่งซื้อ ${order.id}` : "ไม่พบคำสั่งซื้อ"}
        </h1>
      </div>

      {!order ? (
        <div className="text-center py-20 border border-border bg-white">
          <p className="text-muted text-sm">ไม่พบคำสั่งซื้อนี้</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Status + Date */}
          <div className="bg-white border border-border p-6 flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-1">วันที่สั่งซื้อ</p>
              <p className="text-sm text-ink">
                {new Date(order.createdAt).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
            <span className={`text-[10px] tracking-[0.15em] uppercase border px-3 py-1.5 ${STATUS_COLOR[order.status]}`}>
              {STATUS_LABEL[order.status]}
            </span>
          </div>

          {/* Items */}
          <div className="bg-white border border-border p-6">
            <h2 className="text-[10px] tracking-[0.3em] uppercase text-muted mb-5">รายการสินค้า</h2>
            <div className="space-y-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-14 h-20 shrink-0" style={{ background: item.bg }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-ink">{item.name}</p>
                    <p className="text-[11px] text-muted mt-0.5">Size: {item.size} · จำนวน: {item.qty}</p>
                  </div>
                  <p className="text-[13px] text-ink shrink-0">฿{(item.price * item.qty).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-border mt-6 pt-5 space-y-2">
              <div className="flex justify-between text-[12px] text-ink-light">
                <span>ยอดรวม</span><span>฿{order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[12px] text-ink-light">
                <span>ค่าจัดส่ง</span>
                <span>{order.shipping === 0 ? "ฟรี" : `฿${order.shipping.toLocaleString()}`}</span>
              </div>
              <div className="flex justify-between text-[14px] font-medium text-ink pt-2 border-t border-border">
                <span>ยอดรวมทั้งหมด</span><span>฿{order.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white border border-border p-6">
            <h2 className="text-[10px] tracking-[0.3em] uppercase text-muted mb-5">ที่อยู่จัดส่ง</h2>
            <p className="text-[13px] text-ink font-medium">{order.address.name}</p>
            <p className="text-[12px] text-muted mt-1">{order.address.phone}</p>
            <p className="text-[12px] text-muted mt-1">
              {order.address.address} {order.address.subdistrict} {order.address.district} {order.address.province} {order.address.postcode}
            </p>
          </div>

          {/* Payment / Note */}
          <div className="bg-white border border-border p-6">
            <h2 className="text-[10px] tracking-[0.3em] uppercase text-muted mb-5">ช่องทางการชำระเงิน</h2>
            <p className="text-[13px] text-ink capitalize">
              {order.method === "line" ? "LINE OA (ติดต่อผ่าน LINE)" : "Shopee (ซื้อผ่าน Shopee)"}
            </p>
            {order.note && (
              <div className="mt-4">
                <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-1">หมายเหตุ</p>
                <p className="text-[12px] text-ink-light">{order.note}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </AccountShell>
  );
}
