import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import artisansRouter from './routes/artisans.js';
import { routeInconnue, gererErreurs } from './middlewares/erreurs.js';

const dossierSite = fileURLToPath(new URL('../client/dist', import.meta.url));

const app = express();

app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, methods: ['GET'] }));
app.use(express.static(dossierSite));

app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Trop de requêtes, réessayez plus tard' },
}));

app.use('/api/artisans', artisansRouter);
app.use('/api', routeInconnue);

app.get('/{*chemin}', (req, res) => res.sendFile('index.html', { root: dossierSite }));

app.use(routeInconnue);
app.use(gererErreurs);

export default app;