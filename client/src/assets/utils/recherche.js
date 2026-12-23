export function normaliser(texte) {
  return texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

export function filtrerArtisans(artisans, { q = '', categorie = '' }) {
  const mots = normaliser(q).split(/\s+/).filter(Boolean);

  return artisans.filter((a) => {
    if (categorie && a.catégorie !== categorie) return false;

    const contenu = normaliser(`${a.nom} ${a.spécialité} ${a.ville} ${a.catégorie}`);
    return mots.every((mot) => contenu.includes(mot));
  });
}