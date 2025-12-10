const express = require('express');
const path = require('path');
const app = express();
const PORT = 5000;

// Serving static files from the current directory
app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});