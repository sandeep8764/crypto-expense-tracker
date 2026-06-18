# Deployment Guide - Crypto Expense Tracker

## Table of Contents
1. [Backend Deployment](#backend-deployment)
2. [Frontend Deployment](#frontend-deployment)
3. [Database Setup](#database-setup)
4. [Environment Configuration](#environment-configuration)
5. [Production Checklist](#production-checklist)

---

## Backend Deployment

### Option 1: Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   brew tap heroku/brew && brew install heroku
   ```

2. **Create Heroku App**
   ```bash
   cd backend
   heroku create your-app-name
   heroku stack:set heroku-20
   ```

3. **Configure Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret_key
   heroku config:set ALCHEMY_API_KEY=your_alchemy_key
   heroku config:set COINGECKO_API_KEY=your_coingecko_key
   heroku config:set CORS_ORIGIN=https://your-frontend-url.com
   heroku config:set NODE_ENV=production
   ```

4. **Deploy**
   ```bash
   git push heroku main
   heroku logs --tail
   ```

### Option 2: Deploy to Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Initialize Project**
   ```bash
   railway init
   ```

3. **Configure Environment Variables in Railway Dashboard**
   - Set all required environment variables

4. **Deploy**
   ```bash
   railway up
   ```

### Option 3: Deploy to Render

1. **Create Account on render.com**

2. **Create New Web Service**
   - Connect GitHub repository
   - Set build command: `npm install`
   - Set start command: `npm start`
   - Add environment variables in dashboard

3. **Deploy**
   - Render automatically deploys on push to main

### Option 4: Deploy to AWS EC2

1. **Launch EC2 Instance**
   - Ubuntu 20.04 or later
   - Open ports 80, 443, 5000

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm mongodb
   ```

3. **Clone and Setup**
   ```bash
   git clone your-repo
   cd crypto-expense-tracker/backend
   npm install
   ```

4. **Create .env file with production values**

5. **Use PM2 for Process Management**
   ```bash
   npm install -g pm2
   pm2 start src/server.js --name "crypto-tracker"
   pm2 startup
   pm2 save
   ```

6. **Setup Nginx as Reverse Proxy**
   ```bash
   sudo apt install -y nginx
   ```

   Create `/etc/nginx/sites-available/crypto-tracker`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

   ```bash
   sudo ln -s /etc/nginx/sites-available/crypto-tracker /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

---

## Frontend Deployment

### Option 1: Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **Configure Environment Variables**
   - Set in Vercel dashboard or use `.env.production.local`

4. **Automatic Deployments**
   - Connect GitHub for automatic deployments on push

### Option 2: Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy**
   ```bash
   cd frontend
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Configure in netlify.toml**
   ```toml
   [build]
   command = "npm run build"
   publish = "dist"

   [env]
   VITE_API_BASE_URL = "https://your-backend-api.com/api"
   ```

### Option 3: Deploy to GitHub Pages

1. **Update vite.config.js**
   ```javascript
   export default {
     base: '/crypto-expense-tracker/',
     // ... other config
   }
   ```

2. **Build**
   ```bash
   npm run build
   ```

3. **Deploy to GitHub Pages**
   ```bash
   npm install --save-dev gh-pages
   ```

### Option 4: Deploy to AWS S3 + CloudFront

1. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://your-crypto-tracker-bucket
   ```

2. **Build and Upload**
   ```bash
   npm run build
   aws s3 sync dist/ s3://your-crypto-tracker-bucket --delete
   ```

3. **Configure CloudFront**
   - Create distribution pointing to S3
   - Set root object to index.html
   - Enable HTTPS

---

## Database Setup

### MongoDB Atlas (Cloud)

1. **Create Account** at mongodb.com

2. **Create Cluster**
   - Free tier available
   - Choose region closest to your users

3. **Create Database User**
   - Set username and password
   - Grant full database access

4. **Get Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/crypto-expense-tracker
   ```

### Self-Hosted MongoDB

1. **Install MongoDB**
   ```bash
   # macOS
   brew tap mongodb/brew
   brew install mongodb-community

   # Ubuntu
   sudo apt-get install -y mongodb
   ```

2. **Start MongoDB**
   ```bash
   # macOS
   brew services start mongodb-community

   # Ubuntu
   sudo systemctl start mongod
   ```

3. **Create Database and User**
   ```bash
   mongo
   use crypto-expense-tracker
   db.createUser({
     user: "tracker_user",
     pwd: "secure_password",
     roles: ["readWrite"]
   })
   ```

---

## Environment Configuration

### Production .env (Backend)

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/crypto-expense-tracker
JWT_SECRET=your_very_secure_secret_key_min_32_characters
PORT=5000
NODE_ENV=production
ALCHEMY_API_KEY=your_alchemy_api_key
COINGECKO_API_KEY=your_coingecko_api_key
CORS_ORIGIN=https://your-frontend-domain.com
```

### Production .env (Frontend)

```
VITE_API_BASE_URL=https://your-backend-api.com/api
VITE_ALCHEMY_API_KEY=your_alchemy_api_key
VITE_CHAIN_ID=1
VITE_CHAIN_NAME=Ethereum Mainnet
VITE_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_ALCHEMY_KEY
```

---

## Production Checklist

### Security
- [ ] Change all default passwords
- [ ] Enable HTTPS/SSL certificates
- [ ] Set secure JWT secret (min 32 characters)
- [ ] Configure CORS to only trusted domains
- [ ] Enable rate limiting on API endpoints
- [ ] Use environment variables for sensitive data
- [ ] Implement request validation
- [ ] Enable CSRF protection
- [ ] Add security headers (helmet.js for Express)

### Performance
- [ ] Enable gzip compression
- [ ] Setup CDN for static assets
- [ ] Implement caching strategies
- [ ] Optimize database queries
- [ ] Setup database indexes
- [ ] Monitor API response times
- [ ] Implement pagination for large datasets

### Monitoring & Logging
- [ ] Setup error tracking (Sentry, etc.)
- [ ] Enable application logging
- [ ] Monitor server performance
- [ ] Setup alerts for errors/downtime
- [ ] Monitor database performance
- [ ] Track user analytics

### Backups & Recovery
- [ ] Enable automated database backups
- [ ] Test backup restoration
- [ ] Document recovery procedures
- [ ] Setup disaster recovery plan

### Testing
- [ ] Run full test suite
- [ ] Test all API endpoints
- [ ] Test wallet integration
- [ ] Test payment flows
- [ ] Load testing
- [ ] Security testing

### Documentation
- [ ] API documentation (Swagger/Postman)
- [ ] Deployment documentation
- [ ] Troubleshooting guide
- [ ] User guide
- [ ] Admin guide

---

## Monitoring & Maintenance

### Setup Application Monitoring

**Using PM2 Plus (Backend)**
```bash
npm install -g pm2
pm2 plus
pm2 link secret_key public_key
```

**Using DataDog**
- Install DataDog agent
- Monitor server metrics
- Setup alerts for anomalies

### Regular Maintenance

1. **Weekly**
   - Check error logs
   - Monitor API performance
   - Verify backups

2. **Monthly**
   - Update dependencies
   - Review security alerts
   - Analyze user metrics

3. **Quarterly**
   - Security audit
   - Performance optimization
   - Database maintenance

---

## Troubleshooting

### Backend Won't Start
```bash
# Check logs
pm2 logs

# Verify environment variables
echo $MONGODB_URI

# Test database connection
mongo $MONGODB_URI
```

### Frontend Build Issues
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### CORS Errors
- Verify CORS_ORIGIN environment variable
- Check backend CORS configuration
- Ensure frontend and backend domains are correct

### Wallet Connection Issues
- Verify MetaMask is installed
- Check network selection in MetaMask
- Verify Alchemy API key
- Test wallet connection in console

---

## Support & Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Vercel Deployment](https://vercel.com/docs)
- [Heroku Deployment](https://devcenter.heroku.com/)

---

For additional support, please contact: support@cryptoexpensetracker.com
