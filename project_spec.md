# Used Items Online Appointment Booking Portal

## Project Overview

This project is a **Used Items Appointment Booking Portal** designed for platforms where users can browse second-hand items (cars, bikes, electronics, etc.) and schedule appointments with sellers for viewing or purchase discussions.

The system includes:

* User authentication
* Seller dashboard
* Item listing management
* Appointment scheduling system
* Admin moderation panel

This specification is designed so **GitHub Copilot can generate both frontend and backend automatically** using:

Backend Stack:

* Node.js
* Express.js
* MongoDB (Mongoose)

Frontend Stack:

* React.js
* TailwindCSS
* Axios

---

# System Roles

## 1. Visitor

Can:

* Browse listings
* View item details
* Register/Login

## 2. Buyer

Can:

* Search items
* Filter listings
* Book appointments
* Manage appointments
* Save favorites

## 3. Seller

Can:

* Add items
* Edit items
* Delete items
* Manage appointment requests

## 4. Admin

Can:

* Approve listings
* Remove listings
* Manage users
* Monitor bookings

---

# Folder Structure

## Backend

```
/backend
    /config
    /controllers
    /middleware
    /models
    /routes
    /services
    /utils
    server.js
```

## Frontend

```
/frontend
    /components
    /pages
    /services
    /context
    /hooks
    /routes
    App.jsx
    main.jsx
```

---

# Database Schema (MongoDB)

## User Schema

```
name
email
password
role (buyer | seller | admin)
phone
createdAt
```

## Item Schema

```
title
category (car | bike | electronics | furniture)
description
price
location
images[]
sellerId
status (pending | approved | rejected)
createdAt
```

## Appointment Schema

```
itemId
buyerId
sellerId
appointmentDate
appointmentTime
status (pending | accepted | rejected | completed)
notes
createdAt
```

## Favorite Schema

```
userId
itemId
```

---

# Backend Features (Express + Node.js)

## Authentication APIs

### Register

POST /api/auth/register

```
name
email
password
role
```

### Login

POST /api/auth/login

```
email
password
```

Returns:

```
JWT Token
```

---

# Item APIs

## Create Item

POST /api/items

Seller only

```
title
category
description
price
location
images
```

## Get All Items

GET /api/items

Supports filters:

```
category
price range
location
search keyword
```

## Get Item Details

GET /api/items/:id

## Update Item

PUT /api/items/:id

## Delete Item

DELETE /api/items/:id

---

# Appointment APIs

## Book Appointment

POST /api/appointments

```
itemId
appointmentDate
appointmentTime
notes
```

## Get Buyer Appointments

GET /api/appointments/buyer

## Get Seller Appointments

GET /api/appointments/seller

## Update Appointment Status

PUT /api/appointments/:id

```
status
```

---

# Favorites APIs

## Add Favorite

POST /api/favorites

```
itemId
```

## Remove Favorite

DELETE /api/favorites/:id

## Get Favorites

GET /api/favorites

---

# Admin APIs

## Approve Listing

PUT /api/admin/items/:id/approve

## Reject Listing

PUT /api/admin/items/:id/reject

## Get All Users

GET /api/admin/users

## Delete User

DELETE /api/admin/users/:id

---

# Middleware Required

## Auth Middleware

Validates JWT

```
authorizeUser()
```

## Role Middleware

```
authorizeRoles("admin")
authorizeRoles("seller")
authorizeRoles("buyer")
```

---

# Backend Models (Mongoose)

Create models:

```
User.js
Item.js
Appointment.js
Favorite.js
```

Each model must include:

* schema
* validation
* timestamps

---

# Frontend Pages (React)

## Public Pages

```
HomePage
LoginPage
RegisterPage
ItemDetailsPage
SearchResultsPage
```

## Buyer Pages

```
Dashboard
AppointmentsPage
FavoritesPage
ProfilePage
```

## Seller Pages

```
SellerDashboard
AddItemPage
ManageItemsPage
SellerAppointmentsPage
```

## Admin Pages

```
AdminDashboard
ManageUsersPage
ManageListingsPage
ManageAppointmentsPage
```

---

# React Components

Reusable Components:

```
Navbar
Footer
ItemCard
AppointmentCard
Loader
ProtectedRoute
RoleProtectedRoute
```

---

# State Management

Use:

```
React Context API
```

Contexts:

```
AuthContext
ItemContext
AppointmentContext
```

---

# Environment Variables

Backend .env

```
PORT=5000
MONGO_URI=
JWT_SECRET=
```

Frontend .env

```
VITE_API_URL=http://localhost:5000/api
```

---

# Security Features

Implement:

```
JWT authentication
Password hashing (bcrypt)
Role-based authorization
Input validation
Helmet
CORS
Rate limiting
```

---

# Optional Advanced Features (Recommended)

```
Image upload using Cloudinary
Email notifications for appointment confirmation
Calendar view for bookings
Real-time appointment updates using Socket.io
Search autocomplete
Pagination
Sorting filters
```

---

# Deployment Strategy

Backend:

```
Render / Railway / AWS EC2
```

Frontend:

```
Vercel / Netlify
```

Database:

```
MongoDB Atlas
```

---

# Copilot Backend Generation Instructions

Copilot should:

```
Generate Express server
Connect MongoDB
Create Mongoose schemas
Create controllers
Create routes
Apply middleware
Implement JWT auth
```

---

# Copilot Frontend Generation Instructions

Copilot should:

```
Create React app using Vite
Create routing using React Router
Create dashboard layouts
Implement protected routes
Connect APIs using Axios
Create reusable components
Implement Context API auth flow
```

---

# Future Enhancements

```
Payment integration
AI price recommendation
Chat between buyer and seller
Mobile app version
Multi-language support
```
