"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/contexts/OrdersContext";

type Step = "info" | "method" | "confirm" | "done";

type FormData = {
  name: string; phone: string; email: string;
  address: string; subdistrict: string; district: string; province: string; postcode: string;
  note: string;
};

const emptyForm: FormData = {
  name: "", phone: "", email: "",
  address: "", subdistrict: "", district: "", province: "", postcode: "",
  note: "",
};

export default function CheckoutClient() {
  const router = useRouter();
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const { user, addAddress } = useAuth();
  const { addOrder } = useOrders();

  const [step, setStep] = useState<Step>("info");
  const [form, setForm] = useState<FormData>(emptyForm);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [method, setMethod] = useState<"line" | "shopee" | "">("");
  const [saveAddr, setSaveAddr] = useState(false);
  const [selectedAddrId, setSelectedAddrId] = useState<string>("");
  const [placedOrderId, setPlacedOrderId] = useState("");

  // Pre-fill from default address when user is available
  useEffect(() => {
    if (!user) return;
    const def = user.addresses.find((a) => a.isDefault) ?? user.addresses[0];
    if (def) {
      setSelectedAddrId(def.id);
      setForm((f) => ({
        ...f,
        name: def.name, phone: def.phone,
        address: def.address, subdistrict: def.subdistrict,
        district: def.district, province: def.province, postcode: def.postcode,
        email: f.email || user.email,
      }));
    } else {
      setForm((f) => ({ ...f, name: f.name || user.name, phone: f.phone || user.phone, email: f.email || user.email }));
    }
  }, [user]);

  const handleSelectAddr = (id: string) => {
    setSelectedAddrId(id);
    const addr = user?.addresses.find((a) => a.id === id);
    if (addr) {
      setForm((f) => ({
        ...f, name: addr.name, phone: addr.phone,
        address: addr.address, subdistrict: addr.subdistrict,
        district: addr.district, province: addr.province, postcode: addr.postcode,
      }));
    }
  };

  const shipping = totalPrice >= 2500 ? 0 : 80;
  const total = totalPrice + shipping;

  const errors: Record<string, string> = {
    name: !form.name ? "กรุณากรอกชื่อ" : "",
    phone: !form.phone ? "กรุณากรอกเบอร์โทร" : !/^[0-9]{9,10}$/.test(form.phone.replace(/\s|-/g, "")) ? "เบอร์โทรไม่ถูกต้อง" : "",
    email: !form.email ? "กรุณากรอกอีเมล" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "อีเมลไม่ถูกต้อง" : "",
    address: !form.address ? "กรุณากรอกที่อยู่" : "",
    subdistrict: !form.subdistrict ? "กรุณากรอกแขวง/ตำบล" : "",
    district: !form.district ? "กรุณากรอกเขต/อำเภอ" : "",
    province: !form.province ? "กรุณากรอกจังหวัด" : "",
    postcode: !form.postcode ? "กรุณากรอกรหัสไปรษณีย์" : "",
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setSelectedAddrId("");
  };
  const blur = (key: string) => () => setTouched((t) => ({ ...t, [key]: true }));

  const handleInfoNext = () => {
    const allFields = Object.keys(errors).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allFields);
    if (!hasErrors) setStep("method");
  };

  const handleConfirm = () => {
    if (saveAddr && user) {
      addAddress({ label: "", name: form.name, phone: form.phone, address: form.address, subdistrict: form.subdistrict, district: form.district, province: form.province, postcode: form.postcode, isDefault: user.addresses.length === 0 });
    }
    const order = addOrder({
      userId: user?.id ?? "guest",
      items,
      subtotal: totalPrice,
      shipping,
      total,
      address: { name: form.name, phone: form.phone, address: form.address, subdistrict: form.subdistrict, district: form.district, province: form.province, postcode: form.postcode },
      method: method as "line" | "shopee",
      note: form.note,
    });
    clearCart();
    setPlacedOrderId(order.id);
    setStep("done");
  };

  // Build LINE message
  const lineMessage = encodeURIComponent(
    `สวัสดีครับ/ค่ะ ต้องการสั่งซื้อสินค้า\n\n` +
    `ชื่อ: ${form.name}\nโทร: ${form.phone}\nอีเมล: ${form.email}\n` +
    `ที่อยู่: ${form.address} ${form.subdistrict} ${form.district} ${form.province} ${form.postcode}\n\n` +
    `รายการสินค้า:\n` +
    items.map((i) => `• ${i.name} (${i.size}) x${i.qty} = ฿${(i.price * i.qty).toLocaleString()}`).join("\n") +
    `\n\nรวมทั้งหมด: ฿${total.toLocaleString()}` +
    (form.note ? `\n\nหมายเหตุ: ${form.note}` : "")
  );

  if (items.length === 0 && step !== "done") {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-24 text-center">
        <p className="font-display font-light text-3xl text-ink mb-4">ตะกร้าว่างเปล่า</p>
        <p className="text-muted text-sm mb-8">เพิ่มสินค้าก่อนทำการสั่งซื้อครับ</p>
        <Link href="/collections" className="inline-block bg-ink text-white text-[11px] tracking-[0.28em] uppercase px-8 py-4 hover:bg-ink-light transition-colors">
          เลือกสินค้า
        </Link>
      </div>
    );
  }

  // Done screen
  if (step === "done") {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-24 text-center">
        <div className="w-14 h-14 rounded-full bg-ink flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>
        <h1 className="font-display font-light text-3xl text-ink mb-3">สั่งซื้อเรียบร้อย</h1>
        <p className="text-[12px] text-muted mb-2">หมายเลขคำสั่งซื้อ: <span className="text-ink font-medium">{placedOrderId}</span></p>
        <p className="text-[12px] text-muted mb-10">เราจะติดต่อกลับเพื่อยืนยันการสั่งซื้อเร็วๆ นี้</p>
        <div className="flex justify-center gap-4 flex-wrap">
          {user && (
            <Link href={`/account/orders/${placedOrderId}`}
              className="border border-ink text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 hover:bg-ink hover:text-white transition-colors">
              ดูรายละเอียดคำสั่งซื้อ
            </Link>
          )}
          <Link href="/collections"
            className="bg-ink text-white text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 hover:bg-ink-light transition-colors">
            ช้อปต่อ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-10 pb-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
        <Link href="/" className="hover:text-ink transition-colors">Home</Link>
        <span>/</span>
        <Link href="/collections" className="hover:text-ink transition-colors">Collections</Link>
        <span>/</span>
        <span className="text-ink">Checkout</span>
      </div>

      {/* Steps indicator */}
      <div className="flex items-center gap-3 mb-12">
        {(["info", "method", "confirm"] as Step[]).map((s, i) => {
          const stepOrder = ["info", "method", "confirm"];
          const currentIdx = stepOrder.indexOf(step);
          const thisIdx = stepOrder.indexOf(s);
          return (
            <div key={s} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 ${step === s ? "text-ink" : currentIdx > thisIdx ? "text-ink" : "text-muted"}`}>
                <span className={`w-6 h-6 rounded-full border text-[10px] flex items-center justify-center font-medium transition-colors ${
                  currentIdx > thisIdx ? "border-ink bg-ink text-white"
                  : step === s ? "border-ink text-ink"
                  : "border-border text-muted"
                }`}>
                  {currentIdx > thisIdx ? "✓" : i + 1}
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase hidden md:block">
                  {s === "info" ? "ข้อมูล" : s === "method" ? "ช่องทาง" : "ยืนยัน"}
                </span>
              </div>
              {i < 2 && <div className="w-8 h-px bg-border" />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
        {/* Left: Steps */}
        <div>

          {/* Step 1: Info */}
          {step === "info" && (
            <div>
              <h1 className="font-display font-light text-3xl text-ink mb-8">ข้อมูลผู้สั่งซื้อ</h1>

              {/* Saved address picker */}
              {user && user.addresses.length > 0 && (
                <div className="mb-6 p-5 border border-border bg-white">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-3">ที่อยู่ที่บันทึกไว้</p>
                  <div className="space-y-2">
                    {user.addresses.map((addr) => (
                      <button key={addr.id} onClick={() => handleSelectAddr(addr.id)}
                        className={`w-full text-left p-3 border transition-all ${selectedAddrId === addr.id ? "border-ink" : "border-border hover:border-ink-light"}`}>
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedAddrId === addr.id ? "border-ink bg-ink" : "border-border"}`}>
                            {selectedAddrId === addr.id && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
                          </div>
                          <div>
                            <p className="text-[12px] font-medium text-ink">{addr.name} {addr.isDefault && <span className="text-[9px] text-muted ml-1">(หลัก)</span>}</p>
                            <p className="text-[11px] text-muted">{addr.address} {addr.subdistrict} {addr.district} {addr.province} {addr.postcode}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                    <button onClick={() => { setSelectedAddrId(""); setForm((f) => ({ ...f, name: user.name, phone: user.phone, address: "", subdistrict: "", district: "", province: "", postcode: "" })); }}
                      className={`w-full text-left p-3 border transition-all ${!selectedAddrId ? "border-ink" : "border-border hover:border-ink-light"}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${!selectedAddrId ? "border-ink bg-ink" : "border-border"}`}>
                          {!selectedAddrId && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
                        </div>
                        <p className="text-[12px] text-ink">ใช้ที่อยู่ใหม่</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-5 max-w-lg">
                <F label="ชื่อ-นามสกุล *" k="name" value={form.name} error={errors.name} touched={!!touched.name} set={set("name")} blur={blur("name")} />
                <F label="เบอร์โทรศัพท์ *" k="phone" type="tel" value={form.phone} error={errors.phone} touched={!!touched.phone} set={set("phone")} blur={blur("phone")} />
                <F label="อีเมล *" k="email" type="email" value={form.email} error={errors.email} touched={!!touched.email} set={set("email")} blur={blur("email")} />
                <F label="ที่อยู่ *" k="address" value={form.address} error={errors.address} touched={!!touched.address} set={set("address")} blur={blur("address")} placeholder="บ้านเลขที่ ถนน ซอย" />
                <div className="grid grid-cols-2 gap-4">
                  <F label="แขวง/ตำบล *" k="subdistrict" value={form.subdistrict} error={errors.subdistrict} touched={!!touched.subdistrict} set={set("subdistrict")} blur={blur("subdistrict")} />
                  <F label="เขต/อำเภอ *" k="district" value={form.district} error={errors.district} touched={!!touched.district} set={set("district")} blur={blur("district")} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <F label="จังหวัด *" k="province" value={form.province} error={errors.province} touched={!!touched.province} set={set("province")} blur={blur("province")} />
                  <F label="รหัสไปรษณีย์ *" k="postcode" value={form.postcode} error={errors.postcode} touched={!!touched.postcode} set={set("postcode")} blur={blur("postcode")} />
                </div>

                {/* Save address checkbox for logged-in users */}
                {user && !selectedAddrId && (
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" checked={saveAddr} onChange={(e) => setSaveAddr(e.target.checked)} className="accent-ink" />
                    <span className="text-[11px] text-ink-light">บันทึกที่อยู่นี้ไว้ใช้ภายหลัง</span>
                  </label>
                )}

                <div>
                  <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">หมายเหตุ (ถ้ามี)</label>
                  <textarea name="note" value={form.note} onChange={set("note")} rows={3}
                    className="w-full border border-border text-sm text-ink px-4 py-3 outline-none focus:border-ink-light transition-colors bg-transparent resize-none" />
                </div>

                {!user && (
                  <p className="text-[11px] text-muted">
                    <Link href="/account/login" className="text-ink underline underline-offset-2">เข้าสู่ระบบ</Link>
                    {" "}เพื่อบันทึกที่อยู่และดูประวัติการสั่งซื้อ
                  </p>
                )}

                <button onClick={handleInfoNext}
                  className="w-full bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-4 hover:bg-ink-light transition-colors">
                  ถัดไป →
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Payment Method */}
          {step === "method" && (
            <div>
              <h1 className="font-display font-light text-3xl text-ink mb-8">เลือกช่องทางชำระเงิน</h1>
              <div className="space-y-4 max-w-lg">
                <MethodCard id="line" active={method === "line"} onClick={() => setMethod("line")}
                  color="#06C755" label="LINE OA" desc="แชทกับเราโดยตรง · โอนเงิน / PromptPay"
                  icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M21 11.5C21 16.75 16.75 21 11.5 21c-.9 0-1.77-.12-2.6-.34l-4.4 1.34 1.34-4.4A9.5 9.5 0 1 1 21 11.5z"/></svg>} />
                <MethodCard id="shopee" active={method === "shopee"} onClick={() => setMethod("shopee")}
                  color="#EE4D2D" label="Shopee" desc="ชำระผ่าน Shopee · มีประกันผู้ซื้อ"
                  icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>} />

                <div className="flex gap-3 pt-2">
                  <button onClick={() => setStep("info")} className="flex-1 border border-border text-ink text-[11px] tracking-[0.22em] uppercase py-4 hover:border-ink transition-colors">← ย้อนกลับ</button>
                  <button onClick={() => { if (method) setStep("confirm"); }} disabled={!method}
                    className="flex-1 bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-4 hover:bg-ink-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    ถัดไป →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === "confirm" && (
            <div>
              <h1 className="font-display font-light text-3xl text-ink mb-8">ยืนยันคำสั่งซื้อ</h1>
              <div className="max-w-lg space-y-4">
                <SummaryBlock title="ข้อมูลผู้สั่งซื้อ">
                  <p className="text-[13px] text-ink">{form.name}</p>
                  <p className="text-[12px] text-muted mt-0.5">{form.phone} · {form.email}</p>
                </SummaryBlock>
                <SummaryBlock title="ที่อยู่จัดส่ง">
                  <p className="text-[13px] text-ink">
                    {form.address} {form.subdistrict} {form.district} {form.province} {form.postcode}
                  </p>
                </SummaryBlock>
                <SummaryBlock title="ช่องทางชำระเงิน">
                  <p className="text-[13px] text-ink">{method === "line" ? "LINE OA — @brand-fashion" : "Shopee — BrandFashionOfficial"}</p>
                </SummaryBlock>
                {form.note && (
                  <SummaryBlock title="หมายเหตุ">
                    <p className="text-[12px] text-ink-light">{form.note}</p>
                  </SummaryBlock>
                )}

                <div className="flex gap-3 pt-2">
                  <button onClick={() => setStep("method")} className="flex-1 border border-border text-ink text-[11px] tracking-[0.22em] uppercase py-4 hover:border-ink transition-colors">← ย้อนกลับ</button>
                  {method === "line" ? (
                    <a href={`https://line.me/R/ti/p/@brand-fashion?text=${lineMessage}`}
                      target="_blank" rel="noopener noreferrer"
                      onClick={handleConfirm}
                      className="flex-1 bg-[#06C755] text-white text-[11px] tracking-[0.22em] uppercase py-4 text-center hover:bg-[#05B54C] transition-colors">
                      สั่งซื้อผ่าน LINE →
                    </a>
                  ) : (
                    <a href="https://shopee.co.th" target="_blank" rel="noopener noreferrer"
                      onClick={handleConfirm}
                      className="flex-1 bg-[#EE4D2D] text-white text-[11px] tracking-[0.22em] uppercase py-4 text-center hover:bg-[#D4432A] transition-colors">
                      ไปที่ Shopee →
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-border p-6">
            <p className="text-[10px] tracking-[0.28em] uppercase text-ink font-medium mb-5">
              สรุปคำสั่งซื้อ ({totalItems} ชิ้น)
            </p>
            <div className="space-y-4 mb-5">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex gap-3">
                  <div className="w-14 h-[74px] shrink-0" style={{ background: item.bg }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-ink leading-snug">{item.name}</p>
                    <p className="text-[11px] text-muted mt-0.5">Size: {item.size} · Qty: {item.qty}</p>
                    <p className="text-[12px] text-ink mt-1">฿{(item.price * item.qty).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-[12px]">
                <span className="text-muted">ยอดรวม</span>
                <span className="text-ink">฿{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[12px]">
                <span className="text-muted">ค่าจัดส่ง</span>
                <span className="text-ink">{shipping === 0 ? "ฟรี" : `฿${shipping}`}</span>
              </div>
              <div className="flex justify-between text-[13px] font-medium pt-2 border-t border-border">
                <span className="text-ink">รวมทั้งสิ้น</span>
                <span className="text-ink">฿{total.toLocaleString()}</span>
              </div>
            </div>
            {totalPrice < 2500 && (
              <p className="text-[11px] text-muted mt-3">
                เพิ่มอีก ฿{(2500 - totalPrice).toLocaleString()} เพื่อรับส่งฟรี
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function F({ label, k, type = "text", value, error, touched, set, blur, placeholder }: {
  label: string; k: string; type?: string; value: string; error: string; touched: boolean;
  set: (e: React.ChangeEvent<HTMLInputElement>) => void; blur: () => void; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">{label}</label>
      <input type={type} value={value} onChange={set} onBlur={blur} placeholder={placeholder}
        className={`w-full border text-sm text-ink px-4 py-3 outline-none transition-colors bg-transparent ${
          touched && error ? "border-red-300 focus:border-red-400" : "border-border focus:border-ink-light"
        }`} />
      {touched && error && <p className="mt-1.5 text-[11px] text-red-400">{error}</p>}
    </div>
  );
}

function MethodCard({ active, onClick, color, label, desc, icon }: {
  id: string; active: boolean; onClick: () => void; color: string; label: string; desc: string; icon: React.ReactNode;
}) {
  return (
    <button onClick={onClick} className={`w-full border-2 p-5 text-left transition-all ${active ? "border-ink" : "border-border hover:border-ink-light"}`}>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: color }}>{icon}</div>
        <div>
          <p className="text-[13px] font-medium text-ink">{label}</p>
          <p className="text-[11px] text-muted mt-0.5">{desc}</p>
        </div>
        <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? "border-ink bg-ink" : "border-border"}`}>
          {active && <span className="w-2 h-2 rounded-full bg-white block" />}
        </div>
      </div>
    </button>
  );
}

function SummaryBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-off-white p-5">
      <p className="text-[10px] tracking-[0.25em] uppercase text-muted mb-2">{title}</p>
      {children}
    </div>
  );
}
