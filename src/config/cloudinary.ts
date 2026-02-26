import { v2 as cloudinary } from 'cloudinary';
const CLOUDINARY_CONFIG = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
};
let configured = false;
const isConfigured = () => {
    return (Boolean(CLOUDINARY_CONFIG.cloud_name) &&
        Boolean(CLOUDINARY_CONFIG.api_key) &&
        Boolean(CLOUDINARY_CONFIG.api_secret));
};
const ensureConfigured = () => {
    if (!isConfigured()) {
        const error = new Error('Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.');
        error.statusCode = 500;
        throw error;
    }
    if (!configured) {
        cloudinary.config(CLOUDINARY_CONFIG);
        configured = true;
    }
};
export {
    cloudinary,
    ensureConfigured,
    isConfigured,
};
