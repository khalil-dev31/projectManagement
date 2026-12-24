# Project Management Backend

A RESTful, multi-tenant Project Management Backend built with **Node.js, Express.js, and MongoDB**. The system allows multiple organizations to manage their employees, teams, projects, and tasks independently, with secure authentication and role-based access control.

## Live Links

- **Live API:** https://projectmanagement-p63m.onrender.com
- **API Documentation (Swagger):** https://projectmanagement-p63m.onrender.com/api-docs
- **GitHub Repository:** https://github.com/khalil-dev31/projectManagement

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Joi
- Nodemailer
- Multer
- Swagger / OpenAPI
- Express Rate Limit

## Main Features

### 1. Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Refresh token functionality.
- Logout.
- Forgot password and reset password.
- Password hashing using bcrypt.

### 2. Role-Based Access Control (RBAC)

The system supports four roles:

| Role | Description |
|---|---|
| Super Admin | Manages organizations and system-level operations. |
| Organization Admin | Manages employees, teams, projects, and tasks within their organization. |
| Manager | Manages assigned teams, projects, and tasks according to permissions. |
| Employee | Accesses permitted projects and tasks. |

### 3. Multi-Tenant Architecture
- Supports multiple organizations.
- Each organization has its own users, teams, projects, and tasks.
- Organization-based data isolation.
- Users cannot access another organization's protected data.

### 4. Organization Management
- Create organizations.
- Retrieve organization information.
- Update organization details.
- Soft-delete organizations.

### 5. User Management
- Create and manage employees.
- Retrieve employee information.
- Update employee details.
- Manage user roles.

### 6. Team Management
- Create teams.
- Assign managers.
- Add team members.
- Update and retrieve teams.

### 7. Project Management
- Create projects.
- Assign projects to teams.
- Set project status and dates.
- Update and retrieve projects.

### 8. Task Management
- Create and assign tasks.
- Set task priorities and due dates.
- Update task status.
- Add comments.
- Track task activity.
- Search, filter, sort, and paginate tasks.

### 9. File Management
- Upload files.
- Associate files with projects or tasks.
- Download files.
- Delete files.
- Validate file types and file sizes.

### 10. Email Notifications
- Password reset emails.
- Task assignment notifications.
- Email integration using Nodemailer.

### 11. Security and Validation
- JWT authentication middleware.
- Role-based authorization.
- Request validation using Joi.
- Centralized error handling.
- API rate limiting.
- Password hashing.

### 12. API Documentation
The API is documented using Swagger and OpenAPI.

Access the documentation:

https://projectmanagement-p63m.onrender.com/api-docs



## Installation and Setup

### Prerequisites

- Node.js installed.
- MongoDB database (local or MongoDB Atlas).
- Git installed.

### 1. Clone the Repository

```bash
git clone https://github.com/khalil-dev31/projectManagement.git
```

### 2. Navigate to the Project Folder

```bash
cd projectManagement
```

### 3. Install Dependencies

```bash
npm install

### 5. Run the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The server will run locally at:

http://localhost:3000

## API Modules

| Module | Base Route |
|---|---|
| Organizations | `/organizations` |
| Users | `/users` |
| Teams | `/teams` |
| Projects | `/projects` |
| Tasks | `/tasks` |
| Files | `/files` |

All endpoints and their required parameters can be explored through Swagger.

## Database Design

The database uses MongoDB with Mongoose models.

Main entities:

- Organization
- User
- Team
- Project
- Task
- Activity
- File

The system uses references between documents to maintain relationships and organization-based data isolation.

## Deployment

The backend is deployed using **Render**, with **MongoDB Atlas** as the cloud database provider.

- Hosting: Render
- Database: MongoDB Atlas
- API: https://projectmanagement-p63m.onrender.com

## Author

**Project:** Multi-Tenant Project Management Backend

**Repository:** https://github.com/khalil-dev31/projectManagement

---

*This project was developed as a backend development project to demonstrate REST API development, authentication, authorization, database management, and multi-tenant architecture.*