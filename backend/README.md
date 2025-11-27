# Portfolio & Blog API

A secure, robust RESTful API built with Node.js, Express, and MongoDB for managing a personal portfolio and blog.

## Live API URL

*To be deployed on Render/Heroku*

## Features

- User authentication and authorization with JWT
- Portfolio project management (CRUD operations)
- Blog system with full CRUD functionality
- Comment system for blog posts
- Contact form message handling
- Secure password hashing with bcrypt
- Protected routes and authorization middleware
- Error handling and validation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB Atlas** - Cloud database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

## Installation

1. Clone the repository
2. Navigate to the backend directory
3. Install dependencies:
```bash
npm install
```

4. Create a `.env` file in the backend directory with the following variables:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

5. Run the server:
```bash
npm run dev    # Development mode with nodemon
npm start      # Production mode
```

## API Endpoints

### Authentication

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/users/register` | Public | Register a new user |
| POST | `/api/users/login` | Public | Login user & get token |
| GET | `/api/users/me` | Private | Get current user |

**Register/Login Request Body:**
```json
{
  "username": "john",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "username": "john",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Projects

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/projects` | Public | Get all projects |
| GET | `/api/projects/:id` | Public | Get single project |
| POST | `/api/projects` | Private | Create new project |
| PUT | `/api/projects/:id` | Private | Update project |
| DELETE | `/api/projects/:id` | Private | Delete project |

**Create/Update Project Request Body:**
```json
{
  "title": "My Awesome Project",
  "description": "A description of the project",
  "imageUrl": "https://example.com/image.png",
  "repoUrl": "https://github.com/user/repo",
  "liveUrl": "https://example.com"
}
```

### Blog Posts

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/blog` | Public | Get all blog posts |
| GET | `/api/blog/:id` | Public | Get single post with comments |
| POST | `/api/blog` | Private | Create new post |
| PUT | `/api/blog/:id` | Private* | Update post (author only) |
| DELETE | `/api/blog/:id` | Private* | Delete post (author only) |

*Only the original author can update or delete their own posts.

**Create/Update Blog Post Request Body:**
```json
{
  "title": "My Blog Post Title",
  "content": "The content of the blog post goes here..."
}
```

### Comments

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/blog/:postId/comments` | Public | Get all comments for a post |
| POST | `/api/blog/:postId/comments` | Private | Create new comment |

**Create Comment Request Body:**
```json
{
  "body": "This is a comment on the blog post"
}
```

### Contact Messages

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/contact` | Public | Submit contact form |
| GET | `/api/contact` | Private | Get all messages (admin) |

**Contact Form Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to get in touch..."
}
```

## Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

The token is returned when you register or login. Include it in all requests to protected endpoints.

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

## Database Models

### User
- username (String, required, unique)
- email (String, required, unique)
- password (String, required, hashed)

### Project
- title (String, required)
- description (String, required)
- imageUrl (String, optional)
- repoUrl (String, optional)
- liveUrl (String, optional)
- user (ObjectId, ref: User)

### BlogPost
- title (String, required)
- content (String, required)
- author (ObjectId, ref: User)
- timestamps (auto)

### Comment
- body (String, required)
- author (ObjectId, ref: User)
- post (ObjectId, ref: BlogPost)
- timestamps (auto)

### Message
- name (String, required)
- email (String, required)
- message (String, required)
- timestamps (auto)

## Security Features

- Password hashing with bcrypt
- JWT authentication
- Helmet for secure HTTP headers
- CORS enabled
- MongoDB injection protection
- Input validation

## License

ISC
