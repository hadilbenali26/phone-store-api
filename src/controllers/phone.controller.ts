import { error, success } from '../utils/response';
import { getPaginationMeta } from '../utils/query';
import * as phoneService from '../services/phone.service';
import * as cloudinaryService from '../services/cloudinary.service';
/**
 * Get all phones with filtering, search, pagination, and sorting
 */
const getAll = async (req, res, next) => {
    try {
        const { page, limit, skip } = req.pagination;
        const { where, orderBy } = req.queryContext;
        const { phones, total } = await phoneService.getAll({
            skip,
            limit,
            where,
            orderBy,
        });
        return success(res, {
            data: phones,
            meta: getPaginationMeta(total, page, limit),
        });
    }
    catch (err) {
        next(err);
    }
};
/**
 * Get phone by ID
 */
const getById = async (req, res, next) => {
    try {
        const phone = await phoneService.getById(req.params.id);
        return success(res, phone);
    }
    catch (err) {
        next(err);
    }
};
/**
 * Create new phone
 */
const create = async (req, res, next) => {
    try {
        const payload = { ...req.body };
        // Non-admin offers require admin approval before being published.
        if (req.user?.role !== 'admin') {
            payload.available = false;
        }
        const phone = await phoneService.create(payload);
        const message = req.user?.role === 'admin'
            ? 'Phone created successfully'
            : 'Offer submitted and pending admin approval';
        return success(res, phone, message, 201);
    }
    catch (err) {
        next(err);
    }
};
/**
 * Update phone
 */
const update = async (req, res, next) => {
    try {
        if (req.user?.role !== 'admin' && Object.prototype.hasOwnProperty.call(req.body, 'available')) {
            return error(res, 'Only admin users can change publish availability', 403);
        }
        const phone = await phoneService.update(req.params.id, req.body);
        return success(res, phone, 'Phone updated successfully');
    }
    catch (err) {
        next(err);
    }
};
/**
 * Delete phone
 */
const remove = async (req, res, next) => {
    try {
        await phoneService.remove(req.params.id);
        return success(res, null, 'Phone deleted successfully');
    }
    catch (err) {
        next(err);
    }
};
/**
 * Upload phone image
 */
const addImage = async (req, res, next) => {
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            return success(res, [], 'No files uploaded');
        }
        const images = await Promise.all(files.map(async (file) => {
            const uploadedImage = await cloudinaryService.uploadImageBuffer(file.buffer);
            return phoneService.addImage(req.params.id, {
                filename: uploadedImage.public_id,
                url: uploadedImage.secure_url,
            });
        }));
        return success(res, images, 'Images uploaded successfully', 201);
    }
    catch (err) {
        next(err);
    }
};
/**
 * Delete phone image
 */
const removeImage = async (req, res, next) => {
    try {
        await phoneService.removeImage(req.params.id, req.params.imageId);
        return success(res, null, 'Image deleted successfully');
    }
    catch (err) {
        next(err);
    }
};
/**
 * Get phone images
 */
const getImages = async (req, res, next) => {
    try {
        const images = await phoneService.getImages(req.params.id);
        return success(res, images);
    }
    catch (err) {
        next(err);
    }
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
