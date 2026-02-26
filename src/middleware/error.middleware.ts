import { error } from '../utils/response';
import { Prisma } from '@prisma/client';
/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err);
    // Prisma errors
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === 'P2002') {
            const fields = err.meta?.target || [];
            return error(res, `A record with this ${fields.join(' and ')} already exists`, 409);
        }
        if (err.code === 'P2025') {
            return error(res, 'Record not found', 404);
        }
        if (err.code === 'P2003') {
            return error(res, 'Related record not found', 400);
        }
    }
    if (err instanceof Prisma.PrismaClientValidationError) {
        return error(res, 'Invalid data provided', 400);
    }
    // Multer errors
    if (err.code === 'LIMIT_FILE_SIZE') {
        return error(res, 'File size too large', 400);
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
        return error(res, 'Unexpected file field', 400);
    }
    // Cloudinary errors
    if (err.http_code || err.name === 'Error') {
        if (err.message && err.message.toLowerCase().includes('cloudinary')) {
            return error(res, err.message, err.http_code || 500);
        }
    }
    // JWT errors
    if (err.name === 'JsonWebTokenError') {
        return error(res, 'Invalid token', 401);
    }
    if (err.name === 'TokenExpiredError') {
        return error(res, 'Token expired', 401);
    }
    // Custom errors with status code
    if (err.statusCode) {
        return error(res, err.message, err.statusCode);
    }
    // Default error
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal server error';
    return error(res, message, statusCode);
};
/**
 * 404 Not Found handler
 */
const notFound = (req, res) => {
    return error(res, `Route ${req.originalUrl} not found`, 404);
};
export {
    errorHandler,
    notFound,
};
