"use client";

import { createContext, useContext, useReducer, useState } from "react";

export type CartItem = {
  id: number;
  slug: string;
  name: string;
  price: number;
  size: string;
  qty: number;
  bg: string;
  type: string;
};

type State = {
  items: CartItem[];
  isOpen: boolean;
};

type Action =
  | { type: "ADD"; item: Omit<CartItem, "qty"> }
  | { type: "REMOVE"; id: number; size: string }
  | { type: "UPDATE_QTY"; id: number; size: string; qty: number }
  | { type: "CLEAR" }
  | { type: "OPEN" }
  | { type: "CLOSE" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD": {
      const existing = state.items.find(
        (i) => i.id === action.item.id && i.size === action.item.size
      );
      return {
        ...state,
        isOpen: true,
        items: existing
          ? state.items.map((i) =>
              i.id === action.item.id && i.size === action.item.size
                ? { ...i, qty: i.qty + 1 }
                : i
            )
          : [...state.items, { ...action.item, qty: 1 }],
      };
    }
    case "REMOVE":
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.id === action.id && i.size === action.size)
        ),
      };
    case "UPDATE_QTY":
      return {
        ...state,
        items:
          action.qty < 1
            ? state.items.filter(
                (i) => !(i.id === action.id && i.size === action.size)
              )
            : state.items.map((i) =>
                i.id === action.id && i.size === action.size
                  ? { ...i, qty: action.qty }
                  : i
              ),
      };
    case "CLEAR":
      return { ...state, items: [] };
    case "OPEN":
      return { ...state, isOpen: true };
    case "CLOSE":
      return { ...state, isOpen: false };
    default:
      return state;
  }
}

type CartContextType = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: number, size: string) => void;
  updateQty: (id: number, size: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], isOpen: false });

  const totalItems = state.items.reduce((s, i) => s + i.qty, 0);
  const totalPrice = state.items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        isOpen: state.isOpen,
        addItem: (item) => dispatch({ type: "ADD", item }),
        removeItem: (id, size) => dispatch({ type: "REMOVE", id, size }),
        updateQty: (id, size, qty) => dispatch({ type: "UPDATE_QTY", id, size, qty }),
        clearCart: () => dispatch({ type: "CLEAR" }),
        openCart: () => dispatch({ type: "OPEN" }),
        closeCart: () => dispatch({ type: "CLOSE" }),
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
