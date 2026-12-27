import { Op } from 'sequelize';
import { Artisan } from '../models/Artisan.js';

const COLONNES_RECHERCHE = ['nom', 'spécialité', 'ville', 'catégorie'];

function lireTexte(valeur) {
  return typeof valeur === 'string' ? valeur.trim().slice(0, 100) : '';
}

function echapper(mot) {
  return mot.replace(/[\\%_]/g, '\\$&');
}

export async function listerArtisans(req, res) {
  const q = lireTexte(req.query.q);
  const categorie = lireTexte(req.query.categorie);
  const mots = q.split(/\s+/).filter(Boolean).slice(0, 10);

  const conditions = mots.map((mot) => ({
    [Op.or]: COLONNES_RECHERCHE.map((colonne) => ({
      [colonne]: { [Op.like]: `%${echapper(mot)}%` },
    })),
  }));

  if (categorie) conditions.push({ catégorie: categorie });

  const artisans = await Artisan.findAll({
    where: { [Op.and]: conditions },
    order: [['nom', 'ASC']],
  });

  res.json(artisans);
}

// GET /api/artisans/top
export async function artisansDuMois(req, res) {
  const artisans = await Artisan.findAll({
    order: [['note', 'DESC'], ['nom', 'ASC']],
    limit: 3,
  });

  res.json(artisans);
}

// GET /api/artisans/:id
export async function detailArtisan(req, res) {
  const artisan = await Artisan.findByPk(req.params.id);

  if (!artisan) {
    return res.status(404).json({ message: 'Artisan introuvable' });
  }

  res.json(artisan);
}