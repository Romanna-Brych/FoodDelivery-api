import express from 'express';
import { getShopsController } from '../controllers/shopsController.js';
import { celebrate } from 'celebrate';
import { getShopsSchema } from '../validation/shopsValidation.js';

const router = express.Router();

router.get('/shops', celebrate(getShopsSchema), getShopsController);

export default router;
