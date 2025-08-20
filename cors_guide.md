# CORS Configuration Guide

Cross-Origin Resource Sharing (CORS) configuration for Hunter-Net backend integration.

## 🤔 What is CORS?

CORS is a security feature implemented by web browsers that blocks web pages from making requests to a different domain, port, or protocol than the one serving the web page, unless explicitly allowed by the server.

**Example:**
- Your frontend: `https://yourusername.github.io`
- Your backend: `https://your-api.herokuapp.com`
- Browser blocks this by default ❌

## 🛠️ Backend CORS Setup

### Express.js with cors middleware

**Install:**
```bash
npm install cors
```

**Basic Setup:**
```javascript
const cors = require('cors');
const app = express();

app.use(cors({
    origin: 'https://yourusername.github.io',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
```

**Multiple Origins:**
```javascript
app.use(cors({
    origin: [
        'http://localhost:3000',           // Local development
        'https://yourusername.github.io',  // Production
        'https://your-custom-domain.com'   // Custom domain
    ],
    credentials: true
}));
```

**Dynamic Origin (for development):**
```javascript
app.use(cors({
    origin: (origin, callback) => {
        const allowedOrigins = [
            'https://yourusername.github.io',
            'http://localhost:3000',
            'http://localhost:8000'
        ];
        
        // Allow requests with no origin (mobile apps, postman, etc.)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));
```

### Manual CORS Headers

**Without cors middleware:**
```javascript
app.use((req, res, next) => {
    // Allow specific origin
    res.header('Access-Control-Allow-Origin', 'https://yourusername.github.io');
    
    // Allow specific methods
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    
    // Allow specific headers
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    // Allow credentials
    res.header('Access-Control-Allow-Credentials', 'true');
    
    // Handle preflight requests
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});
```

## 🌍 Platform-Specific Configurations

### Node.js/Express
```javascript
const express = require('express');
const cors = require('cors');
const app = express();

const corsOptions = {
    origin: process.env.FRONTEND_URL || 'https://yourusername.github.io',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200 // For legacy browser support
};

app.use(cors(corsOptions));
```

### Python Flask
```python
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=['https://yourusername.github.io'], 
     methods=['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
     allow_headers=['Content-Type', 'Authorization'],
     supports_credentials=True)
```

### Python Django
```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "https://yourusername.github.io",
    "http://localhost:3000",  # For development
]

CORS_ALLOW_CREDENTIALS = True

CORS_ALLOWED_HEADERS = [
    'accept',
    'accept-encoding',
    'authorization',
    'content-type',
    'dnt',
    'origin',
    'user-agent',
    'x-csrftoken',
    'x-requested-with',
]
```

### PHP
```php
<?php
// Add at the top of your PHP API files
$allowed_origins = [
    'https://yourusername.github.io',
    'http://localhost:3000'
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array($origin, $allowed_origins)) {
    header('Access-Control-Allow-Origin: ' . $origin);
}

header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
?>
```

### Java Spring Boot
```java
@Configuration
@EnableWebMvc
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://yourusername.github.io")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

### .NET Core
```csharp
// Startup.cs
public void ConfigureServices(IServiceCollection services)
{
    services.AddCors(options =>
    {
        options.AddPolicy("HunterNetPolicy", builder =>
        {
            builder.WithOrigins("https://yourusername.github.io")
                   .AllowAnyMethod()
                   .AllowAnyHeader()
                   .AllowCredentials();
        });
    });
}

public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
{
    app.UseCors("HunterNetPolicy");
}
```

## 🔍 Testing CORS

### Browser Console Test
Open your frontend and run in console:
```javascript
fetch('https://your-backend.com/api/health', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
})
.then(response => response.json())
.then(data => console.log('Success:', data))
.catch(error => console.error('CORS Error:', error));
```

### Curl Test
```bash
# Test preflight request
curl -H "Origin: https://yourusername.github.io" \
     -H "Access-Control-Request-Method: POST" \
     -H "Access-Control-Request-Headers: Content-Type, Authorization" \
     -X OPTIONS \
     https://your-backend.com/api/auth/login

# Test actual request
curl -H "Origin: https://yourusername.github.io" \
     -H "Content-Type: application/json" \
     -X POST \
     https://your-backend.com/api/health
```

## 🚨 Common CORS Errors

### Error: "No 'Access-Control-Allow-Origin' header"
**Problem:** Basic CORS not configured
**Solution:** Add CORS middleware with your frontend origin

### Error: "CORS policy: credentials mode is 'include'"
**Problem:** Credentials not allowed
**Solution:** Add `Access-Control-Allow-Credentials: true`

### Error: "Method not allowed by CORS policy"
**Problem:** HTTP method not in allowed list
**Solution:** Add method to `Access-Control-Allow-Methods`

### Error: "Header not allowed by CORS policy"
**Problem:** Custom header not allowed
**Solution:** Add header to `Access-Control-Allow-Headers`

### Error: "Preflight request didn't succeed"
**Problem:** OPTIONS request failing
**Solution:** Handle OPTIONS requests explicitly

## 🔧 Environment-Specific Setup

### Development vs Production

**Development:**
```javascript
const corsOptions = {
    origin: process.env.NODE_ENV === 'development' 
        ? ['http://localhost:3000', 'http://localhost:8000']
        : 'https://yourusername.github.io',
    credentials: true
};
```

**Environment Variables:**
```javascript
const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || 'https://yourusername.github.io',
    credentials: true
};
```

**.env file:**
```env
ALLOWED_ORIGINS=https://yourusername.github.io,https://custom-domain.com
```

## 🛡️ Security Best Practices

### Specific Origins Only
```javascript
// ❌ Too permissive
app.use(cors({ origin: '*' }));

// ✅ Specific origins only
app.use(cors({ 
    origin: ['https://yourusername.github.io'] 
}));
```

### Limit Methods
```javascript
// ❌ Allow all methods
methods: ['*']

// ✅ Only needed methods
methods: ['GET', 'POST', 'PUT', 'DELETE']
```

### Validate Headers
```javascript
// ✅ Only allow necessary headers
allowedHeaders: [
    'Content-Type', 
    'Authorization',
    'X-Requested-With'
]
```

## 📱 Mobile & Desktop Apps

For mobile apps or Electron apps:
```javascript
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps)
        if (!origin) return callback(null, true);
        
        const allowedOrigins = [
            'https://yourusername.github.io',
            'capacitor://localhost',  // Ionic Capacitor
            'ionic://localhost',      // Ionic
            'http://localhost'        // Electron
        ];
        
        callback(null, allowedOrigins.includes(origin));
    },
    credentials: true
}));
```

## 🔍 Debugging CORS Issues

### Browser Developer Tools
1. Open Network tab
2. Look for preflight OPTIONS requests
3. Check response headers
4. Look for CORS error messages in console

### Common Headers to Check
```
Access-Control-Allow-Origin: https://yourusername.github.io
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

### Debug Logging
```javascript
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path} from origin: ${req.get('origin')}`);
    next();
});
```

## 📋 CORS Checklist

- [ ] CORS middleware installed and configured
- [ ] Frontend origin added to allowed origins
- [ ] All HTTP methods included that frontend uses
- [ ] Authorization header allowed
- [ ] Credentials enabled if using authentication
- [ ] OPTIONS requests handled for preflight
- [ ] Environment variables used for different environments
- [ ] CORS tested with browser console
- [ ] No wildcard (*) origins in production
- [ ] HTTPS enforced in production

---

**Need help?** Test your CORS setup with the browser console commands above, and check your browser's Network tab for detailed error information.