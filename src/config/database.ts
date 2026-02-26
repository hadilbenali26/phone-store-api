import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
const dataSource = {
    url: process.env.DATABASE_URL || 'file:./dev.db',
};
class Database {
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }
        const adapter = new PrismaBetterSqlite3(dataSource);
        this.prisma = new PrismaClient({ adapter });
        Database.instance = this;
    }
    async connect() {
        try {
            await this.prisma.$connect();
            console.log('Database connected successfully');
        }
        catch (error) {
            console.error('Database connection error:', error);
            throw error;
        }
    }
    async disconnect() {
        await this.prisma.$disconnect();
        console.log('Database disconnected');
    }
    getClient() {
        return this.prisma;
    }
}
export default new Database();
