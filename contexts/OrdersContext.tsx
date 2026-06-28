"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { CartItem } from "./CartContext";

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";

export type OrderAddress = {
  name: string;
  phone: string;
  address: string;
  subdistrict: string;
  district: string;
  province: string;
  postcode: string;
};

export type Order = {
  id: string;
  userId: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  address: OrderAddress;
  method: "line" | "shopee";
  note: string;
  status: OrderStatus;
  createdAt: string;
};

type OrdersContextType = {
  orders: Order[];
  getUserOrders: (userId: string) => Order[];
  addOrder: (order: Omit<Order, "id" | "createdAt" | "status">) => Order;
};

const ORDERS_KEY = "bf-orders";
const OrdersContext = createContext<OrdersContextType | null>(null);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(ORDERS_KEY);
      if (stored) setOrders(JSON.parse(stored));
    } catch {}
  }, []);

  const persist = (list: Order[]) => {
    setOrders(list);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
  };

  const addOrder = (data: Omit<Order, "id" | "createdAt" | "status">) => {
    const order: Order = {
      ...data,
      id: "BF" + Date.now().toString().slice(-8),
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    persist([order, ...orders]);
    return order;
  };

  return (
    <OrdersContext.Provider value={{
      orders,
      getUserOrders: (uid) => orders.filter((o) => o.userId === uid),
      addOrder,
    }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be within OrdersProvider");
  return ctx;
}
