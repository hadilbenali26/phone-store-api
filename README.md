# Used Phones API - Training Session

A step-by-step training project for learning Prisma 7 with Express and SQLite.

## What You'll Learn

- How to set up Prisma 7 with SQLite
- Creating a REST API with Express
- Database migrations and schema design
- CRUD operations (Create, Read, Update, Delete)
- Database relationships (One-to-Many)

## Prerequisites

Before starting, make sure you have:
- Node.js installed (v20 or later)
- A code editor (VS Code recommended)
- Basic knowledge of JavaScript

### Environment Variables

Copy `.env.example` to `.env` and fill your values:

```bash
cp .env.example .env
```

For image upload, Cloudinary credentials are required:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLOUDINARY_FOLDER` (optional, default: `used-phones`)

---

## Step 1: Project Setup

### 1.1 Initialize the Project

Open your terminal and run:

```bash
# Create project directory
mkdir used-phones-api
cd used-phones-api

# Initialize npm
npm init -y
```

### 1.2 Install Dependencies

Install all required packages:

```bash
npm install express dotenv
npm install @prisma/client @prisma/adapter-better-sqlite3 better-sqlite3
npm install --save-dev prisma nodemon
```

**What each package does:**
- `express` - Web framework for building APIs
- `dotenv` - Loads environment variables from .env file
- `@prisma/client` - Prisma database client
- `@prisma/adapter-better-sqlite3` - SQLite driver adapter for Prisma 7
- `better-sqlite3` - SQLite database driver
- `prisma` - Prisma CLI for migrations and schema management
- `nodemon` - Auto-restarts server when files change

### 1.3 Create Project Files

Create the following files in your project root:

**File: .env**
```
DATABASE_URL="file:./dev.db"
PORT=3000
```

**File: .gitignore**
```
node_modules/
.env
*.db
```

---

## Step 2: Prisma Setup

### 2.1 Initialize Prisma

Run the initialization command:

```bash
npx prisma init
```

This creates:
- `prisma/schema.prisma` - Your database schema file
- `.env` file (if not exists)

### 2.2 Define Your Database Schema

Open `prisma/schema.prisma` and replace its contents with:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
}

model Partner {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  phone     String
  verified  Boolean  @default(false)
  createdAt DateTime @default(now())
  phones    Phone[]
}

model Phone {
  id          Int      @id @default(autoincrement())
  brand       String
  model       String
  condition   String
  price       Float
  storage     String
  color       String
  description String?
  available   Boolean  @default(true)
  partnerId   Int
  partner     Partner  @relation(fields: [partnerId], references: [id])
  createdAt   DateTime @default(now())
}
```

**Explanation:**
- **Partner** - Stores shop/seller information
- **Phone** - Stores phone listings
- `@relation` - Links Phone to Partner (one partner can have many phones)

### 2.3 Create Prisma Config File

Create `prisma.config.ts`:

```typescript
import { defineConfig } from 'prisma/config'

export default defineConfig({
  schema: './prisma/schema.prisma',
  datasource: {
    url: 'file:./dev.db',
  },
})
```

**Why this file?**
Prisma 7 requires this configuration file for running migrations. The database URL is configured here.

### 2.4 Run Your First Migration

Create the database tables:

```bash
npx prisma migrate dev --name init
```

**What happens:**
- Creates `dev.db` SQLite database file
- Creates tables for Partner and Phone models
- Creates migration file in `prisma/migrations/`

### 2.5 Generate Prisma Client

Generate the database client code:

```bash
npx prisma generate
```

This creates the JavaScript client you'll use in your API.

---

## Step 3: Create the Express Server

### 3.1 Create server.js

Create `server.js` with the following code:

```javascript
require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

// Initialize database adapter
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./dev.db',
});
const prisma = new PrismaClient({ adapter });

// Create Express app
const app = express();
app.use(express.json());

// ========== PARTNER ENDPOINTS ==========

// Get all partners
app.get('/partners', async (req, res) => {
  const partners = await prisma.partner.findMany();
  res.json(partners);
});

// Get single partner with their phones
app.get('/partners/:id', async (req, res) => {
  const partner = await prisma.partner.findUnique({
    where: { id: Number(req.params.id) },
    include: { phones: true }
  });
  res.json(partner);
});

// Create new partner
app.post('/partners', async (req, res) => {
  const partner = await prisma.partner.create({
    data: req.body
  });
  res.json(partner);
});

// ========== PHONE ENDPOINTS ==========

// Get all phones with partner info
app.get('/phones', async (req, res) => {
  const phones = await prisma.phone.findMany({
    include: { partner: true }
  });
  res.json(phones);
});

// Get single phone with partner info
app.get('/phones/:id', async (req, res) => {
  const phone = await prisma.phone.findUnique({
    where: { id: Number(req.params.id) },
    include: { partner: true }
  });
  res.json(phone);
});

// Create new phone
app.post('/phones', async (req, res) => {
  const phone = await prisma.phone.create({
    data: req.body
  });
  res.json(phone);
});

// Update phone
app.put('/phones/:id', async (req, res) => {
  const phone = await prisma.phone.update({
    where: { id: Number(req.params.id) },
    data: req.body
  });
  res.json(phone);
});

// Delete phone
app.delete('/phones/:id', async (req, res) => {
  await prisma.phone.delete({
    where: { id: Number(req.params.id) }
  });
  res.json({ message: 'Phone deleted' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});
```

**Key concepts:**
- `PrismaBetterSqlite3` - Driver adapter for SQLite (required in Prisma 7)
- `prisma.partner.findMany()` - Gets all records
- `prisma.partner.create()` - Creates new record
- `include: { phones: true }` - Also fetches related phones

---

## Step 4: Update package.json Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "dev": "nodemon server.js",
    "start": "node server.js"
  }
}
```

---

## Step 5: Start and Test the API

### 5.1 Start the Server

```bash
npm run dev
```

You should see:
```
✓ Server running on http://localhost:3000
```

### 5.2 Test with curl

Open a new terminal and run these commands:

**Create a partner:**
```bash
curl -X POST http://localhost:3000/partners \
  -H "Content-Type: application/json" \
  -d '{
    "name": "TechStore",
    "email": "contact@techstore.com",
    "phone": "+1234567890",
    "verified": true
  }'
```

**Get all partners:**
```bash
curl http://localhost:3000/partners
```

**Create a phone:**
```bash
curl -X POST http://localhost:3000/phones \
  -H "Content-Type: application/json" \
  -d '{
    "brand": "iPhone",
    "model": "13 Pro",
    "condition": "Excellent",
    "price": 699.99,
    "storage": "256GB",
    "color": "Graphite",
    "description": "Like new, no scratches",
    "partnerId": 1
  }'
```

**Get all phones:**
```bash
curl http://localhost:3000/phones
```

**Update phone price:**
```bash
curl -X PUT http://localhost:3000/phones/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 649.99}'
```

**Delete phone:**
```bash
curl -X DELETE http://localhost:3000/phones/1
```

---

## Step 6: Understanding What You Built

### Project Structure
```
used-phones-api/
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── migrations/        # Database migrations
│   └── dev.db            # SQLite database file
├── prisma.config.ts      # Prisma configuration
├── server.js             # Express API server
├── package.json          # Dependencies
├── .env                  # Environment variables
└── .gitignore           # Files to ignore
```

### API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /partners | Get all partners |
| GET | /partners/:id | Get partner by ID with phones |
| POST | /partners | Create new partner |
| GET | /phones | Get all phones with partner info |
| GET | /phones/:id | Get phone by ID with partner info |
| POST | /phones | Create new phone |
| PUT | /phones/:id | Update phone |
| DELETE | /phones/:id | Delete phone |

---

## Next Steps

Try these challenges to practice:

1. **Add filtering** - Allow filtering phones by brand or price range
   ```bash
   GET /phones?brand=iPhone&maxPrice=500
   ```

2. **Add validation** - Check that required fields are provided before creating records

3. **Add error handling** - Wrap database calls in try/catch blocks

4. **Add sorting** - Sort phones by price or creation date

5. **Add pagination** - Limit results with `?limit=10&offset=0`

---

## Troubleshooting

### "Port already in use"
```bash
# Kill process on port 3000
npx kill-port 3000
```

### "Table does not exist"
Make sure you ran the migration:
```bash
npx prisma migrate dev --name init
```

### "Cannot find module"
Install dependencies:
```bash
npm install
```

---

## Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Express.js Documentation](https://expressjs.com/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)

## Cloudinary Upload Endpoints

All upload endpoints require Bearer token authentication.

- `POST /api/uploads/single`
  - `multipart/form-data`
  - field: `file`

- `POST /api/uploads/multiple`
  - `multipart/form-data`
  - field: `files` (up to 10 files)

- `DELETE /api/uploads`
  - `application/json`
  - body: `{ "publicId": "used-phones/..." }`

## License

ISC
