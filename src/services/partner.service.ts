import db from '../config/database';
const prisma = db.getClient();
/**
 * Get all partners with pagination
 */
const getAll = async (options = {}) => {
    const { skip, limit } = options;
    const partners = await prisma.partner.findMany({
        skip,
        take: limit,
        include: {
            user: {
                select: {
                    id: true,
                    email: true,
                    name: true,
                    role: true,
                },
            },
            _count: {
                select: { phones: true },
            },
        },
        orderBy: { createdAt: 'desc' },
    });
    const total = await prisma.partner.count();
    return { partners, total };
};
/**
 * Get partner by ID
 */
const getById = async (id) => {
    const partner = await prisma.partner.findUnique({
        where: { id: Number(id) },
        include: {
            user: {
                select: {
                    id: true,
                    email: true,
                    name: true,
                    role: true,
                },
            },
            phones: {
                include: {
                    images: true,
                },
            },
        },
    });
    if (!partner) {
        const error = new Error('Partner not found');
        error.statusCode = 404;
        throw error;
    }
    return partner;
};
/**
 * Create new partner
 */
const create = async (data) => {
    return await prisma.partner.create({
        data,
        include: {
            user: {
                select: {
                    id: true,
                    email: true,
                    name: true,
                    role: true,
                },
            },
        },
    });
};
/**
 * Update partner
 */
const update = async (id, data) => {
    try {
        return await prisma.partner.update({
            where: { id: Number(id) },
            data,
            include: {
                user: {
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        role: true,
                    },
                },
            },
        });
    }
    catch (err) {
        if (err.code === 'P2025') {
            const error = new Error('Partner not found');
            error.statusCode = 404;
            throw error;
        }
        throw err;
    }
};
/**
 * Delete partner
 */
const remove = async (id) => {
    try {
        await prisma.partner.delete({
            where: { id: Number(id) },
        });
        return true;
    }
    catch (err) {
        if (err.code === 'P2025') {
            const error = new Error('Partner not found');
            error.statusCode = 404;
            throw error;
        }
        throw err;
    }
};
export {
    getAll,
    getById,
    create,
    update,
    remove,
};
