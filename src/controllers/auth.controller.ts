import { success } from '../utils/response';
import * as authService from '../services/auth.service';
/**
 * Register new user
 */
const register = async (req, res, next) => {
    try {
        const result = await authService.register(req.body);
        return success(res, result, 'User registered successfully', 201);
    }
    catch (err) {
        next(err);
    }
};
/**
 * Login user
 */
const login = async (req, res, next) => {
    try {
        const result = await authService.login(req.body);
        return success(res, result, 'Login successful');
    }
    catch (err) {
        next(err);
    }
};
/**
 * Get current user
 */
const me = async (req, res, next) => {
    try {
        const user = await authService.me(req.user.id);
        return success(res, user, 'User retrieved successfully');
    }
    catch (err) {
        next(err);
    }
};
export {
    register,
    login,
    me,
};
