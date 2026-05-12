# Secure Feedback Form - Backend Setup Guide

## 🚀 Quick Start (Local Development)

### 1. Install Node.js

Download from: https://nodejs.org/ (Choose LTS version 16+)

### 2. Install Dependencies

Navigate to the backend folder and run:

```bash
cd backend
npm install
```

### 3. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your settings (especially change the admin password!):

```env
PORT=5000
NODE_ENV=development
ADMIN_PASSWORD=YourStrongPasswordHere123!
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000
```

### 4. Run the Server Locally

```bash
npm start
```

You should see:

```
🚀 Server running on http://localhost:5000
📊 Health check: http://localhost:5000/api/health
🔐 Admin password: ************ (length: 27)
🌍 Environment: development
⚠️  Remember to set a strong ADMIN_PASSWORD in production!
```

### 5. Test It

1. Open `index.html` in your browser
2. Submit some feedback
3. Go to `admin.html` and enter your admin password
4. You should see your submitted feedback!

### 6. Run Tests

```bash
npm test
```

---

## 🔒 Security Features Implemented

✅ **XSS Protection** - All user input sanitized server-side with HTML entity encoding
✅ **Rate Limiting** - 100 requests/15min general, 5 feedback submissions/15min per IP
✅ **Security Headers** - Helmet.js with Content Security Policy
✅ **Input Validation** - Comprehensive validation for all inputs
✅ **CORS Protection** - Configurable allowed origins (restrictive in production)
✅ **Authentication** - Secure admin password with logging
✅ **Request Logging** - IP tracking for security monitoring
✅ **Error Handling** - Safe error responses without data leakage
✅ **Health Monitoring** - `/api/health` endpoint for monitoring

### Security Headers Applied

- **Content Security Policy (CSP)** - Prevents XSS attacks
- **X-Frame-Options** - Prevents clickjacking
- **X-Content-Type-Options** - Prevents MIME sniffing
- **Strict-Transport-Security** - Enforces HTTPS
- **Referrer-Policy** - Controls referrer information

### Rate Limiting Rules

- **General API**: 100 requests per 15 minutes per IP
- **Feedback Submission**: 5 submissions per 15 minutes per IP
- **Admin Endpoints**: Inherits general rate limiting

---

## 🧪 Testing

The backend includes comprehensive tests covering:

- Feedback submission validation
- Admin authentication
- Rate limiting behavior
- Error handling
- Health check endpoint

Run tests with:

```bash
npm test
```

---

## 📊 API Endpoints

### Public Endpoints

#### `POST /api/feedback`

Submit feedback with validation and sanitization.

**Request Body:**

```json
{
  "name": "Optional Name",
  "message": "Required message (5-300 chars)"
}
```

**Response (Success):**

```json
{
  "success": true,
  "message": "Feedback submitted successfully!"
}
```

#### `GET /api/health`

Health check endpoint for monitoring.

**Response:**

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "reportsCount": 42,
  "environment": "production"
}
```

### Admin Endpoints (Require Authentication)

All admin endpoints require the `x-admin-password` header with the correct password.

#### `GET /api/reports`

Get all reports (newest first).

**Headers:**

```
x-admin-password: your-admin-password
```

**Response:**

```json
[
  {
    "id": 1704067200000,
    "name": "John Doe",
    "message": "Great service!",
    "time": "1/1/2024, 12:00:00 PM",
    "ip": "192.168.1.1"
  }
]
```

#### `DELETE /api/reports/:id`

Delete a specific report.

**Response:**

```json
{
  "success": true,
  "message": "Report deleted successfully"
}
```

#### `DELETE /api/reports`

Delete all reports.

**Response:**

```json
{
  "success": true,
  "message": "All 5 reports deleted successfully"
}
```

#### `POST /api/verify-admin`

Verify admin password.

**Request Body:**

```json
{
  "password": "your-admin-password"
}
```

**Response:**

```json
{
  "success": true
}
```

---

## 🔧 Configuration Options

### Environment Variables

| Variable          | Default                    | Description              |
| ----------------- | -------------------------- | ------------------------ |
| `PORT`            | `5000`                     | Server port              |
| `NODE_ENV`        | `development`              | Environment mode         |
| `ADMIN_PASSWORD`  | `admin123`                 | Admin dashboard password |
| `ALLOWED_ORIGINS` | `*` (dev) / `false` (prod) | CORS allowed origins     |

### Production Configuration

For production deployment:

1. Set `NODE_ENV=production`
2. Set a strong `ADMIN_PASSWORD`
3. Set `ALLOWED_ORIGINS` to your frontend domain(s)
4. Use HTTPS (automatic on most platforms)

Example production `.env`:

```env
PORT=5000
NODE_ENV=production
ADMIN_PASSWORD=MySecurePassword123!
ALLOWED_ORIGINS=https://myapp.com,https://www.myapp.com
```

---

## 🚨 Security Best Practices

### Password Security

- Use a minimum 12-character password
- Include uppercase, lowercase, numbers, and symbols
- Change the default password immediately
- Never commit passwords to version control

### CORS Configuration

- In development: Allow `http://localhost:*`
- In production: Only allow your frontend domain(s)
- Never use `*` in production

### Monitoring

- Check `/api/health` endpoint regularly
- Monitor server logs for suspicious activity
- Set up alerts for high error rates
- Regularly backup `data.json`

