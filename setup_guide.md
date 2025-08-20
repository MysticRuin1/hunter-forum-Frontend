# Hunter-Net Frontend Setup Guide

Complete step-by-step guide to deploy and configure your Hunter-Net frontend.

## 📋 Prerequisites

- GitHub account
- Existing Hunter-Net backend API
- Basic knowledge of Git

## 🚀 Quick Deployment

### Method 1: GitHub Template (Recommended)

1. **Use This Template**
   - Click "Use this template" on the repository page
   - Name your new repository (e.g., `hunter-net-frontend`)
   - Make it public or private as needed

2. **Enable GitHub Pages**
   - Go to your repository Settings
   - Scroll to "Pages" section
   - Source: "Deploy from a branch"
   - Branch: `main` / `(root)`
   - Click "Save"

3. **Your site will be live at:**
   ```
   https://yourusername.github.io/repository-name
   ```

### Method 2: Fork and Clone

1. **Fork the repository**
2. **Clone to your machine:**
   ```bash
   git clone https://github.com/yourusername/hunter-net-frontend.git
   cd hunter-net-frontend
   ```
3. **Make your changes**
4. **Push and enable GitHub Pages**

## ⚙️ Configuration

### Initial Configuration

1. **Edit `config.js`** (optional):
   ```javascript
   const CONFIG = {
       DEFAULT_API_URL: 'https://your-backend.herokuapp.com/api',
       // ... other settings
   };
   ```

2. **Update `package.json`** (optional):
   ```json
   {
       "homepage": "https://yourusername.github.io/your-repo-name",
       "repository": {
           "url": "git+https://github.com/yourusername/your-repo-name.git"
       }
   }
   ```

### Runtime Configuration

1. **Visit your deployed site**
2. **Click ⚙️ Configuration** in the login sidebar
3. **Enter your API details:**
   - API Base URL: `https://your-backend-domain.com/api`
   - API Key: (if your backend requires one)
4. **Test Connection** - should show "Connected"
5. **Save Configuration**

## 🔌 Backend Integration

### Required Backend Endpoints

Your existing backend must implement these endpoints:

#### Authentication
- `POST /api/auth/login`
- `POST /api/auth/register`  
- `POST /api/auth/challenge`

#### Forum Data
- `GET /api/threads`
- `GET /api/threads/:id`
- `POST /api/threads`
- `POST /api/threads/:id/posts`
- `GET /api/users/:username`
- `GET /api/health`

### Backend Setup Example

1. **Install CORS middleware:**
   ```bash
   npm install cors
   ```

2. **Add CORS configuration:**
   ```javascript
   const cors = require('cors');
   
   app.use(cors({
       origin: 'https://yourusername.github.io',
       credentials: true
   }));
   ```

3. **Implement required endpoints** (see `api-examples.js`)

### Testing Your Backend

1. **Health Check:**
   ```bash
   curl https://your-backend.com/api/health
   ```
   Should return: `{"status":"ok","timestamp":"..."}`

2. **CORS Test:**
   Open browser console on your frontend and run:
   ```javascript
   fetch('https://your-backend.com/api/health')
       .then(r => r.json())
       .then(console.log);
   ```

## 🎭 Demo Mode

If your backend isn't ready, users can explore with demo accounts:

| Username | Password | Role |
|----------|----------|------|
| witness1 | firstsight | Admin |
| shadow7 | huntress | User |
| digitalghost | vanish | Moderator |

Demo mode provides:
- ✅ Full UI testing
- ✅ Login/logout functionality
- ✅ Thread browsing
- ❌ No data persistence
- ❌ Limited thread creation

## 🛠️ Local Development

### Option 1: Python Server
```bash
python -m http.server 8000
# Visit: http://localhost:8000
```

### Option 2: Node.js Server
```bash
npm install -g http-server
http-server
# Visit: http://localhost:8080
```

### Option 3: Live Server (VS Code)
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

## 🎨 Customization

