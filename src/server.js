import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import helmet from 'helmet';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';
import { errors } from 'celebrate';
import { connectMongoDB } from './db/connectMongoDB.js';

import shopsRouter from './routes/shopsRoutes.js';
import productsRouter from './routes/productsRoutes.js';
import ordersRouter from './routes/ordersRoutes.js';

const PORT = process.env.PORT ?? 3000;

const app = express();

app.use(logger);
app.use(express.json({ limit: '10mb' }));
app.use(cors());
app.use(helmet());

app.use('/api/shops', shopsRouter);
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

await connectMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
