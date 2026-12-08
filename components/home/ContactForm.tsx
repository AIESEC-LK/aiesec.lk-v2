"use client";

import { useState, type FormEvent } from "react";
import { useToast } from "@/hooks/use-toast";
import { contactInfo } from "@/constants/contact";
import type { ContactFormData } from "@/types/contact";

const empty: ContactFormData = { name: "", email: "", subject: "", message: "" };

// Limits match app/api/contact/route.ts.
const fields: { id: keyof ContactFormData; label: string; maxLength: number; type?: string; autoComplete?: string }[] = [
  { id: "name", label: "Name", maxLength: 200, autoComplete: "name" },
  { id: "email", label: "Email", maxLength: 320, type: "email", autoComplete: "email" },
  { id: "subject", label: "Subject", maxLength: 300 },
];

const inputClass =
  "mt-2 block w-full rounded-none border-0 border-b-2 border-white/40 bg-transparent px-0 py-3 text-lg text-white placeholder:text-white/45 focus:border-white focus:outline-none focus:ring-0";

export function ContactForm() {
  const { toast } = useToast();
  const [form, setForm] = useState<ContactFormData>(empty);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (id: keyof ContactFormData) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [id]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.ok) throw new Error(result?.error || "Failed to send message");
      toast({
        title: "Message sent",
        description: "Thanks for reaching out. We'll get back to you soon.",
        variant: "success",
      });
      setForm(empty);
    } catch {
      toast({
        title: "Couldn't send your message",
        description: `Please try again, or email us at ${contactInfo.email}.`,
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-[28px] bg-white/[0.08] p-7 md:p-10">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {fields.map((field) => (
        <label key={field.id} htmlFor={field.id} className="block">
          <span className="eyebrow text-white/75">{field.label}</span>
          <input
            id={field.id}
            name={field.id}
            type={field.type ?? "text"}
            autoComplete={field.autoComplete}
            value={form[field.id]}
            onChange={update(field.id)}
            required
            maxLength={field.maxLength}
            className={inputClass}
          />
        </label>
      ))}
      <label htmlFor="message" className="block">
        <span className="eyebrow text-white/75">Message</span>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={form.message}
          onChange={update("message")}
          required
          maxLength={5000}
          className={`${inputClass} resize-y`}
        />
      </label>
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-white px-6 py-4 font-bold text-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {submitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
