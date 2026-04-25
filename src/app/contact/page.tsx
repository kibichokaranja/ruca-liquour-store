import { siteContent } from "@/data/siteContent";

export default function ContactPage() {
  return (
    <section className="section-spacing">
      <div className="ruca-container grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-black/10 bg-white p-6">
          <h1 className="page-title">Contact</h1>
          <p className="mt-3 text-zinc-700">
            For customer support and deliveries, call or WhatsApp us directly.
          </p>
          <p className="mt-2 text-zinc-700">Phone: {siteContent.phoneDisplay}</p>
          <p className="mt-2 text-zinc-700">{siteContent.location}</p>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white p-6">
          <h2 className="text-2xl font-bold text-[var(--ruca-brown-900)]">Map Note</h2>
          <p className="mt-3 text-zinc-700">
            Add your Google Maps embed here to show exact navigation for customers.
          </p>
          <div className="mt-4 rounded-xl border border-dashed border-black/30 p-6 text-center text-sm text-zinc-600">
            Map placeholder
          </div>
        </div>
      </div>
    </section>
  );
}
