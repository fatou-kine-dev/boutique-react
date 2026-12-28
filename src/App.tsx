import { useState } from "react";
import { catalogue } from "./catalogue";
import { CatalogueView } from "./components/CatalogueView";
import { PanierView } from "./components/PanierView";
import { ajouterAuPanier } from "./panier";
import type { LignePanier, Produit } from "./types";

export default function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function handleAjouter(produit: Produit): void {
    setPanier((courant) => ajouterAuPanier(courant, produit));
  }

  function handleRetirer(idProduit: number): void {
    setPanier((courant) =>
      courant.filter((ligne) => ligne.produit.id !== idProduit)
    );
  }

  function handleVider(): void {
    setPanier([]);
  }

  return (
    <main>
      <h1>Mini-boutique</h1>
      <CatalogueView produits={catalogue} onAjouter={handleAjouter} />
      <PanierView
        lignes={panier}
        onRetirer={handleRetirer}
        onVider={handleVider}
      />
    </main>
  );
}