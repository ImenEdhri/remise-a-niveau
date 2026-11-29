export const ORDER_STATUSES = [
  "pending",
  "paid",
  "preparing",
  "ready",
  "cancelled",
] as const;
// Sans as const, TypeScript donne au tableau le type string[] : 
// n'importe quelle chaîne y est acceptée, et OrderStatus vaudrait simplement string. 
// Avec as const, le tableau devient en lecture seule et chaque valeur garde son type littéral exact. 
// TypeScript peut alors en tirer l'union "pending" | "paid" | .... 
// Résultat : la liste des statuts est écrite une seule fois, et le type se met à jour tout seul 
// si on ajoute un statut. Réécrivez votre commentaire avec vos mots.
export type OrderStatus = (typeof ORDER_STATUSES)[number];
// La déclaration const permet de créer une constante nommée accessible uniquement en lecture.

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  const rules: Record<OrderStatus, OrderStatus[]> = {
    pending: ["paid", "cancelled"],
    paid: ["preparing", "cancelled"],
    preparing: ["ready"],
    ready:[],
    cancelled:[]
  };
  return rules[from].includes(to)
}
