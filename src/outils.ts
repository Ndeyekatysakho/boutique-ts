import type { Produit, Tri } from "./types.ts";

const formateur = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
});

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

export type EtatStock = {
  texte: string;
  bouton: string;
  desactive: boolean;
};

export function etatStock(stock: number, dansPanier: number): EtatStock {
  const reste = stock - dansPanier;

  if (stock === 0) {
    return { texte: "Rupture de stock", bouton: "Épuisé", desactive: true };
  }

  if (reste <= 0) {
    return {
      texte: "Tout le stock est dans votre panier",
      bouton: "Stock atteint",
      desactive: true,
    };
  }

  const texte = reste <= 3 ? `Plus que ${reste} disponible(s)` : `En stock : ${reste}`;

  return { texte, bouton: "Ajouter au panier", desactive: false };
}

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "aucun":
      return produits;
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }
}

export function estTri(valeur: string): valeur is Tri {
  return ["aucun", "prix-croissant", "prix-decroissant", "nom"].includes(valeur);
}