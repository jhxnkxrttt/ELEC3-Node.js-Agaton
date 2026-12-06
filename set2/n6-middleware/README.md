
# N6: Middleware and API Testing

## Description
This project extends the N5 REST-style API by implementing middleware and testing all API endpoints.

## Middleware Implemented

### 1. Logger Middleware
- Logs the HTTP method.
- Logs the requested URL.
- Logs the date and time of every incoming request.

### 2. JSON Middleware
- Automatically sets Content-Type to application/json.
- Applies to API responses.
- Prevents repeated Content-Type declarations in route handlers.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Returns all students |
| GET | /api/students/:id | Returns one student |
| POST | /api/students | Adds a student |
| PUT | /api/students/:id | Updates a student |
| DELETE | /api/students/:id | Deletes a student |

## Technologies Used
- Node.js
- JavaScript
- HTTP Module
- JSON
- Thunder Client

## How to Run

1. Open the n6-middleware folder.
2. Open the terminal.
3. Run:

   node server.js

4. Test the API using Thunder Client.

## Author
Your Name

## Section
Your Section
