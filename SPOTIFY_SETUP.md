# Spotify Integration Setup Guide

This portfolio includes Spotify integration to display your currently playing track and top tracks. Follow these steps to enable it:

## Step 1: Create a Spotify Developer Application

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Log in with your Spotify account (create one if needed)
3. Click "Create an App"
4. Accept the terms and create the app
5. You'll receive a **Client ID** and **Client Secret**

## Step 2: Configure Redirect URI

1. In your app settings, go to "Edit Settings"
2. Add a Redirect URI (e.g., `http://localhost:8000/index.html` for local testing or your deployed URL)
3. Save the settings

## Step 3: Update script.js

1. Open `script.js`
2. Find this line (around line 4):
   ```javascript
   const SPOTIFY_CLIENT_ID = 'YOUR_SPOTIFY_CLIENT_ID_HERE';
   ```
3. Replace `'YOUR_SPOTIFY_CLIENT_ID_HERE'` with your actual Client ID

## Step 4: Backend Proxy (Optional for Production)

For production deployment, you'll need a backend server to:
- Exchange the authorization code for an access token (don't expose Client Secret to frontend)
- Proxy Spotify API requests to avoid CORS issues

Example Node.js backend setup:
```javascript
const express = require('express');
const axios = require('axios');
const app = express();

app.get('/api/spotify/callback', async (req, res) => {
    const { code } = req.query;
    const tokenResponse = await axios.post('https://accounts.spotify.com/api/token', {
        grant_type: 'authorization_code',
        code,
        redirect_uri: process.env.SPOTIFY_REDIRECT_URI,
        client_id: process.env.SPOTIFY_CLIENT_ID,
        client_secret: process.env.SPOTIFY_CLIENT_SECRET
    });
    
    // Store token and redirect to portfolio with token
    res.redirect(`/index.html?token=${tokenResponse.data.access_token}`);
});

app.get('/api/spotify/top-tracks', async (req, res) => {
    const { token } = req.query;
    const response = await axios.get('https://api.spotify.com/v1/me/top/tracks', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    res.json(response.data);
});
```

## Scopes Requested

The integration requests the following Spotify permissions:
- `user-read-private` - Read user profile information
- `user-read-email` - Read user email
- `user-read-currently-playing` - Read currently playing track
- `user-top-read` - Read user's top tracks

## Demo Mode

If you don't set up Spotify integration, the site displays mock data for demonstration purposes. The Spotify button will show an alert with setup instructions when clicked.

## Troubleshooting

**"Spotify Client ID not configured"**
- Make sure you've updated `SPOTIFY_CLIENT_ID` in `script.js`

**CORS errors**
- Use a backend proxy to avoid CORS issues with Spotify API
- See backend setup example above

**Redirect URI mismatch**
- Ensure the Redirect URI in your Spotify app settings matches your deployment URL

## Security Notes

⚠️ **Never commit your Spotify Client Secret to version control**
- Use environment variables in production
- Keep the Client Secret on the backend only
- The Client ID is safe to expose in the frontend
