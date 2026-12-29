import { useState } from "react";
import { catalogue } from "./catalogue";
import { BarreFiltres } from "./components/BarreFiltres";
import { Catalogue } from "./components/Catalogue";
import { Entete } from "./components/Entete";
import { Panier } from "./components/Panier";
import { ajouterAuPanier, nombreArticles, retirerDuPanier } from "./panier";
import type { LignePanier, Produit } from "./types";

export default function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState<string>("");
  const [categorie, setCategorie] = useState<string>("toutes");

  function handleAjouter(produit: Produit): void {
    setPanier((courant) => ajouterAuPanier(courant, produit));
  }

  function handleRetirer(idProduit: number): void {
    setPanier((courant) => retirerDuPanier(courant, idProduit));
  }

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = catalogue.filter((produit) => {
    const bonneCategorie =
      categorie === "toutes" || produit.categorie === categorie;
    const bonNom = produit.nom.toLowerCase().includes(texte);
    return bonneCategorie && bonNom;
  });

  return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <BarreFiltres
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />
          <Catalogue produits={produitsAffiches} onAjouter={handleAjouter} />
        </section>
        <Panier lignes={panier} onRetirer={handleRetirer} />
      </main>
    </>
  );
}