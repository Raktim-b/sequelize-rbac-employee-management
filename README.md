<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,50:0891B2,100:10B981&height=220&section=header&text=Enterprise%20Employee%20Management%20System&fontSize=38&fontColor=ffffff&animation=fadeIn&fontAlignY=38"/>
</p>

> A production-style **Role-Based Employee Management REST API** built with **Node.js, Express.js, MySQL, Sequelize ORM, JWT Authentication, and bcrypt**. The application provides secure authentication, role-based authorization, department management, employee management, and protected REST APIs following a scalable MVC architecture.

<p align="center">
  <img src="https://skillicons.dev/icons?i=nodejs,express,mysql,javascript,vscode,git,github,postman" />
</p>

---

# 📌 Project Overview

The **Enterprise Employee Management System** is a production-ready RESTful backend application that demonstrates how organizations securely manage users and restrict access based on their assigned roles.

The system follows **Role-Based Access Control (RBAC)**, allowing different users to perform different operations depending on their permissions.

It simulates how enterprise software such as **ERP, CRM, HRMS, Banking Applications, Amazon, Flipkart, and Paytm** manage authentication and authorization.

---

# 🎯 Project Objective

The objective of this project is to build a secure Employee Management System where organizations can:

- Authenticate users securely
- Assign different roles
- Manage departments
- Manage employee records
- Protect APIs using JWT
- Restrict access using RBAC
- Maintain relational data using Sequelize ORM

---

# 🚀 Business Scenario

Imagine an organization where different employees have different responsibilities.

### 👑 Admin

- Creates users
- Assigns roles
- Manages departments
- Manages employees
- Has complete access

### 👨‍💼 Manager

- View all users
- Manage employee records
- Cannot manage departments
- Cannot create administrators

### 👨‍💻 Employee

- Login securely
- View own profile
- Update own profile
- View department information
- Cannot access other employees' information

This project demonstrates how enterprise applications implement these access rules using **Role-Based Authorization (RBAC).**

---

# ✨ Features

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Refresh Token
- Password Encryption using bcrypt
- Protected APIs

---

## 👥 User Management

Users can

- Register
- Login
- View Profile
- Update Profile

Admins can

- Create Users
- Update Users
- Delete Users

Managers can

- View Users
- Update Users

Employees can

- View only their own profile

---

## 🏢 Department Management

- Create Department
- Update Department
- Delete Department
- View Departments

---

## 👨‍💼 Employee Management

- Create Employee
- Update Employee
- Delete Employee
- View Employee Details
- Assign Employees to Departments

---

## 🛡️ Role-Based Authorization (RBAC)

The application supports three predefined roles.

| Role | Description |
|------|-------------|
| 👑 Admin | Full access to the system |
| 👨‍💼 Manager | Manage employees and view users |
| 👨‍💻 Employee | View & update only own profile |

---

# 🛠 Tech Stack

## Backend

- Node.js
- Express.js

## Database

- MySQL
- Sequelize ORM

## Authentication

- JWT
- bcrypt

## Validation

- Joi

## Logging

- Winston Logger

## API Testing

- Postman

## Architecture

- MVC Pattern

---

# 📂 Project Structure

```text
src
│
├── config
│   ├── dbCon.js
│   ├── cloudinary.js
│   └── emailVerify.js
│
├── controller
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── department.controller.js
│   └── employee.controller.js
│
├── middleware
│   ├── auth.js
│   ├── allowRoles.js
│   └── fileUploades.js
│
├── model
│   ├── userModel.js
│   ├── roleModel.js
│   ├── departmentModel.js
│   ├── employeeModel.js
│   └── index.js
│
├── routes
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── department.routes.js
│   ├── employee.routes.js
│   └── index.js
│
├── validation
│   ├── authValidation.js
│   └── deptValidation.js
│
├── utils
│   ├── logger.js
│   ├── sendEmail.js
│   └── httpStatusCode.js
│
└── server.js

public/
upload/
views/

package.json
```

---

# 🗄 Database Design

