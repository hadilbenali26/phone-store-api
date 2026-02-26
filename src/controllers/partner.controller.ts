import { success } from '../utils/response';
import { getPaginationMeta } from '../utils/query';
import * as partnerService from '../services/partner.service';
/**
 * Get all partners
 */
const getAll = async (req, res, next) => {
    try {
        const { page, limit, skip } = req.pagination;
        const { partners, total } = await partnerService.getAll({ skip, limit });
        return success(res, {
            data: partners,
            meta: getPaginationMeta(total, page, limit),
        });
    }
    catch (err) {
        next(err);
    }
};
/**
 * Get partner by ID
 */
const getById = async (req, res, next) => {
    try {
        const partner = await partnerService.getById(req.params.id);
        return success(res, partner);
    }
    catch (err) {
        next(err);
    }
};
/**
 * Create new partner
 */
const create = async (req, res, next) => {
    try {
        const partner = await partnerService.create(req.body);
        return success(res, partner, 'Partner created successfully', 201);
    }
    catch (err) {
        next(err);
    }
};
/**
 * Update partner
 */
const update = async (req, res, next) => {
    try {
        const partner = await partnerService.update(req.params.id, req.body);
        return success(res, partner, 'Partner updated successfully');
    }
    catch (err) {
        next(err);
    }
};
/**
 * Delete partner
 */
const remove = async (req, res, next) => {
    try {
        await partnerService.remove(req.params.id);
        return success(res, null, 'Partner deleted successfully');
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
};
