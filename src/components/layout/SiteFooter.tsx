import Link from "next/link";
import { siteContent } from "@/data/siteContent";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/10 bg-[var(--ruca-brown-900)] text-white">
      <div className="ruca-container grid gap-6 py-10 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold">Ruca Liquour Store</h3>
          <p className="mt-2 text-sm text-white/85">{siteContent.location}</p>
        </div>
        <div>
          <h3 className="text-lg font-bold">Payments</h3>
          <p className="mt-2 text-sm text-white/85">
            We accept bank cards in Kenya.
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs">
            <span className="rounded bg-[var(--ruca-red-600)] px-2 py-1">Visa</span>
            <span className="rounded bg-[var(--ruca-green-700)] px-2 py-1">
              Mastercard
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold">Important</h3>
          <p className="mt-2 text-sm text-white/85">
            18+ only. Please drink responsibly.
          </p>
          <Link className="mt-2 inline-block text-sm underline" href="/terms">
            Terms & Conditions
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/80">
        {siteContent.copyright}
      </div>
    </footer>
  );
}
