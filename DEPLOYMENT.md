# Deployment Guide for Secure Feedback Form

## 🚀 Quick Deploy Options

### Option 1: Render (Recommended)

1. **Fork this repository** on GitHub
2. **Create a Render account** at https://render.com
3. **Connect your GitHub** and create a new Web Service
4. **Configure the service:**
   - **Name:** secure-feedback-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. **Add Environment Variables:**
   ```
   NODE_ENV=production
   ADMIN_PASSWORD=YourStrongPasswordHere123!
   ALLOWED_ORIGINS=https://your-frontend-url.onrender.com
   ```
6. **Deploy!** Your backend will be live at `https://your-service-name.onrender.com`

### Option 2: Railway

1. **Create a Railway account** at https://railway.app
2. **Connect your GitHub repository**
3. **Railway will auto-detect** Node.js and deploy
4. **Add environment variables** in the Railway dashboard
5. **Get your backend URL** from Railway

### Option 3: Heroku

1. **Install Heroku CLI**
2. **Login to Heroku:** `heroku login`
3. **Create app:** `heroku create your-app-name`
4. **Set environment variables:**
   ```bash
   heroku config:set ADMIN_PASSWORD=YourStrongPasswordHere123!
   heroku config:set NODE_ENV=production
   heroku config:set ALLOWED_ORIGINS=https://your-frontend-domain.com
   ```
5. **Deploy:** `git push heroku main`

### Option 4: Docker

1. **Build the image:**

   ```bash
   cd backend
   docker build -t secure-feedback .
   ```

2. **Run the container:**
   ```bash
   docker run -p 5000:5000 \
     -e ADMIN_PASSWORD=YourStrongPasswordHere123! \
     -e NODE_ENV=production \
     -e ALLOWED_ORIGINS=https://yourdomain.com \
     secure-feedback
   ```

## 🔧 Frontend Deployment

### Netlify (Recommended for Frontend)

1. **Deploy the frontend files** (`index.html`, `admin.html`, `script.js`, `admin.js`, `style.css`)
2. **Update API_URL** in `script.js` and `admin.js` to your backend URL
3. **Deploy on Netlify** - it will be live instantly!

### Vercel

1. **Connect your repository** to Vercel
2. **Update API URLs** in the JavaScript files
3. **Deploy** - Vercel will handle the rest

## 🔒 Security Checklist for Production

- [ ] **Change ADMIN_PASSWORD** to a strong, unique password
- [ ] **Set ALLOWED_ORIGINS** to your frontend domain only
- [ ] **Enable HTTPS** (automatic on Render/Railway/Vercel)
- [ ] **Monitor logs** for suspicious activity
- [ ] **Regularly backup** `data.json` file
- [ ] **Consider upgrading** to a proper database for scalability

## 📊 Monitoring

- **Health Check:** Visit `https://your-backend-url/api/health`
- **Logs:** Check your deployment platform's logs
- **Uptime:** Consider services like UptimeRobot for monitoring

## 🔄 Future Improvements

- Migrate from JSON file to database (PostgreSQL, MongoDB)
- Add user authentication
- Implement email notifications
- Add analytics dashboard
- Set up automated backups
