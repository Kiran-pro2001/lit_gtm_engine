"use client";

import { FormEvent, useState } from "react";

export function LeadForm({
  landingPageId,
  accent,
  ctaText,
  preview
}: {
  landingPageId: string;
  accent: string;
  ctaText: string;
  preview?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (preview) return;
    setStatus("submitting");
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ landingPageId, ...form })
    });
    setStatus("done");
  }

  return (
    <section id="lead-form" className="bg-white">
      <div className="mx-auto max-w-lg px-6 py-16">
        <h2 className="text-center text-2xl font-bold text-slate-900">Get Started Today</h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Share your details and our admissions team will reach out within 24 hours.
        </p>
        {status === "done" ? (
          <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-6 text-center text-green-800">
            Thanks! We&apos;ve received your details — our team will reach out shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <input
              required
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2"
              style={{ ["--tw-ring-color" as string]: accent } as React.CSSProperties}
            />
            <input
              required
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2"
            />
            <input
              required
              placeholder="Phone number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              data-cta="form"
              className="w-full rounded-lg py-3 text-sm font-semibold text-white disabled:opacity-60"
              style={{ backgroundColor: accent }}
            >
              {status === "submitting" ? "Submitting..." : ctaText}
            </button>
            {preview && <p className="text-center text-xs text-slate-400">Preview mode — form submission disabled.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
