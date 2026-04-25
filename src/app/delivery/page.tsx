import { siteContent } from "@/data/siteContent";

export default function DeliveryPage() {
  return (
    <section className="section-spacing">
      <div className="ruca-container">
        <h1 className="page-title">Delivery</h1>
        <div className="mt-4 rounded-2xl border border-black/10 bg-white p-6">
          <p className="text-zinc-700">
            We deliver around Tsavo Apartments and nearby areas. For quick dispatch,
            call or WhatsApp us with your name, location, and items.
          </p>
          <ul className="mt-4 list-disc pl-5 text-zinc-700">
            <li>Phone: {siteContent.phoneDisplay}</li>
            <li>WhatsApp: {siteContent.phoneDisplay}</li>
            <li>Location: {siteContent.location}</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            <a className="ruca-btn ruca-btn-primary" href={siteContent.phoneHref}>
              Call Delivery Team
            </a>
            <a
              className="ruca-btn ruca-btn-outline"
              href={siteContent.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Order
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
