"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = {
    firstName: !form.firstName ? "Required" : "",
    email: !form.email ? "Required" : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "Invalid email" : "",
    message: !form.message ? "Required" : "",
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleBlur = (e: React.FocusEvent) => {
    setTouched((t) => ({ ...t, [e.target.getAttribute("name") ?? ""]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ firstName: true, email: true, message: true });
    if (Object.values(errors).some(Boolean)) return;
    setStatus("loading");
    setTimeout(() => setStatus("success"), 1200);
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 py-8">
        <div className="w-12 h-12 rounded-full border border-border-dark flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
        </div>
        <div>
          <p className="font-display font-light text-2xl text-ink mb-1">Message sent.</p>
          <p className="text-sm text-muted">We&apos;ll get back to you within 24 hours.</p>
        </div>
        <button onClick={() => { setStatus("idle"); setForm({ firstName:"",lastName:"",email:"",message:"" }); setTouched({}); }}
          className="mt-2 text-[11px] tracking-[0.2em] uppercase text-ink border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <Field label="First Name" name="firstName" value={form.firstName} error={errors.firstName} touched={!!touched.firstName}
          onChange={handleChange} onBlur={handleBlur} />
        <Field label="Last Name" name="lastName" value={form.lastName} error="" touched={false}
          onChange={handleChange} onBlur={handleBlur} />
      </div>
      <Field label="Email" name="email" type="email" value={form.email} error={errors.email} touched={!!touched.email}
        onChange={handleChange} onBlur={handleBlur} />
      <div>
        <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">
          Message <span className="text-ink/30">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={5}
          className={`w-full border text-sm text-ink px-4 py-3 outline-none transition-colors bg-transparent resize-none ${
            touched.message && errors.message ? "border-red-400" : "border-border focus:border-ink-light"
          }`}
        />
        {touched.message && errors.message && <p className="mt-1 text-[11px] text-red-400">{errors.message}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-ink text-white text-[11px] tracking-[0.28em] uppercase py-4 hover:bg-ink-light transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {status === "loading" ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" strokeOpacity=".25"/>
              <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round"/>
            </svg>
            Sending…
          </>
        ) : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label, name, type = "text", value, error, touched, onChange, onBlur
}: {
  label: string; name: string; type?: string;
  value: string; error: string; touched: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.25em] uppercase text-muted mb-2">
        {label} {error && <span className="text-ink/30">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full border text-sm text-ink px-4 py-3 outline-none transition-colors bg-transparent ${
          touched && error ? "border-red-400" : "border-border focus:border-ink-light"
        }`}
      />
      {touched && error && <p className="mt-1 text-[11px] text-red-400">{error}</p>}
    </div>
  );
}
