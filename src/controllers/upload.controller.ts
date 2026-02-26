import { success } from '../utils/response';
import * as cloudinaryService from '../services/cloudinary.service';
const uploadSingle = async (req, res, next) => {
    try {
        const file = req.file;
        if (!file) {
            return success(res, null, 'No file uploaded');
        }
        const uploaded = await cloudinaryService.uploadImageBuffer(file.buffer);
        return success(res, {
            publicId: uploaded.public_id,
            url: uploaded.secure_url,
            width: uploaded.width,
            height: uploaded.height,
            format: uploaded.format,
        }, 'File uploaded successfully', 201);
    }
    catch (err) {
        next(err);
    }
};
const uploadMultiple = async (req, res, next) => {
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            return success(res, [], 'No files uploaded');
        }
        const uploadedFiles = await Promise.all(files.map(async (file) => {
            const uploaded = await cloudinaryService.uploadImageBuffer(file.buffer);
            return {
                publicId: uploaded.public_id,
                url: uploaded.secure_url,
                width: uploaded.width,
                height: uploaded.height,
                format: uploaded.format,
            };
        }));
        return success(res, uploadedFiles, 'Files uploaded successfully', 201);
    }
    catch (err) {
        next(err);
    }
};
const removeUploadedFile = async (req, res, next) => {
    try {
        const { publicId } = req.body;
        const result = await cloudinaryService.deleteImage(publicId);
        return success(res, result, 'File deleted successfully');
    }
    catch (err) {
        next(err);
    }
};
export {
    uploadSingle,
    uploadMultiple,
    removeUploadedFile,
};
