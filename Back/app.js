import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import artisansRouter from './routes/artisans.js';
import { routeInconnue, gererErreurs } from './middlewares/erreurs.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, methods: ['GET'] }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Trop de requêtes, réessayez plus tard' },
}));

app.use('/api/artisans', artisansRouter);

app.use(routeInconnue);
app.use(gererErreurs);

export default app;