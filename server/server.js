const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config(); // Load .env file

const app = express();
const PORT = 3001;

app.use(cors());

// ✅ Default route
app.get('/', (req, res) => {
  res.send('Server is running successfully!');
});

// 💬 Quote API
const quotes = [
  "Believe in yourself and all that you are.",
  "The harder you work, the luckier you get.",
  "Success is not final; failure is not fatal: It is the courage to continue that counts.",
  "Dream big. Start small. Act now.",
  "Don’t watch the clock; do what it does. Keep going."
];

app.get('/api/quote', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  res.json({ quote: randomQuote });
});

// 🌦️ Weather API
app.get('/api/weather', async (req, res) => {
  const city = req.query.city; // You can change this
  const apiKey = process.env.WEATHER_API_KEY;

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const weatherData = {
      city: response.data.name,
      temperature: response.data.main.temp,
      condition: response.data.weather[0].description,
    };

    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch weather data.' });
  }
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

app.get('/api/convert', async (req, res) => {
  const { from, to, amount } = req.query;

  if (!from || !to || !amount) {
    return res.status(400).json({ error: "Missing required query parameters: from, to, amount" });
  }

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from.toUpperCase()}`);
    const data = await response.json();

    if (!data.rates[to.toUpperCase()]) {
      return res.status(404).json({ error: "Invalid currency code" });
    }

    const rate = data.rates[to.toUpperCase()];
    const converted = (amount * rate).toFixed(2);

    res.json({
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      amount: Number(amount),
      rate,
      converted: Number(converted),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch conversion data" });
  }
});
