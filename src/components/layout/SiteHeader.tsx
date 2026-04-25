"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/delivery", label: "Delivery" },
  { href: "/offers", label: "Offers" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[var(--ruca-white)]/95 backdrop-blur">
      <div className="ruca-container flex flex-wrap items-center justify-between gap-4 py-3">
        <Link href="/" className="font-extrabold text-[var(--ruca-brown-900)]">
          Ruca Liquour Store
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 ${
                  active
                    ? "bg-[var(--ruca-brown-700)] text-white"
                    : "text-[var(--ruca-brown-900)] hover:bg-[var(--ruca-cream-100)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
