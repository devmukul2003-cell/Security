// Simple SQLite database setup using better-sqlite3
// Install with: npm install better-sqlite3

const Database = require('better-sqlite3');
const db = new Database('users.db');

// Create users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        email TEXT UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

// Helper functions
const addUser = (username, password, email) => {
    const stmt = db.prepare('INSERT INTO users (username, password, email) VALUES (?, ?, ?)');
    return stmt.run(username, password, email);
};

const getUser = (username) => {
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    return stmt.get(username);
};

const verifyLogin = (username, password) => {
    const user = getUser(username);
    return user && user.password === password;
};

module.exports = { db, addUser, getUser, verifyLogin };

console.log('Database initialized successfully!');
