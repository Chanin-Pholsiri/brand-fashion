"use client";

import { createContext, useContext, useState, useEffect } from "react";

export type Address = {
  id: string;
  label: string;
  name: string;
  phone: string;
  address: string;
  subdistrict: string;
  district: string;
  province: string;
  postcode: string;
  isDefault: boolean;
};

export type User = {
  id: string;
  email: string;
  name: string;
  phone: string;
  password: string;
  addresses: Address[];
  createdAt: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (data: { email: string; name: string; phone: string; password: string }) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (data: Partial<Pick<User, "name" | "phone" | "email">>) => void;
  addAddress: (addr: Omit<Address, "id">) => void;
  updateAddress: (addr: Address) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
};

const USERS_KEY = "bf-users";
const CURRENT_KEY = "bf-current-uid";

const AuthContext = createContext<AuthContextType | null>(null);

function getUsers(): User[] {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { return []; }
}
function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const uid = localStorage.getItem(CURRENT_KEY);
    if (uid) {
      const found = getUsers().find((u) => u.id === uid) ?? null;
      setUser(found);
    }
    setLoading(false);
  }, []);

  const persist = (u: User) => {
    const users = getUsers();
    saveUsers(users.map((x) => (x.id === u.id ? u : x)));
    setUser(u);
  };

  const login = (email: string, password: string) => {
    const found = getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { ok: false, error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };
    localStorage.setItem(CURRENT_KEY, found.id);
    setUser(found);
    return { ok: true };
  };

  const register = (data: { email: string; name: string; phone: string; password: string }) => {
    const users = getUsers();
    if (users.find((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { ok: false, error: "อีเมลนี้ถูกใช้งานแล้ว" };
    }
    const newUser: User = {
      id: crypto.randomUUID(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      password: data.password,
      addresses: [],
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);
    localStorage.setItem(CURRENT_KEY, newUser.id);
    setUser(newUser);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(CURRENT_KEY);
    setUser(null);
  };

  const updateProfile = (data: Partial<Pick<User, "name" | "phone" | "email">>) => {
    if (!user) return;
    persist({ ...user, ...data });
  };

  const addAddress = (addr: Omit<Address, "id">) => {
    if (!user) return;
    const newAddr: Address = { ...addr, id: crypto.randomUUID() };
    const addresses = addr.isDefault
      ? [...user.addresses.map((a) => ({ ...a, isDefault: false })), newAddr]
      : [...user.addresses, newAddr];
    persist({ ...user, addresses });
  };

  const updateAddress = (addr: Address) => {
    if (!user) return;
    const addresses = addr.isDefault
      ? user.addresses.map((a) => (a.id === addr.id ? addr : { ...a, isDefault: false }))
      : user.addresses.map((a) => (a.id === addr.id ? addr : a));
    persist({ ...user, addresses });
  };

  const deleteAddress = (id: string) => {
    if (!user) return;
    persist({ ...user, addresses: user.addresses.filter((a) => a.id !== id) });
  };

  const setDefaultAddress = (id: string) => {
    if (!user) return;
    persist({ ...user, addresses: user.addresses.map((a) => ({ ...a, isDefault: a.id === id })) });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, addAddress, updateAddress, deleteAddress, setDefaultAddress }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be within AuthProvider");
  return ctx;
}
