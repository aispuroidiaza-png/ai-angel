// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-3.5-turbo', // Puedes cambiar a otro modelo de texto
      messages: [
        { role: 'system', content: 'Eres Ángel, una IA amigable.' },
        { role: 'user', content: userMessage }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000', // Tu dominio o localhost
        'X-Title': 'Angel IA'
      }
    });

    res.json({ reply: response.data.choices[0].message.content });

  } catch (error) {
    console.error('Error al generar respuesta:', error.response?.data || error.message);
    res.status(500).json({ error: 'Error al generar respuesta con OpenRouter' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
