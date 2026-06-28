import CheckoutClient from "@/components/CheckoutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout — Brand Fashion",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
