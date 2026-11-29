export const CATEGORIES = ["Boissons", "Viennoiseries", "Salé"] as const;
export type Category = (typeof CATEGORIES)[number];
export interface Product {
  readonly id: number;
  name: string;
  category: Category;
  price: number;
  stock?: number;
}

export function isAvailable(product: Product): boolean {
  return product.stock === undefined || product.stock > 0;
}
