import { z } from 'zod';
const createPartnerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email format'),
    phone: z.string().min(10, 'Phone must be at least 10 characters'),
    verified: z.boolean().optional().default(false),
});
const updatePartnerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').optional(),
    email: z.string().email('Invalid email format').optional(),
    phone: z.string().min(10, 'Phone must be at least 10 characters').optional(),
    verified: z.boolean().optional(),
}).partial();
export {
    createPartnerSchema,
    updatePartnerSchema,
};
