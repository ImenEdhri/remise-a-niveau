import { formatPrice } from "./01-prix.js";
import { CATEGORIES, Category, Product } from "./02-produit.js";
import { groupBy } from "./05-generiques.js";
import { countByCategory } from "./08-record-keyof.js";
import { describePayment, PaymentMethod } from "./09-paiement.js";
import { ShoppingCart } from "./13-panier.js";
import { retry } from "./14-retry.js";
const products: Product[] = [
  { id: 1, name: "Café", category: "Boissons", price: 2.5 },
  { id: 2, name: "Croissant", category: "Viennoiseries", price: 1.2 },
  { id: 3, name: "Jus d'orange", category: "Boissons", price: 3.0 },
  { id: 4, name: "Pain au chocolat", category: "Viennoiseries", price: 1.4 },
  { id: 5, name: "Sandwich", category: "Salé", price: 5.5 },
];

function displayCatalog() {
  const groupedProducts = groupBy(products, "category");
  const countByCategoryResult: Record<Category, number> =
    countByCategory(products);
  for (const category of CATEGORIES) {
    const localProducts=groupedProducts[category]
    console.log(
      `\n--- ${category} --- ${countByCategoryResult[category]} product by category`,
    );
    localProducts.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - ${formatPrice(product.price)}`);
    });
  }
}

function choosePayment(): PaymentMethod {
  const methods: PaymentMethod[] = [
    { kind: "card", last4: "1234" },
    { kind: "cash", amountGiven: 10 },
    { kind: "loyalty", points: 120 },
  ];

  const index = Math.floor(Math.random() * methods.length);

  return methods[index];
}

async function processPayment(
  total: number,
  payment: PaymentMethod,
): Promise<string> {
  console.log("Traitement du paiement...");

  // Simulation d'une erreur réseau temporaire
  if (Math.random() < 0.4) {
    throw new Error("Erreur réseau temporaire");
  }

  console.log("Paiement accepté :", formatPrice(total));

  return "Transaction réussie";
}

export async function Kiosk() {
  displayCatalog();
  const cart = new ShoppingCart();
  cart.add(products[0], 1);
  cart.add(products[1], 2);
  cart.add(products[2], 1);
  const payment = choosePayment();

  console.log("Moyen choisi :", describePayment(payment));

  try {
    const result = await retry(
      () => processPayment(cart.total, payment),
      3,
      1000,
    );
    console.log(result);
    console.log("\n===== TICKET DE CAISSE =====");

    console.log("------ BORNE ------");

    for (const line of cart.lines) {
      console.log(
        `${line.product.name} x ${line.qty} : ${formatPrice(
          line.product.price * line.qty,
        )}`,
      );
    }

    console.log("-------------------");
    console.log("TOTAL :", formatPrice(cart.total));
    console.log("PAIEMENT :", describePayment(payment));
    console.log("STATUT : PAYÉ");
    console.log("-------------------");
    console.log("Merci pour votre achat !");
  } catch (error) {
    console.log(
      "Paiement échoué :",
      error instanceof Error ? error.message : String(error),
    );
  }
}
Kiosk()