import { siteContent } from "@/data/siteContent";

export function FloatingContactBar() {
  return (
    <div className="fixed bottom-3 left-3 z-40 w-[min(700px,92vw)] rounded-2xl border border-black/10 bg-white/95 p-2 shadow-lg backdrop-blur md:bottom-4 md:left-6">
      <div className="flex flex-wrap items-center justify-start gap-2 md:gap-3">
        <a className="ruca-btn ruca-btn-primary text-sm md:text-base" href={siteContent.phoneHref}>
          Call {siteContent.phoneDisplay}
        </a>
        <a
          className="ruca-btn bg-[var(--ruca-green-500)] text-sm text-white hover:bg-[var(--ruca-green-700)] md:text-base"
          href={siteContent.whatsappHref}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp Delivery
        </a>
      </div>
    </div>
  );
}
