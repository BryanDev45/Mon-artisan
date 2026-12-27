import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Artisan = sequelize.define(
  'Artisan',
  {
    id_artisan: { type: DataTypes.INTEGER, primaryKey: true },
    nom: { type: DataTypes.STRING(100), allowNull: false },
    spécialité: { type: DataTypes.STRING(50), allowNull: false },
    note: { type: DataTypes.DECIMAL(2, 1), allowNull: false },
    ville: { type: DataTypes.STRING(100), allowNull: false },
    a_propos: { type: DataTypes.TEXT },
    email: { type: DataTypes.STRING(150), allowNull: false },
    site_web: { type: DataTypes.STRING(255) },
    catégorie: { type: DataTypes.STRING(50), allowNull: false },
  },
  {
    tableName: 'artisan',
    timestamps: false,
    defaultScope: { attributes: { exclude: ['email'] } },
  },
);