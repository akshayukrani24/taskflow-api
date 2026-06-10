# TaskFlow API

A secure RESTful Backend API built using Node.js, Express.js, TypeScript, PostgreSQL, and Prisma ORM.

This project was developed as part of the DecodeLabs Industrial Training Kit – Project 2 (Backend API Development).

---

## Project Objective

The goal of this project is to demonstrate backend development concepts including:

* REST API Development
* Authentication & Authorization
* Request Validation
* Database Integration
* CRUD Operations
* Secure API Design
* Error Handling

---

## Features

### Authentication

* User Registration
* User Login
* JWT Token Authentication
* Protected Routes

### User Module

* Get Current User Profile

### Task Module

* Create Task
* Get All Tasks
* Get Single Task
* Update Task
* Delete Task

### Security

* Password Hashing with Bcrypt
* JWT Authentication
* Request Validation with Zod
* Protected Endpoints
* Environment Variable Configuration

---

## Technology Stack

### Backend

* Node.js
* Express.js
* TypeScript

### Database

* PostgreSQL
* Prisma ORM

### Authentication

* JSON Web Token (JWT)
* Bcrypt

### Validation

* Zod

### Testing

* Thunder Client

---

## Project Structure

```text
src
├── config
├── controllers
├── middlewares
├── routes
├── schemas
├── services
├── app.ts
└── server.ts

prisma
├── schema.prisma

.env.example
README.md
package.json
```

---

## Environment Variables

Create a `.env` file in the root directory.

Example:

```env
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/taskflow_db?schema=public"
PORT=5000
JWT_SECRET="your_jwt_secret_here"
```

---

## Installation & Setup

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project:

```bash
cd taskflow-api
```

Install dependencies:

```bash
npm install
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Start development server:

```bash
npm run dev
```

Server will run on:

```text
http://localhost:5000
```

---

## API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### User

```http
GET /api/user/profile
```

### Tasks

```http
POST /api/tasks
GET /api/tasks
GET /api/tasks/:id
PUT /api/tasks/:id
DELETE /api/tasks/:id
```

---

## Authentication

Protected routes require a valid JWT token.

Example:

```http
Authorization: Bearer YOUR_TOKEN
```

---

## HTTP Status Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Resource Created      |
| 204  | Resource Deleted      |
| 400  | Bad Request           |
| 401  | Unauthorized          |
| 404  | Not Found             |
| 500  | Internal Server Error |

---

## Testing

The API was tested using Thunder Client.

Tested Features:

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Create Task
* Get Tasks
* Get Single Task
* Update Task
* Delete Task

---

## Learning Outcomes

This project demonstrates:

* Backend API Development
* Authentication & Authorization
* Database Design
* Prisma ORM Usage
* PostgreSQL Integration
* Request Validation
* Error Handling
* RESTful Architecture
* Secure Backend Development

---

## Author

**Akshay Kumar**

BS Computer Science

Mehran University of Engineering and Technology (MUET), Jamshoro

DecodeLabs Industrial Training Kit – Backend API Development Project
