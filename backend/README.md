
# 🚀 SmartPark Fullstack Backend Setup Guide

---

# ⚠️ REQUIREMENTS

Make sure you have installed:

- Node.js (LTS recommended)
- MySQL Server
- MySQL Workbench (optional)
- Postman (for API testing)
- Nodemon (optional but recommended)

---

# 🧱 1. CREATE DATABASE

Open MySQL and run:

```sql
CREATE DATABASE sims;
USE sims;
```

---

# 🧱 2. CREATE TABLES

## 👤 Users Table

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL
);
```

---

## 🔧 Spare Parts Table

```sql
CREATE TABLE spare_part (
  part_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(255),
  quantity INT DEFAULT 0,
  price INT DEFAULT 0
);
```

---

# 🔗 3. FOREIGN KEY (EXAM IMPORTANT)

Example relationship: **User → Spare Parts (1 to many)**

```sql
ALTER TABLE spare_part
ADD user_id INT;

ALTER TABLE spare_part
ADD CONSTRAINT fk_user
FOREIGN KEY (user_id) REFERENCES users(id)
ON DELETE CASCADE;
```

---

# 🔍 4. SQL JOINS (VERY IMPORTANT)

## INNER JOIN

```sql
SELECT users.username, spare_part.name
FROM users
INNER JOIN spare_part
ON users.id = spare_part.user_id;
```

---

## LEFT JOIN

```sql
SELECT users.username, spare_part.name
FROM users
LEFT JOIN spare_part
ON users.id = spare_part.user_id;
```

---

## RIGHT JOIN

```sql
SELECT users.username, spare_part.name
FROM users
RIGHT JOIN spare_part
ON users.id = spare_part.user_id;
```

---

# 🚀 5. INSTALL DEPENDENCIES

Inside backend folder:

```bash
npm install
```

Install nodemon globally:

```bash
npm install -g nodemon
```

---

# ▶️ 6. RUN SERVER

## Normal mode
```bash
node server.js
```

## Development mode (recommended)
```bash
nodemon server.js
```

---

# 🌐 7. API BASE URL

```
http://localhost:3000
```

---

# 🔐 8. API ENDPOINTS

## Public
- POST /register
- POST /login

## Protected (JWT required)
- GET /users
- GET /dashboard
- GET /spare_part
- POST /spare_part
- PUT /spare_part/:id
- DELETE /spare_part/:id

Headers:

```
Authorization: Bearer YOUR_TOKEN
```

---

# 🧪 9. TESTING WITH POSTMAN

1. Register user → /register
2. Login → /login
3. Copy token
4. Add token in Authorization header
5. Test protected routes

---

# ⚠️ 10. COMMON ERRORS

## ❌ MySQL not connecting
✔ Start MySQL service

## ❌ Unknown database
✔ Run CREATE DATABASE sims;

## ❌ Access denied
✔ Check username/password in server.js

---

# 💻 11. FRONTEND SETUP

Inside frontend folder:

```bash
npm install
npm run dev
```

---

# 🌐 FRONTEND URL

```
http://localhost:5173
```

---

# 📦 12. BUILD FRONTEND (EXAM BONUS)

```bash
npm run build
```

---

# 🎯 FINAL EXAM RULES

- Always start backend first
- Then frontend
- Always login before protected routes
- Always include JWT token
- Ensure MySQL is running

---
