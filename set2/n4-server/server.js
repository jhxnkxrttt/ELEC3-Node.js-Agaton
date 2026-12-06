//Jhon Kurt V. Agaton
//IV-BSIT B
//December 6, 2026

const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === '/') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Welcome to My Home Page!</h1>
            <h2>Jhon Kurt Agaton</h2>
            <p>Section: BSIT B</p>
        `);
    }

    else if (url === '/about') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>About Me</h1>
            <p>Hello! I am a BSIT student learning Node.js.</p>
        `);
    }

    else if (url === '/contact') {
        res.writeHead(200, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>Contact Me</h1>
            <p>Email: jhonkurtagaton@example.com</p>
        `);
    }

    else {
        res.writeHead(404, {
            'Content-Type': 'text/html'
        });

        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
        `);
    }
});

server.listen(8000, () => {
    console.log('Server is running at http://localhost:8000');
});
