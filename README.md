# Mini-boutique TypeScript (`boutique-ts`)

Application web de e-commerce développée en TypeScript pur avec Vite dans le cadre du cours **Développement front React avec TypeScript** (ISI).

## Lancer le projet en local

1. Installer les dépendances :
   ```bash
   npm install
   ```
2. Démarrer le serveur de développement :
   ```bash
   npm run dev
   ```
3. Compiler et vérifier les types TypeScript :
   ```bash
   npm run build
   ```

## Fonctionnalités (Partie 1)

- Affichage dynamique du catalogue des produits avec prix formatés en francs CFA (`F CFA`).
- Gestion des articles épuisés (`stock === 0`).
- Recherche en temps réel par nom de produit et filtrage par catégorie.
- Panier interactif : ajout d'articles, suppression d'une ligne, compteur d'articles et calcul automatique du total.