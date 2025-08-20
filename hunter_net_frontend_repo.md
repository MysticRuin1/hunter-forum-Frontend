# Hunter-Net Frontend

A static frontend for the Hunter-Net forum system, designed to connect to your existing backend API. Features a cyberpunk/Matrix aesthetic with full authentication and forum functionality.

## 🚀 Quick Setup

### Option 1: Use This Template (Recommended)
1. Click "Use this template" → "Create a new repository"
2. Name your repository (e.g., `hunter-net-frontend`)
3. Enable GitHub Pages: Settings → Pages → Source: "Deploy from branch" → Branch: `main`
4. Your site will be live at `https://yourusername.github.io/hunter-net-frontend`

### Option 2: Clone and Deploy
```bash
git clone https://github.com/yourusername/hunter-net-frontend.git
cd hunter-net-frontend
# Edit config.js if needed
git add .
git commit -m "Configure for my backend"
git push origin main
```

## 🔧 Configuration

1. Visit your deployed site
2. Click the ⚙️ Configuration link in the login sidebar
3. Enter your backend API URL (e.g., `https://your-backend.herokuapp.com/api`)
4. Test connection and save

## 🔌 Backend Integration

Your backend needs these endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/challenge` - Security question verification

### Forum Data
- `GET /api/threads` - Get all threads
- `GET /api/threads/:id` - Get specific thread
- `POST /api/threads` - Create new thread
- `POST /api/threads/:id/posts` - Add reply
- `GET /api/users/:username` - User profile
- `GET /api/health` - Health check

### Response Formats

**Login Response:**
```json
{
  "success": true,
  "requiresChallenge": true,
  "challengeQuestion": "What year did the Network go live?",
  "token": "jwt_token_here"
}
```

**Thread Response:**
```json
{
  "id": "thread_id",
  "title": "Thread Title",
  "author": "username",
  "category": "main|sightings|intel",
  "content": "Thread content",
  "signal": "sighting|intel|caution",
  "posts": [...],
  "views": 123,
  "created": "2024-01-01T00:00:00Z",
  "lastActivity": "2024-01-01T00:00:00Z",
  "sticky": false,
  "locked": false
}
```

## 🎭 Demo Mode

If your backend isn't available, users can test with demo accounts:
- Username: `witness1`, Password: `firstsight`
- Username: `shadow7`, Password: `huntress`
- Username: `digitalghost`, Password: `vanish`

## 📁 File Structure

```
/
├── index.html          # Main application file
├── config.js          # Configuration options
├── api-examples.js    # Backend integration examples
├── README.md          # This file
└── docs/
    ├── API.md         # API documentation
    ├── SETUP.md       # Detailed setup guide
    └── CORS.md        # CORS configuration help
```

## 🛠️ Features

- **Matrix-themed UI** with animated background
- **Responsive design** for mobile and desktop
- **Real-time notifications**
- **Session management**
- **Graceful API failure handling**
- **Demo mode fallback**
- **Connection status monitoring**

## 🔐 Security Features

- JWT token authentication
- Two-factor challenge questions
- Session timeout handling
- CORS protection
- Input validation and sanitization

## 🎨 Customization

Edit `config.js` to customize:
- Default API endpoint
- Theme colors
- Demo user accounts
- Connection timeout settings

## 📚 Documentation

- [API Documentation](docs/API.md) - Complete API reference
- [Setup Guide](docs/SETUP.md) - Detailed setup instructions
- [CORS Guide](docs/CORS.md) - Backend CORS configuration

## 🆘 Troubleshooting

**Connection Issues:**
1. Check browser console for errors
2. Verify API URL is correct and accessible
3. Ensure CORS is properly configured on backend
4. Test with `/api/health` endpoint

**Demo Mode:**
- Automatically activates if backend is unavailable
- Limited functionality but full UI testing

**GitHub Pages:**
- May take a few minutes to deploy after pushing
- Check Actions tab for build status
- Ensure `index.html` is in repository root

## 📝 License

MIT License - Feel free to use and modify as needed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Need help?** Check the documentation in the `docs/` folder or open an issue.