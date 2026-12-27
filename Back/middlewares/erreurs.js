export function routeInconnue(req, res) {
  res.status(404).json({ message: 'Route inconnue' });
}

export function gererErreurs(erreur, req, res, next) {
  console.error(erreur);
  res.status(500).json({ message: 'Une erreur est survenue' });
}