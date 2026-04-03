# WiFi Billing System

A comprehensive web-based billing system for WiFi service providers built with Node.js/Express and React.

## Features

### User Portal
- **Authentication**: Secure user registration and login
- **Dashboard**: Overview of billing status, recent transactions, and usage statistics
- **Plans**: Browse and subscribe to WiFi plans with different speeds and data limits
- **Billing**: View billing history, invoice details, and payment status
- **Payments**: Make payments towards outstanding bills through various payment methods
- **Usage Statistics**: Track data usage, connection speeds, and session history
- **Profile Management**: Update personal information and account settings

### Admin Dashboard
- **User Management**: View and manage customer accounts
- **Billing Management**: Create and manage billing records
- **Payment Tracking**: Monitor all payments and transaction history
- **Usage Analytics**: View system-wide usage statistics by user
- **Plan Management**: Create and modify WiFi service plans

## Project Structure

```
wifi-billing-system/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── routes/        # API endpoints
│   │   ├── middleware/    # Authentication middleware
│   │   ├── models/        # Data models
│   │   └── server.js      # Entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/              # React application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API service layer
│   │   ├── styles/       # CSS styles
│   │   ├── App.js        # Main application
│   │   └── index.js      # Entry point
│   ├── public/
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## Technology Stack

- **Backend**: Node.js, Express.js, SQLite3
- **Frontend**: React 18, Axios
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Getting Started

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Start the server:
```bash
npm run dev
```

The API will be running at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `GET /api/users/subscriptions` - Get user subscriptions
- `GET /api/users` - Get all users (admin)

### Plans
- `GET /api/plans` - Get available plans
- `GET /api/plans/:id` - Get plan details
- `POST /api/plans` - Create plan (admin)
- `PUT /api/plans/:id` - Update plan (admin)
- `POST /api/plans/:id/subscribe` - Subscribe to plan

### Billing
- `GET /api/billing` - Get user billing records
- `POST /api/billing` - Create billing record (admin)
- `PUT /api/billing/:id` - Update billing record (admin)
- `GET /api/billing/admin/all` - Get all billing records (admin)

### Payments
- `GET /api/payments` - Get user payments
- `POST /api/payments` - Record payment
- `GET /api/payments/admin/all` - Get all payments (admin)

### Usage
- `GET /api/usage` - Get user usage statistics
- `POST /api/usage/session` - Record usage session
- `GET /api/usage/admin/stats` - Get usage analytics (admin)

## Database Schema

The system uses SQLite with the following main tables:

- **users** - User accounts and profiles
- **plans** - WiFi service plans
- **subscriptions** - User subscriptions to plans
- **billing** - Billing records
- **payments** - Payment transactions
- **usage** - User session and data usage tracking
- **invoices** - Generated invoices

## Default Admin Account

To create an admin account, you can modify the registration logic or manually insert an admin user into the database after initializing it.

## Future Enhancements

- Email notifications for billing and payments
- Invoice PDF generation
- Automated billing cycle management
- Advanced analytics and reporting
- Payment gateway integration (Stripe, PayPal)
- SMS notifications
- Multi-language support
- Mobile app development

## License

MIT

## Support

For issues, questions, or contributions, please contact the development team.