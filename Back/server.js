import app from './app.js';
import { sequelize } from './config/database.js';

const port = Number(process.env.PORT) || 3001;

try {
  await sequelize.authenticate();
  console.log('Connexion à MySQL réussie');
  app.listen(port, process.env.IP, () => console.log(`API disponible sur le port ${port}`));
} catch (erreur) {
  console.error('Connexion à MySQL impossible :', erreur.message);
  process.exit(1);
}