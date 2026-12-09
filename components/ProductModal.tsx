"use client";

import { useEffect, useRef } from "react";
import type { Product } from "@/data/products";
import Button from "./Button";
import { formatPrice } from "./ProductCard";

interface ProductModalProps {
  product: Product;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onAddToBasket: (id: number) => void;
}

export default function ProductModal({ product, isFavorite, onClose, onToggleFavorite, onAddToBasket }: ProductModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-surface sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid sm:grid-cols-2">
          <img src={product.image} alt={product.alt} className="aspect-square w-full object-cover sm:h-full" />
          <div className="flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">{product.category}</p>
                <h2 id="modal-title" className="text-2xl font-bold">{product.name}</h2>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="rounded-full border border-line px-3 py-1 text-lg hover:bg-bg">×</button>
            </div>
            <p className="mt-2 text-2xl font-bold text-accent-dark">{formatPrice(product.price)}</p>
            <p className="mt-4">{product.description}</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <dt className="font-semibold">Maker</dt><dd className="text-muted">{product.maker}</dd>
              <dt className="font-semibold">Materials</dt><dd className="text-muted">{product.materials}</dd>
            </dl>
            <div className="mt-auto flex flex-wrap gap-2 pt-6">
              <Button onClick={() => onAddToBasket(product.id)}>Add to basket</Button>
              <Button variant="outline" onClick={() => onToggleFavorite(product.id)} aria-pressed={isFavorite}>
                {isFavorite ? "♥ In favorites" : "♡ Add to favorites"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
