# Used Items Online Appointment Booking Portal

A full-stack marketplace app where users can browse used items, save favorites, and schedule appointments with sellers.

Tech stack:
- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: React, Vite, Tailwind CSS, Axios
- Auth: JWT (role-based access)

## Features

### Visitor
- View home and search listings
- View item details
- Register and login

### Buyer
- Search and filter listings
- Book appointments from item details
- View and track appointment status
- Save and view favorite items
- Buyer dashboard with stats and recent activity

### Seller
- Create and manage listings
- View appointment requests
- Accept or reject pending appointments
- Seller dashboard with listing and request stats

### Admin
- Approve or reject listings
- View and manage users
- Manage platform-level resources (routes available)

## Project Structure

Assignment6/
- backend/
- frontend/
- project_spec.md

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB (local or Atlas)

## Environment Setup

### Backend

1. Create backend/.env from backend/.env.example
2. Set values:
- PORT=5000
- MONGO_URI=your_mongodb_connection_string
- JWT_SECRET=your_secure_secret
- JWT_EXPIRES_IN=7d
- CLIENT_URL=http://localhost:5173

### Frontend

1. Create frontend/.env from frontend/.env.example
2. Set value:
- VITE_API_URL=http://localhost:5000/api

## Installation

Run from the repository root:

1. Install root dependencies:
   npm install

2. Install backend dependencies:
   npm install --prefix backend

3. Install frontend dependencies:
   npm install --prefix frontend

## Run the App

### Start both backend and frontend together

From root:

npm run dev

Default URLs:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

Note: If port 5173 is occupied, Vite may use another port (for example 5174).

### Start individually

Backend:
- npm run dev:backend

Frontend:
- npm run dev:frontend

## Seed Sample Data

From backend folder:

- Seed data:
  npm run seed

- Remove seeded data:
  npm run seed:destroy

### Seeded Demo Users

Password for all users:
Pass@123

- Buyer: buyer1@example.com
- Seller: seller1@example.com
- Seller: seller2@example.com
- Admin: admin@example.com

## Available Scripts

### Root
- npm run dev
- npm run dev:backend
- npm run dev:frontend

### Backend
- npm run dev
- npm run start
- npm run seed
- npm run seed:destroy

### Frontend
- npm run dev
- npm run lint
- npm run build
- npm run preview

## API Overview

Base URL:
http://localhost:5000/api

### Auth
- POST /auth/register
- POST /auth/login

### Items
- GET /items
- GET /items/:id
- POST /items (seller)
- PUT /items/:id (seller/admin)
- DELETE /items/:id (seller/admin)

### Appointments
- POST /appointments (buyer)
- GET /appointments/buyer (buyer)
- GET /appointments/seller (seller)
- PUT /appointments/:id (seller/admin)

### Favorites
- GET /favorites (buyer)
- POST /favorites (buyer)
- DELETE /favorites/:id (buyer)

### Admin
- PUT /admin/items/:id/approve
- PUT /admin/items/:id/reject
- GET /admin/users
- DELETE /admin/users/:id

## Appointment Workflow

Buyer flow:
1. Open item details
2. Click Book Appointment
3. Select date and time
4. Submit request
5. Track status in buyer appointments

Seller flow:
1. Open seller appointments page
2. Review pending requests
3. Accept or reject request
4. Status updates for buyer immediately

## Notes

- Backend includes security middleware: Helmet, CORS, rate limiting, input validation.
- JWT token is attached to API requests through Axios interceptor.
- Some admin and management pages may still be extended further based on your next requirements.
