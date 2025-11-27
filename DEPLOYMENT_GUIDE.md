# Deployment Guide

This guide will walk you through deploying both the backend API and frontend application to production.

## Prerequisites

Before deploying, ensure you have:
- A GitHub account
- A MongoDB Atlas account (free tier is fine)
- Accounts on hosting platforms:
  - Render or Heroku (for backend)
  - Vercel or Netlify (for frontend)

## Step 1: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or log in
3. Create a new cluster (free tier M0 is sufficient)
4. Once the cluster is created:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string (it looks like: `mongodb+srv://username:<password>@cluster.mongodb.net/`)
   - Replace `<password>` with your database user password
   - Replace the database name (after the last `/`) with `portfolio` or your preferred name
   - Save this connection string for later

5. Configure Network Access:
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (or add specific IPs)
   - Click "Confirm"

## Step 2: Deploy Backend to Render

### Option A: Deploy via GitHub (Recommended)

1. **Push your code to GitHub**:
```bash
cd backend
git init
git add .
git commit -m "Initial backend commit"
git remote add origin https://github.com/yourusername/portfolio-backend.git
git push -u origin main
```

2. **Go to Render**:
   - Visit [render.com](https://render.com)
   - Sign up or log in with GitHub
   - Click "New +" → "Web Service"

3. **Connect your repository**:
   - Select your backend repository
   - Or provide the repository URL

4. **Configure the service**:
   - **Name**: portfolio-api (or any name)
   - **Region**: Choose closest to your location
   - **Branch**: main
   - **Root Directory**: `backend` (if monorepo) or leave blank
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. **Add Environment Variables**:
   Click "Advanced" → "Add Environment Variable"

   Add these variables:
   - `MONGO_URI` = Your MongoDB Atlas connection string
   - `JWT_SECRET` = A long random string (e.g., `your-super-secret-jwt-key-12345`)
   - `NODE_ENV` = `production`
   - `PORT` = `5000` (optional, Render auto-assigns)

6. **Deploy**:
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Once deployed, you'll get a URL like: `https://your-app.onrender.com`
   - Save this URL!

7. **Test the API**:
   Visit: `https://your-app.onrender.com/api/projects`

   You should see: `{"success":true,"count":0,"data":[]}`

### Option B: Deploy to Heroku (Alternative)

1. **Install Heroku CLI**:
```bash
brew install heroku/brew/heroku  # macOS
# or download from https://devcenter.heroku.com/articles/heroku-cli
```

2. **Login and create app**:
```bash
cd backend
heroku login
heroku create your-portfolio-api
```

3. **Set environment variables**:
```bash
heroku config:set MONGO_URI="your-mongodb-connection-string"
heroku config:set JWT_SECRET="your-secret-key"
heroku config:set NODE_ENV=production
```

4. **Deploy**:
```bash
git push heroku main
```

## Step 3: Deploy Frontend to Vercel

1. **Update frontend environment**:

   In `frontend/.env`:
   ```
   VITE_API_URL=https://your-render-app.onrender.com/api
   ```

   Replace with your actual backend URL from Step 2.

2. **Push to GitHub**:
```bash
cd frontend
git init
git add .
git commit -m "Initial frontend commit"
git remote add origin https://github.com/yourusername/portfolio-frontend.git
git push -u origin main
```

3. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "Add New" → "Project"
   - Import your frontend repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend` (if monorepo) or leave blank
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`

4. **Add Environment Variables**:
   - Click "Environment Variables"
   - Add: `VITE_API_URL` = `https://your-render-app.onrender.com/api`
   - Click "Add"

5. **Deploy**:
   - Click "Deploy"
   - Wait for build (2-5 minutes)
   - You'll get a URL like: `https://your-app.vercel.app`

6. **Test the deployment**:
   - Visit your Vercel URL
   - Try registering a new account
   - Test creating a project in the admin dashboard
   - Test creating a blog post

### Option B: Deploy to Netlify (Alternative)

1. **Build the project**:
```bash
cd frontend
npm run build
```

2. **Deploy via Netlify CLI**:
```bash
npm install -g netlify-cli
netlify login
netlify deploy
# Follow prompts and select 'dist' as the publish directory
netlify deploy --prod
```

3. **Or deploy via Netlify Dashboard**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop your `dist` folder
   - Go to Site settings → Environment variables
   - Add: `VITE_API_URL` = your backend URL

## Step 4: Update CORS (Important!)

After deploying, update your backend CORS settings:

In `backend/server.js`, update the CORS configuration:

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-frontend.vercel.app',  // Add your Vercel URL
    'https://your-frontend.netlify.app'  // Or your Netlify URL
  ],
  credentials: true
}));
```

Commit and push this change to trigger a redeployment on Render.

## Step 5: Final Testing

Test all functionality on your live site:

1. **Public Pages**:
   - [ ] Homepage loads correctly
   - [ ] Projects page displays (even if empty)
   - [ ] Blog page displays (even if empty)
   - [ ] Contact form works (check MongoDB for the message)

2. **Authentication**:
   - [ ] Register a new account
   - [ ] Login with the account
   - [ ] Access admin dashboard

3. **Admin Dashboard**:
   - [ ] Create a new project
   - [ ] Edit the project
   - [ ] Delete the project
   - [ ] Create a blog post
   - [ ] Edit the blog post
   - [ ] Delete the blog post

4. **Blog Features**:
   - [ ] View blog post detail page
   - [ ] Post a comment (when logged in)
   - [ ] Comments display correctly

## Troubleshooting

### Backend Issues

**"Application Error" on Render**:
- Check logs in Render dashboard
- Verify all environment variables are set
- Ensure MongoDB allows connections from anywhere (0.0.0.0/0)

**MongoDB connection fails**:
- Check MongoDB Atlas network access
- Verify connection string is correct
- Check database user credentials

### Frontend Issues

**"Network Error" or CORS issues**:
- Verify backend CORS includes frontend URL
- Check that `VITE_API_URL` is set correctly
- Ensure backend is running

**Build fails on Vercel**:
- Check build logs
- Ensure all dependencies are in `package.json`
- Try building locally first: `npm run build`

**Environment variables not working**:
- Remember: Vite requires `VITE_` prefix
- Redeploy after adding environment variables

## Monitoring Your Deployment

### Render
- Check logs: Dashboard → Your Service → Logs
- Monitor metrics: Dashboard → Your Service → Metrics

### Vercel
- View deployments: Dashboard → Your Project → Deployments
- Check function logs: Dashboard → Your Project → Functions

### MongoDB Atlas
- Monitor database: Clusters → Metrics
- View collections: Clusters → Browse Collections

## Updating Your Deployment

### Update Backend:
```bash
cd backend
git add .
git commit -m "Update backend"
git push
```
Render will automatically redeploy.

### Update Frontend:
```bash
cd frontend
git add .
git commit -m "Update frontend"
git push
```
Vercel will automatically redeploy.

## Custom Domain (Optional)

### For Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

### For Render:
1. Go to Service → Settings → Custom Domains
2. Add your domain
3. Configure DNS settings

## Security Checklist

- [ ] MongoDB Network Access is configured
- [ ] JWT_SECRET is a strong, random string
- [ ] Environment variables are not committed to Git
- [ ] HTTPS is enabled (automatic on Vercel/Render)
- [ ] CORS is configured properly
- [ ] No sensitive data in frontend code

## Submission

For your capstone project submission, provide:

1. **Live URLs**:
   - Frontend: `https://your-app.vercel.app`
   - Backend: `https://your-api.onrender.com`

2. **GitHub Repositories**:
   - Frontend repo URL
   - Backend repo URL

3. **README files** (already created in both projects)

4. **Test Account** (optional but helpful for grading):
   - Email: `test@example.com`
   - Password: `testpass123`

Congratulations! Your full-stack portfolio is now live! 🎉
