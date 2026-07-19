"use client";

import { FormEvent, useState } from "react";
import {
  User,
  Phone,
  CalendarDays,
  MessageSquareText,
  Send,
  PartyPopper,
  CheckCircle2,
} from "lucide-react";

export default function BookingForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="animate-fade-up rounded-sm bg-leaf px-6 py-10 text-center text-cream-text">
        <CheckCircle2
          className="mx-auto h-12 w-12 animate-float-icon text-marigold"
          strokeWidth={1.5}
        />
        <p className="mt-4 font-[family-name:var(--font-fraunces)] text-2xl">
          Thank you!
        </p>
        <p className="mt-3 text-cream-text/80">
          We&apos;ll get back to you shortly to plan your celebration.
        </p>
        <PartyPopper
          className="mx-auto mt-5 h-6 w-6 text-marigold/80"
          strokeWidth={1.75}
        />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid cursor-pointer gap-1.5 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink/70">
            <User className="h-3.5 w-3.5" strokeWidth={2} />
            Name
          </span>
          <input
            required
            name="name"
            className="cursor-text rounded-sm border border-leaf/15 bg-white px-3 py-2.5 outline-none transition duration-300 focus:border-leaf-soft focus:shadow-[0_0_0_3px_rgba(45,106,79,0.15)]"
          />
        </label>
        <label className="grid cursor-pointer gap-1.5 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink/70">
            <Phone className="h-3.5 w-3.5" strokeWidth={2} />
            Phone
          </span>
          <input
            required
            type="tel"
            name="phone"
            className="cursor-text rounded-sm border border-leaf/15 bg-white px-3 py-2.5 outline-none transition duration-300 focus:border-leaf-soft focus:shadow-[0_0_0_3px_rgba(45,106,79,0.15)]"
          />
        </label>
      </div>
      <label className="grid cursor-pointer gap-1.5 text-sm">
        <span className="inline-flex items-center gap-1.5 font-medium text-ink/70">
          <CalendarDays className="h-3.5 w-3.5" strokeWidth={2} />
          Event Type
        </span>
        <select
          name="event"
          className="cursor-pointer rounded-sm border border-leaf/15 bg-white px-3 py-2.5 outline-none transition duration-300 focus:border-leaf-soft focus:shadow-[0_0_0_3px_rgba(45,106,79,0.15)]"
          defaultValue="Wedding"
        >
          <option>Wedding</option>
          <option>Birthday</option>
          <option>Engagement</option>
          <option>Corporate</option>
          <option>Puja / Homage</option>
          <option>Other</option>
        </select>
      </label>
      <label className="grid cursor-pointer gap-1.5 text-sm">
        <span className="inline-flex items-center gap-1.5 font-medium text-ink/70">
          <MessageSquareText className="h-3.5 w-3.5" strokeWidth={2} />
          Message
        </span>
        <textarea
          name="message"
          rows={4}
          className="cursor-text resize-y rounded-sm border border-leaf/15 bg-white px-3 py-2.5 outline-none transition duration-300 focus:border-leaf-soft focus:shadow-[0_0_0_3px_rgba(45,106,79,0.15)]"
          placeholder="Date, guest count, and any preferences…"
        />
      </label>
      <button
        type="submit"
        className="btn-lift animate-soft-pulse mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-marigold px-6 py-3 text-sm font-semibold text-leaf hover:bg-marigold-bright"
      >
        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2} />
        Book a Service
      </button>
    </form>
  );
}
