# Setup Guide - Crypto Expense Tracker

Quick start guide for setting up and running the Crypto Expense Tracker locally.

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- npm or yarn
- MongoDB ([Install](https://docs.mongodb.com/manual/installation/))
- Git
- MetaMask browser extension ([Install](https://metamask.io/))

## Quick Start (5 minutes)

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/crypto-expense-tracker.git
cd crypto-expense-tracker
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your values
nano .env
```

**Required .env values:**
```
MONGODB_URI=mongodb://localhost:27017/crypto-expense-tracker
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
ALCHEMY_API_KEY=your_alchemy_key
COINGECKO_API_KEY=your_coingecko_key
CORS_ORIGIN=http://localhost:5173
```

**Get API Keys:**
- Alchemy API: https://www.alchemy.com/
- CoinGecko API: Free, no key needed (optional)

**Start Backend:**
```bash
# Make sure MongoDB is running first
npm run dev
```

Backend will be available at: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

**Required .env values:**
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_ALCHEMY_API_KEY=your_alchemy_api_key
```

**Start Frontend:**
```bash
npm run dev
```

Frontend will be available at: `http://localhost:5173`

### 4. Start MongoDB

**macOS (Homebrew)**
```bash
# First time only
brew tap mongodb/brew
brew install mongodb-community

# Start service
brew services start mongodb-community
```

**Ubuntu**
```bash
sudo apt-get update
sudo apt-get install -y mongodb

# Start service
sudo systemctl start mongod
```

**Docker**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Verify Installation

### Check Backend
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"Server is running"}
```

### Check Database Connection
- Look for "MongoDB Connected: 127.0.0.1" in backend logs

### Open Frontend
- Visit http://localhost:5173 in your browser
- Should see login page

## First Run Walkthrough

1. **Register Account**
   - Click "Register" link
   - Fill in name, email, password
   - Click "Register"

2. **Connect Wallet**
   - On dashboard, click "Connect Wallet"
   - Approve MetaMask connection
   - Should see wallet address and ETH balance

3. **Add Transaction**
   - Click "Transactions" in sidebar
   - Fill in transaction details
   - Select category
   - Click "Add Transaction"

4. **Set Budget**
   - Click "Budget" in sidebar
   - Enter monthly limit
   - View budget progress

5. **View Analytics**
   - Click "Analytics" in sidebar
   - See spending breakdown by category
   - View income vs expenses chart

## Troubleshooting

### MongoDB Connection Error
```bash
# Check if MongoDB is running
# macOS
brew services list

# Ubuntu
sudo systemctl status mongod

# Docker
docker ps | grep mongodb
```

**Solution:** Start MongoDB service or run with Docker

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
lsof -i :5000
kill -9 <PID>

# Kill process on port 5173 (frontend)
lsof -i :5173
kill -9 <PID>
```

### MetaMask Connection Issues
- Ensure MetaMask is installed and unlocked
- Check network is set to Ethereum Mainnet
- Clear browser cache
- Try in incognito window

### API Request Errors
- Check backend is running: `npm run dev` in backend folder
- Check .env file has correct CORS_ORIGIN
- Check network tab in browser DevTools
- Look at backend console for errors

### Module Not Found Error
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Vite cache
rm -rf frontend/dist
npm run build
```

## Development Workflow

### Backend Changes
- Changes auto-reload with `nodemon`
- Check console for errors
- No restart needed

### Frontend Changes
- Changes auto-refresh in browser
- Check console for TypeErrors
- No restart needed

### Adding New Features

**Backend:**
1. Create controller in `src/controllers/`
2. Create route in `src/routes/`
3. Add route to `src/server.js`
4. Test with Postman or curl

**Frontend:**
1. Create page/component
2. Add route in `src/App.jsx`
3. Use API services from `src/services/`
4. Test in browser

## File Structure Reference

```
frontend/
├── src/
│   ├── pages/          # Page components
│   ├── components/     # Reusable components
│   ├── services/       # API & Web3 services
│   ├── context/        # React Context
│   ├── hooks/          # Custom hooks
│   ├── App.jsx
│   └── main.jsx
└── package.json

backend/
├── src/
│   ├── controllers/    # Business logic
│   ├── routes/         # API routes
│   ├── models/         # Database models
│   ├── middleware/     # Express middleware
│   ├── config/         # Configuration
│   ├── utils/          # Utility functions
│   └── server.js
└── package.json
```

## Next Steps

1. **Customize Styling**
   - Edit `frontend/tailwind.config.js`
   - Modify colors in theme

2. **Add More Features**
   - Export to PDF
   - Email notifications
   - Two-factor authentication

3. **Deploy**
   - See DEPLOYMENT.md for instructions
   - Choose hosting provider
   - Setup production database

4. **Monitor**
   - Setup error tracking
   - Monitor performance
   - Collect user feedback

## Useful Commands

```bash
# Backend
npm run dev          # Start development server
npm start            # Start production server
npm test             # Run tests

# Frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter

# Database
mongosh              # Connect to MongoDB
db.stats()           # Database statistics
db.collection.find() # Query collection
```

## API Testing

### Using cURL

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "password":"password123",
    "passwordConfirm":"password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@example.com",
    "password":"password123"
  }'
```

**Get Profile (requires token):**
```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Import collection from `postman_collection.json` (if available)
2. Set base URL to `http://localhost:5000/api`
3. For protected routes, add token to Authorization header
4. Test endpoints

## Performance Tips

1. **Frontend**
   - Use React DevTools for profiling
   - Lazy load routes
   - Optimize images

2. **Backend**
   - Add database indexes
   - Use pagination for large datasets
   - Cache frequent queries

3. **Database**
   - Enable compression
   - Regular backups
   - Optimize queries

## Additional Resources

- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [MetaMask Documentation](https://docs.metamask.io/)

## Getting Help

- Check README.md for project overview
- Review DEPLOYMENT.md for deployment issues
- Check browser console for errors
- Check backend console for server errors
- Review code comments for implementation details

## Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

---

Happy coding! 🚀
