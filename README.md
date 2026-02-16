# Bellcorp Personal Expense Tracker

A full-stack MERN application that allows users to securely manage personal expenses with advanced transaction exploration features.

---

## 🚀 Features

### ✅ Authentication
- User Registration
- User Login
- JWT-based Authentication
- Protected Routes

### ✅ Transaction Management
- Add Transactions
- Delete Transactions
- User-specific data isolation
- MongoDB persistence

### ✅ Dashboard
- Total Expenses Summary
- Category Breakdown
- Recent Transactions Preview

### ✅ Transaction Explorer
- Pagination (Load More)
- Text Search (Title)
- Category Filtering
- Amount Range Filtering
- Sorting (Low → High / High → Low)
- Empty State Handling

---

## 🛠 Tech Stack

**Frontend**
- React.js
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- JWT Authentication

**Database**
- MongoDB Atlas

---

## 📂 Project Structure

Bellcorp-Expense-Tracker
│
├── client # React Frontend
├── server # Express Backend
└── README.md


---

## 🔐 Authentication Flow

1. User registers with email & password
2. Password stored securely using bcrypt hashing
3. User logs in → JWT token generated
4. Token stored in localStorage
5. Protected APIs verify JWT for access

---

## 🗄 Database Design

### User Collection
- name
- email
- password (hashed)

### Transactions Collection
- userId (linked to User)
- title
- amount
- category
- date
- notes (optional)

User-specific transactions ensure data security & isolation.

---

## ⚙️ API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Transactions
- `GET /api/transactions`
- `POST /api/transactions`
- `DELETE /api/transactions/:id`

Supports filtering & pagination via query params.

---

## 💡 Key Design Decisions

- Backend-driven filtering for scalability
- JWT middleware for route protection
- Pagination to handle large datasets
- Regex-based search for flexible queries
- Clean UI prioritizing usability

---

## 🧪 Running Locally

### Backend

cd server
npm install
npm run dev


### Frontend

cd client
npm install
npm start


---

## 👩‍💻 Lahari Prasanna Yarlagadda

Bellcorp Assignment Submission
