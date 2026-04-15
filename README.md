# Coffee Haven - Full Stack MERN Application

A premium coffee e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Features
- **Authentication**: JWT-based login/signup with OTP verification.
- **Product Management**: Browse products, view details, and manage orders.
- **Cart System**: Fully functional shopping cart.
- **Admin Panel**: Dashboard for managing products and orders.
- **Responsive Design**: Optimized for all devices.
- **Video Hero Section**: Immersive visual experience.

## 🛠️ Tech Stack
- **Frontend**: React, Tailwind CSS, Vite.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas.
- **Utils**: Nodemailer (OTP/Email), JWT, Bcrypt.

## 📦 Project Structure
```text
.
├── backend/        # Express server, MongoDB models, API routes
└── frontend/       # React application, Tailwind styling, components
```

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd "Coffee website"
```

### 2. Backend Setup
1. Navigate to the backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file and add your credentials (see `.env.example`).
4. Start the server: `npm start`

### 3. Frontend Setup
1. Navigate to the frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file for frontend variables if needed.
4. Start the development server: `npm run dev`

## 🔒 Security
Sensitive information (DB URIs, API keys, Passwords) are stored in `.env` files which are excluded from version control via `.gitignore`.
