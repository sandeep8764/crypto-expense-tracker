# Crypto Expense Tracker with Wallet Integration

A production-ready Web3 application for tracking cryptocurrency expenses with MetaMask wallet integration, real-time portfolio tracking, and comprehensive analytics.

## Features

✨ **Core Features**
- User authentication with JWT
- MetaMask wallet integration
- Real-time ETH balance tracking
- Transaction management and history
- Expense categorization
- Monthly budget management
- Advanced analytics and reporting
- PDF expense report generation
- Dark mode support
- Responsive design

🔐 **Security**
- JWT authentication
- Password hashing with bcryptjs
- Protected API routes
- Secure wallet address handling
- Environment variable protection

💰 **Web3 Integration**
- MetaMask wallet connection
- Ethers.js integration
- Alchemy API for blockchain data
- Real-time ETH pricing via CoinGecko
- Wallet balance synchronization

📊 **Analytics**
- Monthly spending trends
- Category-wise breakdown
- Recent transaction monitoring
- Budget vs actual tracking
- Export to PDF reports

## Tech Stack

### Frontend
- React 19
- Vite
- Tailwind CSS
- React Router v6
- Axios
- Chart.js & React-Chartjs-2
- React Hook Form
- Ethers.js

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- Cors & Dotenv

### Web3
- Ethers.js
- MetaMask
- Alchemy API
- CoinGecko API

## Project Structure

```
crypto-expense-tracker/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── config/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+
- MongoDB
- MetaMask browser extension
- Alchemy API key
- CoinGecko API key (free)

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/crypto-expense-tracker
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
ALCHEMY_API_KEY=your_alchemy_api_key
COINGECKO_API_KEY=your_coingecko_api_key
```

Start MongoDB:
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

Run backend server:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_ALCHEMY_API_KEY=your_alchemy_api_key
```

Start development server:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### User Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `POST /api/users/wallet` - Connect wallet

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Create transaction
- `GET /api/transactions/:id` - Get transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Budgets
- `GET /api/budgets` - Get budgets
- `POST /api/budgets` - Create budget
- `PUT /api/budgets/:id` - Update budget
- `DELETE /api/budgets/:id` - Delete budget

## Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  walletAddress: String,
  ethBalance: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Transaction
```javascript
{
  userId: ObjectId,
  txHash: String,
  amount: Number,
  category: String,
  date: Date,
  description: String,
  type: String (income/expense),
  createdAt: Date,
  updatedAt: Date
}
```

### Budget
```javascript
{
  userId: ObjectId,
  monthlyLimit: Number,
  month: String (YYYY-MM),
  spent: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## Usage

1. **Register/Login**
   - Create account or login with existing credentials

2. **Connect Wallet**
   - Click "Connect Wallet" button
   - Approve MetaMask connection
   - ETH balance syncs automatically

3. **Track Expenses**
   - Add transactions manually
   - Categorize expenses
   - View transaction history

4. **Budget Management**
   - Set monthly budget limit
   - Monitor spending
   - Get alerts when approaching limit

5. **Analytics**
   - View spending trends
   - Export to PDF reports
   - Monitor portfolio performance

## Production Deployment

### Backend (Heroku/Railway/Render)

```bash
# Deploy to Heroku
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Frontend (Vercel/Netlify)

```bash
# Deploy to Vercel
vercel

# Deploy to Netlify
netlify deploy --prod
```

## Environment Variables

See `.env.example` files in backend and frontend directories.

## Security Best Practices

- ✅ Never commit `.env` files
- ✅ Use HTTPS in production
- ✅ Validate all user inputs
- ✅ Implement rate limiting
- ✅ Use secure password policies
- ✅ Enable CORS for trusted domains only
- ✅ Regularly update dependencies

## Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Troubleshooting

### MetaMask Connection Issues
- Ensure MetaMask extension is installed
- Check network is set to a supported chain
- Clear browser cache and try again

### MongoDB Connection Error
- Verify MongoDB is running
- Check connection string in `.env`
- Ensure database exists

### CORS Errors
- Check backend CORS configuration
- Verify API URL in frontend `.env`
- Ensure backend is running

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Create GitHub issue
- Contact: support@cryptoexpensetracker.com

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Multi-chain support
- [ ] Advanced portfolio analytics
- [ ] AI-powered budget recommendations
- [ ] Social sharing features
- [ ] Integration with more exchanges
- [ ] Desktop app

---

Built with ❤️ for the Web3 community
