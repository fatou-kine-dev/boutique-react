import type { Produit } from "../types";

type CatalogueViewProps = {
  produits: Produit[];
  onAjouter: (produit: Produit) => void;
};

export function CatalogueView({ produits, onAjouter }: CatalogueViewProps) {
  return (
    <section>
      <h2>Catalogue</h2>
      <ul>
        {produits.map((produit) => (
          <li key={produit.id}>
            <strong>{produit.nom}</strong> — {produit.prix} FCFA (stock : {produit.stock})
            <button
              type="button"
              disabled={produit.stock <= 0}
              onClick={() => onAjouter(produit)}
            >
              Ajouter
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}