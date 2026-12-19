# Uber Clone Backend

A Node.js and Express backend for an Uber-style ride-sharing application.

## Features

- User registration, login, profile, and logout
- Captain registration
- Password hashing with bcrypt
- JWT-based authentication
- Token blacklisting on logout
- MongoDB persistence with Mongoose
- Request validation with express-validator

## Tech Stack

- Node.js
- Express.js
- MongoDB and Mongoose
- JWT
- bcrypt
- cookie-parser
- express-validator

## Project Structure

```text
backend/
  controllers/  # HTTP request handlers
  db/           # Database connection
  middleware/   # Authentication middleware
  models/       # Mongoose models
  routes/       # Express routes
  service/      # Business logic
  utilis/       # Shared utilities
```

## API Routes

### Users

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/users/register` | Register a user |
| POST | `/users/login` | Log in a user |
| GET | `/users/userprofile` | Get the authenticated user profile |
| GET | `/users/logout` | Log out the authenticated user |

### Captains

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/captain/register` | Register a captain |

## Setup

1. Install dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Create a `.env` file in `backend/`:

   ```env
   MONGO_URI=mongodb://localhost:27017/uber_clone
   JWT_SECRET_KEY=your-secret-key
   PORT=3000
   ```

3. Start the server:

   ```bash
   node server.js
   ```

The API is available at `http://localhost:3000` by default.
