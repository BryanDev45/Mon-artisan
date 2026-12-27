import { useEffect, useState } from 'react';
import { getJSON } from '../utils/api.js';

export default function useApi(chemin, delai = 0) {
  const [reponse, setReponse] = useState({ chemin: null, donnees: null, erreur: null });

  useEffect(() => {
    const controleur = new AbortController();

    const minuteur = setTimeout(async () => {
      try {
        const donnees = await getJSON(chemin, { signal: controleur.signal });
        setReponse({ chemin, donnees, erreur: null });
      } catch (erreur) {
        if (erreur.name !== 'AbortError') {
          setReponse({ chemin, donnees: null, erreur });
        }
      }
    }, delai);

    return () => {
      clearTimeout(minuteur);
      controleur.abort();
    };
  }, [chemin, delai]);

  const chargement = reponse.chemin !== chemin;

  return {
    donnees: reponse.donnees,
    erreur: chargement ? null : reponse.erreur,
    chargement,
  };
}