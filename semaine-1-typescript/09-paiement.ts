import { formatPrice } from "./01-prix.js";

export type PaymentMethod =
  | { kind: "card"; last4: string }
  | { kind: "cash"; amountGiven: number }
  | { kind: "loyalty"; points: number };

export function describePayment(payment: PaymentMethod): string {
  switch (payment.kind) {
    case "card":
      return `Carte **** ${payment.last4}`;
    case "cash":
      return `Espèces : ${formatPrice(payment.amountGiven)}`;
    case "loyalty":
      return `Fidélité : ${payment.points} points`;
    default:
      const impossible: never = payment;
      return impossible;
  }
}