### Theme Colors
Edit `config.js`:
```javascript
THEME: {
    PRIMARY_COLOR: '#00ff41',    // Matrix green
    SECONDARY_COLOR: '#ff4444',  // Hunter red
    BACKGROUND_COLOR: '#0a0a0a', // Dark background
    TEXT_COLOR: '#00ff41'        // Text color
}
```

### Demo Content
Modify `DEMO_THREADS` and `DEMO_USERS` in `config.js` to match your content.

### Branding
Update these sections in `index.html`:
- Site title and meta tags
- Header logo and tagline
- Footer content

## 🔒 Security Configuration

### HTTPS Only
Ensure your backend serves HTTPS in production:
```javascript
// Redirect HTTP to HTTPS
app.use((req, res, next) => {
    if (req.header('x-forwarded-proto') !== 'https') {
        res.redirect(`https://${req.header('host')}${req.url}`);
    } else {
        next();
    }
});
```

### CORS Security
Restrict CORS to your specific domain:
```javascript
app.use(cors({
    origin: [
        'https://yourusername.github.io',
        'https://your-custom-domain.com' // if using custom domain
    ],
    credentials: true
}));
```

### Content Security Policy
Add CSP headers:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline';
               connect-src 'self' https://your-backend.com;">
```

## 📱 Mobile Optimization

The frontend is responsive by default, but you can customize:

### Viewport Settings
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

### Mobile-Specific CSS
Add to the `<style>` section:
```css
@media (max-width: 480px) {
    /* Mobile-specific styles */
    .hunter-header-content {
        flex-direction: column;
    }
}
```

## 🌐 Custom Domain

### GitHub Pages Custom Domain
1. **Add CNAME file** to repository root:
   ```
   your-domain.com
   ```
2. **Configure DNS** with your domain provider:
   ```
   Type: CNAME
   Name: www (or @)
   Value: yourusername.github.io
   ```
3. **Enable HTTPS** in GitHub Pages settings

### Update Configuration
Update CORS and API configuration to use your custom domain.

## 🚨 Troubleshooting

### Common Issues

**❌ "Connection failed"**
- Check if backend is running and accessible
- Verify CORS configuration
- Test API endpoints with curl/Postman

**❌ "Invalid credentials" in demo mode**
- Ensure exact spelling: `witness1` / `firstsight`
- Check browser console for errors

**❌ GitHub Pages not updating**
- Check Actions tab for build status
- Clear browser cache
- Wait a few minutes for deployment

**❌ Matrix animation not showing**
- Check browser console for JavaScript errors
- Ensure no ad blockers blocking canvas
- Try refreshing the page

### Debug Mode

Add this to browser console for debugging:
```javascript
localStorage.setItem('hunterNetDebug', 'true');
location.reload();
```

### Getting Help

1. **Check browser console** for error messages
2. **Review API documentation** in `docs/API.md`
3. **Test backend endpoints** independently
4. **Open an issue** on GitHub with:
   - Browser and version
   - Error messages
   - Steps to reproduce

## 📊 Analytics & Monitoring

### Basic Analytics
Add Google Analytics or similar:
```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking
Add error monitoring:
```javascript
window.addEventListener('error', (event) => {
    console.error('Frontend error:', event.error);
    // Send to your error tracking service
});
```

## 🔄 Updates & Maintenance

### Keeping Updated
1. **Watch this repository** for updates
2. **Merge upstream changes:**
   ```bash
   git remote add upstream https://github.com/original-repo.git
   git fetch upstream
   git merge upstream/main
   ```
3. **Test thoroughly** before deploying updates

### Backup
Your configuration is stored in browser sessionStorage. For persistent config:
1. Export configuration
2. Store in your backend
3. Auto-load on login

---

## ✅ Deployment Checklist

- [ ] Repository created and configured
- [ ] GitHub Pages enabled
- [ ] Backend API endpoints implemented
- [ ] CORS configured properly
- [ ] Connection tested successfully
- [ ] Demo mode works as fallback
- [ ] Mobile responsiveness verified
- [ ] HTTPS enabled
- [ ] Custom domain configured (if applicable)
- [ ] Analytics added (optional)
- [ ] Error monitoring setup (optional)

**Your Hunter-Net frontend should now be fully operational!**