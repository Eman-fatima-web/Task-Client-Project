const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files from client directory and root
app.use(express.static(path.join(__dirname, '../client')));
app.use('/assets', express.static(path.join(__dirname, '../client/assets')));
app.use(express.static(path.join(__dirname, '..')));

// In-memory memory wall & birthday wishes store
let wishesStore = [
  {
    id: 1,
    sender: "Your Special Someone ❤️",
    message: "Happy Birthday Adnan! You brought light, calm, and beauty into my world. Thank you for existing.",
    date: "11 August"
  },
  {
    id: 2,
    sender: "Forever Grateful",
    message: "From Pakistan to Spain, across every kilometer, my heart is always right next to yours.",
    date: "15 February 2025"
  }
];

// API Endpoints
app.get('/api/stats', (req, res) => {
  res.json({
    name: "Adnan Jaffari",
    title: "The Monochrome Nomad",
    birthDate: "1997-08-11T00:00:00.000Z",
    firstMetDate: "2025-02-15T00:00:00.000Z",
    cameIntoLifeDate: "2025-02-17T00:00:00.000Z",
    origins: "Pakistan 🇵🇰 to Spain 🇪🇸",
    distanceKm: 6720,
    status: "First Male Friend & First Crush ❤️"
  });
});

app.get('/api/wishes', (req, res) => {
  res.json({ success: true, wishes: wishesStore });
});

app.post('/api/wishes', (req, res) => {
  const { sender, message } = req.body;
  if (!message) {
    return res.status(400).json({ success: false, error: "Message content required" });
  }
  const newWish = {
    id: wishesStore.length + 1,
    sender: sender || "Anonymous Lover",
    message: message,
    date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
  };
  wishesStore.push(newWish);
  res.json({ success: true, wish: newWish });
});

app.get('/api/health', (req, res) => {
  res.json({ status: "online", timestamp: new Date() });
});

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`✨ Luxury Birthday Experience Server is running at http://localhost:${PORT}`);
});
