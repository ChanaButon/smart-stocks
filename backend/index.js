// backend/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// בדיקה שהשרת רץ
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend working fine!' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
