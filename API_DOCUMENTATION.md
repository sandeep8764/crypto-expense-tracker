# API Documentation - Crypto Expense Tracker

Base URL: `http://localhost:5000/api` (development) or `https://your-api-domain.com/api` (production)

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "walletAddress": null
  }
}
```

**Status Codes:**
- `201` - Successfully registered
- `400` - Missing fields or email already exists
- `500` - Server error

---

### 2. Login User
**POST** `/auth/login`

Login with email and password.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "walletAddress": "0x1234...",
    "ethBalance": 2.5
  }
}
```

**Status Codes:**
- `200` - Successfully logged in
- `400` - Missing email or password
- `401` - Invalid credentials
- `500` - Server error

---

### 3. Logout User
**POST** `/auth/logout`

Logout the current user.

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**Status Codes:**
- `200` - Successfully logged out

---

## User Endpoints

### 4. Get User Profile
**GET** `/users/profile`

Get current user's profile information.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "walletAddress": "0x1234567890123456789012345678901234567890",
    "ethBalance": 2.5,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `404` - User not found

---

### 5. Update User Profile
**PUT** `/users/profile`

Update user's name and email.

**Headers Required:**
- Authorization: Bearer `<token>`

**Request Body:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "walletAddress": "0x1234...",
    "ethBalance": 2.5
  }
}
```

**Status Codes:**
- `200` - Successfully updated
- `400` - Invalid input
- `401` - Unauthorized

---

### 6. Connect Wallet
**POST** `/users/wallet`

Connect MetaMask wallet to user account.

**Headers Required:**
- Authorization: Bearer `<token>`

**Request Body:**
```json
{
  "walletAddress": "0x1234567890123456789012345678901234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Wallet connected successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "walletAddress": "0x1234567890123456789012345678901234567890",
    "ethBalance": 2.5
  }
}
```

**Status Codes:**
- `200` - Wallet connected
- `400` - Invalid wallet address or already connected
- `401` - Unauthorized

---

### 7. Get Dashboard
**GET** `/users/dashboard`

Get dashboard overview with all stats.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "dashboard": {
    "totalSpending": 150.50,
    "budgetLimit": 500,
    "spent": 150.50,
    "ethBalance": 2.5,
    "walletAddress": "0x1234...",
    "categorySpending": {
      "Food": 50,
      "Shopping": 100,
      "Gaming": 0.50
    },
    "recentTransactions": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "amount": 25,
        "category": "Food",
        "description": "Lunch",
        "date": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `500` - Server error

---

## Transaction Endpoints

### 8. Create Transaction
**POST** `/transactions`

Create a new transaction.

**Headers Required:**
- Authorization: Bearer `<token>`

**Request Body:**
```json
{
  "amount": 25.50,
  "category": "Food",
  "description": "Lunch at restaurant",
  "type": "expense",
  "date": "2024-01-15"
}
```

**Response:**
```json
{
  "success": true,
  "transaction": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "amount": 25.50,
    "category": "Food",
    "description": "Lunch at restaurant",
    "type": "expense",
    "date": "2024-01-15T00:00:00Z",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `201` - Created
- `400` - Missing required fields
- `401` - Unauthorized

---

### 9. Get All Transactions
**GET** `/transactions`

Get user's transactions with optional filters.

**Headers Required:**
- Authorization: Bearer `<token>`

**Query Parameters:**
- `category` - Filter by category (optional)
- `startDate` - Filter from date (optional)
- `endDate` - Filter to date (optional)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

**Example:**
```
GET /transactions?category=Food&page=1&limit=10
```

**Response:**
```json
{
  "success": true,
  "transactions": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "amount": 25.50,
      "category": "Food",
      "description": "Lunch",
      "type": "expense",
      "date": "2024-01-15T00:00:00Z"
    }
  ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "pages": 5
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized

---

### 10. Get Transaction by ID
**GET** `/transactions/:id`

Get a specific transaction.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "transaction": {
    "_id": "507f1f77bcf86cd799439011",
    "amount": 25.50,
    "category": "Food",
    "description": "Lunch",
    "type": "expense",
    "date": "2024-01-15T00:00:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `403` - Forbidden (not owner)
- `404` - Not found

---

### 11. Update Transaction
**PUT** `/transactions/:id`

Update an existing transaction.

**Headers Required:**
- Authorization: Bearer `<token>`

**Request Body:**
```json
{
  "amount": 30,
  "category": "Food",
  "description": "Updated lunch",
  "type": "expense"
}
```

**Response:**
```json
{
  "success": true,
  "transaction": {
    "_id": "507f1f77bcf86cd799439011",
    "amount": 30,
    "category": "Food",
    "description": "Updated lunch",
    "type": "expense"
  }
}
```

**Status Codes:**
- `200` - Updated
- `400` - Invalid input
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found

---

### 12. Delete Transaction
**DELETE** `/transactions/:id`

Delete a transaction.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "message": "Transaction deleted successfully"
}
```

**Status Codes:**
- `200` - Deleted
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found

---

### 13. Get Monthly Stats
**GET** `/transactions/monthly-stats`

Get spending statistics for a month.

**Headers Required:**
- Authorization: Bearer `<token>`

**Query Parameters:**
- `month` - YYYY-MM format (optional, defaults to current month)

**Example:**
```
GET /transactions/monthly-stats?month=2024-01
```

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalIncome": 1000,
    "totalExpense": 500,
    "categoryStats": {
      "Food": 150,
      "Shopping": 200,
      "Gaming": 50,
      "Education": 100
    },
    "transactionCount": 20
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized

---

## Budget Endpoints

### 14. Create Budget
**POST** `/budgets`

Create a monthly budget.

**Headers Required:**
- Authorization: Bearer `<token>`

**Request Body:**
```json
{
  "monthlyLimit": 500,
  "month": "2024-01"
}
```

**Response:**
```json
{
  "success": true,
  "budget": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "monthlyLimit": 500,
    "month": "2024-01",
    "spent": 150.50,
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

**Status Codes:**
- `201` - Created
- `400` - Budget already exists or invalid input
- `401` - Unauthorized

---

### 15. Get All Budgets
**GET** `/budgets`

Get all user's budgets.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "budgets": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "monthlyLimit": 500,
      "month": "2024-01",
      "spent": 150.50
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "monthlyLimit": 600,
      "month": "2024-02",
      "spent": 200
    }
  ]
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized

---

### 16. Get Budget by Month
**GET** `/budgets/:month`

Get budget for specific month (YYYY-MM format).

**Headers Required:**
- Authorization: Bearer `<token>`

**Example:**
```
GET /budgets/2024-01
```

**Response:**
```json
{
  "success": true,
  "budget": {
    "_id": "507f1f77bcf86cd799439011",
    "monthlyLimit": 500,
    "month": "2024-01",
    "spent": 150.50
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized
- `404` - Budget not found

---

### 17. Get Current Month Budget
**GET** `/budgets/current-month`

Get current month's budget with progress.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "budget": {
    "_id": "507f1f77bcf86cd799439011",
    "monthlyLimit": 500,
    "month": "2024-01",
    "spent": 150.50,
    "percentageSpent": 30,
    "remaining": 349.50
  }
}
```

**Status Codes:**
- `200` - Success
- `401` - Unauthorized

---

### 18. Update Budget
**PUT** `/budgets/:id`

Update an existing budget.

**Headers Required:**
- Authorization: Bearer `<token>`

**Request Body:**
```json
{
  "monthlyLimit": 600
}
```

**Response:**
```json
{
  "success": true,
  "budget": {
    "_id": "507f1f77bcf86cd799439011",
    "monthlyLimit": 600,
    "month": "2024-01",
    "spent": 150.50
  }
}
```

**Status Codes:**
- `200` - Updated
- `400` - Invalid input
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found

---

### 19. Delete Budget
**DELETE** `/budgets/:id`

Delete a budget.

**Headers Required:**
- Authorization: Bearer `<token>`

**Response:**
```json
{
  "success": true,
  "message": "Budget deleted successfully"
}
```

**Status Codes:**
- `200` - Deleted
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

**Common Error Status Codes:**
- `400` - Bad Request (invalid input)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (no permission)
- `404` - Not Found
- `500` - Internal Server Error

---

## Rate Limiting

API endpoints are rate limited to:
- 100 requests per minute for authentication endpoints
- 1000 requests per minute for other endpoints

If limit exceeded, response will be:
```
429 Too Many Requests
```

---

## Pagination

Endpoints that return lists support pagination with query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20, max: 100)

Response includes pagination metadata:
```json
"pagination": {
  "total": 50,
  "page": 1,
  "limit": 20,
  "pages": 3
}
```

---

## Example Requests

### Complete Workflow

1. **Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

2. **Connect Wallet:**
```bash
curl -X POST http://localhost:5000/api/users/wallet \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "walletAddress": "0x1234567890123456789012345678901234567890"
  }'
```

3. **Create Transaction:**
```bash
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 25.50,
    "category": "Food",
    "description": "Lunch",
    "type": "expense"
  }'
```

4. **Get Dashboard:**
```bash
curl -X GET http://localhost:5000/api/users/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Support

For API issues or questions:
- Check this documentation
- Review response error messages
- Check server logs
- Create GitHub issue

Last updated: January 2024
