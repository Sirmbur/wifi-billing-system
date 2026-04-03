# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Auth Endpoints

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name",
  "phone": "555-1234",
  "address": "123 Main St"
}

Response:
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "User Name",
    "role": "user"
  },
  "token": "eyJhbGc..."
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "User Name",
    "role": "user"
  },
  "token": "eyJhbGc..."
}
```

### User Endpoints

#### Get User Profile
```
GET /users/profile
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "email": "user@example.com",
  "name": "User Name",
  "phone": "555-1234",
  "address": "123 Main St",
  "role": "user",
  "status": "active",
  "subscription_plan_id": 1,
  "account_balance": 0,
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### Update User Profile
```
PUT /users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "555-5678",
  "address": "456 Oak Ave"
}
```

#### Get User Subscriptions
```
GET /users/subscriptions
Authorization: Bearer <token>

Response: Array of subscriptions
```

### Plans Endpoints

#### Get All Plans
```
GET /plans
Authorization: Bearer <token>

Response: Array of plans
{
  "id": 1,
  "name": "Professional",
  "description": "High-speed WiFi",
  "price": 24.99,
  "bandwidth_limit": 300,
  "speed_limit": 50,
  "billing_cycle": "monthly",
  "is_active": 1
}
```

#### Subscribe to Plan
```
POST /plans/:id/subscribe
Authorization: Bearer <token>

Response:
{
  "id": 1,
  "user_id": 1,
  "plan_id": 1,
  "start_date": "2024-01-01T00:00:00Z",
  "end_date": "2024-02-01T00:00:00Z",
  "status": "active",
  "auto_renew": 1
}
```

### Billing Endpoints

#### Get User Billing
```
GET /billing
Authorization: Bearer <token>

Response: Array of billing records
```

#### Make Payment
```
POST /payments
Authorization: Bearer <token>
Content-Type: application/json

{
  "billing_id": 1,
  "amount": 24.99,
  "payment_method": "Credit Card",
  "transaction_id": "TXN123456"
}
```

### Usage Endpoints

#### Get Usage Statistics
```
GET /usage
Authorization: Bearer <token>

Response:
{
  "usage": [...],
  "stats": {
    "total_data": 1024000,
    "avg_download": 45.5,
    "avg_upload": 15.2,
    "session_count": 25
  }
}
```

#### Record Usage Session
```
POST /usage/session
Authorization: Bearer <token>
Content-Type: application/json

{
  "subscription_id": 1,
  "data_used": 512000,
  "download_speed": 45.5,
  "upload_speed": 15.2,
  "session_start": "2024-01-01T10:00:00Z",
  "session_end": "2024-01-01T11:00:00Z"
}
```

## Error Responses

Standard error response format:
```json
{
  "error": "Error message describing what went wrong"
}
```

HTTP Status Codes:
- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
