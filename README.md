<p align="center">
  <img src="frontend/public/logo.jpg" alt="Grand Hotel Logo" width="180" />
</p>

# Grand Hotel — Web Reservation System

A full-stack hotel booking and management web application built with **React, TypeScript, Tailwind CSS, Node.js, and Express**. Guests can browse and book rooms, auditoriums/halls, and food orders, while admins can monitor daily and monthly revenue reports and manage booking statuses.

> Built as a college mini project 

## Features

### Guest / User
- **Home Page**: Hero showcase, amenities overview, and quick booking CTA.
- **Authentication**: Register and log in with JWT-based sessions and `bcryptjs` password hashing.
- **Booking Flow (`/book`)**:
  - Book **Rooms**, **Halls**, or **Both** for selected check-in / check-out dates.
  - Browse 6 room types (`Single`, `Double`, `Family` — AC & Non-AC, `₹1,800–₹6,000/night`).
  - Browse 4 venue/hall types (`Auditorium 100/500/1000 Seats`, `Conference Room`).
  - Add food items (`Vegetarian Thali`, `Non-Vegetarian Thali`, `Masala Dosa`, `Paneer Butter Masala`, `Samosa`, `Chicken Biryani`, `Meals`) with quantity steppers.
  - Automatic total calculation and simulated checkout confirmation modal.
- **Profile (`/profile`)**: View account details and booking history with live status badges (`Pending`, `Confirmed`, `Cancelled`).

### Admin Dashboard (`/admin`)
- **Daily Report**: Total bookings, revenue, room/hall breakdown, and top food items for any selected date.
- **Monthly Report**: Monthly totals and a daily revenue breakdown bar chart.
- **Inventory Snapshot**: Overview of room and hall capacity.
- **Booking Management**: Filter all bookings (`All`, `Room`, `Hall`) and update statuses (`Pending` / `Confirmed` / `Cancelled`).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide React
- **Backend**: Node.js, Express 4, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, CORS, `dotenv`
- **Database**: MongoDB + Mongoose (with an **automatic local JSON-file fallback** in `backend/data/db.json` so the app runs out-of-the-box without requiring an external MongoDB setup)

## Project Structure

```text
grand-hotel/
├── backend/
│   ├── controllers/
│   │   └── auth.js          # JWT & admin authorization middleware
│   ├── models/
│   │   ├── Booking.js       # Mongoose Booking schema
│   │   └── User.js          # Mongoose User schema
│   ├── routes/
│   │   ├── auth.js          # /api/auth (register, login)
│   │   ├── bookings.js      # /api/bookings (create, my-bookings, all, status)
│   │   └── reports.js       # /api/reports (daily, monthly)
│   ├── utils/
│   │   └── localStore.js    # Automatic JSON-file fallback when MongoDB is unavailable
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/      # Navbar, Footer
    │   ├── context/         # AuthContext
    │   ├── data/            # Room, hall, and food catalog
    │   ├── pages/           # Home, Login, Register, Booking, Profile, Admin
    │   ├── services/        # API client
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── types.ts
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    └── vite.config.ts
```

## API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/health` | Public | Server & database connection status |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate and receive a JWT |
| `POST` | `/api/bookings` | Auth | Create a new booking (`Pending`) |
| `GET` | `/api/bookings/my-bookings` | Auth | Get the logged-in user's bookings |
| `GET` | `/api/bookings/all` | Admin | List all bookings with guest details |
| `PUT` | `/api/bookings/:id/status` | Admin | Update booking status (`Pending` / `Confirmed` / `Cancelled`) |
| `GET` | `/api/reports/daily?date=YYYY-MM-DD` | Admin | Daily bookings, revenue & top food items |
| `GET` | `/api/reports/monthly?year=YYYY&month=M` | Admin | Monthly totals & daily revenue breakdown |

## Getting Started

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```
The server runs on `http://localhost:5000`.

- **No MongoDB required:** If MongoDB isn't running, the backend automatically saves data locally to `backend/data/db.json` and seeds a default admin account (`admin@grandhotel.com` / `admin123`).
- **Optional MongoDB:** Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI` (local MongoDB or MongoDB Atlas) and `JWT_SECRET`.

### 2. Start the Frontend
In a separate terminal:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. API requests to `/api/*` are proxied to `http://localhost:5000`.

## Building for Production

```bash
cd frontend
npm run build
```

## Author

**Sefin Jose** — [GitHub](https://github.com/sefin23)
