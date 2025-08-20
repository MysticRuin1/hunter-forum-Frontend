// Hunter-Net Backend Integration Examples
// Copy these examples to integrate with your existing backend

// Example Express.js routes
const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cors = require('cors');

const app = express();

// CORS Configuration for GitHub Pages
app.use(cors({
    origin: [
        'http://localhost:3000',
        'https://yourusername.github.io' // Replace with your GitHub Pages URL
    ],
    credentials: true
}));

app.use(express.json());

// JWT Secret (use environment variable in production)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

// Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Authentication Endpoints
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    
    try {
        // Replace with your user lookup logic
        const user = await findUserByUsername(username);
        
        if (!user || !await bcrypt.compare(password, user.passwordHash)) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        // Check if user has a security challenge
        if (user.challengeQuestion && user.challengeAnswer) {
            return res.json({
                success: true,
                requiresChallenge: true,
                challengeQuestion: user.challengeQuestion
            });
        } else {
            // Generate JWT token
            const token = jwt.sign(
                { username: user.username, role: user.role }, 
                JWT_SECRET,
                { expiresIn: '24h' }
            );
            
            return res.json({
                success: true,
                requiresChallenge: false,
                token: token,
                user: {
                    username: user.username,
                    cred: user.cred || 0,
                    posts: user.posts || 0,
                    role: user.role || 'user'
                }
            });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/auth/challenge', async (req, res) => {
    const { username, answer } = req.body;
    
    try {
        const user = await findUserByUsername(username);
        
        if (!user) {
            return res.status(401).json({ error: 'User not found' });
        }
        
        // Verify challenge answer (case-insensitive)
        if (user.challengeAnswer.toLowerCase() !== answer.toLowerCase().trim()) {
            return res.status(401).json({ error: 'Incorrect answer' });
        }
        
        // Generate JWT token
        const token = jwt.sign(
            { username: user.username, role: user.role }, 
            JWT_SECRET,
            { expiresIn: '24h' }
        );
        
        // Update last active timestamp
        await updateUserLastActive(username);
        
        res.json({
            success: true,
            token: token,
            user: {
                username: user.username,
                cred: user.cred || 0,
                posts: user.posts || 0,
                role: user.role || 'user'
            }
        });
    } catch (error) {
        console.error('Challenge verification error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/auth/register', async (req, res) => {
    const { handle, password, challengeQuestion, challengeAnswer, location } = req.body;
    
    try {
        // Validation
        if (!/^[a-zA-Z0-9]+$/.test(handle)) {
            return res.status(400).json({ error: 'Handle must be alphanumeric only' });
        }
        
        if (password.length < 6) {
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }
        
        // Check if user already exists
        const existingUser = await findUserByUsername(handle);
        if (existingUser) {
            return res.status(400).json({ error: 'Handle already exists' });
        }
        
        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);
        
        // Create user record
        const newUser = {
            username: handle,
            passwordHash: passwordHash,
            challengeQuestion: challengeQuestion,
            challengeAnswer: challengeAnswer.toLowerCase(),
            location: location || '',
            cred: 0,
            posts: 0,
            role: 'user',
            joinDate: new Date().toISOString().split('T')[0],
            lastActive: new Date().toISOString()
        };
        
        await createUser(newUser);
        
        res.json({ success: true });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Thread Endpoints
app.get('/api/threads', authenticateToken, async (req, res) => {
    try {
        const { category } = req.query;
        
        let threads = await getAllThreads();
        
        if (category) {
            threads = threads.filter(thread => thread.category === category);
        }
        
        // Sort by sticky first, then by last activity
        threads.sort((a, b) => {
            if (a.sticky && !b.sticky) return -1;
            if (!a.sticky && b.sticky) return 1;
            return new Date(b.lastActivity) - new Date(a.lastActivity);
        });
        
        res.json(threads);
    } catch (error) {
        console.error('Get threads error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/api/threads/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const thread = await getThreadById(id);
        
        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }
        
        // Increment view count
        await incrementThreadViews(id);
        thread.views = (thread.views || 0) + 1;
        
        res.json(thread);
    } catch (error) {
        console.error('Get thread error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/threads', authenticateToken, async (req, res) => {
    try {
        const { title, category, content, signal } = req.body;
        const author = req.user.username;
        
        // Validation
        if (!title || !content || !category) {
            return res.status(400).json({ error: 'Title, content, and category are required' });
        }
        
        const threadData = {
            title: title.trim(),
            author: author,
            category: category,
            content: content.trim(),
            signal: signal || null,
            posts: [],
            views: 0,
            created: new Date().toISOString(),
            lastActivity: new Date().toISOString(),
            sticky: false,
            locked: false
        };
        
        const threadId = await createThread(threadData);
        await incrementUserPosts(author);
        
        res.json({ success: true, threadId: threadId });
    } catch (error) {
        console.error('Create thread error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/threads/:threadId/posts', authenticateToken, async (req, res) => {
    try {
        const { threadId } = req.params;
        const { content } = req.body;
        const author = req.user.username;
        
        if (!content || !content.trim()) {
            return res.status(400).json({ error: 'Post content is required' });
        }
        
        const thread = await getThreadById(threadId);
        if (!thread) {
            return res.status(404).json({ error: 'Thread not found' });
        }
        
        if (thread.locked) {
            return res.status(403).json({ error: 'Thread is locked' });
        }
        
        const postData = {
            author: author,
            content: content.trim(),
            created: new Date().toISOString()
        };
        
        const postId = await addPostToThread(threadId, postData);
        await updateThreadLastActivity(threadId);
        await incrementUserPosts(author);
        
        res.json({ success: true, postId: postId });
    } catch (error) {
        console.error('Create post error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// User Endpoints
app.get('/api/users/:username', authenticateToken, async (req, res) => {
    try {
        const { username } = req.params;
        const user = await findUserByUsername(username);
        
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        
        // Return public user data only
        res.json({
            username: user.username,
            cred: user.cred || 0,
            posts: user.posts || 0,
            location: user.location || 'Unknown',
            joinDate: user.joinDate,
            role: user.role || 'user',
            lastActive: user.lastActive
        });
    } catch (error) {
        console.error('Get user profile error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Example database functions (replace with your actual database logic)
async function findUserByUsername(username) {
    // Replace with your database query
    // Example using a hypothetical database
    // return await db.users.findOne({ username: username });
    
    // Placeholder implementation
    console.log('Finding user:', username);
    return null; // Replace with actual user data
}

async function createUser(userData) {
    // Replace with your database insertion logic
    // return await db.users.insert(userData);
    
    console.log('Creating user:', userData.username);
}

async function updateUserLastActive(username) {
    // Replace with your database update logic
    // return await db.users.updateOne({ username }, { lastActive: new Date().toISOString() });
    
    console.log('Updating last active for:', username);
}

async function getAllThreads() {
    // Replace with your database query
    // return await db.threads.find({}).sort({ lastActivity: -1 });
    
    console.log('Getting all threads');
    return []; // Replace with actual threads
}

async function getThreadById(id) {
    // Replace with your database query
    // return await db.threads.findOne({ id: id });
    
    console.log('Getting thread:', id);
    return null; // Replace with actual thread data
}

async function createThread(threadData) {
    // Replace with your database insertion logic
    // const result = await db.threads.insert(threadData);
    // return result.insertedId;
    
    console.log('Creating thread:', threadData.title);
    return 'generated_thread_id'; // Replace with actual ID
}

async function addPostToThread(threadId, postData) {
    // Replace with your database update logic
    // const result = await db.threads.updateOne(
    //     { id: threadId },
    //     { $push: { posts: postData }, $set: { lastActivity: new Date().toISOString() } }
    // );
    
    console.log('Adding post to thread:', threadId);
    return 'generated_post_id'; // Replace with actual ID
}

async function updateThreadLastActivity(threadId) {
    // Replace with your database update logic
    // return await db.threads.updateOne(
    //     { id: threadId },
    //     { lastActivity: new Date().toISOString() }
    // );
    
    console.log('Updating thread last activity:', threadId);
}

async function incrementThreadViews(threadId) {
    // Replace with your database update logic
    // return await db.threads.updateOne(
    //     { id: threadId },
    //     { $inc: { views: 1 } }
    // );
    
    console.log('Incrementing thread views:', threadId);
}

async function incrementUserPosts(username) {
    // Replace with your database update logic
    // return await db.users.updateOne(
    //     { username: username },
    //     { $inc: { posts: 1 } }
    // );
    
    console.log('Incrementing user posts:', username);
}

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Hunter-Net API server running on port ${PORT}`);
});

module.exports = app;