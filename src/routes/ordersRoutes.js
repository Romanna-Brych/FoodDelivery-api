import express from 'express';
import { createOrderController } from '../controllers/ordersController.js';
import { celebrate } from 'celebrate';
import { createOrderSchema } from '../validation/ordersValidation.js';

const router = express.Router();

router.post('/orders', celebrate(createOrderSchema), createOrderController);

export default router;
