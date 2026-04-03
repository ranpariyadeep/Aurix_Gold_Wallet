# DEPLOYMENT GUIDE - Render Backend

## MongoDB Atlas Setup
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create Free M0 cluster
# 3. Get connection string like:
# mongodb+srv://username:password@cluster.mongodb.net/aurix?retryWrites=true&w=majority

## Render Environment Variables
# Copy all these into Render dashboard:

PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/aurix?retryWrites=true&w=majority
JWT_SECRET=your-random-secret-key-generate-with-openssl-rand-base64-32
JWT_EXPIRY=7d
GOLD_PRICE_PER_GRAM=65
CURRENCY=EUR
CORS_ORIGIN=https://YOUR_VERCEL_URL.vercel.app

## Vercel Environment Variables
# Add this to Vercel dashboard:

VITE_API_BASE_URL=https://YOUR_RENDER_BACKEND.onrender.com/api

## Deployment Links
# Frontend: https://YOUR_PROJECT.vercel.app
# Backend: https://YOUR_BACKEND.onrender.com
# Database: MongoDB Atlas (https://cloud.mongodb.com)
