export default function OffersPage() {
  return (
    <section className="section-spacing">
      <div className="ruca-container">
        <h1 className="page-title">Special Offers</h1>
        <p className="mt-3 text-zinc-700">
          Highlight discounted bundles, weekend combos, and limited-time bottle deals
          here.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {["Weekend Combo", "Party Pack", "Wine Night Deal"].map((offer) => (
            <article
              key={offer}
              className="rounded-2xl border border-black/10 bg-white p-5"
            >
              <p className="text-xs font-bold uppercase text-[var(--ruca-red-600)]">Offer</p>
              <h2 className="mt-2 font-bold text-[var(--ruca-brown-900)]">{offer}</h2>
              <p className="mt-2 text-sm text-zinc-700">
                Add actual products, prices, and expiry dates for this promotion.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
