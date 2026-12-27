const API_URL = import.meta.env.VITE_API_URL;

export async function getJSON(chemin, options) {
  const reponse = await fetch(`${API_URL}${chemin}`, options);

  if (!reponse.ok) {
    const erreur = new Error(`Erreur ${reponse.status}`);
    erreur.status = reponse.status;
    throw erreur;
  }

  return reponse.json();
}