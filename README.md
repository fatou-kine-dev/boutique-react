# Boutique React (Atelier 2)

Application e-commerce réalisée avec **Vite**, **React** et **TypeScript** (`Entete`, `BarreFiltres`, `Catalogue`, `CarteProduit`, `Panier`).

## Commandes
- `npm install` : installer les dépendances
- `npm run dev` : lancer le serveur de développement
- `npm run build` : compiler l'application pour la production
- `npm run lint` : vérifier le code avec ESLint

## Comparaison Atelier 1 vs Atelier 2
1. **Gestion de l'état et du rendu** : `useState` pilote la recherche, la catégorie et le panier, avec mise à jour automatique sans manipulations répétitives du DOM.
2. **Découpage en composants** : séparation claire des responsabilités (`Entete`, `BarreFiltres`, `Catalogue`, `CarteProduit`, `Panier`) avec typage strict des props.
3. **Fiabilité et maintenance** : TypeScript et les fonctions dédiées (`catalogue.ts`, `panier.ts`, `outils.ts`) réduisent les régressions dès la compilation.