const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json()); // untuk membaca body JSON

const BASE_URL = 'https://jsonplaceholder.typicode.com/users';

// ✅ CREATE (POST)
app.post('/users', async (req, res) => {
  try {
    const response = await axios.post(BASE_URL, req.body);
    res.status(201).json({
      message: 'User created successfully!',
      data: response.data
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ❌ DELETE (DELETE)
app.delete('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await axios.delete(`${BASE_URL}/${id}`);
    res.json({ message: `User with ID ${id} deleted successfully!` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Jalankan server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});