# Backend API Documentation — Movies Project

Base URL: `http://localhost:5000`

## Tech Stack & Setup
- Node.js, Express, MongoDB, Mongoose, `express-session`, `cors`, `dotenv`, `joi`
- Start server (from `server/`): `node server.js`

## Authentication (`/api/auth`)
- `POST /api/auth/register` — Create a new user (`username`, `email`, `password`)
- `POST /api/auth/login` — Authenticate user
- `POST /api/auth/logout` — End session

## Movies (`/api/movies`)
- `GET /api/movies` — List movies
- `POST /api/movies` — Create a movie
- `PUT /api/movies/:id` — Update a movie
- `DELETE /api/movies/:id` — Delete a movie

## Verification Log
- Server confirmed running on port `5000` and connected to MongoDB.
- Sample `POST /api/movies` verified with authenticated user, returning created movie `_id`.