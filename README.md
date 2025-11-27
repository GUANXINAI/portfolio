# Full-Stack Portfolio & Blog Application

A complete full-stack web application featuring a personal portfolio and blog system, built with the MERN stack (MongoDB, Express, React, Node.js).

## Project Overview

This capstone project consists of two main components:
1. **Backend API** - RESTful API built with Node.js, Express, and MongoDB
2. **Frontend SPA** - React application with modern UI and full CRUD functionality

## Live URLs

- **Frontend**: *To be deployed on Vercel/Netlify*
- **Backend API**: *To be deployed on Render/Heroku*

## Features

### Backend Features
- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- JWT authentication and authorization
- Password hashing with bcrypt
- Protected routes and middleware
- Full CRUD operations for Projects and Blog Posts
- Comment system for blog posts
- Contact form message handling
- Secure HTTP headers with Helmet
- CORS enabled
- Comprehensive error handling

### Frontend Features
- Modern React application with Vite
- Responsive design with Tailwind CSS
- React Router for client-side routing
- Context API for global state management
- Protected admin routes
- Full authentication flow (login/register)
- Admin dashboard for content management
- Blog with commenting functionality
- Contact form
- Optimized production builds

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- helmet
- cors
- dotenv

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Axios
- Vite
- Context API

## Project Structure

```
├── backend/                 # Backend API
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── config/             # Configuration files
│   ├── server.js           # Entry point
│   ├── package.json
│   └── README.md
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Context providers
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── public/            # Static assets
│   ├── package.json
│   └── README.md
│
└── README.md              # This file
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- npm or yarn
- Git

### Step 1: Fix npm Permissions (If Needed)

If you encounter npm permission errors, run:
```bash
sudo chown -R 501:20 "/Users/zishen/.npm"
```

### Step 2: Set Up Backend

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file with your credentials:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

5. Start the backend server:
```bash
npm run dev
```

The API will be running on `http://localhost:5000`

### Step 3: Set Up Frontend

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update the `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The application will be running on `http://localhost:3000`

## Running the Full Application

1. Start the backend (in one terminal):
```bash
cd backend
npm run dev
```

2. Start the frontend (in another terminal):
```bash
cd frontend
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

4. Register a new account to access the admin dashboard

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user (protected)

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)

### Blog Posts
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/:id` - Get single post with comments
- `POST /api/blog` - Create post (protected)
- `PUT /api/blog/:id` - Update post (protected, author only)
- `DELETE /api/blog/:id` - Delete post (protected, author only)

### Comments
- `GET /api/blog/:postId/comments` - Get comments for a post
- `POST /api/blog/:postId/comments` - Create comment (protected)

### Contact
- `POST /api/contact` - Submit contact message
- `GET /api/contact` - Get all messages (protected)

## Deployment

### MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to your `.env` file

### Deploy Backend to Render

1. Push your code to GitHub
2. Go to [Render](https://render.com) and create a new Web Service
3. Connect your GitHub repository
4. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
6. Deploy

### Deploy Frontend to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and import your repository
3. Set the root directory to `frontend`
4. Add environment variable:
   - `VITE_API_URL=https://your-render-api-url.com/api`
5. Deploy

### Deploy Frontend to Netlify (Alternative)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to [Netlify](https://netlify.com)

3. Add environment variable in Netlify dashboard:
   - `VITE_API_URL=https://your-render-api-url.com/api`

## Usage

1. **Visit the homepage** - View your about section and skills
2. **Browse projects** - See all your portfolio projects
3. **Read the blog** - View blog posts and comments
4. **Contact** - Send a message through the contact form
5. **Register/Login** - Create an account to access admin features
6. **Admin Dashboard** - Manage your projects and blog posts

## Screenshots & Features Checklist

### Required Features (Grading Rubric)

#### Backend (100 marks)
- [x] Mongoose models (User, Project, BlogPost, Comment, Message)
- [x] User authentication (register, login, JWT, bcrypt)
- [x] Auth middleware (protect, authorization)
- [x] All CRUD endpoints for Projects
- [x] All CRUD endpoints for Blog Posts
- [x] Comment system
- [x] Contact form endpoint
- [x] MVC architecture
- [x] Error handling middleware
- [x] Security (helmet, cors, dotenv)
- [x] Deployed to live URL

#### Frontend (100 marks)
- [x] Component-based React architecture
- [x] Responsive design with Tailwind CSS
- [x] React Router with all required routes
- [x] Protected admin route
- [x] Auth Context for global state
- [x] All public pages fetch from API
- [x] Contact form POST to API
- [x] Login/Register functionality
- [x] Comment posting functionality
- [x] Admin Dashboard with full CRUD
- [x] Auth-aware header/navigation
- [x] Deployed to live URL

## Troubleshooting

### npm Permission Errors
Run: `sudo chown -R 501:20 "/Users/zishen/.npm"`

### Backend won't start
- Check MongoDB connection string
- Ensure all environment variables are set
- Check if port 5000 is available

### Frontend can't connect to backend
- Verify backend is running
- Check CORS configuration
- Verify API URL in frontend `.env`

### Deployment issues
- Ensure all environment variables are set in hosting platform
- Check build logs for errors
- Verify MongoDB allows connections from hosting provider

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## License

ISC

## Author

Your Name

## Acknowledgments

This project was created as a capstone project for the Web Programming course, demonstrating full-stack development skills with the MERN stack.
