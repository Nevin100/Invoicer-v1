"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { contactSchema } from "@/utils/validations";

type ContactInput = z.infer<typeof contactSchema>;

const fieldClass =
  "w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-base text-slate-900 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 aria-[invalid=true]:border-rose-500";

export default function ContactForm() {
  const [website, setWebsite] = useState("");
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  const onSubmit = async (values: ContactInput) => {
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      if (res.ok) {
        setSent(true);
        return;
      }
      const data = await res.json().catch(() => ({}));
      setServerError(data.error || "Your message could not be sent. Please try again.");
    } catch {
      setServerError("Could not connect. Check your internet and try again.");
    }
  };

  if (sent) {
    return (
      <div role="status" className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl">
        <h2 className="text-xl font-bold text-emerald-900">Message sent</h2>
        <p className="mt-1 text-emerald-800">Thanks for writing. The reply will come to your email.</p>
      </div>
    );
  }

  const error = (name: keyof ContactInput) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-sm font-semibold text-rose-600">
        {errors[name]?.message}
      </p>
    );
  const aria = (name: keyof ContactInput) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div>
        <label htmlFor="name" className="block mb-2 font-semibold text-slate-900">Name</label>
        <input id="name" autoComplete="name" className={fieldClass} {...aria("name")} {...register("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="email" className="block mb-2 font-semibold text-slate-900">Email</label>
        <input id="email" type="email" autoComplete="email" className={fieldClass} {...aria("email")} {...register("email")} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="message" className="block mb-2 font-semibold text-slate-900">Message</label>
        <textarea id="message" rows={6} className={fieldClass} {...aria("message")} {...register("message")} />
        {error("message")}
      </div>

      {/* Hidden from people; bots that fill every field give themselves away. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {serverError && (
        <p role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-xl font-semibold text-rose-700">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
