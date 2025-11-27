# Full-Stack Portfolio - Frontend

A modern, responsive React application for a personal portfolio and blog, built with React, React Router, Tailwind CSS, and Vite.

## Live Frontend URL

*To be deployed on Vercel/Netlify*

## Live Backend API URL

*Backend API deployed on Render/Heroku*

## Features

- Responsive, modern UI built with React and Tailwind CSS
- Client-side routing with React Router
- Global authentication state management with Context API
- Protected routes for admin dashboard
- Full CRUD operations for projects and blog posts
- User authentication (login/register)
- Blog with commenting system
- Contact form integration
- Optimized production build with Vite

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Vite** - Build tool and dev server
- **Context API** - Global state management

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend root directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your backend API URL:
```
VITE_API_URL=http://localhost:5000/api
```

For production, use your deployed backend URL:
```
VITE_API_URL=https://your-api-url.com/api
```

## Running Locally

1. Make sure your backend API is running on `http://localhost:5000`

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Building for Production

Create an optimized production build:
```bash
npm run build
```

The build output will be in the `dist` directory.

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── Projects.jsx
│   │   ├── Blog.jsx
│   │   ├── BlogDetail.jsx
│   │   ├── Contact.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Admin.jsx
│   ├── context/        # React Context
│   │   └── AuthContext.jsx
│   ├── utils/          # Utility functions
│   │   └── api.js
│   ├── App.jsx         # Main app component with routes
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── .env.example        # Environment variables template
├── package.json
├── vite.config.js      # Vite configuration
└── tailwind.config.js  # Tailwind configuration
```

## Routes

| Route | Component | Access | Description |
|-------|-----------|--------|-------------|
| `/` | Home | Public | Landing page with about section |
| `/projects` | Projects | Public | Display all portfolio projects |
| `/blog` | Blog | Public | List of all blog posts |
| `/blog/:id` | BlogDetail | Public | Single blog post with comments |
| `/contact` | Contact | Public | Contact form |
| `/login` | Login | Public | User login page |
| `/register` | Register | Public | User registration page |
| `/admin` | Admin | Protected | Dashboard for managing content |

## Key Features

### Authentication Flow
- User registration with validation
- Secure login with JWT
- Token stored in localStorage
- Auto-redirect for authenticated users
- Protected admin routes

### Context API
- Global authentication state
- User data management
- Login/logout functions
- Token management

### API Integration
All API calls are handled through the configured Axios instance (`src/utils/api.js`):
- Automatic JWT token inclusion
- Centralized API URL configuration
- Error handling

### Admin Dashboard
- Tabbed interface for managing Projects and Blog
- Create, Read, Update, Delete operations
- Real-time updates
- Form validation

### Protected Routes
- Redirect to login if not authenticated
- Loading state while verifying token
- Secure access to admin dashboard

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API base URL | http://localhost:5000/api |

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Visit [Vercel](https://vercel.com) and import your repository

3. Configure environment variables:
   - Add `VITE_API_URL` with your deployed backend URL

4. Deploy

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

3. Configure environment variables in Netlify dashboard:
   - Add `VITE_API_URL` with your deployed backend URL

Or use Netlify CLI:
```bash
netlify deploy --prod
```

## Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use Tailwind utility classes for styling

### State Management
- Local state with `useState` for component-specific data
- Context API for global authentication state
- API calls with `useEffect` for data fetching

## Troubleshooting

### CORS Issues
Make sure your backend has CORS enabled and allows requests from your frontend URL.

### API Connection Issues
Verify that:
1. Backend is running
2. `.env` file has correct API URL
3. No firewall blocking connections

### Build Issues
Clear node_modules and reinstall:
```bash
rm -rf node_modules
npm install
```

## License

ISC

## Contact

For questions or issues, please use the contact form in the application.
