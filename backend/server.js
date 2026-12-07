const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve your portfolio files (index.html, style.css, script.js)
app.use(express.static(path.join(__dirname, '..')));

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Server is working!' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});