// Import Express.js module
const express = require('express');
// Initialize the Express application
const app = express();
// Define the port number for the server
const PORT = 3000;
// Define a route for the root URL ('/')
app.get('/', (req, res) => {
 res.send('Hello, World!');
});
// Start the server and listen on the defined port
app.listen(PORT, () => {
 console.log(`Server is running on http://localhost:${PORT}`);
});