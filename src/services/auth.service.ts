import bcrypt from 'bcryptjs';
import { generateToken } from '../config/jwt';
import db from '../config/database';
const prisma = db.getClient();
/**
 * Register a new user
 */
const register = async (data) => {
    const { email, password, name } = data;
    const existingUser = await prisma.user.findUnique({
        where: { email },
    });
    if (existingUser) {
        const error = new Error('User already exists');
        error.statusCode = 409;
        throw error;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            name,
            role: 'partner',
        },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
        },
    });
    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });
    return { user, token };
};
/**
 * Login user
 */
const login = async (data) => {
    const { email, password } = data;
    const user = await prisma.user.findUnique({
        where: { email },
    });
    if (!user) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }
    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });
    return {
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        },
        token,
    };
};
/**
 * Get current user info
 */
const me = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            createdAt: true,
            partner: true,
        },
    });
    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }
    return user;
};
export {
    register,
    login,
    me,
};
