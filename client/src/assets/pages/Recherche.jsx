import { Link, useSearchParams } from 'react-router';
import useApi from '../hooks/useApi.js';
import Card_Result from '../components/Card_Result.jsx';
import "../styles/recherche.scss";

export default function Recherche() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const categorie = searchParams.get('categorie') ?? '';

  const parametres = new URLSearchParams({ q, categorie });
  const { donnees, erreur, chargement } = useApi(`/api/artisans?${parametres}`, 300);
  const resultats = donnees ?? [];

  function modifierRecherche(event) {
    const valeur = event.target.value;

    setSearchParams((params) => {
      if (valeur) params.set('q', valeur);
      else params.delete('q');
      return params;
    }, { replace: true });
  }

  return (
    <>
      <form className="search-container" role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          id="searchInput"
          value={q}
          onChange={modifierRecherche}
          placeholder="Rechercher un artisan..."
          aria-label="Rechercher un artisan"
        />
        <img src="/images/search-blue.svg" alt="" />
      </form>

      <div className="text-center mt-4">
        <p role="status" className="m-0">
          {chargement ? 'Recherche…' : !erreur && (
            <>
              {resultats.length} résultat{resultats.length > 1 ? 's' : ''}
              {categorie && ` dans la catégorie ${categorie}`}
            </>
          )}
        </p>
        {(q || categorie) && <Link to="/recherche">Voir tous les artisans</Link>}
      </div>

      {erreur ? (
        <p role="alert" className="text-center my-5 mx-0">La recherche est indisponible pour le moment.</p>
      ) : !chargement && resultats.length === 0 ? (
        <p className="text-center my-5 mx-0">Aucun artisan ne correspond à votre recherche.</p>
      ) : (
        <div className="Artisan row g-4">
          {resultats.map((a) => (
            <div className="col-12" key={a.id_artisan}>
              <Card_Result
                id={a.id_artisan}
                artisan={a.nom}
                note={a.note}
                spécialité={a.spécialité}
                adresse={a.ville}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}