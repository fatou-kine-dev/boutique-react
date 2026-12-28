import type { LignePanier } from "../types";

type PanierViewProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
  onVider: () => void;
};

export function PanierView({ lignes, onRetirer, onVider }: PanierViewProps) {
  const totalArticles = lignes.reduce((somme, ligne) => somme + ligne.quantite, 0);
  const sousTotal = lignes.reduce(
    (somme, ligne) => somme + ligne.produit.prix * ligne.quantite,
    0
  );

  return (
    <section>
      <h2>Panier ({totalArticles})</h2>

      {lignes.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <>
          <ul>
            {lignes.map((ligne) => (
              <li key={ligne.produit.id}>
                <strong>{ligne.produit.nom}</strong> — {ligne.quantite} × {ligne.produit.prix} FCFA
                <button type="button" onClick={() => onRetirer(ligne.produit.id)}>
                  Retirer
                </button>
              </li>
            ))}
          </ul>

          <p>Sous-total : {sousTotal} FCFA</p>
          <button type="button" onClick={onVider}>
            Vider le panier
          </button>
        </>
      )}
    </section>
  );
}