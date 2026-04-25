"use client";

import { FormEvent, useState } from "react";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STORAGE_KEY = "ruca_subscribers";

export function SubscribeSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    const existing = window.localStorage.getItem(STORAGE_KEY);
    const subscribers: string[] = existing ? JSON.parse(existing) : [];

    if (subscribers.includes(normalizedEmail)) {
      setStatus("You are already subscribed to Ruca updates.");
      return;
    }

    const updatedSubscribers = [...subscribers, normalizedEmail];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSubscribers));
    setStatus("Thank you. You are now subscribed to offers and delivery updates.");
    setEmail("");
  };

  return (
    <section className="section-spacing bg-white">
      <div className="ruca-container rounded-2xl border border-black/10 p-6 md:p-8">
        <p className="font-semibold uppercase tracking-wide text-[var(--ruca-red-600)]">
          Stay Updated
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-[var(--ruca-brown-900)]">
          Subscribe for Premium Offers and Fast Delivery Alerts
        </h2>
        <p className="mt-3 max-w-3xl text-zinc-700">
          Join our list to receive exclusive bottle offers, event-ready bundles, and
          priority delivery updates from Ruca Liquour Store.
        </p>

        <form className="mt-5 flex flex-col gap-3 md:flex-row" onSubmit={onSubmit}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-[var(--ruca-green-700)]"
            placeholder="Enter your email"
            aria-label="Email address"
          />
          <button type="submit" className="ruca-btn ruca-btn-primary rounded-xl px-6 py-3">
            Subscribe
          </button>
        </form>
        {status ? <p className="mt-3 text-sm text-zinc-700">{status}</p> : null}
      </div>
    </section>
  );
}
