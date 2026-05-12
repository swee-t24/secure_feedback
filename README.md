# Secure Feedback Form

A production-ready feedback form with a secure Node.js backend, featuring rate limiting, input validation, and comprehensive security measures.

## ✨ Features

- **Secure Feedback Submission** - XSS protection, input sanitization, and validation
- **Rate Limiting** - Prevents spam with configurable limits
- **Admin Dashboard** - Password-protected admin interface
- **Dark/Light Theme** - User preference persistence
- **Security Headers** - Helmet.js for comprehensive security
- **CORS Protection** - Configurable origin restrictions
- **Health Monitoring** - Built-in health check endpoint
- **Docker Support** - Containerized deployment ready
- **Comprehensive Testing** - Jest test suite included

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd secure-feedback
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`

4. **Open the frontend**
   - Open `index.html` in your browser for the feedback form
   - Open `admin.html` for the admin dashboard (password: from .env)

### Testing

```bash
cd backend
npm test
```

## 🔒 Security Features

✅ **XSS Protection** - All input sanitized server-side
✅ **Rate Limiting** - 5 submissions per 15 minutes per IP
✅ **Security Headers** - Helmet.js with CSP
✅ **Input Validation** - Comprehensive client and server validation
✅ **CORS Protection** - Configurable allowed origins
✅ **Authentication** - Secure admin password verification
✅ **Logging** - Request logging with IP tracking
✅ **Error Handling** - Proper error responses without data leakage

## 📁 Project Structure

```
secure-feedback/
├── index.html          # Public feedback form
├── admin.html          # Admin dashboard
├── script.js           # Frontend submission logic
├── admin.js            # Admin dashboard logic
├── style.css           # Responsive styling with themes
├── backend/
│   ├── server.js       # Express server with security
│   ├── server.test.js  # Comprehensive test suite
│   ├── data.json       # Data storage (backup regularly!)
│   ├── package.json    # Dependencies and scripts
│   ├── .env            # Environment configuration
│   ├── .env.example    # Production config template
│   ├── Dockerfile      # Docker container config
│   ├── docker-compose.yml # Docker Compose setup
│   └── .gitignore      # Git ignore rules
├── BACKEND_SETUP.md    # Backend setup guide
├── DEPLOYMENT.md       # Deployment instructions
└── README.md           # This file
```

## 🔧 Configuration

### Environment Variables

Copy `backend/.env.example` to `backend/.env` and configure:

```env
PORT=5000
NODE_ENV=production
ADMIN_PASSWORD=YourStrongPasswordHere123!
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

### Updating Frontend URLs

Before deployment, update the `API_URL` in `script.js` and `admin.js`:

```javascript
const API_URL = "https://your-backend-url.com";
```

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment guides for:
- **Render** (Recommended)
- **Railway**
- **Heroku**
- **Docker**
- **Netlify/Vercel** (Frontend)

## 🧪 API Endpoints

### Public Endpoints
- `POST /api/feedback` - Submit feedback
- `GET /api/health` - Health check

### Admin Endpoints (Require `x-admin-password` header)
- `GET /api/reports` - Get all reports
- `DELETE /api/reports/:id` - Delete specific report
- `DELETE /api/reports` - Delete all reports
- `POST /api/verify-admin` - Verify admin password

## 🔍 Monitoring

- **Health Check:** `GET /api/health`
- **Logs:** Check deployment platform logs
- **Rate Limits:** Monitor for blocked IPs
- **Data Backup:** Regularly backup `data.json`

## 🚨 Important Notes

- **Change the default admin password** before deployment!
- **Set ALLOWED_ORIGINS** in production to prevent CORS attacks
- **Regularly backup** the `data.json` file
- **Monitor logs** for suspicious activity
- **Consider database migration** for high-traffic sites

## 🔄 Future Enhancements

- Database integration (PostgreSQL/MongoDB)
- User authentication system
- Email notifications
- Analytics dashboard
- Automated backups
- Multi-language support
- File upload support

## 📄 License

ISC License - feel free to use in your projects!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new features
4. Ensure all tests pass
5. Submit a pull request

---

**Need help?** Check the [BACKEND_SETUP.md](BACKEND_SETUP.md) for detailed setup instructions or [DEPLOYMENT.md](DEPLOYMENT.md) for deployment guides.
