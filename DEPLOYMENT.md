# Deployment Instructions

## Backend Deployment (Render/Railway/Heroku)

1. Push code to GitHub
2. Create new web service
3. Set environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: 5000
   - `FRONTEND_URL`: Your frontend deployment URL
4. Deploy from main branch

## Frontend Deployment (Vercel/Netlify)

1. Push code to GitHub
2. Import frontend folder
3. Set build command: `npm run build`
4. Set build directory: `dist`
5. Add environment variable:
   - `VITE_API_URL`: Your backend deployment URL
6. Deploy

## MongoDB Atlas Setup

1. Create free cluster at mongodb.com/cloud/atlas
2. Create database user
3. Whitelist your IP (or 0.0.0.0/0 for all)
4. Get connection string
5. Add to backend .env file
