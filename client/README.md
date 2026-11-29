# FutsalBooking – MERN Stack Application

FutsalBooking is a web-based futsal court booking application built using the MERN stack.

## Features

- User registration and login
- JWT-based authentication
- Explore available futsal courts
- View court details
- Book futsal courts
- View personal bookings
- MongoDB database integration
- Admin role-based access control
- Admin court management (in progress)
- Admin booking management (in progress)

## Technologies Used

**Frontend**
- React.js
- Vite
- CSS
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
FutsalBooking/
├── client/
│   ├── src/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── README.md
```

## Local Setup

1. Clone the repository.
2. Install frontend dependencies inside `client`.
3. Install backend dependencies inside `server`.
4. Configure your local environment variables.
5. Start the backend and frontend servers.

## Environment Variables

Create a `.env` file inside the server directory.

Configure your own MongoDB connection string, JWT secret, and other required settings. Never commit real credentials.

## Project Status

Core user booking workflows are implemented. Admin dashboard development and final testing are ongoing.
