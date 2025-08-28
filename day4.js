// Day 4 Mini Task: API returning "Hello, World!"

// Import http module
const http = require("http");

// Create server
const server = http.createServer((req, res) => {
    // Set response header
    res.writeHead(200, { "Content-Type": "text/plain" });
    // Send response
    res.end("Hello, World!");
});

// Start server on port 3000
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
