require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Dummy MongoDB Connection 
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/boomclothing')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Basic Routes
app.get('/', (req, res) => {
  res.send('Boomclothing API is running...');
});

app.get('/api/products', (req, res) => {
  res.json([
    { id: 1, name: 'Premium Oversized Tee', price: '$45.00' },
    { id: 2, name: 'Structured Linen Blouse', price: '$85.00' },
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