## Roles

```javascript
{
    id,
    role
}
```

---

## Users

```javascript
{
    id,
    name,
    email,
    password,
    roleId,
    refreshToken
}
```

---

## Departments

```javascript
{
    id,
    departmentName,
    description
}
```

---

## Employees

```javascript
{
    id,
    userId,
    departmentId,
    designation,
    salary,
    joiningDate
}
```

---

# 🔗 Database Relationships

```text
             Roles
               │
               │
          One-to-Many
               │
               ▼
             Users
               │
               │
          One-to-One
               │
               ▼
           Employees
               │
               │
         Many-to-One
               │
               ▼
          Departments
```

---

# 🔒 Access Control Matrix

| Module | Admin | Manager | Employee |
|---------|:----:|:------:|:--------:|
| Login | ✅ | ✅ | ✅ |
| View Profile | ✅ | ✅ | Own Only |
| Create User | ✅ | ❌ | ❌ |
| View Users | ✅ | ✅ | ❌ |
| Update Users | ✅ | ✅ | Own Only |
| Delete Users | ✅ | ❌ | ❌ |
| Create Department | ✅ | ❌ | ❌ |
| View Departments | ✅ | ✅ | ✅ |
| Update Department | ✅ | ❌ | ❌ |
| Delete Department | ✅ | ❌ | ❌ |
| Create Employee | ✅ | ✅ | ❌ |
| View Employees | ✅ | ✅ | Own Only |
| Update Employee | ✅ | ✅ | Own Only |
| Delete Employee | ✅ | ❌ | ❌ |

---

# 🌐 API Modules

## 🔐 Authentication

- Register User
- Login
- Refresh Token

---

## 👤 Users

- Get Users
- Get User
- Update User
- Delete User

---

## 🏢 Departments

- Create Department
- View Departments
- Update Department
- Delete Department

---

## 👨‍💼 Employees

- Create Employee
- View Employees
- Update Employee
- Delete Employee

---

# 🔒 Security Features

- JWT Authentication
- Refresh Token Authentication
- Password Hashing (bcrypt)
- Role-Based Authorization (RBAC)
- Request Validation using Joi
- Environment Variables
- Protected Routes
- Centralized Error Handling
- SQL Injection Protection using Sequelize ORM

---

# 📈 Skills Demonstrated

- JWT Authentication
- Role-Based Authorization (RBAC)
- Sequelize ORM
- MySQL Relationships
- REST API Development
- MVC Architecture
- CRUD Operations
- Middleware Development
- Joi Validation
- Secure Password Hashing
- Protected Routes
- Logger Integration

---

# 🎓 Learning Outcomes

Building this project helped me understand:

- Authentication & Authorization
- RBAC Implementation
- Sequelize ORM Associations
- Relational Database Design
- MySQL Foreign Keys
- Middleware Development
- RESTful API Design
- MVC Architecture
- Production-Level Backend Structure
- Secure Backend Development

---

# 🚀 Future Improvements

- Email Verification
- Forgot Password
- File Upload
- Attendance Management
- Leave Management
- Payroll Module
- Dashboard Analytics
- Pagination & Filtering
- Swagger Documentation
- Docker Deployment

---

# ▶ Installation

Clone the repository

```bash
git clone https://github.com/your-username/employee-management-system-sequelize.git
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=4035

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=employee_management

JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
```

Run the server

```bash
npm run dev
```

---

# 💼 Skills for Resume

This project demonstrates practical experience with:

- Node.js
- Express.js
- Sequelize ORM
- MySQL
- JWT Authentication
- Role-Based Authorization (RBAC)
- Joi Validation
- REST APIs
- MVC Architecture
- Backend Development

---

# 👨‍💻 Author

## **Raktim Bhattacharya**

**Backend Developer**

### 💻 Tech Stack

Node.js • Express.js • Sequelize ORM • MySQL • REST APIs

<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,50:0891B2,100:10B981&height=120&section=footer"/>
</p>

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ **Star** on GitHub.
