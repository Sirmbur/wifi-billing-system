# Development Guide

## Environment Setup

### Prerequisites
- Node.js 16+ and npm
- Git

### Backend Development

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your settings:
   - `PORT`: Server port (default: 5000)
   - `JWT_SECRET`: Secret key for JWT tokens
   - `DB_PATH`: Database file location

3. **Run development server**
   ```bash
   npm run dev
   ```
   
   Uses nodemon for auto-restart on file changes

4. **Seed database with test data**
   ```bash
   npm run seed
   ```

### Frontend Development

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```
   
   Opens http://localhost:3000 automatically

3. **Build for production**
   ```bash
   npm run build
   ```

## Project Architecture

### Backend Structure
```
backend/
├── src/
│   ├── config/
│   │   └── database.js       # SQLite database setup
│   ├── middleware/
│   │   └── auth.js           # JWT authentication
│   ├── routes/
│   │   ├── auth.js           # Authentication endpoints
│   │   ├── users.js          # User management
│   │   ├── plans.js          # WiFi plans
│   │   ├── billing.js        # Billing operations
│   │   ├── payments.js       # Payment handling
│   │   └── usage.js          # Usage tracking
│   └── server.js             # Express app setup
├── scripts/
│   └── seed.js               # Database seeding
└── package.json
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout.js         # Header, sidebar
│   │   ├── Dashboard.js      # Main dashboard
│   │   ├── Plans.js          # Plan selection
│   │   ├── Billing.js        # Billing interface
│   │   ├── Usage.js          # Usage stats
│   │   ├── Profile.js        # User profile
│   │   ├── AdminDashboard.js # Admin panel
│   │   └── Auth.js           # Login/Register
│   ├── services/
│   │   ├── api.js            # API client
│   │   └── auth.js           # Auth hooks
│   ├── styles/
│   │   └── styles.css        # Global styles
│   ├── App.js                # Main app component
│   └── index.js              # React entry point
└── package.json
```

## Key Features Implementation

### Authentication Flow
1. User registers/logs in
2. Backend validates credentials
3. JWT token issued
4. Token stored in localStorage
5. Token included in all API requests
6. Token verified via auth middleware

### Billing Flow
1. User subscribes to plan
2. Subscription created with start/end dates
3. Monthly billing record generated
4. User receives payment request
5. User makes payment
6. Payment recorded and billing status updated

### Usage Tracking
1. WiFi session starts
2. Data, speed metrics recorded
3. Session ends with totals
4. Usage stored in database
5. Statistics aggregated for dashboard

## Testing

### Test Credentials (after seeding)
```
Admin Account:
Email: admin@wifi.com
Password: admin123

User Account:
Email: user@wifi.com
Password: user123
```

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Plan browsing and subscription
- [ ] Billing record creation
- [ ] Payment submission
- [ ] Usage tracking
- [ ] Profile updates
- [ ] Admin dashboard access

## Common Development Tasks

### Add a new API endpoint
1. Create route handler in appropriate routes file
2. Add database query if needed
3. Test with curl or Postman
4. Update API documentation

### Add a new frontend page
1. Create component in `src/components/`
2. Add navigation link in `Sidebar`
3. Handle in `App.js` switch statement
4. Style with CSS

### Modify database schema
1. Update `database.js` CREATE TABLE statements
2. Clear existing database if needed
3. Run seed script to reinitialize

## Debugging Tips

### Backend
- Check server logs for errors
- Use SQLite browser to inspect database
- Test endpoints with Postman

### Frontend
- Use React DevTools browser extension
- Check browser console for errors
- Use Network tab to inspect API calls

## Production Deployment

### Backend
1. Update `.env` for production
2. Use production database (PostgreSQL recommended)
3. Set strong JWT_SECRET
4. Enable HTTPS
5. Configure CORS properly
6. Use process manager (PM2)

### Frontend
1. Build optimized bundle: `npm run build`
2. Deploy `build/` folder to static host
3. Configure API_URL for production

## Common Issues & Solutions

**Database locked error**
- Ensure DB file permissions are correct
- Close other database connections

**CORS errors**
- Check CORS_ORIGIN matches frontend URL
- Verify Authorization header format

**Auth token expired**
- Clear localStorage and re-login
- Check JWT_EXPIRE setting

**Build size large**
- Use React DevTools Profiler to identify large bundles
- Consider code splitting
