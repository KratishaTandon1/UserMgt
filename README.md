# User Management System (MERN)

This is a full-stack MERN application with Role-Based Access Control (RBAC) built for the Purple Merit Technologies Intern Assessment.

## Tech Stack
- Frontend: React, Vite, Context API, Vanilla CSS (Premium Aesthetic UI)
- Backend: Node.js, Express, Mongoose
- Database: MongoDB
- Auth: JWT + bcryptjs

## Prerequisites
- Node.js installed
- MongoDB URI or local instance

## Setup Instructions

### Backend
1. `cd backend`
2. `npm install`
3. Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/usermanagement
   JWT_SECRET=super_secret_key_change_in_prod
   ```
4. Run locally using: `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. Create a `.env` file in the frontend directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Run locally using: `npm run dev`

## Roles & Capabilities
- **Admin**: Create users, edit all users, delete users, access User Management.
- **Manager**: View all users, edit non-admins. Cannot delete users. Access User Management.
- **User**: View and edit own profile. Cannot change role or access User Management.

First user registered via `/api/auth/register` (e.g., Postman) gets assigned the **Admin** role automatically. Subsequent users are assigned the **User** role.

## Deployment Strategy
- Backend can be easily deployed to Render or Railway (use `npm run build` and `npm start`).
- Frontend can be deployed directly via Vercel using default Vite presets.
