import SectionTitle from "./SectionTitle";
import { categories, products } from "@/data/products";

const blurbs: Record<string, string> = {
  Ceramics: "Mugs, vases and bowls",
  Textile: "Wool, linen and felt",
  Woodwork: "Oak, birch and walnut",
  Jewelry: "Silver and beads",
  Candles: "Soy wax and beeswax",
};

export default function CategoryTiles() {
  return (
    <section id="categories" aria-labelledby="cat-title" className="mx-auto max-w-6xl px-4 py-12">
      <div id="cat-title"><SectionTitle title="Shop by category" subtitle="Five crafts, one marketplace." /></div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((c) => {
          const first = products.find((p) => p.category === c)!;
          const count = products.filter((p) => p.category === c).length;
          return (
            <li key={c}>
              <a href="#catalogue" className="group block overflow-hidden rounded-2xl border border-line bg-surface no-underline transition-shadow hover:shadow-lg hover:no-underline">
                <img src={first.image} alt={first.alt} className="aspect-square w-full object-cover transition-transform group-hover:scale-105" />
                <div className="p-3">
                  <h3 className="text-base font-bold">{c}</h3>
                  <p className="text-sm text-muted">{blurbs[c]} · {count}</p>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
