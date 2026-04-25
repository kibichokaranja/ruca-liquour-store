"use client";

import { useEffect, useState } from "react";

const KEY = "ruca_age_verified";

export function AgeGate() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const verified = window.localStorage.getItem(KEY) === "yes";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(!verified);
  }, []);

  const confirm = () => {
    window.localStorage.setItem(KEY, "yes");
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center">
        <h2 className="text-2xl font-extrabold text-[var(--ruca-brown-900)]">
          Age Confirmation
        </h2>
        <p className="mt-3 text-sm text-zinc-700">
          You must be 18 or older to enter the Ruca Liquour Store website.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <button className="ruca-btn ruca-btn-primary" onClick={confirm}>
            I am 18+
          </button>
          <a className="ruca-btn ruca-btn-outline" href="https://www.google.com">
            Exit
          </a>
        </div>
      </div>
    </div>
  );
}
