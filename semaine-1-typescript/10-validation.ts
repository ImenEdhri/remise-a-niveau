import { Product } from "./02-produit.js";

export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  // 2. Vérifier l'existence et le type de id
  if (!("id" in value) || typeof value.id !== "number") {
    return false;
  }

  // 3. Vérifier name
  if (!("name" in value) || typeof value.name !== "string") {
    return false;
  }

  // 4. Vérifier category
  if (
    !("category" in value) ||
    typeof value.category !== "string" ||
    !["Boissons", "Viennoiseries", "Salé"].includes(value.category)
  ) {
    return false;
  }

  // 5. Vérifier price
  if (
    !("price" in value) ||
    typeof value.price !== "number" ||
    value.price < 0
  ) {
    return false;
  }

  // 6. Vérifier stock (facultatif)
  if (
    "stock" in value &&
    typeof value.stock !== "number"
  ) {
    return false;
  }

  return true
}

export function parseProducts(json: string): Product[] {
  try {
    const data: unknown = JSON.parse(json);
    if (!Array.isArray(data)) {
      return [];
    }

    return data.filter(isProduct);
  } catch (error) {
    return [];
  }
}
