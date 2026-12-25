import type { Produit } from "./types.ts";

export const catalogue: Produit[] = [
  {
    id: 1,
    nom: "Boubou brodé",
    prix: 25000,
    categorie: "vetements",
    stock: 4,
  },
  {
    id: 2,
    nom: "Chemise en wax",
    prix: 18000,
    categorie: "vetements",
    stock: 8,
  },
  {
    id: 3,
    nom: "Sandales en cuir",
    prix: 12000,
    categorie: "chaussures",
    stock: 6,
  },
  {
    id: 4,
    nom: "Babouches",
    prix: 15000,
    categorie: "chaussures",
    stock: 0,
  },
  {
    id: 5,
    nom: "Sac en wax",
    prix: 22000,
    categorie: "accessoires",
    stock: 5,
  },
  {
    id: 6,
    nom: "Lampe artisanale",
    prix: 35000,
    categorie: "maison",
    stock: 3,
  },
];
