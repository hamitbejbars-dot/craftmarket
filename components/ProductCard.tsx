import type { Product } from "@/data/products";
import Button from "./Button";

export const formatPrice = (n: number) => `${n.toLocaleString("en-US")} ₸`;

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToBasket: (id: number) => void;
  onOpen: (product: Product) => void;
}

export default function ProductCard({ product, isFavorite, onToggleFavorite, onAddToBasket, onOpen }: ProductCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-lg">
      <div className="relative">
        <button type="button" onClick={() => onOpen(product)} className="block w-full" aria-label={`View details: ${product.name}`}>
          <img src={product.image} alt={product.alt} className="aspect-square w-full object-cover" loading="lazy" />
        </button>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">{product.badge}</span>
        )}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow transition-colors hover:bg-white"
        >
          <span aria-hidden="true" className={isFavorite ? "text-accent" : "text-muted"}>{isFavorite ? "♥" : "♡"}</span>
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{product.category}</p>
        <h3 className="mt-1 text-lg font-bold">{product.name}</h3>
        <p className="text-sm text-muted">by {product.maker}</p>
        <p className="price mt-3 text-xl font-bold">{formatPrice(product.price)}</p>
        <div className="mt-auto flex gap-2 pt-4">
          <Button className="flex-1" onClick={() => onAddToBasket(product.id)}>Add to basket</Button>
          <Button variant="outline" onClick={() => onOpen(product)}>Details</Button>
        </div>
      </div>
    </article>
  );
}
