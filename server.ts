import 'dotenv/config';
import createApp from './src/app';
import db from './src/config/database';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger';
const PORT = process.env.PORT || 3000;
const startServer = async () => {
    try {
        // Create Express app
        const app = createApp();
        // Connect to database
        await db.connect();
        // Serve Swagger documentation
        app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
        // Start server
        app.listen(PORT, () => {
            console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║            Used Phones API Server                          ║
║                                                            ║
║    Server: http://localhost:${PORT}                         ║
║    API Docs: http://localhost:${PORT}/api-docs             ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
      `);
        });
        // Graceful shutdown
        process.on('SIGINT', async () => {
            console.log('\nShutting down gracefully...');
            await db.disconnect();
            process.exit(0);
        });
        process.on('SIGTERM', async () => {
            console.log('\nShutting down gracefully...');
            await db.disconnect();
            process.exit(0);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};
startServer();
