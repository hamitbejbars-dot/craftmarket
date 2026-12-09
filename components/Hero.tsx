export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-gradient-to-b from-[#f1e6d6] to-bg">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-dark">Made by hand · Made locally</p>
          <h1 id="hero-title" className="text-4xl font-bold sm:text-5xl">
            Things with a story, from makers near you
          </h1>
          <p className="mt-4 max-w-lg text-lg text-muted">
            Browse ceramics, textile, woodwork, jewelry and candles created by independent craftspeople of Kazakhstan.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#catalogue" className="inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-white no-underline transition-colors hover:bg-accent-dark hover:no-underline">
              Explore the catalogue
            </a>
            <a href="#maker" className="inline-flex rounded-full border border-accent px-6 py-3 font-semibold text-accent-dark no-underline transition-colors hover:bg-accent hover:text-white hover:no-underline">
              Meet a maker
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[1, 4, 7, 12].map((id, i) => (
            <img
              key={id}
              src={`/products/${id}.svg`}
              alt={["Speckled stoneware mug", "Woven wool throw", "Oak cutting board", "Cedar soy candle"][i]}
              className={`aspect-square w-full rounded-2xl object-cover shadow-md ${i % 2 ? "translate-y-4" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