### Data Protection

- The app stores data in `data.json` - backup regularly
- Consider migrating to a database for production scale
- Implement data retention policies
- Encrypt sensitive data if needed

---

## 🐳 Docker Deployment

### Build and Run

```bash
# Build the image
docker build -t secure-feedback .

# Run the container
docker run -p 5000:5000 \
  -e ADMIN_PASSWORD=YourStrongPassword \
  -e NODE_ENV=production \
  -e ALLOWED_ORIGINS=https://yourdomain.com \
  secure-feedback
```

### Docker Compose

```bash
docker-compose up -d
```

---

## 🔍 Troubleshooting

### Common Issues

**"CORS error"**

- Check `ALLOWED_ORIGINS` in `.env`
- Ensure frontend URL is included

**"Unauthorized" on admin page**

- Verify `ADMIN_PASSWORD` in `.env`
- Check password is entered correctly

**"Too many requests"**

- Rate limit exceeded - wait 15 minutes
- Check server logs for abuse patterns

**Server won't start**

- Check if port 5000 is available
- Verify all dependencies are installed
- Check `.env` file exists and is valid

### Debug Mode

For additional logging, temporarily set:

```env
NODE_ENV=development
```

This enables more detailed error messages and CORS in development mode.

---

## 📈 Scaling Considerations

For high-traffic applications, consider:

- **Database Migration**: Move from JSON to PostgreSQL/MongoDB
- **Load Balancing**: Multiple server instances
- **CDN**: For static frontend assets
- **Monitoring**: Application performance monitoring
- **Backup Strategy**: Automated database backups
- **Caching**: Redis for session/rate limit data

---

## 🤝 Support

- Check the [main README](../README.md) for project overview
- See [DEPLOYMENT.md](../DEPLOYMENT.md) for deployment guides
- Run `npm test` to verify everything works
- Check server logs for detailed error information  
  ✅ **Data Persistence** - Saved to `data.json` file

---

## 📦 FREE Deployment Options

### Option 1: Render.com (RECOMMENDED - Free Tier)

1. Go to: https://render.com
2. Create free account
3. Click "New +" → "Web Service"
4. Connect your GitHub repo (or upload manually)
5. Set up:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Add Environment Variables:
   - `ADMIN_PASSWORD` = your secure password
7. Deploy!

### Option 2: Railway.app (Free Tier)

1. Go to: https://railway.app
2. Create account
3. New Project → Deploy from GitHub
4. Set environment variables
5. Done!

### Option 3: Heroku (Free Tier Removed, but still cheapest)

1. Create Heroku account
2. Install Heroku CLI
3. Run: `heroku create`
4. Set: `heroku config:set ADMIN_PASSWORD=your-secure-password`
5. Push: `git push heroku main`

---

## 🔒 Important: Change Admin Password!

**For Production:**

1. In `.env` file, change:

   ```
   ADMIN_PASSWORD=your-very-secure-password-123
   ```

2. Update your frontend API_URL to your deployed domain:
   - In `script.js`: `const API_URL = "https://your-app.render.com"`
   - In `admin.js`: `const API_URL = "https://your-app.render.com"`

---

## 📚 Understanding the Code

### Backend Structure

```
backend/
├── server.js       ← Main Express server with API routes
├── data.json       ← Stores all feedback (auto-created)
├── package.json    ← Dependencies list
└── .env            ← Environment variables (password, port)
```

### API Endpoints

1. **POST /api/feedback** - Submit feedback (public)

   ```javascript
   fetch("http://localhost:5000/api/feedback", {
     method: "POST",
     body: JSON.stringify({ name: "John", message: "Great app!" }),
   });
   ```

2. **GET /api/reports** - Get all reports (admin only)
   - Requires header: `x-admin-password: admin123`

3. **DELETE /api/reports/:id** - Delete single report (admin only)
   - Requires header: `x-admin-password: admin123`

4. **DELETE /api/reports** - Delete all reports (admin only)

5. **POST /api/verify-admin** - Check password

---

## 🛠️ Customization Tips

### Change Port

Edit `.env`:

```
PORT=3000  ← Change to any port you want
```

### Add More Fields

Edit `server.js` - in the `POST /api/feedback` route:

```javascript
const { name, message, email, category } = req.body; ← Add more fields
```

### Database Upgrade

Currently uses JSON file. To use real database:

- MongoDB Atlas (free): https://www.mongodb.com/cloud/atlas
- PostgreSQL: https://www.elephantsql.com/
- SQLite: Already works, just need sqlite3 package

---

## ❓ Troubleshooting

**Q: "Cannot connect to server"**

- Make sure backend is running (`npm start`)
- Check if port 5000 is free
- Firewall might be blocking it

**Q: "Wrong password" always shows**

- Check `.env` file for correct `ADMIN_PASSWORD`
- Clear browser cache
- Try again

**Q: Data disappears after restart**

- Check `data.json` file exists in backend folder
- Make sure you have write permissions

---

## 📝 Next Steps

1. ✅ Set up backend locally (done!)
2. 🔐 Change admin password in `.env`
3. 🌐 Deploy to Render/Railway/Heroku
4. 🎨 Customize UI/styling
5. 📊 Add analytics or notifications (optional)

Good luck! 🎉
