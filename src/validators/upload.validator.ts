import { z } from 'zod';
const deleteUploadSchema = z.object({
    publicId: z.string().min(1, 'publicId is required'),
});
export {
    deleteUploadSchema,
};
