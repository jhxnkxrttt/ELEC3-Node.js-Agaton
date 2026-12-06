//Jhon Kurt V. Agaton
//IV-BSIT B
//December 6, 2026
    


const http = require('http');

// Sample student data
let students = [
    { id: 1, name: 'Jhon Kurt', course: 'BSIT' },
    { id: 2, name: 'Justine', course: 'BSCS' },
    { id: 3, name: 'Khurt', course: 'BSIT' }
];

// Send JSON response
// Content-Type is now handled by middleware
function sendJSON(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data, null, 2));
}

// MIDDLEWARE 1: Logger Middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(
        `[${dateTime}] ${req.method} ${req.url}`
    );

    next();
}

// MIDDLEWARE 2: JSON Content-Type Middleware
function jsonMiddleware(req, res, next) {
    if (req.url.startsWith('/api/')) {
        res.setHeader('Content-Type', 'application/json');
    }

    next();
}

// Run middleware one by one
function runMiddleware(req, res, middlewares, routeHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index++];
            middleware(req, res, next);
        } else {
            routeHandler(req, res);
        }
    }

    next();
}

// Read request body
function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on('error', reject);
    });
}

// API route handler
async function handleRoutes(req, res) {
    const url = new URL(req.url, 'http://localhost:8000');
    const parts = url.pathname.split('/').filter(Boolean);

    if (parts[0] !== 'api' || parts[1] !== 'students' || parts.length > 3) {
        return sendJSON(res, 404, {
            message: 'API endpoint not found'
        });
    }

    const id = parts[2] ? Number(parts[2]) : null;

    if (id !== null && (!Number.isInteger(id) || id <= 0)) {
        return sendJSON(res, 404, {
            message: 'Student not found'
        });
    }

    // GET all students
    if (req.method === 'GET' && id === null) {
        return sendJSON(res, 200, students);
    }

    // GET one student
    if (req.method === 'GET' && id !== null) {
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendJSON(res, 404, {
                message: 'Student not found'
            });
        }

        return sendJSON(res, 200, student);
    }

    // POST new student
    if (req.method === 'POST' && id === null) {
        try {
            const body = await getRequestBody(req);

            if (
                typeof body.name !== 'string' ||
                !body.name.trim() ||
                typeof body.course !== 'string' ||
                !body.course.trim()
            ) {
                return sendJSON(res, 400, {
                    message: 'Name and course are required'
                });
            }

            const newStudent = {
                id: Math.max(0, ...students.map(s => s.id)) + 1,
                name: body.name.trim(),
                course: body.course.trim()
            };

            students.push(newStudent);

            return sendJSON(res, 201, {
                message: 'Student added successfully',
                student: newStudent
            });
        } catch {
            return sendJSON(res, 400, {
                message: 'Invalid JSON body'
            });
        }
    }

    // PUT update student
    if (req.method === 'PUT' && id !== null) {
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: 'Student not found'
            });
        }

        try {
            const body = await getRequestBody(req);

            if (
                (body.name !== undefined &&
                    (typeof body.name !== 'string' || !body.name.trim())) ||
                (body.course !== undefined &&
                    (typeof body.course !== 'string' || !body.course.trim())) ||
                body.name === undefined && body.course === undefined
            ) {
                return sendJSON(res, 400, {
                    message: 'Provide a valid name or course'
                });
            }

            students[index] = {
                ...students[index],
                ...body,
                id: students[index].id
            };

            return sendJSON(res, 200, {
                message: 'Student updated successfully',
                student: students[index]
            });
        } catch {
            return sendJSON(res, 400, {
                message: 'Invalid JSON body'
            });
        }
    }

    // DELETE student
    if (req.method === 'DELETE' && id !== null) {
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: 'Student not found'
            });
        }

        const deletedStudent = students.splice(index, 1)[0];

        return sendJSON(res, 200, {
            message: 'Student deleted successfully',
            student: deletedStudent
        });
    }

    return sendJSON(res, 405, {
        message: 'Method not allowed'
    });
}

// Create HTTP server
const server = http.createServer((req, res) => {
    runMiddleware(
        req,
        res,
        [loggerMiddleware, jsonMiddleware],
        handleRoutes
    );
});

// Start server
server.listen(8000, () => {
    console.log('Middleware API server running at http://localhost:8000');
});
