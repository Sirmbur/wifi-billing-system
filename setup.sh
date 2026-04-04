#!/bin/bash

echo "WiFi Billing System - Quick Start Guide"
echo "========================================"
echo ""

echo "Installing backend dependencies..."
cd backend
npm install
echo "✓ Backend dependencies installed"
echo ""

echo "Installing frontend dependencies..."
cd ../frontend
npm install
echo "✓ Frontend dependencies installed"
echo ""

echo "Setup complete! To run the system:"
echo ""
echo "Terminal 1 - Start Backend API:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Test Credentials (after seeding):"
echo "  Admin: admin@wifi.com / admin123"
echo "  User: user@wifi.com / user123"
echo ""
echo "Backend API: https://on-wifi.onrender.com"
echo "Frontend UI: http://localhost:3000"
