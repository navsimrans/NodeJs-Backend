import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

import router from './routes/index.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/error.js';

dotenv.config();
const app = express();

// Security & performance
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);

// Parsers & logs
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// Health check
app.get('/api/v1/health', (req, res) =>
  res.status(200).json({ status: 'ok', uptime: process.uptime() }),
);

// Mount main router
app.use('/api/v1', router);

// 404 + error handling (must be last)
app.use(notFound);
app.use(errorHandler);

export default app;
