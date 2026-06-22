# TaskFlow-API
Backend service for task and project management designed with clean architecture principles, RESTful APIs, TypeScript, Prisma ORM, PostgreSQL, and secure JWT authentication.


## Features

- JWT Authentication
- User Registration & Login
- Role-Based Authorization
- Project Management
- Task Management
- Task Status Tracking
- Input Validation
- Error Handling Middleware
- Prisma ORM
- PostgreSQL Database
- RESTful API Design
- TypeScript Support

## Tech Stack

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT
- Bcrypt
- Docker (optional)

## Architecture

The project follows a layered architecture:

```
src/
├── controllers/
├── services/
├── repositories/
├── middlewares/
├── routes/
├── validations/
├── utils/
├── types/
└── prisma/
```

## Getting Started

### Installation

```bash
git clone https://github.com/your-username/taskflow-api.git

cd taskflow-api

npm install
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL=
JWT_SECRET=
PORT=5000
```

### Database Migration

```bash
npx prisma migrate dev
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Run Development Server

```bash
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint |
|----------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Tasks

| Method | Endpoint |
|----------|----------|
| GET | /api/tasks |
| GET | /api/tasks/:id |
| POST | /api/tasks |
| PATCH | /api/tasks/:id |
| DELETE | /api/tasks/:id |

### Projects

| Method | Endpoint |
|----------|----------|
| GET | /api/projects |
| POST | /api/projects |
| PATCH | /api/projects/:id |
| DELETE | /api/projects/:id |

## Future Improvements

- Refresh Token Authentication
- Redis Caching
- Docker Compose
- Unit Testing
- CI/CD Pipeline
- API Documentation with Swagger
- Event-Driven Architecture

## Author

zeynab khalilpour

LinkedIn: https://www.linkedin.com/in/khalilpoor/
GitHub: https://github.com/khalilpoursomarinzeynab-prog