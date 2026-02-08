# Lead Generation Panel

A MERN stack lead generation system with landing page and admin panel.

## Features

- 🌐 Public landing page with business introduction
- 📝 Lead submission form with client-side validation
- 🔐 Admin authentication (username: admin, password: admin123)
- 📊 Admin dashboard to view all leads
- 🔍 Filter leads by service type
- 💾 MongoDB database for lead storage

## Technologies

**Frontend:** React, Vite, React Router, Plain CSS  
**Backend:** Node.js, Express, MongoDB, Mongoose  
**Deployment:** Vercel (Frontend), Render (Backend)

## Setup Instructions

### Backend
```bash
cd backend
npm install
npm start
```
Backend runs on http://localhost:5000

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on http://localhost:5173

## Live URLs

- Frontend: temp-host.centralindia.cloudapp.azure.com
- Backend: temp-host.centralindia.cloudapp.azure.com

## Configuration

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## Admin Credentials

- Username: `admin`
- Password: `admin123`

## Time Taken

Started: 2026-02-08 14:01:31 IST
