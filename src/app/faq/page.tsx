import { faqs } from "@/data/siteContent";

export default function FaqPage() {
  return (
    <section className="section-spacing">
      <div className="ruca-container">
        <h1 className="page-title">Frequently Asked Questions</h1>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <article key={faq.question} className="rounded-2xl border border-black/10 bg-white p-5">
              <h2 className="font-bold text-[var(--ruca-brown-900)]">{faq.question}</h2>
              <p className="mt-2 text-sm text-zinc-700">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
