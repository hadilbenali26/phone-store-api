import { z } from 'zod';
const createPhoneSchema = z.object({
    brand: z.string().min(1, 'Brand is required'),
    model: z.string().min(1, 'Model is required'),
    condition: z.enum(['new', 'excellent', 'good', 'fair'], {
        errorMap: () => ({ message: 'Condition must be one of: new, excellent, good, fair' }),
    }),
    price: z.number().positive('Price must be positive'),
    storage: z.string().min(1, 'Storage is required'),
    color: z.string().min(1, 'Color is required'),
    description: z.string().optional(),
    available: z.boolean().optional().default(true),
    partnerId: z.number().int().positive('Partner ID must be a positive integer'),
});
const updatePhoneSchema = z.object({
    brand: z.string().min(1, 'Brand is required').optional(),
    model: z.string().min(1, 'Model is required').optional(),
    condition: z.enum(['new', 'excellent', 'good', 'fair']).optional(),
    price: z.number().positive('Price must be positive').optional(),
    storage: z.string().min(1, 'Storage is required').optional(),
    color: z.string().min(1, 'Color is required').optional(),
    description: z.string().optional(),
    available: z.boolean().optional(),
    partnerId: z.number().int().positive('Partner ID must be a positive integer').optional(),
}).partial();
const filterSchema = z.object({
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
    search: z.string().optional(),
    brand: z.string().optional(),
    minPrice: z.coerce.number().positive().optional(),
    maxPrice: z.coerce.number().positive().optional(),
    condition: z.enum(['new', 'excellent', 'good', 'fair']).optional(),
    available: z.coerce.boolean().optional(),
    sortBy: z.string().optional(),
    order: z.enum(['asc', 'desc']).optional(),
});
export {
    createPhoneSchema,
    updatePhoneSchema,
    filterSchema,
};
