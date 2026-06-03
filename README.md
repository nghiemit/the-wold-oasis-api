# The Wild Oasis API

A robust backend API for the Wild Oasis cabin management system, built with NestJS and MongoDB.

## Features

- **NestJS Layered Architecture**: Clean and modular folder structure.
- **MongoDB (Mongoose)**: Scalable database integration.
- **JWT Authentication**: Secure access for Admin and Website Guests.
- **RBAC**: Role-based access control (Admin, Employee, Guest).
- **Swagger Documentation**: Interactive API documentation at `/api/docs`.
- **Validation**: Strict input validation using `class-validator`.
- **Database Seeder**: Easy initial data population.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (running on port 2727 as per your local setup)

### Environment Setup

1. Create a `.env` file in the root directory (already created during implementation).
2. Configure your MongoDB URI:
   ```env
   MONGODB_URI=mongodb://admin:admin@localhost:2727/wild-oasis?authSource=admin
   JWT_SECRET=your-secret-key
   ```

### Installation

```bash
npm install
```

### Database Seeding

To populate the database with original cabins, an admin user (`admin@example.com` / `password123`), and sample bookings:

```bash
npm run seed
```

### Running the API

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

### API Documentation

Once the server is running, visit:
`http://localhost:3000/api/docs`

## Project Structure

- `src/modules`: Feature modules (Auth, Cabins, Bookings, etc.)
- `src/database`: Mongoose schemas and configurations.
- `src/common`: Shared guards, decorators, filters, and seeders.
- `src/cli.ts`: Entry point for console commands like `seed:run`

## Integration

- **Admin App**: Updated to use `Axios` and JWT stored in `localStorage`.
- **Website App**: Updated to use `NextAuth` combined with backend JWT session.
