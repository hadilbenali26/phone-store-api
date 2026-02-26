import { cloudinary, ensureConfigured } from '../config/cloudinary';
const DEFAULT_FOLDER = process.env.CLOUDINARY_FOLDER || 'used-phones';
const uploadImageBuffer = async (buffer, options = {}) => {
    ensureConfigured();
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({
            folder: options.folder || DEFAULT_FOLDER,
            resource_type: 'image',
        }, (err, result) => {
            if (err) {
                reject(err);
                return;
            }
            resolve(result);
        });
        stream.end(buffer);
    });
};
const deleteImage = async (publicId) => {
    if (!publicId) {
        return null;
    }
    ensureConfigured();
    const result = await cloudinary.uploader.destroy(publicId, {
        resource_type: 'image',
        invalidate: true,
    });
    return result;
};
export {
    uploadImageBuffer,
    deleteImage,
};
