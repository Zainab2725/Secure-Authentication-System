# 🔐 Secure Authentication System

A secure backend authentication system built with **Node.js**, **Express.js**, **bcrypt**, and **JWT (JSON Web Tokens)**. This project demonstrates modern authentication practices including password hashing, token-based authentication, and protected routes using custom middleware.

---

## 🚀 Features

* 🔒 Secure password hashing with **bcrypt**
* 🧂 Automatic salting for enhanced password security
* 🎫 JWT-based stateless authentication
* 🛡️ Protected routes using custom middleware
* ⚡ Fast and lightweight Express.js backend
* 🔑 Token verification and unauthorized access handling

---

## 🛠️ Tech Stack

| Technology   | Purpose             |
| ------------ | ------------------- |
| Node.js      | Runtime Environment |
| Express.js   | Backend Framework   |
| bcrypt       | Password Hashing    |
| jsonwebtoken | JWT Authentication  |
| Nodemon      | Development Utility |

---

## 📂 Project Structure

```text
Project03/
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 📌 API Endpoints

### 1️⃣ User Registration

**Endpoint**

```http
POST /signup
```

**Request Body**

```json
{
  "email": "developer@decode.com",
  "password": "SuperSecurePassword123!"
}
```

**Process**

* Receives user credentials
* Generates bcrypt salt (10 rounds)
* Hashes password securely
* Stores hashed credentials

---

### 2️⃣ User Login

**Endpoint**

```http
POST /login
```

**Request Body**

```json
{
  "email": "developer@decode.com",
  "password": "SuperSecurePassword123!"
}
```

**Response**

```json
{
  "message": "Logged in successfully",
  "token": "JWT_TOKEN_HERE"
}
```

**Process**

* Verifies user credentials
* Compares password using `bcrypt.compare()`
* Generates signed JWT token
* Returns token for future authentication

---

### 3️⃣ Protected Routes

#### Dashboard

```http
GET /dashboard
```

#### Profile

```http
GET /profile
```

These routes require a valid JWT token in the Authorization header.

Example:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## ⚙️ Installation

### Clone or Open Project

```bash
cd Project03
```

### Install Dependencies

```bash
npm init -y
npm install express bcrypt jsonwebtoken
```

### Run Server

Using Node.js:

```bash
node server.js
```

Using Nodemon:

```bash
nodemon server.js
```

---

## 🧪 Testing with Postman

### Step 1: Register User

**POST**

```http
http://localhost:3000/signup
```

Body:

```json
{
  "email": "developer@decode.com",
  "password": "SuperSecurePassword123!"
}
```

---

### Step 2: Login

**POST**

```http
http://localhost:3000/login
```

Body:

```json
{
  "email": "developer@decode.com",
  "password": "SuperSecurePassword123!"
}
```

Copy the JWT token returned in the response.

---

### Step 3: Access Protected Route

**GET**

```http
http://localhost:3000/dashboard
```

Add Header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Result

✅ Valid Token → Access Granted

❌ Missing/Invalid Token → 401 Unauthorized

---

## 🔒 Security Highlights

* Passwords are never stored in plain text
* bcrypt hashing with salt rounds
* JWT signature verification
* Token-based stateless authentication
* Middleware-driven route protection
* Prevention of unauthorized access

---

## 📚 Learning Outcomes

Through this project, you will learn:

* Authentication vs Authorization
* Password Hashing with bcrypt
* JWT Token Generation & Verification
* Middleware in Express.js
* Protected API Routes
* Backend Security Fundamentals

---

⭐ If you found this project useful, consider giving it a star on GitHub.
