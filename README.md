# Kanban Task Management System

A production-ready, full-stack Kanban-based task management application with secure JWT authentication, user-specific tasks, and a modern, responsive UI with drag-and-drop functionality.

## 🚀 Features

### Authentication & User Management
- **Secure JWT Authentication**: Signup, login, and logout functionality
- **User Profile Management**: Update and delete user profiles
- **Protected Routes**: All task-related routes are protected with JWT middleware

### Task Management
- **Full CRUD Operations**: Create, Read, Update, and Delete tasks
- **Task Fields**:
  - Title (required)
  - Description (optional)
  - Status: `pending`, `in-progress`, or `completed`
  - Due Date (optional)
  - Created At (automatic timestamp)
- **Status Filtering**: Filter tasks by status through API query parameters
- **User-Specific Tasks**: Each user can only access and manage their own tasks

### Kanban Board
- **Three Columns**: Pending, In Progress, and Completed
- **Drag-and-Drop**: Intuitive drag-and-drop interface to move tasks between columns
- **Real-time Updates**: Task status updates automatically when moved between columns
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Task Cards**: Beautiful task cards with status indicators and due dates

## 🏗️ Architecture

### Backend Architecture
```
backend/
├── controllers/       # Request handlers
│   ├── authController.js
│   ├── taskController.js
│   └── userController.js
├── services/          # Business logic layer
│   ├── authService.js
│   ├── taskService.js
│   └── userService.js
├── models/            # MongoDB schemas
│   ├── User.js
│   └── Task.js
├── routes/            # API route definitions
│   ├── authRoutes.js
│   ├── taskRoutes.js
│   └── userRoutes.js
├── middlewares/       # Custom middleware
│   ├── authMiddleware.js
│   └── errorHandler.js
├── utils/             # Utility functions
│   ├── asyncHandler.js
│   ├── errorResponse.js
│   ├── generateToken.js
│   └── validators.js
└── server.js          # Application entry point
```

### Frontend Architecture
```
frontend/
├── src/
│   ├── components/    # Reusable React components
│   │   ├── Layout.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskColumn.jsx
│   │   ├── TaskModal.jsx
│   │   └── CreateTaskModal.jsx
│   ├── pages/         # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   └── Profile.jsx
│   ├── context/       # React Context
│   │   └── AuthContext.jsx
│   ├── services/      # API service layer
│   │   └── api.js
│   ├── App.jsx        # Main App component
│   ├── main.jsx       # Application entry point
│   └── index.css      # Global styles
└── ...
```

## 🛠️ Tech Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Tokens for authentication
- **bcryptjs**: Password hashing
- **express-validator**: Input validation

### Frontend
- **React**: UI library
- **Vite**: Build tool and dev server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **@dnd-kit**: Drag-and-drop functionality
- **Axios**: HTTP client
- **react-toastify**: Toast notifications
- **date-fns**: Date formatting

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher) - Running locally or MongoDB Atlas connection string
- **npm** or **yarn** package manager

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ozi
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
cp env.example .env

# Edit .env file with your configuration
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/kanban_task_manager
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# JWT_EXPIRE=7d
# NODE_ENV=development

# Start the development server
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Install dependencies
npm install

# Create .env file from example
cp env.example .env

# Edit .env file with your configuration
# VITE_API_URL=http://localhost:5000/api

# Start the development server
npm run dev
```

The frontend application will run on `http://localhost:3000`

## 📡 API Routes

### Authentication Routes
- `POST /api/auth/register` - Register a new user
  - Body: `{ name, email, password }`
- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`
- `POST /api/auth/logout` - Logout user (protected)

### Task Routes (All Protected)
- `GET /api/tasks` - Get all tasks for the authenticated user
  - Query params: `?status=pending|in-progress|completed` (optional)
- `GET /api/tasks/:id` - Get a specific task by ID
- `POST /api/tasks` - Create a new task
  - Body: `{ title, description?, status?, dueDate? }`
- `PUT /api/tasks/:id` - Update a task
  - Body: `{ title?, description?, status?, dueDate? }`
- `DELETE /api/tasks/:id` - Delete a task

### User Routes (All Protected)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
  - Body: `{ name?, email? }`
- `DELETE /api/users/profile` - Delete user account and all associated tasks

### Health Check
- `GET /api/health` - Server health check

## 🔒 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

The token is automatically included in requests from the frontend after login.

## 📊 Database Schema

### User Schema
```javascript
{
  name: String (required, max 50 chars),
  email: String (required, unique, lowercase),
  password: String (required, min 6 chars, hashed),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Task Schema
```javascript
{
  title: String (required, max 200 chars),
  description: String (optional, max 1000 chars),
  status: String (enum: ['pending', 'in-progress', 'completed'], default: 'pending'),
  dueDate: Date (optional),
  user: ObjectId (required, reference to User),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## 🚢 Deployment

### Backend Deployment

1. **Environment Variables**: Set all environment variables in your hosting platform
2. **MongoDB**: Use MongoDB Atlas for cloud database or configure your own MongoDB instance
3. **Build**: No build step needed for backend (runs directly with Node.js)
4. **Start Command**: `npm start`

### Frontend Deployment

1. **Build the application**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Environment Variables**: Update `VITE_API_URL` to point to your production backend URL

3. **Deploy**: Deploy the `dist/` folder to your hosting platform (Vercel, Netlify, etc.)

### Example Deployment Platforms
- **Backend**: Heroku, Railway, Render, DigitalOcean
- **Frontend**: Vercel, Netlify, GitHub Pages

## 🧪 Testing the Application

1. **Start MongoDB** (if running locally)
2. **Start Backend**: `cd backend && npm run dev`
3. **Start Frontend**: `cd frontend && npm run dev`
4. **Access Application**: Open `http://localhost:3000`
5. **Create Account**: Sign up with your email and password
6. **Create Tasks**: Add tasks using the "Create Task" button
7. **Drag and Drop**: Move tasks between columns to update their status
8. **Edit Tasks**: Click on a task card to view/edit details
9. **Manage Profile**: Update or delete your account from the Profile page

## 🔐 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: All inputs are validated using express-validator
- **Error Handling**: Centralized error handling with meaningful error messages
- **User Isolation**: Users can only access their own tasks
- **Protected Routes**: All sensitive routes are protected with authentication middleware

## 📝 Error Handling

The application uses centralized error handling:
- **400**: Bad Request (validation errors, duplicate entries)
- **401**: Unauthorized (missing or invalid JWT token)
- **404**: Not Found (resource doesn't exist)
- **500**: Internal Server Error

Error responses follow this format:
```json
{
  "success": false,
  "error": "Error message"
}
```

## 🎨 UI/UX Features

- **Responsive Design**: Works on all screen sizes
- **Modern UI**: Clean, modern interface with Tailwind CSS
- **Toast Notifications**: User-friendly success and error notifications
- **Loading States**: Visual feedback during API calls
- **Drag Feedback**: Visual feedback during drag-and-drop operations
- **Modal Dialogs**: Intuitive task creation and editing modals

## 🤝 Contributing

This is a production-ready application following best practices:
- Clean code architecture with separation of concerns
- Reusable components
- Proper error handling
- Input validation
- Security best practices
- Scalable folder structure

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built as a production-ready full-stack application demonstration.

---

**Note**: Remember to change the `JWT_SECRET` in production to a strong, random string!
