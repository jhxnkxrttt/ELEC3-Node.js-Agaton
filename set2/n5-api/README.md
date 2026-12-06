
# N5: REST-style API

## Description
This project demonstrates a REST-style API using Node.js and the built-in HTTP module.

The API manages student records using an array. No database is required.

## Features
- GET all students
- GET a student by ID
- POST a new student
- PUT to update a student
- DELETE a student
- JSON responses
- HTTP status codes

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Returns all students |
| GET | /api/students/:id | Returns one student |
| POST | /api/students | Adds a new student |
| PUT | /api/students/:id | Updates a student |
| DELETE | /api/students/:id | Removes a student |

## How to Run

1. Open the n5-api folder in VS Code.
2. Open the terminal.
3. Run:

   node server.js

4. Open your browser:

   http://localhost:8000/api/students

## Technologies Used
- Node.js
- JavaScript
- HTTP Module
- JSON

## Sample Data
The API starts with three sample student records.

## Author
Your Name

## Section
Your Section
