import Image from "next/image";
import { bottleItems } from "@/data/siteContent";

export default function ShopPage() {
  return (
    <section className="section-spacing">
      <div className="ruca-container">
        <h1 className="page-title">Shop / Products</h1>
        <p className="mt-2 text-zinc-700">
          Placeholder catalog. Replace images and product names with your live stock.
        </p>
        <div className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bottleItems.map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-4"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-black/10">
                <Image
                  src={item.image}
                  alt={`${item.name} product`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex flex-1 flex-col">
                <h2 className="font-bold text-[var(--ruca-brown-900)]">{item.name}</h2>
                <p className="mt-1 text-sm text-zinc-700">{item.category}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
