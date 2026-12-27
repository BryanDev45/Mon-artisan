export function validerId(req, res, next) {
  if (!/^[1-9]\d{0,8}$/.test(req.params.id)) {
    return res.status(400).json({ message: 'Identifiant invalide' });
  }
  next();
}