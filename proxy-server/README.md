# Vibe AI Proxy Server

A simple Express proxy server to handle CORS and forward API requests to Baseten.

## Features
- ✅ CORS handling for GitHub Pages
- ✅ Secure API key management
- ✅ Health check endpoints
- ✅ Support for streaming responses
- ✅ Easy deployment to Render

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Add your Baseten API key to `.env`:
```
BASETEN_API_KEY=bO0A3x2F.UNaYJ6fEkkEWzV15bVKlckC9JZ7aZNaL
```

4. Run the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

5. Test it:
```bash
curl http://localhost:3001/health
```

## Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository: `alphaXiv/alphaXiv-vibeAI`
4. Configure:
   - **Name**: `vibe-ai-proxy`
   - **Root Directory**: `proxy-server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

5. Add Environment Variable:
   - Key: `BASETEN_API_KEY`
   - Value: `bO0A3x2F.UNaYJ6fEkkEWzV15bVKlckC9JZ7aZNaL`

6. Click "Create Web Service"

## Update Frontend

After deployment, update your frontend API URL to use the proxy:

```javascript
const API_URL = 'https://your-proxy-name.onrender.com/api/predict';
```

## API Endpoints

- `GET /` - Server info
- `GET /health` - Health check
- `POST /api/predict` - Forward requests to Baseten (non-streaming)
- `POST /api/predict/stream` - Forward streaming requests to Baseten
