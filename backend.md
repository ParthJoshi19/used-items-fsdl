# Backend Implementation Guide

## Overview
Build a REST API for a Used Items Online Appointment Booking Portal using:

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication

Base URL: `/api`

## Project Structure

```text
/backend
  /config
    db.js
  /controllers
    authController.js
    itemController.js
    appointmentController.js
    favoriteController.js
    adminController.js
  /middleware
    authMiddleware.js
    roleMiddleware.js
    errorMiddleware.js
    validateRequest.js
  /models
    User.js
    Item.js
    Appointment.js
    Favorite.js
  /routes
    authRoutes.js
    itemRoutes.js
    appointmentRoutes.js
    favoriteRoutes.js
    adminRoutes.js
  /services
  /utils
    generateToken.js
    apiFeatures.js
  .env
  server.js
  package.json
```

## Required Packages

```bash
npm i express mongoose bcryptjs jsonwebtoken cors helmet express-rate-limit dotenv morgan
npm i express-validator
npm i -D nodemon
```

## Environment Variables

Create `.env` in backend root:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

## Data Models

### User
Fields:

- name: String, required
- email: String, required, unique, lowercase
- password: String, required, min length 6, hashed with bcrypt
- role: enum [buyer, seller, admin], default buyer
- phone: String, optional
- timestamps: true

### Item
Fields:

- title: String, required
- category: enum [car, bike, electronics, furniture], required
- description: String, required
- price: Number, required, min 0
- location: String, required
- images: [String]
- sellerId: ObjectId ref User, required
- status: enum [pending, approved, rejected], default pending
- timestamps: true

### Appointment
Fields:

- itemId: ObjectId ref Item, required
- buyerId: ObjectId ref User, required
- sellerId: ObjectId ref User, required
- appointmentDate: Date, required
- appointmentTime: String, required
- status: enum [pending, accepted, rejected, completed], default pending
- notes: String, optional
- timestamps: true

### Favorite
Fields:

- userId: ObjectId ref User, required
- itemId: ObjectId ref Item, required
- unique compound index: `{ userId: 1, itemId: 1 }`
- timestamps: true

## Middleware

### Authentication Middleware

`authorizeUser()` should:

- Read Bearer token from Authorization header
- Verify JWT
- Load user from database
- Attach user info to `req.user`
- Return 401 for invalid or missing token

### Role Middleware

`authorizeRoles(...roles)` should:

- Check `req.user.role`
- Allow only if role is in provided roles
- Return 403 otherwise

### Error Middleware

Centralized error handler should return JSON in this format:

```json
{
  "success": false,
  "message": "Error message"
}
```

## API Endpoints

### Auth

- POST `/api/auth/register`
  - Body: name, email, password, role
  - Response: user + token
- POST `/api/auth/login`
  - Body: email, password
  - Response: user + token

### Items

- POST `/api/items` (seller only)
- GET `/api/items`
  - Query support:
    - category
    - minPrice
    - maxPrice
    - location
    - keyword (search in title/description)
    - page, limit, sort
- GET `/api/items/:id`
- PUT `/api/items/:id` (seller owner or admin)
- DELETE `/api/items/:id` (seller owner or admin)

### Appointments

- POST `/api/appointments` (buyer only)
- GET `/api/appointments/buyer` (buyer only)
- GET `/api/appointments/seller` (seller only)
- PUT `/api/appointments/:id`
  - Seller can set accepted/rejected/completed
  - Buyer can cancel if still pending (optional rule)

### Favorites

- POST `/api/favorites` (buyer)
- DELETE `/api/favorites/:id` (buyer)
- GET `/api/favorites` (buyer)

### Admin

- PUT `/api/admin/items/:id/approve` (admin)
- PUT `/api/admin/items/:id/reject` (admin)
- GET `/api/admin/users` (admin)
- DELETE `/api/admin/users/:id` (admin)

## Validation Rules

Use `express-validator` for request payload validation:

- Register: valid name, email, password length >= 6, role in allowed set
- Login: email/password required
- Item create/update: title/category/description/price/location required
- Appointment booking: itemId/date/time required
- Favorite add: itemId required

Return 400 with validation errors in a consistent shape.

## Security Requirements

Apply these middlewares globally in `server.js`:

- `helmet()`
- `cors({ origin: CLIENT_URL, credentials: true })`
- `express-rate-limit` (for auth and optionally global)
- `express.json({ limit: "1mb" })`

Other requirements:

- Hash passwords with bcrypt before save
- Never return password hash in API responses
- Keep JWT secret in environment variables only

## Suggested Controller Responsibilities

- authController:
  - register
  - login
- itemController:
  - createItem
  - getItems
  - getItemById
  - updateItem
  - deleteItem
- appointmentController:
  - bookAppointment
  - getBuyerAppointments
  - getSellerAppointments
  - updateAppointmentStatus
- favoriteController:
  - addFavorite
  - removeFavorite
  - getFavorites
- adminController:
  - approveListing
  - rejectListing
  - getAllUsers
  - deleteUser

## Suggested HTTP Status Codes

- 200: success read/update
- 201: resource created
- 400: validation failure
- 401: authentication required
- 403: forbidden action
- 404: resource not found
- 409: duplicate resource conflict
- 500: server error

## Server Bootstrap Flow

1. Load environment variables
2. Connect MongoDB
3. Configure security middlewares
4. Register routes under `/api`
5. Register not-found and error handlers
6. Start server on `PORT`

## Testing Checklist

- Register/login for buyer, seller, admin
- Seller can create item and item defaults to pending
- Admin can approve/reject listings
- Buyer can only book approved items
- Seller can view and update own appointment requests
- Favorites cannot be duplicated for same buyer-item pair
- Unauthorized and forbidden routes are blocked properly

## Optional Advanced Features

- Cloudinary image uploads
- Email notifications on appointment updates
- Socket.io for real-time appointment status
- Pagination + sorting + advanced filtering
- Audit logs for admin actions

## Deployment Notes

- Backend hosting: Render, Railway, or AWS EC2
- Database: MongoDB Atlas
- Set production CORS origin to frontend domain
- Use process manager (PM2 or platform managed runtime)
