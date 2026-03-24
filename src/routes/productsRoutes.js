import express from 'express';
import { getProductsController } from '../controllers/productsController.js';
import { celebrate } from 'celebrate';
import { getProductsSchema } from '../validation/productsValidation.js';

const router = express.Router();

router.get('/products', celebrate(getProductsSchema), getProductsController);

export default router;
