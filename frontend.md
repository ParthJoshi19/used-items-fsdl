# Frontend Implementation Guide

## Overview
Build a responsive frontend for the Used Items Online Appointment Booking Portal using:

- React.js (Vite)
- TailwindCSS
- Axios
- React Router
- Context API

API base URL should be read from environment: `VITE_API_URL`.

## Project Structure

```text
/frontend
  /components
    Navbar.jsx
    Footer.jsx
    ItemCard.jsx
    AppointmentCard.jsx
    Loader.jsx
    ProtectedRoute.jsx
    RoleProtectedRoute.jsx
  /pages
    HomePage.jsx
    LoginPage.jsx
    RegisterPage.jsx
    ItemDetailsPage.jsx
    SearchResultsPage.jsx
    Dashboard.jsx
    AppointmentsPage.jsx
    FavoritesPage.jsx
    ProfilePage.jsx
    SellerDashboard.jsx
    AddItemPage.jsx
    ManageItemsPage.jsx
    SellerAppointmentsPage.jsx
    AdminDashboard.jsx
    ManageUsersPage.jsx
    ManageListingsPage.jsx
    ManageAppointmentsPage.jsx
  /services
    api.js
    authService.js
    itemService.js
    appointmentService.js
    favoriteService.js
    adminService.js
  /context
    AuthContext.jsx
    ItemContext.jsx
    AppointmentContext.jsx
  /hooks
    useAuth.js
    useItems.js
    useAppointments.js
  /routes
    AppRoutes.jsx
  App.jsx
  main.jsx
  .env
```

## Setup Commands

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm i axios react-router-dom
npm i -D tailwindcss @tailwindcss/vite
```

Configure Tailwind in Vite and import styles in `main.jsx`.

## Environment Variables

Create `.env` in frontend root:

```env
VITE_API_URL=http://localhost:5000/api
```

## Routing Plan

### Public Routes

- /
- /login
- /register
- /items/:id
- /search

### Buyer Routes (protected, role buyer)

- /buyer/dashboard
- /buyer/appointments
- /buyer/favorites
- /buyer/profile

### Seller Routes (protected, role seller)

- /seller/dashboard
- /seller/items/add
- /seller/items
- /seller/appointments

### Admin Routes (protected, role admin)

- /admin/dashboard
- /admin/users
- /admin/listings
- /admin/appointments

## Global Architecture

### Contexts

#### AuthContext
Handles:

- Current user
- JWT token storage and retrieval
- login/register/logout
- role checks and auth state

Store token in localStorage (or secure cookie if backend supports it).

#### ItemContext
Handles:

- Listing fetch with filters
- Item details state
- Seller item CRUD actions

#### AppointmentContext
Handles:

- Book appointment
- Fetch buyer appointments
- Fetch seller appointments
- Update appointment status

## API Layer

Create an Axios instance in `services/api.js`:

- `baseURL = import.meta.env.VITE_API_URL`
- Request interceptor to attach Bearer token
- Optional response interceptor for auto logout on 401

Service modules should be thin wrappers around endpoints:

- authService
- itemService
- appointmentService
- favoriteService
- adminService

## Component Requirements

### Navbar

- Show navigation links based on auth role
- Show login/register when logged out
- Show logout and profile shortcuts when logged in

### ProtectedRoute

- Redirect to /login if not authenticated

### RoleProtectedRoute

- Redirect to unauthorized or dashboard if role mismatch

### ItemCard

- Thumbnail, title, category, price, location, status badge
- View details button
- Favorite toggle for buyers

### AppointmentCard

- Item title, date, time, buyer/seller info, status
- Action buttons based on role and status

### Loader

- Reusable loading spinner/skeleton

## Page-Level Behavior

### HomePage

- Featured approved listings
- Search input + quick filters

### SearchResultsPage

- Query-driven results
- Filter and sort controls
- Pagination

### ItemDetailsPage

- Full listing details
- Gallery
- Appointment booking form (buyer)

### Buyer Dashboard

- Summary cards:
  - total favorites
  - upcoming appointments
  - recent viewed items (optional)

### Seller Dashboard

- Summary cards:
  - total items
  - pending appointment requests
  - approved vs pending listings

### Admin Dashboard

- Summary cards:
  - pending listings
  - users count by role
  - active appointments

## Form Validation

Use controlled components and validate before submit:

- Login/register: required fields + email format
- Add/edit item: required fields + numeric price
- Appointment form: date/time/item required

Show inline validation errors and API error feedback.

## State and UX Guidelines

- Handle loading, empty, and error states for every async page
- Use toast notifications for success/error feedback
- Disable submit buttons while requests are in progress
- Optimistically update UI for favorites when possible

## Security and Access Rules

- Never trust frontend checks alone; backend must enforce roles
- Hide unauthorized actions in UI to improve UX
- Clear token and user context on logout or invalid token

## Styling Guidance

- Use Tailwind utility classes with consistent spacing scale
- Create shared container and card patterns
- Ensure responsive layouts for mobile, tablet, desktop
- Keep color coding for statuses consistent:
  - pending: amber
  - accepted/approved: green
  - rejected: red
  - completed: blue/neutral

## Testing Checklist

- Auth flow:
  - register/login/logout
  - protected route redirection
- Buyer flow:
  - browse/search/details
  - favorite add/remove
  - appointment booking and history
- Seller flow:
  - add/edit/delete items
  - view and update appointment requests
- Admin flow:
  - approve/reject listings
  - view/delete users
- Error handling:
  - failed network requests
  - unauthorized responses

## Optional Advanced UI Features

- Calendar-based appointment view
- Real-time appointment updates (Socket.io)
- Search autocomplete suggestions
- Image upload with preview and drag-drop

## Deployment Notes

- Frontend hosting: Vercel or Netlify
- Set environment variable `VITE_API_URL` to production backend URL
- Enable SPA fallback routing on the host platform
