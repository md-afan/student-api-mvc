# Student API MVC

A modular Student Management REST API built with
Node.js and Express.js following MVC architecture.

## Features

- CRUD operations
- Partial updates using PATCH
- Student search
- Course-based filtering
- Ascending and descending sorting
- Input validation
- Centralized error handling
- Automated API testing

## Tech Stack

- JavaScript
- Node.js
- Express.js
- Postman
- Git and GitHub

## Architecture

- Models — Data management
- Views — JSON response formatting
- Controllers — Request handling
- Routes — API endpoint mapping
- Middleware — Input validation

## Installation

Clone the repository.

    git clone https://github.com/md-afan/student-api-mvc.git

Navigate to the project.

    cd student-api-mvc

Install dependencies.

    npm ci

Start the development server.

    npm run dev

## Testing

    npm test

## Base URL

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Create student |
| PUT | /students/:id | Update student |
| PATCH | /students/:id | Partial update |
| DELETE | /students/:id | Delete student |

## Query Parameters

| Parameter | Description |
|-----------|-------------|
| search | Search by name |
| course | Filter by course |
| sort | Select sorting field |
| order | Ascending or descending |

## Current Limitations

Data is stored in memory and resets when
the server restarts.

## Future Improvements

- Supabase PostgreSQL integration
- Authentication and authorization
- Pagination
- Jest and Supertest
- CI/CD and deployment

## Author

MD AFAN

GitHub — https://github.com/md-afan