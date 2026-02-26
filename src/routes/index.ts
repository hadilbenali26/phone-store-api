import express from 'express';
const router = express.Router();
import authRoutes from './auth.routes';
import partnerRoutes from './partner.routes';
import phoneRoutes from './phone.routes';
import uploadRoutes from './upload.routes';
router.use('/auth', authRoutes);
router.use('/partners', partnerRoutes);
router.use('/phones', phoneRoutes);
router.use('/uploads', uploadRoutes);
router.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Used Phones API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            partners: '/api/partners',
            phones: '/api/phones',
            uploads: '/api/uploads',
            docs: '/api-docs',
        },
    });
});
export default router;
