import { formatPrice } from "./01-prix.js";
import { Product } from "./02-produit.js";

export type CartLine = { product: Product; qty: number };

export class ShoppingCart {
  #lines: CartLine[] = [];
  add(product: Product, qty = 1): void {
    if (!Number.isInteger(qty) || qty <= 0) {
      throw new RangeError("La quantité doit être un entier positif");
    }
    const existing = this.#lines.find((line) => line.product.id === product.id);
    if (existing) {
      // Cumuler les quantités
      existing.qty += qty;
    } else {
      // Ajouter une nouvelle ligne
      this.#lines.push({ product, qty });
    }
  }
  remove(productId: number): void {
    this.#lines = this.#lines.filter((line) => line.product.id !== productId);
  }
  get lines(): readonly CartLine[] {
    return this.#lines.map((cartLine) => ({
      product: { ...cartLine.product },
      qty: cartLine.qty,
    }));
  }
  get total(): number {
    const sum = this.#lines.reduce(
      (acc, cartLine) => acc + cartLine.qty * cartLine.product.price,
      0,
    );
    return Math.round((sum + Number.EPSILON) * 100) / 100;
  }
  get itemCount(): number {
    return this.#lines.reduce(
      (itemCount, cartLine) => itemCount + cartLine.qty,
      0,
    );
  }
}
