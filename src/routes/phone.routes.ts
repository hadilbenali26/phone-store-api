import express from 'express';
const router = express.Router();
import * as phoneController from '../controllers/phone.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createPhoneSchema, updatePhoneSchema, filterSchema } from '../validators/phone.validator';
import { handleUpload } from '../middleware/upload.middleware';
import { getPagination, buildWhereClause, buildSearchClause, buildOrderBy } from '../utils/query';
const allowedFilters = {
    brand: 'brand',
    minPrice: 'price',
    maxPrice: 'price',
    condition: 'condition',
    available: 'available',
};
router.get('/', validate(filterSchema, 'query'), getPagination, (req, res, next) => {
    const { search } = req.query;
    let where = buildWhereClause(req.query, allowedFilters);
    if (search) {
        const searchClause = buildSearchClause(search, ['brand', 'model', 'color']);
        if (Object.keys(where).length > 0) {
            where = { AND: [where, searchClause] };
        }
        else {
            where = searchClause;
        }
    }
    req.queryContext = {
        where,
        orderBy: buildOrderBy(req.query, 'createdAt'),
    };
    next();
}, phoneController.getAll);
router.get('/:id', phoneController.getById);
router.post('/', authenticate, validate(createPhoneSchema), phoneController.create);
router.put('/:id', authenticate, validate(updatePhoneSchema), phoneController.update);
router.delete('/:id', authenticate, authorize('admin'), phoneController.remove);
router.post('/:id/images', authenticate, handleUpload('image', 5), phoneController.addImage);
router.delete('/:id/images/:imageId', authenticate, phoneController.removeImage);
router.get('/:id/images', phoneController.getImages);
export default router;
