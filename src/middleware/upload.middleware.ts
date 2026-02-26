import { upload } from '../config/multer';
import { error } from '../utils/response';
/**
 * Multer upload error handler wrapper
 */
const handleUpload = (fieldName = 'image', maxCount = 10) => {
    const uploadMiddleware = upload.array(fieldName, maxCount);
    return (req, res, next) => {
        uploadMiddleware(req, res, (err) => {
            if (err) {
                if (err.code === 'LIMIT_FILE_SIZE') {
                    return error(res, 'File size too large. Maximum size is 5MB.', 400);
                }
                if (err.code === 'LIMIT_UNEXPECTED_FILE') {
                    return error(res, 'Unexpected file field', 400);
                }
                if (err.message && err.message.includes('Invalid file type')) {
                    return error(res, err.message, 400);
                }
                return error(res, 'File upload failed', 400);
            }
            next();
        });
    };
};
/**
 * Single image upload middleware
 */
const uploadSingle = (fieldName = 'image') => {
    const uploadMiddleware = upload.single(fieldName);
    return (req, res, next) => {
        uploadMiddleware(req, res, (err) => {
            if (err) {
                if (err.code === 'LIMIT_FILE_SIZE') {
                    return error(res, 'File size too large. Maximum size is 5MB.', 400);
                }
                if (err.code === 'LIMIT_UNEXPECTED_FILE') {
                    return error(res, 'Unexpected file field', 400);
                }
                if (err.message && err.message.includes('Invalid file type')) {
                    return error(res, err.message, 400);
                }
                return error(res, 'File upload failed', 400);
            }
            next();
        });
    };
};
export {
    handleUpload,
    uploadSingle,
};
