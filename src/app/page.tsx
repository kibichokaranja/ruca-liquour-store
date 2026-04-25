import Image from "next/image";
import Link from "next/link";
import { SubscribeSection } from "@/components/home/SubscribeSection";
import { bottleItems, heroImages, siteContent } from "@/data/siteContent";

export default function Home() {
  return (
    <div>
      <section className="pt-8 pb-12 md:pt-10 md:pb-14">
        <div className="ruca-container grid items-start gap-8 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-wide text-[var(--ruca-red-600)]">
              Fast delivery in your area
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-[var(--ruca-brown-900)] md:text-5xl">
              Ruca Liquour Store
            </h1>
            <p className="mt-4 text-zinc-700">
              Premium bottles, fast service, and instant support from our AI
              receptionist. Call or WhatsApp {siteContent.phoneDisplay} for delivery.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="ruca-btn ruca-btn-primary" href={siteContent.phoneHref}>
                Call for Delivery
              </a>
              <a
                className="ruca-btn ruca-btn-outline"
                href={siteContent.whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Now
              </a>
            </div>
            <p className="mt-4 text-sm text-zinc-700">{siteContent.location}</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-700">
              We deliver with care, speed, and discreet service for customers who value
              consistency. Our team is committed to premium customer support from order
              to doorstep.
            </p>
            <p className="mt-2 max-w-xl text-sm leading-7 text-zinc-700">
              Every order is handled with quality checks and secure payment confidence,
              including card acceptance across Kenya.
            </p>
          </div>
          <Image
            src={heroImages.community}
            alt="Placeholder photo of Black customers"
            width={720}
            height={540}
            className="h-auto w-full rounded-2xl border border-black/10 bg-white"
            priority
          />
        </div>
      </section>

      <section className="section-spacing">
        <div className="ruca-container">
          <h2 className="page-title">Why Choose Ruca Liquour Store</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Reliable Delivery",
                body: "Same-day delivery support around Tsavo Apartments and nearby areas with quick response via call or WhatsApp.",
              },
              {
                title: "Premium Product Selection",
                body: "From classic wines to party-ready spirits, we curate options for quality, taste, and different budgets.",
              },
              {
                title: "Trusted Customer Care",
                body: "Our reception and AI support help customers place orders fast and receive guidance without delays.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-black/10 bg-white p-5">
                <h3 className="text-xl font-bold text-[var(--ruca-brown-900)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="ruca-container">
          <h2 className="page-title">Featured Bottles</h2>
          <div className="mt-6 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bottleItems.map((item) => (
              <article
                key={item.name}
                className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-black/10">
                  <Image
                    src={item.image}
                    alt={`${item.name} placeholder bottle`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-1 flex-col">
                  <p className="text-xs font-bold uppercase text-[var(--ruca-red-600)]">
                    {item.tag}
                  </p>
                  <h3 className="mt-1 font-bold text-[var(--ruca-brown-900)]">{item.name}</h3>
                  <p className="mt-1 text-sm text-zinc-700">{item.category}</p>
                </div>
              </article>
            ))}
          </div>
          <Link className="ruca-btn ruca-btn-primary mt-6" href="/shop">
            Explore Full Shop
          </Link>
        </div>
      </section>

      <section className="section-spacing">
        <div className="ruca-container">
          <h2 className="page-title">How Delivery Works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                step: "Step 1",
                title: "Share Your Order",
                body: "Call, WhatsApp, or use the AI assistant with your preferred drinks and delivery area.",
              },
              {
                step: "Step 2",
                title: "Confirm and Pay",
                body: "We confirm availability quickly and support secure card payments for your convenience.",
              },
              {
                step: "Step 3",
                title: "Receive Fast Delivery",
                body: "Our team dispatches your order promptly with careful packaging and service updates.",
              },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-black/10 bg-white p-5">
                <p className="text-xs font-bold uppercase text-[var(--ruca-red-600)]">{item.step}</p>
                <h3 className="mt-2 text-xl font-bold text-[var(--ruca-brown-900)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-700">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing bg-white">
        <div className="ruca-container">
          <h2 className="page-title">Customer Highlights</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-black/10 p-6">
              <p className="text-sm leading-7 text-zinc-700">
                &quot;Ruca Liquour Store is dependable every weekend. Quick delivery,
                clear communication, and quality bottles every time.&quot;
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[var(--ruca-red-600)]">
                Local Customer Feedback
              </p>
            </article>
            <article className="rounded-2xl border border-black/10 p-6">
              <p className="text-sm leading-7 text-zinc-700">
                &quot;I like how easy it is to order on WhatsApp and pay by card.
                Service is smooth and professional.&quot;
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[var(--ruca-red-600)]">
                Repeat Buyer Experience
              </p>
            </article>
          </div>
        </div>
      </section>

      <SubscribeSection />

      <section className="section-spacing">
        <div className="ruca-container rounded-2xl bg-[var(--ruca-green-700)] p-6 text-white">
          <h2 className="text-2xl font-bold">Accepted Card Payments in Kenya</h2>
          <p className="mt-2 text-white/90">
            Pay securely with bank cards. We currently accept Visa and Mastercard.
          </p>
          <div className="mt-3 flex gap-2 text-sm">
            <span className="rounded bg-[var(--ruca-red-600)] px-3 py-1">Visa</span>
            <span className="rounded bg-[var(--ruca-brown-700)] px-3 py-1">
              Mastercard
            </span>
          </div>
          <div className="mt-5">
            <a
              href={siteContent.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="ruca-btn bg-white text-[var(--ruca-green-700)] hover:bg-[var(--ruca-cream-100)]"
            >
              Message for Fast Delivery
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
