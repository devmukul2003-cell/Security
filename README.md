# AI-Shield - Intelligent Cyber Security Management System

## 🛡️ Multi-Page Application Structure

Each page is now a **separate HTML file** with its own unique design and functionality.

## 📁 File Structure

```
├── index.html              # Auto-redirects to login
├── login.html              # 🔐 Login Page (Matrix theme)
├── landing.html            # 🌟 Welcome Page (Particle effects)
├── dashboard.html          # 📊 Main Dashboard
├── threat-detection.html   # 🔍 Scan Results Page
├── reports.html            # 📋 Incident Reports
└── LOGIN-CREDENTIALS.txt   # Credentials & Instructions
```

## 🚀 Getting Started

1. **Open** `index.html` or `login.html` in your browser
2. **Login** with:
   - Username: `bcagroup`
   - Password: `bca123`
3. **Navigate** through the pages using buttons

## 🎨 Page Designs

### 1. Login Page (`login.html`)
- **Theme**: Cyberpunk Matrix
- **Features**: 
  - Animated matrix rain background
  - Floating login box
  - Security icons animation
  - Glowing effects

### 2. Landing Page (`landing.html`)
- **Theme**: Particle Network
- **Features**:
  - Floating particles
  - Animated grid background
  - Pulsing shield logo
  - Alert indicator

### 3. Dashboard (`dashboard.html`)
- **Theme**: Professional Dashboard
- **Features**:
  - File upload for scanning
  - Recent alerts
  - System status
  - Quick actions

### 4. Threat Detection (`threat-detection.html`)
- **Theme**: Dark Gradient
- **Features**:
  - Animated score ring
  - Real-time threat analysis
  - File information display
  - Optimize system button

### 5. Reports Page (`reports.html`)
- **Theme**: Clean Grid Layout
- **Features**:
  - Report cards
  - Detailed modal view
  - Download reports as TXT
  - Filter by status

## 🔄 Navigation Flow

```
login.html → landing.html → dashboard.html
                                ↓
                    threat-detection.html
                                ↓
                          reports.html
```

## 💾 Data Storage

- **Session Storage**: User authentication
- **Local Storage**: Scan reports history
- **Persistent**: Reports survive page refreshes

## ⌨️ Keyboard Shortcuts

- `Enter`: Login / Continue
- `Escape`: Go back / Close modal / Logout

## 🎯 Features

✅ Separate HTML files for each page  
✅ Session-based authentication  
✅ File scanning with threat detection  
✅ Report history  
✅ Download reports  
✅ Animated UI elements  
✅ Responsive design  
✅ No frameworks required  

## 🔒 Security Note

This is a **demo application**. In production:
- Use server-side authentication
- Encrypt passwords
- Implement proper session management
- Add CSRF protection

## 📝 License

© 2026 AI-Shield Security System - Demo Application

---

**Start by opening `login.html` in your browser!**
