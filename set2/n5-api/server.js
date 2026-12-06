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
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(data, null, 2));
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

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost:8000');
    const parts = url.pathname.split('/').filter(Boolean);

    // Check API resource
    if (parts[0] !== 'api' || parts[1] !== 'students') {
        return sendJSON(res, 404, {
            message: 'API endpoint not found'
        });
    }

    const id = parts[2] ? Number(parts[2]) : null;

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

    // POST - Add a new student
    if (req.method === 'POST' && id === null) {
        try {
            const body = await getRequestBody(req);

            if (!body.name || !body.course) {
                return sendJSON(res, 400, {
                    message: 'Name and course are required'
                });
            }

            const newStudent = {
                id: Math.max(0, ...students.map(s => s.id)) + 1,
                name: body.name,
                course: body.course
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

    // PUT - Update an existing student
    if (req.method === 'PUT' && id !== null) {
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: 'Student not found'
            });
        }

        try {
            const body = await getRequestBody(req);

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

    // DELETE - Remove a student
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

    // Unsupported method or route
    return sendJSON(res, 405, {
        message: 'Method not allowed'
    });
});

// Start server
server.listen(8000, () => {
    console.log('REST API server running at http://localhost:8000');
});
