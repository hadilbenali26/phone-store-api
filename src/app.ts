import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';
import apiRoutes from './routes';
import { errorHandler, notFound } from './middleware/error.middleware';
import db from './config/database';
const createApp = () => {
    const app = express();
    // Trust proxy for rate limiting behind proxies
    app.set('trust proxy', 1);
    // Security middleware
    app.use(helmet());
    // CORS middleware
    app.use(cors({
        origin: process.env.CORS_ORIGIN || '*',
        credentials: true,
    }));
    // Body parser middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    // Logging middleware
    if (process.env.NODE_ENV !== 'test') {
        app.use(morgan('combined'));
    }
    // Rate limiting
    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100,
        message: 'Too many requests from this IP, please try again later.',
        standardHeaders: true,
        legacyHeaders: false,
    });
    app.use('/api', limiter);
    // Serve static files (uploads)
    const uploadsDir = process.env.UPLOAD_DIR || './uploads';
    app.use('/uploads', express.static(path.resolve(uploadsDir)));
    // API routes
    app.use('/api', apiRoutes);
    // 404 handler
    app.use(notFound);
    // Global error handler
    app.use(errorHandler);
    return app;
};
export default createApp;
