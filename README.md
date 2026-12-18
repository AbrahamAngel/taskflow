# TaskFlow — Task Management Application

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Users can register, log in, and manage their tasks with priorities and status tracking.

## Features

- User registration and login with JWT authentication
- Create, read, update, and delete tasks
- Task priority levels (Low, Medium, High)
- Task status tracking (To Do, In Progress, Done)
- Password hashing with bcrypt for security
- Protected API routes with JWT middleware
- Responsive and clean UI
- Real-time status updates

## Technologies Used

- **Frontend:** React.js (Vite), React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Authentication:** JSON Web Tokens (JWT), bcryptjs
- **Dev Tools:** Nodemon, CodeZero AI IDE (Code0)

## Application Architecture

```
frigga-task/
├── backend/
│   ├── config/
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── models/
│   │   ├── User.js           # User schema
│   │   └── Task.js           # Task schema
│   ├── routes/
│   │   ├── auth.js           # Register & login routes
│   │   └── tasks.js          # CRUD task routes
│   ├── server.js             # Express server entry point
│   ├── .env                  # Environment variables
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx     # Login page
│   │   │   ├── Register.jsx  # Registration page
│   │   │   └── Dashboard.jsx # Task dashboard
│   │   ├── api.js            # Axios API configuration
│   │   ├── App.jsx           # Routes & app structure
│   │   └── App.css           # Application styles
│   └── package.json
├── .gitignore
└── README.md
```

## Setup and Installation

### Prerequisites
- Node.js (v18 or later)
- MongoDB Atlas account (free tier)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/AbrahamAngel/taskflow.git
cd taskflow
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
```

## Instructions to Run the Application

### Start the backend server
```bash
cd backend
npm run dev
```
The backend runs on `http://localhost:5000`

### Start the frontend (in a separate terminal)
```bash
cd frontend
npm run dev
```
The frontend runs on `http://localhost:5173`

Open `http://localhost:5173` in your browser to use the application.

## AI Development Experience — CodeZero AI IDE (Code0)

I used the CodeZero AI IDE VS Code extension throughout the development process. Below are 5 specific tasks where Code0 assisted me:

### 1. MongoDB Schema Design
**How it helped:** Code0 suggested the schema structure for the Task model, including the enum validation for status and priority fields and the ObjectId reference to the User model.
**What I verified:** I confirmed that Mongoose supports enum validation and checked that the `ref` field correctly links tasks to users. I also added `timestamps: true` for automatic date tracking.
**Outcome:** Clean, validated schemas that enforce data integrity at the database level.

### 2. JWT Authentication Middleware
**How it helped:** Code0 helped generate the authentication middleware that extracts the Bearer token from the Authorization header and verifies it using jsonwebtoken.
**What I verified:** I tested the middleware by making API calls without a token (got 401), with an invalid token (got 401), and with a valid token (request passed through). I understood that `req.user = decoded` makes the user ID available to route handlers.
**Outcome:** Secure API routes that only authenticated users can access.

### 3. Express Route Error Handling
**How it helped:** Code0 suggested wrapping all route handlers in try-catch blocks and returning appropriate HTTP status codes (400 for bad input, 401 for unauthorized, 404 for not found, 500 for server errors).
**What I verified:** I tested each error scenario manually — registering with an existing email (400), logging in with wrong password (400), accessing tasks without token (401), deleting a non-existent task (404).
**Outcome:** Consistent and informative error responses across all API endpoints.

### 4. React State Management for Task CRUD
**How it helped:** Code0 assisted with structuring the Dashboard component's state — managing the task list, form inputs, and edit mode using React's useState and useEffect hooks.
**What I verified:** I verified that editing a task correctly pre-fills the form, that cancelling an edit resets the form state, and that the task list refreshes after every create/update/delete operation.
**Outcome:** Smooth user experience with no stale data displayed after operations.

### 5. Axios Interceptor for Token Management
**How it helped:** Code0 suggested using an Axios request interceptor to automatically attach the JWT token from localStorage to every API request, eliminating the need to manually add headers in each call.
**What I verified:** I confirmed that the interceptor correctly reads the token, that requests without a stored token don't include the Authorization header, and that after logout (localStorage cleared) subsequent requests are properly rejected.
**Outcome:** Clean API layer with centralized authentication handling.

## Known Limitations

- No password reset functionality
- No task filtering or search
- No task due dates
- Tokens don't auto-refresh — user must re-login after 7 days
- No input validation on the frontend (backend validates)

## Author

**Angel Abraham**
GitHub: [AbrahamAngel](https://github.com/AbrahamAngel)