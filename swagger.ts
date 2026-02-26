import swaggerJsdoc from 'swagger-jsdoc';
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Used Phones API',
            version: '1.0.0',
            description: 'API for managing used phones marketplace',
            contact: {
                name: 'API Support',
            },
        },
        servers: [
            {
                url: process.env.API_URL || 'http://localhost:3000',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        email: { type: 'string', format: 'email' },
                        name: { type: 'string' },
                        role: { type: 'string', enum: ['admin', 'partner'] },
                        createdAt: { type: 'string', format: 'date-time' },
                    },
                },
                Partner: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        phone: { type: 'string' },
                        verified: { type: 'boolean' },
                        createdAt: { type: 'string', format: 'date-time' },
                    },
                },
                Phone: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        brand: { type: 'string' },
                        model: { type: 'string' },
                        condition: { type: 'string', enum: ['new', 'excellent', 'good', 'fair'] },
                        price: { type: 'number' },
                        storage: { type: 'string' },
                        color: { type: 'string' },
                        description: { type: 'string' },
                        available: { type: 'boolean' },
                        partnerId: { type: 'integer' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                Image: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        filename: { type: 'string' },
                        url: { type: 'string' },
                        phoneId: { type: 'integer' },
                        createdAt: { type: 'string', format: 'date-time' },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: false },
                        message: { type: 'string' },
                        errors: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    field: { type: 'string' },
                                    message: { type: 'string' },
                                },
                            },
                        },
                    },
                },
                Success: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string' },
                        data: { type: 'object' },
                    },
                },
                UploadedFile: {
                    type: 'object',
                    properties: {
                        publicId: { type: 'string', example: 'used-phones/abc123' },
                        url: { type: 'string', example: 'https://res.cloudinary.com/.../image/upload/...jpg' },
                        width: { type: 'integer', example: 1080 },
                        height: { type: 'integer', example: 1080 },
                        format: { type: 'string', example: 'jpg' },
                    },
                },
            },
        },
        paths: {
            '/api/uploads/single': {
                post: {
                    tags: ['Uploads'],
                    summary: 'Upload a single image to Cloudinary',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'multipart/form-data': {
                                schema: {
                                    type: 'object',
                                    required: ['file'],
                                    properties: {
                                        file: {
                                            type: 'string',
                                            format: 'binary',
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        201: {
                            description: 'File uploaded successfully',
                        },
                        400: {
                            description: 'Upload failed',
                        },
                        401: {
                            description: 'Unauthorized',
                        },
                    },
                },
            },
            '/api/uploads/multiple': {
                post: {
                    tags: ['Uploads'],
                    summary: 'Upload multiple images to Cloudinary',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'multipart/form-data': {
                                schema: {
                                    type: 'object',
                                    required: ['files'],
                                    properties: {
                                        files: {
                                            type: 'array',
                                            items: {
                                                type: 'string',
                                                format: 'binary',
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        201: {
                            description: 'Files uploaded successfully',
                        },
                        400: {
                            description: 'Upload failed',
                        },
                        401: {
                            description: 'Unauthorized',
                        },
                    },
                },
            },
            '/api/uploads': {
                delete: {
                    tags: ['Uploads'],
                    summary: 'Delete an image from Cloudinary by publicId',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    required: ['publicId'],
                                    properties: {
                                        publicId: {
                                            type: 'string',
                                            example: 'used-phones/abc123',
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: 'File deleted successfully',
                        },
                        400: {
                            description: 'Invalid input',
                        },
                        401: {
                            description: 'Unauthorized',
                        },
                    },
                },
            },
        },
    },
    apis: ['./src/routes/*.ts', './dist/src/routes/*.js'],
};
const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
