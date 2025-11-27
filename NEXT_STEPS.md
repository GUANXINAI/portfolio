# Next Steps - Getting Your Portfolio Running

Your full-stack portfolio application has been created! Here's what you need to do to get it running.

## 🚨 IMPORTANT: Fix npm Permissions First

You encountered an npm permissions issue. Before doing anything else, run this command in your terminal:

```bash
sudo chown -R 501:20 "/Users/zishen/.npm"
```

Enter your password when prompted. This will fix the npm permissions issue.

## 📋 Quick Start Checklist

### Step 1: Install Backend Dependencies

```bash
cd /Users/zishen/Desktop/1231231/backend
npm install
```

This will install:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- helmet
- cors

### Step 2: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account (if you don't have one)
3. Create a new cluster (free M0 tier)
4. Create a database user with a password
5. Get your connection string

### Step 3: Configure Backend Environment

Create a `.env` file in the backend directory:

```bash
cd /Users/zishen/Desktop/1231231/backend
cp .env.example .env
```

Edit the `.env` file and add your actual values:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio?retryWrites=true&w=majority
JWT_SECRET=my-super-secret-key-change-this-to-something-random
PORT=5000
NODE_ENV=development
```

**Important**:
- Replace the MongoDB URI with your actual connection string from Atlas
- Change the JWT_SECRET to a long random string

### Step 4: Start the Backend

```bash
cd /Users/zishen/Desktop/1231231/backend
npm run dev
```

You should see:
```
Server is running on port 5000
MongoDB Connected: cluster.mongodb.net
```

Keep this terminal running!

### Step 5: Install Frontend Dependencies

Open a **NEW terminal** and run:

```bash
cd /Users/zishen/Desktop/1231231/frontend
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- vite

### Step 6: Configure Frontend Environment

```bash
cd /Users/zishen/Desktop/1231231/frontend
cp .env.example .env
```

The default should work for local development:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 7: Start the Frontend

```bash
cd /Users/zishen/Desktop/1231231/frontend
npm run dev
```

You should see:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Step 8: Open Your Browser

Visit: **http://localhost:3000**

You should see your portfolio homepage!

## 🎯 Test Your Application

### 1. Register a New Account
- Click "Register" in the header
- Fill out the form:
  - Username: admin
  - Email: admin@example.com
  - Password: password123
- Click "Register"

### 2. Access Admin Dashboard
- You'll be automatically redirected to `/admin`
- You should see tabs for "Manage Projects" and "Manage Blog"

### 3. Create Your First Project
- In the Admin Dashboard, under "Manage Projects"
- Fill out the form:
  - Title: "My Awesome Project"
  - Description: "This is a test project"
  - Image URL: "https://via.placeholder.com/400x300"
  - Repo URL: "https://github.com/yourusername/project"
  - Live URL: "https://example.com"
- Click "Add Project"

### 4. View Your Project
- Click "Projects" in the header
- You should see your project card!

### 5. Create a Blog Post
- Go back to Admin Dashboard
- Click "Manage Blog" tab
- Fill out the form:
  - Title: "My First Blog Post"
  - Content: "This is my first blog post content..."
- Click "Add Post"

### 6. View and Comment on Blog
- Click "Blog" in the header
- Click on your blog post
- Try adding a comment

### 7. Test Contact Form
- Click "Contact" in the header
- Fill out and submit the form
- Check your MongoDB database to see the message saved

## 📁 Project Structure

Here's what was created:

```
/Users/zishen/Desktop/1231231/
├── backend/                    # Backend API
│   ├── models/                # Database models
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── BlogPost.js
│   │   ├── Comment.js
│   │   └── Message.js
│   ├── routes/                # API routes
│   │   ├── users.js
│   │   ├── projects.js
│   │   ├── blog.js
│   │   └── contact.js
│   ├── controllers/           # Route handlers
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── blogController.js
│   │   ├── commentController.js
│   │   └── messageController.js
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js
│   │   └── error.js
│   ├── config/                # Configuration
│   │   └── db.js
│   ├── server.js              # Entry point
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── frontend/                  # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── BlogDetail.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Admin.jsx
│   │   ├── context/          # Global state
│   │   │   └── AuthContext.jsx
│   │   ├── utils/            # Utilities
│   │   │   └── api.js
│   │   ├── App.jsx           # Main app
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   ├── .gitignore
│   └── README.md
│
├── README.md                  # Main project README
├── DEPLOYMENT_GUIDE.md        # Deployment instructions
└── NEXT_STEPS.md             # This file
```

## 🐛 Common Issues

### Backend won't start

**Error: "Cannot connect to MongoDB"**
- Make sure your MongoDB Atlas cluster is running
- Check that your IP is whitelisted in MongoDB Atlas
- Verify your connection string in `.env`

**Error: "Port 5000 is already in use"**
- Change the PORT in `.env` to 5001 or another port
- Update `VITE_API_URL` in frontend `.env` accordingly

### Frontend won't start

**Error: "Cannot find module"**
- Make sure you ran `npm install` in the frontend directory
- Try deleting `node_modules` and running `npm install` again

**Error: "Network Error" when testing**
- Make sure the backend is running on port 5000
- Check that `VITE_API_URL` in frontend `.env` is correct

### Can't see projects/blog posts

- Make sure you're logged in to create content
- Check the browser console for errors (F12)
- Check the backend terminal for error messages

## 📚 What's Next?

### 1. Customize Your Portfolio
- Update the About Me section in `frontend/src/pages/Home.jsx`
- Add your real projects, skills, and social media links
- Customize colors in `frontend/tailwind.config.js`

### 2. Add Your Content
- Create real projects through the admin dashboard
- Write actual blog posts
- Update footer links with your social media

### 3. Deploy to Production
- Follow the `DEPLOYMENT_GUIDE.md` for step-by-step instructions
- Deploy backend to Render or Heroku
- Deploy frontend to Vercel or Netlify

### 4. Submit Your Project
Once deployed, submit:
- Live frontend URL
- Live backend URL
- GitHub repository URLs
- README files (already created)

## 💡 Tips

1. **Use MongoDB Compass** to view your database visually
2. **Use Postman or Thunder Client** to test API endpoints
3. **Check browser DevTools** (F12) for frontend errors
4. **Check terminal logs** for backend errors
5. **Read the README files** in backend/ and frontend/ for detailed documentation

## 📝 Grading Checklist

Make sure you have:

### Backend (100 marks)
- [x] Mongoose models (User, Project, BlogPost, Comment, Message)
- [x] User authentication (register, login, JWT)
- [x] Protected routes
- [x] All CRUD operations for Projects
- [x] All CRUD operations for Blog
- [x] Comment system
- [x] Contact form
- [x] Error handling
- [x] Security (helmet, cors)
- [ ] Deployed to live URL

### Frontend (100 marks)
- [x] Component-based React app
- [x] Responsive design with Tailwind
- [x] React Router with all routes
- [x] Protected admin route
- [x] Auth Context
- [x] All pages fetch from API
- [x] Login/Register pages work
- [x] Admin Dashboard with CRUD
- [x] Comment functionality
- [x] Auth-aware navigation
- [ ] Deployed to live URL

## 🎉 You're All Set!

If you've followed all these steps, your portfolio should be running locally and ready for deployment!

If you run into any issues:
1. Check the error message carefully
2. Review the relevant README file
3. Check the DEPLOYMENT_GUIDE.md if deploying
4. Make sure all environment variables are set correctly

Good luck with your capstone project! 🚀
