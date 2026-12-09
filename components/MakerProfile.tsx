import SectionTitle from "./SectionTitle";

export default function MakerProfile() {
  return (
    <section id="maker" aria-labelledby="maker-title" className="mx-auto max-w-6xl px-4 py-12">
      <div id="maker-title"><SectionTitle title="Maker of the month" /></div>
      <article className="grid items-center gap-8 rounded-3xl border border-line bg-surface p-6 md:grid-cols-[1fr_1.4fr] md:p-8">
        <img src="/products/2.svg" alt="Terracotta vase made by Aigerim Studio" className="aspect-square w-full rounded-2xl object-cover" />
        <div>
          <h3 className="text-2xl font-bold">Aigerim Studio</h3>
          <p className="text-sm font-semibold uppercase tracking-wide text-accent-dark">Ceramics · Petropavlovsk</p>
          <blockquote className="mt-4 border-l-4 border-accent pl-4 italic text-muted">
            “I started on a small wheel in my kitchen. Every cup I make is meant to be used every day.”
          </blockquote>
          <p className="mt-4">
            Aigerim has been working with clay for six years. Her studio fires small batches, so no two pieces are exactly the same.
          </p>
          <a href="#catalogue" className="mt-4 inline-block font-semibold text-accent-dark">See all her products →</a>
        </div>
      </article>
    </section>
  );
}
