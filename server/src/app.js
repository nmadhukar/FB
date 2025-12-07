const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

const congregationRoutes = require('./routes/congregationRoutes');

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/congregations', congregationRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('Faith Builder API is running');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
