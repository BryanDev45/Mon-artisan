import { Router } from 'express';
import { listerArtisans, artisansDuMois, detailArtisan } from '../controllers/artisans.js';
import { validerId } from '../middlewares/validerId.js';

const router = Router();

router.get('/', listerArtisans);
router.get('/top', artisansDuMois);
router.get('/:id', validerId, detailArtisan);

export default router;