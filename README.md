# Full-Stack Login Application

Task api 

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- **User Authentication**: Secure login/logout with JWT tokens
- **Protected Routes**: Dashboard accessible only to authenticated users
- **Type Safety**: Full TypeScript support on both frontend and backend
- **Error Handling**: Comprehensive error handling and validation
- **RESTful API**: Well-structured API endpoints with proper HTTP status codes

## 🛠 Tech Stack

### Backend
- **AdonisJS 6** - Node.js framework
- **MySQL** - Database
- **Lucid ORM** - Database ORM
- **JWT Authentication** - Access tokens for stateless auth
- **TypeScript** - Type safety

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client

## 📦 Prerequisites
Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **MySQL** (v8 or higher)

## 🚀 Installation

### 1. Clone the Repository

```bash
https://github.com/techeduhelper/login-app.git
```

### 2. Set Up MySQL Database

Create a MySQL database for the application:

```sql
CREATE DATABASE login_app;
```

Alternatively, import the provided schema:

```bash
mysql -u root -p < database-schema.sql
```

### 3. Configure Backend

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Update the `.env` file with your database credentials (already configured):

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_DATABASE=login_app
```

Run database migrations:

```bash
node ace migration:run
```

Seed the database with test user:

```bash
node ace db:seed
```

### 4. Configure Frontend

Navigate to the frontend directory and install dependencies:

```bash
cd ../frontend
npm install
```

## 🏃 Running the Application

### Start the Backend Server

In the `backend` directory:

```bash
npm run dev
```

The backend will start on **http://localhost:3333**

### Start the Frontend Server

In the `frontend` directory (in a new terminal):

```bash
npm run dev
```

The frontend will start on **http://localhost:5173**

### Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3333

## 🔌 API Endpoints

### Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/login` | User login |
| POST | `/api/register` | User registration |
| POST | `/api/test` | Test JSON request handling |

### Protected Endpoints (Requires Authentication)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user` | Get current user info |
| GET | `/api/dashboard` | Get dashboard data |
| POST | `/api/logout` | User logout |


```bash
cd backend
node ace migration:rollback
node ace migration:run
```

## 📝 Notes

- The backend uses **access tokens** for authentication (stored in `auth_access_tokens` table)
- Passwords are hashed using **scrypt** algorithm
- The frontend stores the JWT token in **localStorage**
- All API responses follow a consistent JSON format with `success`, `message`, and `data` fields

---
