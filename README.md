# product-catalog-mern

A full-stack product catalog built with the MERN stack. The server exposes a REST API for CRUD operations on products (with image upload via Multer); the client is a React SPA that consumes that API.

## Stack

| Layer | Technology |
|-------|-----------|
| Server runtime | Node.js + Express 5 |
| Database | MongoDB + Mongoose 9 |
| File uploads | Multer |
| Client framework | React 19 + React Router 7 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| HTTP client | Axios |

## Repository structure

```
product-catalog-mern/
├── server/          # Express API (port 4000)
│   ├── config/      # MongoDB connection
│   ├── controllers/ # Route handlers
│   ├── models/      # Mongoose schemas
│   ├── routes/      # Express routers
│   └── index.js     # Entry point
└── client/          # React + Vite SPA (port 5173)
    ├── public/
    └── src/
        ├── api/         # Axios calls to /api/products
        ├── components/  # ProductCard, ProductForm, ProductList
        └── pages/       # Home, EditProduct
```

## Prerequisites

- Node.js 18+
- MongoDB — local instance (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## Setup and run

### 1. Server

```bash
cd server
npm install
```

Create `server/.env`:

```
MONGODB_URI=mongodb://localhost:27017/product-catalog
PORT=4000
```

Start (with hot-reload via nodemon):

```bash
npm run dev
```

The API is available at `http://localhost:4000/api/products`.

### 2. Client

In a separate terminal:

```bash
cd client
npm install
npm run dev
```

The app opens at `http://localhost:5173` and proxies all `/api/*` calls to the server on port 4000.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create product (multipart/form-data for image) |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
