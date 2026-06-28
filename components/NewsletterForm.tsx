"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 900);
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-3 py-2">
        <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>
        <p className="text-white/70 text-sm tracking-wide">You&apos;re on the list. Thank you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-0 w-full max-w-sm mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        required
        className="flex-1 bg-white/8 border border-white/15 text-white placeholder:text-white/25 text-sm px-4 py-3 outline-none focus:border-white/40 transition-colors"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-white text-ink text-[11px] tracking-[0.22em] uppercase px-6 py-3 hover:bg-off-white transition-colors whitespace-nowrap disabled:opacity-60"
      >
        {status === "loading" ? "..." : "Subscribe"}
      </button>
    </form>
  );
}
