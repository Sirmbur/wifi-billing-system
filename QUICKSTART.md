# Quick Start

## Prerequisites
- Node.js 16+ and npm
- Git

## Installation

### Fast Setup (Single Command)
```bash
bash setup.sh
```

This will install all dependencies for both backend and frontend.

### Manual Setup

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

**Frontend (in another terminal):**
```bash
cd frontend
npm install
npm start
```

## Running the System

### Using npm
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

### Using Docker
```bash
docker-compose up
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **API Docs**: See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## Default Test Credentials

After running `npm run seed`:
- **Admin**: admin@wifi.com / admin123
- **User**: user@wifi.com / user123

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000
# Kill the process
kill -9 <PID>
```

### Database Issues
```bash
# Delete the database file
rm backend/data/billing.db

# Reinitialize
cd backend
npm run seed
```

### Node Modules Issues
```bash
# Clear cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## Documentation

- [API Documentation](./API_DOCUMENTATION.md)
- [Development Guide](./DEVELOPMENT.md)
- [README](./README.md)

## Next Steps

1. Create admin user account (can modify registration to set role)
2. Create WiFi plans in the system
3. Test user subscription flow
4. Explore billing and payment features
5. Monitor usage statistics

## Support & Issues

For issues or questions:
1. Check [DEVELOPMENT.md](./DEVELOPMENT.md) for common issues
2. Review server logs in terminal
3. Check browser console for frontend errors
4. Verify .env configuration matches your setup
