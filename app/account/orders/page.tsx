"use client";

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

export default function OrdersPage() {
  const { user } = useAuth();
  const { getUserOrders } = useOrders();
  const orders = user ? getUserOrders(user.id) : [];

  return (
    <AccountShell>
      <h1 className="font-display font-light text-3xl text-ink mb-8">ประวัติการสั่งซื้อ</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20 border border-border bg-white">
          <p className="font-display font-light text-2xl text-ink mb-3">ยังไม่มีรายการสั่งซื้อ</p>
          <p className="text-[12px] text-muted mb-8">เริ่มช้อปปิ้งและรายการจะปรากฏที่นี่</p>
          <Link href="/collections"
            className="inline-block border border-ink text-[11px] tracking-[0.28em] uppercase px-8 py-3 hover:bg-ink hover:text-white transition-colors">
            เลือกสินค้า
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link key={order.id} href={`/account/orders/${order.id}`}
              className="block bg-white border border-border hover:border-ink-light transition-colors p-6 group">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-1">หมายเลขคำสั่งซื้อ</p>
                  <p className="text-[14px] font-medium text-ink">{order.id}</p>
                </div>
                <span className={`text-[10px] tracking-[0.15em] uppercase border px-2.5 py-1 ${STATUS_COLOR[order.status]}`}>
                  {STATUS_LABEL[order.status]}
                </span>
              </div>

              <div className="flex items-center gap-6 text-[11px] text-muted mb-4">
                <span>{new Date(order.createdAt).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}</span>
                <span>{order.items.length} รายการ</span>
                <span className="text-ink">฿{order.total.toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-3">
                {order.items.slice(0, 4).map((item, i) => (
                  <div key={i} className="w-12 h-16 shrink-0" style={{ background: item.bg }} />
                ))}
                {order.items.length > 4 && (
                  <span className="text-[11px] text-muted">+{order.items.length - 4}</span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase text-ink-light group-hover:text-ink transition-colors">
                ดูรายละเอียด
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AccountShell>
  );
}
