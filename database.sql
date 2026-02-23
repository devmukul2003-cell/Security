-- SQLite Database Schema for Login System

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    email TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample user (password should be hashed in production)
INSERT INTO users (username, password, email) VALUES 
('admin', 'admin123', 'admin@example.com');
