Secure Feedback Form
A lightweight feedback collection system with rate limiting, admin dashboard, and security features. Built with Node.js and vanilla JavaScript.

⚠️ Note: Uses file-based storage. Suitable for small-to-medium sites. For production scaling, migrate to a database.

Quick Start
cd backend
npm install
cp .env.example .env
npm start
Open index.html in your browser. Admin dashboard at admin.html (password in .env).

Features
XSS protection & input sanitization
Rate limiting (5 submissions per 15 min)
Password-protected admin dashboard
Dark/light theme
Security headers (Helmet.js)
Docker support
CORS protection

Configuration
Edit .env:
ADMIN_PASSWORD=YourStrongPassword
ALLOWED_ORIGINS=https://yourdomain.com

Update API URL in script.js and admin.js before deployment.

Deployment
See DEPLOYMENT.md for guides (Render, Railway, Docker, etc).

API
POST /api/feedback - Submit feedback
GET /api/health - Health check
GET /api/reports - Get reports (requires admin password header)
Important

Change admin password before deployment
Backup data.json regularly
For multi-instance deployments, use a database
