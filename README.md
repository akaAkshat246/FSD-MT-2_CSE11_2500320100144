# Hotel Room Booking Management System

This project is developed using Node.js, Express.js and MongoDB.  
It provides REST APIs to manage hotel rooms, customers and bookings.  
It supports basic CRUD operations and booking management.

## Module 1: Room Management

| Method | Endpoint | Use |
|---|---|---|
| POST | `/api/rooms` | Add a new room |
| GET | `/api/rooms` | Get all rooms |
| GET | `/api/rooms/:id` | Get room by ID |
| PUT | `/api/rooms/:id` | Update room details |
| DELETE | `/api/rooms/:id` | Delete a room |

## Module 2: Customer Management

| Method | Endpoint | Use |
|---|---|---|
| POST | `/api/customers` | Register a customer |
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/:id` | Get customer by ID |
| PUT | `/api/customers/:id` | Update customer details |
| DELETE | `/api/customers/:id` | Delete a customer |

## Module 3: Booking Management

| Method | Endpoint | Use |
|---|---|---|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/:id` | Get booking by ID |
| GET | `/api/bookings/customer/:customerId` | Get bookings by customer ID |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking |

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## How to Run the Project

1. Install dependencies using `npm install`.
2. Configure MongoDB connection in the `.env` file.
3. Start the server using `npm run dev`.
4. Test the APIs using Postman.

---

**Akshat Vats**  
CSE 11  
2500320100144  
FSD WORKSHOP MID-TERM 2