"use client";

import { useMemo, useState } from "react";
import { categories, products, type Category, type Product } from "@/data/products";
import SectionTitle from "./SectionTitle";
import ProductCard, { formatPrice } from "./ProductCard";
import ProductModal from "./ProductModal";
import Button from "./Button";

type SortKey = "default" | "price-asc" | "price-desc";

export default function Marketplace() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<SortKey>("default");
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [basket, setBasket] = useState<Record<number, number>>({});
  const [selected, setSelected] = useState<Product | null>(null);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!onlyFavorites || favoriteIds.includes(p.id)) &&
        (q === "" || p.name.toLowerCase().includes(q) || p.maker.toLowerCase().includes(q)),
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [query, category, sort, onlyFavorites, favoriteIds]);

  const toggleFavorite = (id: number) =>
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const addToBasket = (id: number) => setBasket((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  const removeFromBasket = (id: number) =>
    setBasket((prev) => {
      const { [id]: _removed, ...rest } = prev;
      return rest;
    });

  const basketItems = products.filter((p) => basket[p.id]);
  const basketCount = Object.values(basket).reduce((a, b) => a + b, 0);
  const basketTotal = basketItems.reduce((sum, p) => sum + p.price * basket[p.id], 0);
  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id));

  const reset = () => {
    setQuery("");
    setCategory("All");
    setSort("default");
    setOnlyFavorites(false);
  };

  return (
    <section id="catalogue" aria-labelledby="catalogue-title" className="bg-[#f3ece1] py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div id="catalogue-title"><SectionTitle title="Catalogue" subtitle="Search, filter and sort handmade products. Everything here is a demonstration, no real payment." /></div>

        {/* Toolbar: Flexbox for one-dimensional groups */}
        <form role="search" onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label htmlFor="search" className="mb-1 block text-sm font-semibold">Search by product or maker</label>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. mug, oak, Taiga"
              className="w-full rounded-lg border border-line bg-white px-3 py-2 focus-visible:border-accent"
            />
          </div>
          <div>
            <label htmlFor="sort" className="mb-1 block text-sm font-semibold">Sort by price</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="w-full rounded-lg border border-line bg-white px-3 py-2 lg:w-52">
              <option value="default">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
          <label className="flex items-center gap-2 py-2 text-sm font-semibold">
            <input type="checkbox" checked={onlyFavorites} onChange={(e) => setOnlyFavorites(e.target.checked)} className="h-4 w-4 accent-[#b5532a]" />
            Only favorites
          </label>
        </form>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                category === c ? "border-accent bg-accent text-white" : "border-line bg-surface hover:border-accent"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm" aria-live="polite">
          <span>Showing <strong>{visible.length}</strong> of {products.length} products</span>
          <span>♥ Favorites: <strong>{favoriteIds.length}</strong></span>
          <span>Basket: <strong>{basketCount}</strong></span>
        </div>

        {/* Grid for two-dimensional card collection */}
        {visible.length > 0 ? (
          <div className="product-grid mt-6 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} isFavorite={favoriteIds.includes(p.id)} onToggleFavorite={toggleFavorite} onAddToBasket={addToBasket} onOpen={setSelected} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-accent bg-surface p-8 text-center">
            <h3 className="text-xl font-bold">{onlyFavorites && favoriteIds.length === 0 ? "No favorites yet" : "Nothing found"}</h3>
            <p className="mt-2 text-muted">
              {onlyFavorites && favoriteIds.length === 0 ? "Tap the heart on a product to save it here." : "Try another word or a different category."}
            </p>
            <Button className="mt-4" onClick={reset}>Reset filters</Button>
          </div>
        )}

        {/* Favorites + basket */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <section aria-labelledby="fav-title" className="rounded-2xl border border-line bg-surface p-5">
            <h3 id="fav-title" className="text-xl font-bold">Favorites ({favoriteProducts.length})</h3>
            {favoriteProducts.length === 0 ? (
              <p className="mt-2 text-muted">Your favorites list is empty.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {favoriteProducts.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 py-2">
                    <img src={p.image} alt={p.alt} className="h-12 w-12 rounded-lg object-cover" />
                    <span className="flex-1 text-sm font-semibold">{p.name}</span>
                    <button type="button" onClick={() => toggleFavorite(p.id)} className="rounded px-2 py-1 text-sm text-accent-dark hover:underline">Remove</button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="basket-title" className="rounded-2xl border border-line bg-surface p-5">
            <h3 id="basket-title" className="text-xl font-bold">Demonstration basket ({basketCount})</h3>
            {basketItems.length === 0 ? (
              <p className="mt-2 text-muted">Your basket is empty.</p>
            ) : (
              <>
                <ul className="mt-3 divide-y divide-line">
                  {basketItems.map((p) => (
                    <li key={p.id} className="flex items-center gap-3 py-2">
                      <span className="flex-1 text-sm"><strong>{p.name}</strong> × {basket[p.id]}</span>
                      <span className="text-sm font-semibold">{formatPrice(p.price * basket[p.id])}</span>
                      <button type="button" onClick={() => removeFromBasket(p.id)} aria-label={`Remove ${p.name} from basket`} className="rounded px-2 py-1 text-sm text-accent-dark hover:underline">×</button>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex justify-between text-lg font-bold"><span>Total</span><span>{formatPrice(basketTotal)}</span></p>
                <p className="mt-1 text-xs text-muted">Demonstration only — no payment is processed.</p>
              </>
            )}
          </section>
        </div>
      </div>

      {selected && (
        <ProductModal
          product={selected}
          isFavorite={favoriteIds.includes(selected.id)}
          onClose={() => setSelected(null)}
          onToggleFavorite={toggleFavorite}
          onAddToBasket={addToBasket}
        />
      )}
    </section>
  );
}
