# Mon artisan

Annuaire des artisans de la région Auvergne-Rhône-Alpes.

**Site en ligne :** https://guillaumevlt.alwaysdata.net

## Fonctionnalités

- Mise en avant des trois artisans du mois (les mieux notés)
- Recherche par nom, spécialité ou ville
- Filtre par catégorie : Bâtiment, Services, Fabrication, Alimentation
- Fiche détaillée de chaque artisan
- Page des mentions légales et page 404

## Technologies

| Partie | Outils |
| --- | --- |
| Front | React, React Router, Vite, Bootstrap, Sass |
| API | Node.js, Express, Sequelize |
| Base de données | MySQL ou MariaDB |
| Sécurité | Helmet, CORS, limitation du nombre de requêtes |
| Hébergement | alwaysdata |

## Organisation du projet

```text
Back/        API Express (routes, contrôleurs, modèle, middlewares)
client/      Site React
table.sql    Création de la base et de la table
données.sql  Jeu de données
```

## Installation en local

### Prérequis

- Node.js 22.22 ou plus récent
- MySQL ou MariaDB
- Git

### 1. Récupérer le projet

```bash
git clone https://github.com/BryanDev45/Mon-artisan.git
cd Mon-artisan
```

### 2. Créer la base de données

Avec MySQL Workbench ou phpMyAdmin, exécutez dans cet ordre :

1. `table.sql`
2. `données.sql`
3. `Back/database/utilisateur.sql`, après avoir choisi votre propre mot de passe. Ce script crée l'utilisateur `api_artisan`, limité à la lecture de la table `artisan`.

### 3. Configurer les variables d'environnement

Créez le fichier `Back/.env` :

```text
PORT=3001
CLIENT_URL=http://localhost:5173
DB_HOST=localhost
DB_PORT=3306
DB_NAME=mon_artisan
DB_USER=api_artisan
DB_PASSWORD=votre_mot_de_passe
```

Créez le fichier `client/.env` :

```text
VITE_API_URL=http://localhost:3001
```

### 4. Lancer l'API

```bash
cd Back
npm install
npm run dev
```

### 5. Lancer le site

Dans un second terminal, à la racine du projet :

```bash
cd client
npm install
npm run dev
```

Le site est disponible sur http://localhost:5173.

## API

| Méthode | Adresse | Description |
| --- | --- | --- |
| GET | `/api/artisans` | Liste des artisans, triés par nom |
| GET | `/api/artisans?q=…&categorie=…` | Recherche et filtre par catégorie |
| GET | `/api/artisans/top` | Trois artisans les mieux notés |
| GET | `/api/artisans/:id` | Fiche d'un artisan |

L'adresse e-mail des artisans n'est jamais renvoyée par l'API. Le nombre de requêtes est limité à 300 par tranche de 15 minutes.

## Mise en ligne

En production, l'API Express sert aussi le site compilé (`client/dist`), à la même adresse.

1. `client/.env.production` contient `VITE_API_URL=` (valeur vide).
2. Compiler le site : `npm run build` dans `client`.
3. Envoyer sur le serveur, par SFTP, le contenu de `Back` (sans `node_modules` ni `.env`) et le dossier `client/dist`.
4. Sur le serveur, créer `Back/.env` avec les accès à la base, sans la ligne `PORT`.
5. Lancer `npm install --omit=dev` dans `Back`.
6. Créer un site Node.js avec la commande :

```bash
node --env-file=/home/COMPTE/mon-artisan/Back/.env /home/COMPTE/mon-artisan/Back/server.js
```
