# Hunter-Net API Documentation

This document describes the REST API endpoints that your backend must implement to work with the Hunter-Net frontend.

## Base URL

All API endpoints should be prefixed with your base URL and `/api`:
```
https://your-backend-domain.com/api
```

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. After successful login, include the token in all subsequent requests:

```http
Authorization: Bearer <jwt_token>
```

## Content Type

All request and response bodies should use JSON:
```http
Content-Type: application/json
```

## CORS Headers

Your backend must include CORS headers for cross-origin requests:
```http
Access-Control-Allow-Origin: https://yourusername.github.io
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization
```

---

## Authentication Endpoints

### Login
**POST** `/api/auth/login`

Authenticate a user with username and password.

**Request Body:**
```json
{
  "username": "witness1",
  "password": "firstsight"
}
```

**Response (Challenge Required):**
```json
{
  "success": true,
  "requiresChallenge": true,
  "challengeQuestion": "What year did the Network go live?"
}
```

**Response (No Challenge):**
```json
{
  "success": true,
  "requiresChallenge": false,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "username": "witness1",
    "cred": 150,
    "posts": 23,
    "role": "user"
  }
}
```

**Error Response:**
```json
{
  "error": "Invalid credentials"
}
```

### Challenge Verification
**POST** `/api/auth/challenge`

Verify the security challenge answer.

**Request Body:**
```json
{
  "username": "witness1",
  "answer": "1999"
}
```

**Success Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "username": "witness1",
    "cred": 150,
    "posts": 23,
    "role": "user"
  }
}
```

**Error Response:**
```json
{
  "error": "Incorrect answer"
}
```

### Register
**POST** `/api/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "handle": "newuser",
  "password": "securepassword",
  "challengeQuestion": "What year did the Network go live?",
  "challengeAnswer": "1999",
  "location": "Boston, MA"
}
```

**Success Response:**
```json
{
  "success": true
}
```

**Error Response:**
```json
{
  "error": "Handle already exists"
}
```

---

## Thread Endpoints

### Get All Threads
**GET** `/api/threads`

Retrieve all forum threads, optionally filtered by category.

**Query Parameters:**
- `category` (optional): Filter by category (`main`, `sightings`, `intel`)

**Request Headers:**
```http
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": "thread_123",
    "title": "Welcome to Hunter-Net",
    "author": "witness1",
    "category": "main",
    "content": "Welcome message content...",
    "signal": null,
    "posts": [
      {
        "id": "post_456",
        "author": "shadow7",
        "content": "Thanks for the welcome!",
        "created": "2024-01-15T14:30:00Z"
      }
    ],
    "views": 234,
    "created": "2024-01-15T10:00:00Z",
    "lastActivity": "2024-01-15T14:30:00Z",
    "sticky": true,
    "locked": false
  }
]
```

### Get Specific Thread
**GET** `/api/threads/{id}`

Retrieve a specific thread by ID. Increments view count.

**Request Headers:**
```http
Authorization: Bearer <token>
```

**Response:**
```json
{
  "id": "thread_123",
  "title": "Welcome to Hunter-Net",
  "author": "witness1",
  "category": "main",
  "content": "Welcome message content...",
  "signal": null,
  "posts": [...],
  "views": 235,
  "created": "2024-01-15T10:00:00Z",
  "lastActivity": "2024-01-15T14:30:00Z",
  "sticky": true,
  "locked": false
}
```

### Create Thread
**POST** `/api/threads`

Create a new forum thread.

**Request Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "title": "New Sighting Report",
  "category": "sightings",
  "content": "Detailed sighting information...",
  "signal": "sighting"
}
```

**Success Response:**
```json
{
  "success": true,
  "threadId": "thread_789"
}
```

### Add Reply to Thread
**POST** `/api/threads/{threadId}/posts`

Add a reply to an existing thread.

**Request Headers:**
```http
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "content": "This is my reply to the thread..."
}
```

**Success Response:**
```json
{
  "success": true,
  "postId": "post_101"
}
```

---

## User Endpoints

### Get User Profile
**GET** `/api/users/{username}`

Retrieve public user profile information.

**Request Headers:**
```http
Authorization: Bearer <token>
```

**Response:**
```json
{
  "username": "witness1",
  "cred": 150,
  "posts": 23,
  "location": "Boston, MA",
  "joinDate": "2024-01-01",
  "role": "user",
  "lastActive": "2024-01-15T15:00:00Z"
}
```

---

## System Endpoints

### Health Check
**GET** `/api/health`

Check if the API is running and responsive.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T15:00:00Z",
  "version": "1.0.0"
}
```

---

## Data Models

### Thread Object
```json
{
  "id": "string",              // Unique thread identifier
  "title": "string",           // Thread title
  "author": "string",          // Username of thread creator
  "category": "string",        // "main", "sightings", or "intel"
  "content": "string",         // Thread content/body
  "signal": "string|null",     // Signal type: "sighting", "intel", "caution", etc.
  "posts": "Post[]",           // Array of reply posts
  "views": "number",           // View count
  "created": "string",         // ISO timestamp of creation
  "lastActivity": "string",    // ISO timestamp of last activity
  "sticky": "boolean",         // Whether thread is pinned
  "locked": "boolean"          // Whether thread is locked for replies
}
```

### Post Object
```json
{
  "id": "string",              // Unique post identifier
  "author": "string",          // Username of post author
  "content": "string",         // Post content/body
  "created": "string",         // ISO timestamp of creation
  "edited": "string|null"      // ISO timestamp of last edit (if any)
}
```

### User Object
```json
{
  "username": "string",        // User handle
  "cred": "number",            // User credibility score
  "posts": "number",           // Number of posts made
  "location": "string",        // User location (optional)
  "joinDate": "string",        // Date joined (YYYY-MM-DD format)
  "role": "string",            // "user", "moderator", or "admin"
  "lastActive": "string"       // ISO timestamp of last activity
}
```

---

## Signal Types

Threads can have the following signal types:
- `sighting` - Supernatural sighting report
- `intel` - Intelligence information
- `request-aid` - Request for assistance
- `after-action` - Post-operation report
- `caution` - Warning or safety notice

---

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

Error responses follow this format:
```json
{
  "error": "Human-readable error message"
}
```

---

## Rate Limiting

Consider implementing rate limiting to prevent abuse:
- Authentication endpoints: 5 requests per minute per IP
- Thread creation: 10 threads per hour per user
- Post creation: 60 posts per hour per user
- General API: 1000 requests per hour per user

---

## Security Considerations

1. **Input Validation**: Sanitize all user input to prevent XSS attacks
2. **SQL Injection**: Use parameterized queries for database operations
3. **Password Storage**: Hash passwords with bcrypt (minimum 10 rounds)
4. **JWT Security**: Use strong secrets and reasonable expiration times
5. **HTTPS Only**: Serve API over HTTPS in production
6. **CORS**: Restrict origins to your frontend domain only