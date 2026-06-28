"use client";

import { CartProvider } from "@/contexts/CartContext";
import { QuickViewProvider } from "@/contexts/QuickViewContext";
import { ProductsProvider } from "@/contexts/ProductsContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { OrdersProvider } from "@/contexts/OrdersContext";
import CartDrawer from "@/components/CartDrawer";
import QuickViewModal from "@/components/QuickViewModal";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <OrdersProvider>
        <ProductsProvider>
          <CartProvider>
            <QuickViewProvider>
              {children}
              <CartDrawer />
              <QuickViewModal />
            </QuickViewProvider>
          </CartProvider>
        </ProductsProvider>
      </OrdersProvider>
    </AuthProvider>
  );
}
