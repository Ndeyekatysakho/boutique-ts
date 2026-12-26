import "./style.css";
import { catalogue } from "./catalogue.ts";
import {
  formatPrix,
  etatStock,
  trierProduits,
  estTri,
  panierVersTexte,
  texteVersPanier,
} from "./outils.ts";
import {
  ajouterAuPanier,
  retirerDuPanier,
  nombreArticles,
  quantiteDans,
  changerQuantite,
  resumeCommande,
  codeValide,
} from "./panier.ts";
import type { Produit, LignePanier, Tri } from "./types.ts";

function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);
  if (!element) {
    throw new Error(`Élément ${selecteur} introuvable : vérifiez index.html`);
  }
  return element;
}

const zoneCatalogue = trouver<HTMLDivElement>("#catalogue");
const listePanier = trouver<HTMLUListElement>("#lignes-panier");
const zoneTotal = trouver<HTMLElement>("#total");
const compteur = trouver<HTMLSpanElement>("#compteur");
const champRecherche = trouver<HTMLInputElement>("#recherche");
const filtreCategorie = trouver<HTMLSelectElement>("#filtre-categorie");
const choixTri = trouver<HTMLSelectElement>("#tri");
const messagePanierVide = trouver<HTMLParagraphElement>("#panier-vide");
const boutonVider = trouver<HTMLButtonElement>("#vider-panier");
const formPromo = trouver<HTMLFormElement>("#form-promo");
const champCode = trouver<HTMLInputElement>("#code-promo");
const messagePromo = trouver<HTMLParagraphElement>("#message-promo");
const zoneSousTotal = trouver<HTMLSpanElement>("#sous-total");
const zoneRemise = trouver<HTMLSpanElement>("#remise");
const zoneLivraison = trouver<HTMLSpanElement>("#livraison");

const CLE_PANIER = "boutique-panier";

let panier: LignePanier[] = texteVersPanier(localStorage.getItem(CLE_PANIER), catalogue);
let tri: Tri = "aucun";
let codePromo = "";

function creerBouton(texte: string, action: () => void): HTMLButtonElement {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.addEventListener("click", action);
  return bouton;
}

function creerCarte(produit: Produit): HTMLElement {
  const article = document.createElement("article");
  article.className = "carte";

  const titre = document.createElement("h3");
  titre.textContent = produit.nom;

  const prix = document.createElement("p");
  prix.className = "prix";
  prix.textContent = formatPrix(produit.prix);

  const etat = etatStock(produit.stock, quantiteDans(panier, produit.id));

  const ligneStock = document.createElement("p");
  ligneStock.className = "stock";
  ligneStock.textContent = etat.texte;

  const bouton = creerBouton(etat.bouton, () => {
    panier = ajouterAuPanier(panier, produit);
    afficherPanier();
  });
  bouton.disabled = etat.desactive;

  article.append(titre, prix, ligneStock, bouton);
  return article;
}

function produitsAffiches(): Produit[] {
  const categorie = filtreCategorie.value;
  const texte = champRecherche.value.trim().toLowerCase();

  const filtres = catalogue.filter(
    (produit) =>
      (categorie === "toutes" || produit.categorie === categorie) &&
      produit.nom.toLowerCase().includes(texte)
  );

  return trierProduits(filtres, tri);
}

function afficherCatalogue(): void {
  const produits = produitsAffiches();

  if (produits.length === 0) {
    const message = document.createElement("p");
    message.textContent = "Aucun produit ne correspond à votre recherche.";
    zoneCatalogue.replaceChildren(message);
    return;
  }

  zoneCatalogue.replaceChildren(...produits.map(creerCarte));
}

function creerLignePanier(ligne: LignePanier): HTMLLIElement {
  const li = document.createElement("li");
  const id = ligne.produit.id;

  const moins = creerBouton("-", () => {
    panier = changerQuantite(panier, id, -1);
    afficherPanier();
  });

  const quantite = document.createElement("span");
  quantite.textContent = ` ${ligne.quantite} `;

  const plus = creerBouton("+", () => {
    panier = changerQuantite(panier, id, 1);
    afficherPanier();
  });
  plus.disabled = ligne.quantite >= ligne.produit.stock;

  const details = document.createElement("span");
  const prixLigne = formatPrix(ligne.produit.prix * ligne.quantite);
  details.textContent = ` ${ligne.produit.nom} : ${prixLigne} `;

  const retirer = creerBouton("Retirer", () => {
    panier = retirerDuPanier(panier, id);
    afficherPanier();
  });

  li.append(moins, quantite, plus, details, retirer);
  return li;
}

function afficherResume(): void {
  const resume = resumeCommande(panier, codePromo);

  zoneSousTotal.textContent = formatPrix(resume.sousTotal);
  zoneRemise.textContent = formatPrix(resume.remise);
  zoneLivraison.textContent =
    resume.livraison === 0 ? "Offerte" : formatPrix(resume.livraison);
  zoneTotal.textContent = formatPrix(resume.total);
}

function afficherPanier(): void {
  localStorage.setItem(CLE_PANIER, panierVersTexte(panier));

  const estVide = panier.length === 0;
  messagePanierVide.hidden = !estVide;
  boutonVider.disabled = estVide;

  listePanier.replaceChildren(...panier.map(creerLignePanier));
  compteur.textContent = String(nombreArticles(panier));
  afficherResume();

  // le stock affiché sur les cartes dépend du panier
  afficherCatalogue();
}

champRecherche.addEventListener("input", afficherCatalogue);
filtreCategorie.addEventListener("change", afficherCatalogue);

choixTri.addEventListener("change", () => {
  if (estTri(choixTri.value)) {
    tri = choixTri.value;
    afficherCatalogue();
  }
});

formPromo.addEventListener("submit", (event) => {
  event.preventDefault();
  codePromo = champCode.value;
  messagePromo.textContent = codeValide(codePromo)
    ? "Code TERANGA10 appliqué : 10 % de remise."
    : "Code inconnu.";
  afficherPanier();
});

boutonVider.addEventListener("click", () => {
  if (confirm("Voulez-vous vraiment vider le panier ?")) {
    panier = [];
    afficherPanier();
  }
});

afficherPanier();