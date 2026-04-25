"use client";

import { FormEvent, useState } from "react";

type ReceptionReply = {
  reply: string;
};

export function ReceptionWidget() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState(
    "Hi, I am Ruca AI Reception. Ask about delivery, products, pricing guidance, or location.",
  );
  const [loading, setLoading] = useState(false);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    try {
      const response = await fetch("/api/reception", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = (await response.json()) as ReceptionReply;
      setReply(data.reply);
      setMessage("");
    } catch {
      setReply("Network issue. Please call or WhatsApp 0742949356.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
      <h3 className="font-bold text-[var(--ruca-brown-900)]">AI Receptionist</h3>
      <p className="mt-2 text-sm text-zinc-700">
        FAQ support, delivery intake, and drink recommendations.
      </p>
      <p className="mt-3 rounded-lg bg-[var(--ruca-cream-100)] p-3 text-sm text-zinc-800">
        {reply}
      </p>
      <form className="mt-3 flex gap-2" onSubmit={send}>
        <input
          className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm outline-none focus:border-[var(--ruca-green-700)]"
          placeholder="Ask for recommendations or delivery..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          className="ruca-btn ruca-btn-primary rounded-lg px-4 py-2 text-sm"
          disabled={loading}
          type="submit"
        >
          {loading ? "..." : "Send"}
        </button>
      </form>
      <div className="mt-3 rounded-lg border border-dashed border-black/20 p-3 text-xs text-zinc-700">
        Voice AI ready: integration can be enabled via provider API key and a feature
        flag.
      </div>
    </aside>
  );
}
