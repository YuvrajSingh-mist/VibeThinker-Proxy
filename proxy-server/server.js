const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 3001;

// CORS configuration - allow your GitHub Pages
app.use(cors({
  origin: [
    'https://alphaxiv.github.io',
    'http://localhost:3000',
    'http://localhost:5173'
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Vibe AI Proxy Server is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Proxy endpoint for Baseten API
app.post('/api/predict', async (req, res) => {
  const BASETEN_URL = 'https://model-7wlynkvq.api.baseten.co/environments/production/predict';
  const BASETEN_API_KEY = process.env.BASETEN_API_KEY;

  if (!BASETEN_API_KEY) {
    return res.status(500).json({ 
      error: 'Server configuration error: Missing API key' 
    });
  }

  try {
    const response = await fetch(BASETEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Api-Key ${BASETEN_API_KEY}`
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ 
      error: 'Failed to communicate with AI service',
      details: error.message 
    });
  }
});

// Streaming endpoint for Baseten API
app.post('/api/predict/stream', async (req, res) => {
  const BASETEN_URL = 'https://model-7wlynkvq.api.baseten.co/environments/production/predict';
  const BASETEN_API_KEY = process.env.BASETEN_API_KEY;

  if (!BASETEN_API_KEY) {
    return res.status(500).json({ 
      error: 'Server configuration error: Missing API key' 
    });
  }

  try {
    const response = await fetch(BASETEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Api-Key ${BASETEN_API_KEY}`
      },
      body: JSON.stringify({ ...req.body, stream: true })
    });

    if (!response.ok) {
      const errorData = await response.json();
      return res.status(response.status).json(errorData);
    }

    // Set headers for SSE
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Pipe the response
    response.body.pipe(res);
  } catch (error) {
    console.error('Streaming proxy error:', error);
    res.status(500).json({ 
      error: 'Failed to communicate with AI service',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy server running on port ${PORT}`);
  console.log(`📡 Forwarding requests to Baseten API`);
});
