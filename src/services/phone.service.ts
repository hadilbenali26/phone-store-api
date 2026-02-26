import db from '../config/database';
import cloudinaryService from './cloudinary.service';
const prisma = db.getClient();
/**
 * Get phones with filtering, search, pagination, and sorting
 */
const getAll = async (options = {}) => {
    const { skip, limit, where, orderBy } = options;
    const phones = await prisma.phone.findMany({
        skip,
        take: limit,
        where,
        orderBy,
        include: {
            partner: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            images: true,
        },
    });
    const total = await prisma.phone.count({ where });
    return { phones, total };
};
/**
 * Get phone by ID
 */
const getById = async (id) => {
    const phone = await prisma.phone.findUnique({
        where: { id: Number(id) },
        include: {
            partner: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                },
            },
            images: {
                orderBy: { createdAt: 'asc' },
            },
        },
    });
    if (!phone) {
        const error = new Error('Phone not found');
        error.statusCode = 404;
        throw error;
    }
    return phone;
};
/**
 * Create new phone
 */
const create = async (data) => {
    return await prisma.phone.create({
        data,
        include: {
            partner: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            },
            images: true,
        },
    });
};
/**
 * Update phone
 */
const update = async (id, data) => {
    try {
        return await prisma.phone.update({
            where: { id: Number(id) },
            data,
            include: {
                partner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                images: true,
            },
        });
    }
    catch (err) {
        if (err.code === 'P2025') {
            const error = new Error('Phone not found');
            error.statusCode = 404;
            throw error;
        }
        throw err;
    }
};
/**
 * Delete phone
 */
const remove = async (id) => {
    try {
        const phone = await prisma.phone.findUnique({
            where: { id: Number(id) },
            include: { images: true },
        });
        if (!phone) {
            const error = new Error('Phone not found');
            error.statusCode = 404;
            throw error;
        }
        await Promise.all(phone.images.map((image) => cloudinaryService.deleteImage(image.filename).catch(() => null)));
        await prisma.phone.delete({
            where: { id: Number(id) },
        });
        return true;
    }
    catch (err) {
        if (err.code === 'P2025') {
            const error = new Error('Phone not found');
            error.statusCode = 404;
            throw error;
        }
        throw err;
    }
};
/**
 * Add image to phone
 */
const addImage = async (phoneId, imageData) => {
    const phone = await prisma.phone.findUnique({
        where: { id: Number(phoneId) },
    });
    if (!phone) {
        const error = new Error('Phone not found');
        error.statusCode = 404;
        throw error;
    }
    return await prisma.image.create({
        data: {
            ...imageData,
            phoneId: Number(phoneId),
        },
    });
};
/**
 * Remove image from phone
 */
const removeImage = async (phoneId, imageId) => {
    const image = await prisma.image.findFirst({
        where: {
            id: Number(imageId),
            phoneId: Number(phoneId),
        },
    });
    if (!image) {
        const error = new Error('Image not found');
        error.statusCode = 404;
        throw error;
    }
    await cloudinaryService.deleteImage(image.filename).catch(() => null);
    await prisma.image.delete({
        where: { id: Number(imageId) },
    });
    return true;
};
/**
 * Get images by phone ID
 */
const getImages = async (phoneId) => {
    const phone = await prisma.phone.findUnique({
        where: { id: Number(phoneId) },
    });
    if (!phone) {
        const error = new Error('Phone not found');
        error.statusCode = 404;
        throw error;
    }
    return await prisma.image.findMany({
        where: { phoneId: Number(phoneId) },
        orderBy: { createdAt: 'asc' },
    });
};
export {
    getAll,
    getById,
    create,
    update,
    remove,
    addImage,
    removeImage,
    getImages,
};
