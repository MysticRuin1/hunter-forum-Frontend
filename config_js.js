// Hunter-Net Frontend Configuration
// Modify these settings to match your backend setup

const CONFIG = {
    // Default API endpoint (can be overridden by user)
    DEFAULT_API_URL: '', // e.g., 'https://your-backend.herokuapp.com/api'
    
    // API request timeout (milliseconds)
    REQUEST_TIMEOUT: 10000,
    
    // Session timeout (milliseconds) - 24 hours
    SESSION_TIMEOUT: 24 * 60 * 60 * 1000,
    
    // Connection check interval (milliseconds)
    CONNECTION_CHECK_INTERVAL: 30000,
    
    // Theme configuration
    THEME: {
        PRIMARY_COLOR: '#00ff41',
        SECONDARY_COLOR: '#ff4444',
        BACKGROUND_COLOR: '#0a0a0a',
        TEXT_COLOR: '#00ff41'
    },
    
    // Demo mode configuration
    DEMO_USERS: {
        'witness1': { 
            password: 'firstsight', 
            cred: 150, 
            posts: 23,
            location: 'Boston, MA',
            role: 'admin',
            challenge: 'What year did the Network go live?',
            answer: '1999'
        },
        'shadow7': { 
            password: 'huntress', 
            cred: 89, 
            posts: 45,
            location: 'Chicago, IL',
            role: 'user',
            challenge: 'What hunts the hunters?',
            answer: 'fear'
        },
        'digitalghost': { 
            password: 'vanish', 
            cred: 234, 
            posts: 67,
            location: 'Seattle, WA',
            role: 'moderator',
            challenge: 'What is the first rule of hunter operations?',
            answer: 'never hunt alone'
        }
    },
    
    // Demo forum data
    DEMO_THREADS: [
        {
            id: 'demo_welcome',
            title: "Welcome to Hunter-Net 2.0",
            author: "witness1",
            category: "main",
            content: "Welcome to the new Hunter-Net platform. This secure communication system allows verified hunters to share intelligence, coordinate operations, and maintain contact with the network.\n\nRemember: OPSEC is paramount. Never reveal real names, locations, or operational details that could compromise our security.",
            signal: null,
            posts: [],
            views: 234,
            created: new Date('2002-03-15T10:30:00').toISOString(),
            lastActivity: new Date().toISOString(),
            sticky: true,
            locked: false
        },
        {
            id: 'demo_opsec',
            title: "Operational Security Guidelines - READ FIRST",
            author: "digitalghost",
            category: "main",
            content: "MANDATORY READING FOR ALL HUNTERS:\n\n1. Never use real names or identifying information\n2. All communications are encrypted but still use code words\n3. Location references should be vague (\"Northeast Urban Area\")\n4. Report suspicious activity immediately\n5. Verify all contacts through established protocols\n\nViolation of OPSEC puts the entire network at risk.",
            signal: null,
            posts: [
                {
                    id: 'demo_post_1',
                    author: "shadow7",
                    content: "Adding to this - never access Hunter-Net from compromised locations. Use public terminals or secured connections only.",
                    created: new Date('2002-03-16T14:20:00').toISOString()
                }
            ],
            views: 156,
            created: new Date('2002-03-15T11:15:00').toISOString(),
            lastActivity: new Date('2002-03-16T14:20:00').toISOString(),
            sticky: true,
            locked: false
        },
        {
            id: 'demo_sighting_chicago',
            title: "Strange Activity - Downtown Chicago",
            author: "shadow7",
            category: "sightings",
            content: "Multiple witnesses report unusual behavior in the financial district. Subjects moving in coordinated patterns, avoid eye contact, always in groups of 3-5. Possible supernatural involvement.\n\nRequest backup for investigation. Will maintain surveillance from safe distance.",
            signal: "sighting",
            posts: [
                {
                    id: 'demo_post_2',
                    author: "digitalghost",
                    content: "I can provide remote support. Uploading surveillance protocols to your secure drop.",
                    created: new Date().toISOString()
                }
            ],
            views: 89,
            created: new Date('2002-03-17T09:45:00').toISOString(),
            lastActivity: new Date().toISOString(),
            sticky: false,
            locked: false
        },
        {
            id: 'demo_sighting_boston',
            title: "Confirmed: Vampire Nest - Boston Common",
            author: "witness1",
            category: "sightings",
            content: "CONFIRMED THREAT: Vampire nest identified in abandoned subway tunnels beneath Boston Common. Multiple hostiles, estimated 8-12 individuals.\n\nDO NOT APPROACH ALONE. Coordinating with local cells for elimination operation. Will update with mission parameters.",
            signal: "sighting",
            posts: [
                {
                    id: 'demo_post_3',
                    author: "shadow7",
                    content: "Can provide additional firepower if needed. Standing by for orders.",
                    created: new Date().toISOString()
                }
            ],
            views: 145,
            created: new Date('2002-03-16T20:30:00').toISOString(),
            lastActivity: new Date().toISOString(),
            sticky: false,
            locked: false
        },
        {
            id: 'demo_intel_vampires',
            title: "Vampire Weaknesses Compendium",
            author: "digitalghost",
            category: "intel",
            content: "Compiled intelligence on vampire vulnerabilities:\n\nCONFIRMED:\n- Sunlight: Fatal exposure within minutes\n- Wooden stakes: Through heart, instant termination\n- Holy water: Severe burns, temporary incapacitation\n- Silver: Painful but not fatal\n- Running water: Cannot cross without assistance\n\nUNCONFIRMED:\n- Garlic: Anecdotal evidence only\n- Mirrors: Some strains show no reflection\n- Crosses: Effectiveness varies by faith of wielder",
            signal: "intel",
            posts: [
                {
                    id: 'demo_post_4',
                    author: "witness1",
                    content: "Can confirm holy water effectiveness. Tested in Boston operations. Recommend blessed ammunition for ranged engagement.",
                    created: new Date().toISOString()
                }
            ],
            views: 267,
            created: new Date('2002-03-14T16:20:00').toISOString(),
            lastActivity: new Date().toISOString(),
            sticky: false,
            locked: false
        }
    ],
    
    // API endpoint mappings
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login',
            REGISTER: '/auth/register',
            CHALLENGE: '/auth/challenge',
            REFRESH: '/auth/refresh'
        },
        THREADS: {
            LIST: '/threads',
            GET: '/threads/{id}',
            CREATE: '/threads',
            UPDATE: '/threads/{id}',
            DELETE: '/threads/{id}'
        },
        POSTS: {
            CREATE: '/threads/{threadId}/posts',
            UPDATE: '/posts/{id}',
            DELETE: '/posts/{id}'
        },
        USERS: {
            PROFILE: '/users/{username}',
            UPDATE: '/users/{username}'
        },
        SYSTEM: {
            HEALTH: '/health',
            STATUS: '/status'
        }
    }
};

// Export for use in main application
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}