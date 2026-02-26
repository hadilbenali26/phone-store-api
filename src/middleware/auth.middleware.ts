import { verifyToken } from '../config/jwt';
import { error } from '../utils/response';
/**
 * JWT authentication middleware
 */
const authenticate = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return error(res, 'No token provided', 401);
        }
        const token = authHeader.substring(7);
        try {
            const decoded = verifyToken(token);
            req.user = decoded;
            next();
        }
        catch (err) {
            return error(res, 'Invalid or expired token', 401);
        }
    }
    catch (err) {
        return error(res, 'Authentication failed', 500);
    }
};
/**
 * Role-based authorization middleware factory
 * @param {string[]} roles - Allowed roles
 */
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return error(res, 'User not authenticated', 401);
        }
        if (!roles.includes(req.user.role)) {
            return error(res, 'Insufficient permissions', 403);
        }
        next();
    };
};
export {
    authenticate,
    authorize,
};
