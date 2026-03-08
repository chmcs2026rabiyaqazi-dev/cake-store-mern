# 🎂 Cake Store Management System (MERN Stack)

**Author:** Rabiya Qazi

A full-stack **Cake Store Management System** built using the **MERN Stack (MongoDB, Express.js, React.js, Node.js)**.
This application allows users to **add, view, edit, delete, search, and sort cakes** with a modern responsive interface.

The project demonstrates **REST API development, database integration, frontend UI design, and full CRUD operations** in a real-world style application.

---

# 📌 Project Overview

The **Cake Store Management System** is designed to manage cake products in a bakery or cake shop.

Users can:

* Add new cakes
* Edit cake details
* View cake information
* Delete cakes
* Search cakes
* Sort cakes by different fields
* Filter cakes by weight

The application consists of two major parts:

**Frontend**

* Built with **React.js**
* Styled with **TailwindCSS / DaisyUI**
* Uses **Axios** for API requests
* Uses **React Router** for navigation

**Backend**

* Built with **Node.js + Express.js**
* Uses **MongoDB** database with **Mongoose**
* Provides REST API endpoints

---

# 🚀 Features

### 🎂 Cake Management

* Add new cakes
* Update cake information
* Delete cakes
* View cake details

### 🔎 Search Functionality

Users can search cakes by **cake name**.

### 🔃 Sorting

Cakes can be sorted by:

* Price
* Name
* Created Date

### ⚖ Weight Filtering

Filter cakes based on:

* 250 gm
* 500 gm
* 750 gm
* 1 kg
* 1.5 kg
* 2 kg
* 3 kg
* 5 kg

### ⭐ Rating System

Each cake includes a **rating from 0 to 5**.

### 📦 Cake Details

Each cake stores:

* Name
* Flavour
* Price
* Weight
* Category
* Image URL
* Rating
* Availability

### 🖼 Cake View Page

Detailed cake page shows:

* Image
* Price
* Flavour
* Category
* Rating
* Availability

### 🔔 Toast Notifications

Uses **react-hot-toast** for notifications such as:

* Cake added
* Cake updated
* Cake deleted
* Errors

---

# 🛠 Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* DaisyUI
* React Icons
* React Hot Toast

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* Dotenv

## Deployment

* Render

---

# 📁 Project Structure

```
Cake-Store-MERN
│
├── backend
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   └── cakeController.js
│   │
│   ├── models
│   │   └── cake.js
│   │
│   ├── routes
│   │   └── cakeRoutes.js
│   │
│   └── server.js
│
├── frontend
│   ├── components
│   │   ├── CakeCard.jsx
│   │   ├── CakeForm.jsx
│   │   └── Navbar.jsx
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── AddCake.jsx
│   │   ├── EditCake.jsx
│   │   └── ViewCake.jsx
│   │
│   ├── services
│   │   └── api.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
└── README.md
```

---

# ⚙ Backend Setup

### 1️⃣ Install Dependencies

```
npm install
```

### 2️⃣ Environment Variables

Create a `.env` file in the backend folder.

```
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Example MongoDB connection:

```
mongodb+srv://username:password@cluster.mongodb.net/cakestore
```

### 3️⃣ Run the Backend

```
node server.js
```

or

```
npm run dev
```

Server will start at:

```
http://localhost:3000
```

API endpoint:

```
http://localhost:3000/api/cakes
```

---

# ⚙ Frontend Setup

### Install dependencies

```
npm install
```

### Start React App

```
npm run dev
```

The frontend will run at:

```
http://localhost:5173
```

---

# 📡 API Endpoints

## Create Cake

```
POST /api/cakes
```

## Get All Cakes

```
GET /api/cakes
```

With sorting:

```
/api/cakes?sort=price&order=asc
```

## Get Single Cake

```
GET /api/cakes/:id
```

## Update Cake

```
PUT /api/cakes/:id
```

## Delete Cake

```
DELETE /api/cakes/:id
```

---

# 🎨 UI Pages

### Home Page

* Displays all cakes
* Search bar
* Sort dropdown
* Weight filter
* Cake cards

### Add Cake Page

Form to create a new cake.

### Edit Cake Page

Update cake information.

### View Cake Page

Detailed view of the selected cake.

---

# 🔗 Deployment

Backend deployed on **Render**

Example API:

```
https://cake-store-mern.onrender.com/api/cakes
```

Frontend can be deployed on:

* Render
* Netlify
* Vercel

---

# 📊 Database Schema

```
Cake
│
├── cakeName (String)
├── cakeFlavour (String)
├── price (Number)
├── weight (String)
├── availability (Boolean)
├── category (String)
├── imageUrl (String)
├── rating (Number)
├── createdAt
└── updatedAt
```

---

# 📸 Future Improvements

Possible improvements for the project:

* User authentication
* Admin dashboard
* Image upload with Cloudinary
* Order system
* Payment integration
* Cake categories page
* Pagination

---

# 📚 Learning Objectives

This project demonstrates:

* Full stack MERN development
* REST API creation
* MongoDB database integration
* React routing
* Axios API communication
* CRUD operations
* Filtering and sorting
* UI design with TailwindCSS

---

# 👩‍💻 Author

**Rabiya Qazi**

Full Stack Developer (MERN)

---

# ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub.

---

# 📄 License

This project is open source and available under the **MIT License**.

---
