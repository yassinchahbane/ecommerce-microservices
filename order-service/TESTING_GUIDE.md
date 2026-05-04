# Order Service Testing Guide

## Prerequisites

1. **Start all services in this order:**
   - PostgreSQL (make sure databases are created)
   - User Service (port 8081)
   - Product Service (port 8082)
   - Order Service (port 8083)

2. **Database Setup:**
   ```sql
   CREATE DATABASE user_service_db;
   CREATE DATABASE product_service_db;
   CREATE DATABASE order_service_db;
   ```

## Level 1 Flow Testing

### Step 1: Register User (User Service)
```http
POST http://localhost:8081/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "message": "User registered successfully"
}
```

### Step 2: Login User (User Service)
```http
POST http://localhost:8081/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "email": "john@example.com"
}
```

**Copy the token for subsequent requests!**

### Step 3: Create Product (Product Service)
```http
POST http://localhost:8082/api/products
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "name": "iPhone 15",
  "description": "Latest iPhone model",
  "price": 999.99,
  "stock": 50,
  "category": "Electronics"
}
```

**Expected Response:**
```json
{
  "id": 1,
  "name": "iPhone 15",
  "description": "Latest iPhone model",
  "price": 999.99,
  "stock": 50,
  "category": "Electronics"
}
```

**Create another product:**
```http
POST http://localhost:8082/api/products
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "name": "MacBook Pro",
  "description": "Professional laptop",
  "price": 1999.99,
  "stock": 25,
  "category": "Electronics"
}
```

### Step 4: Create Order (Order Service)
```http
POST http://localhost:8083/api/orders
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "userId": 1,
  "orderItems": [
    {
      "productId": 1,
      "quantity": 2
    },
    {
      "productId": 2,
      "quantity": 1
    }
  ]
}
```

**Expected Response:**
```json
{
  "id": 1,
  "userId": 1,
  "orderNumber": "ORD-20260503-1234",
  "status": "PENDING",
  "totalAmount": 3999.97,
  "orderItems": [
    {
      "id": 1,
      "productId": 1,
      "productName": "iPhone 15",
      "quantity": 2,
      "unitPrice": 999.99,
      "totalPrice": 1999.98
    },
    {
      "id": 2,
      "productId": 2,
      "productName": "MacBook Pro",
      "quantity": 1,
      "unitPrice": 1999.99,
      "totalPrice": 1999.99
    }
  ],
  "createdAt": "2026-05-03T17:30:00",
  "updatedAt": "2026-05-03T17:30:00"
}
```

## Order Service Endpoints Testing

### 1. Get Order by ID
```http
GET http://localhost:8083/api/orders/1
Authorization: Bearer <your_jwt_token>
```

### 2. Get Order by Order Number
```http
GET http://localhost:8083/api/orders/order-number/ORD-20260503-1234
Authorization: Bearer <your_jwt_token>
```

### 3. Get Orders by User ID
```http
GET http://localhost:8083/api/orders/user/1
Authorization: Bearer <your_jwt_token>
```

### 4. Update Order Status
```http
PUT http://localhost:8083/api/orders/1/status?status=CONFIRMED
Authorization: Bearer <your_jwt_token>
```

**Status values:** PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED

### 5. Create Another Order (Test Different Products)
```http
POST http://localhost:8083/api/orders
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "userId": 1,
  "orderItems": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

## Error Testing

### Test Invalid Product ID
```http
POST http://localhost:8083/api/orders
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "userId": 1,
  "orderItems": [
    {
      "productId": 999,
      "quantity": 1
    }
  ]
}
```

**Expected Error:** `500 Internal Server Error - Some products not found`

### Test Invalid User ID
```http
POST http://localhost:8083/api/orders
Content-Type: application/json
Authorization: Bearer <your_jwt_token>

{
  "userId": 999,
  "orderItems": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

### Test Without Authentication
```http
POST http://localhost:8083/api/orders
Content-Type: application/json

{
  "userId": 1,
  "orderItems": [
    {
      "productId": 1,
      "quantity": 1
    }
  ]
}
```

**Expected Error:** `401 Unauthorized`

## Testing Checklist

- [ ] User registration works
- [ ] User login returns JWT token
- [ ] Product creation works
- [ ] Order creation with valid products works
- [ ] Order creation calculates correct total
- [ ] Order creation stores product names and prices
- [ ] Get order by ID works
- [ ] Get order by order number works
- [ ] Get orders by user ID works
- [ ] Update order status works
- [ ] Authentication is required for all endpoints
- [ ] Invalid product IDs are handled
- [ ] Inter-service communication works

## Troubleshooting

### Common Issues:

1. **Database Connection Errors**
   - Make sure PostgreSQL is running
   - Check database names in application.properties
   - Verify database credentials

2. **Service Communication Errors**
   - Make sure all services are running
   - Check port assignments (8081, 8082, 8083)
   - Verify network connectivity between services

3. **JWT Authentication Errors**
   - Make sure JWT secret is same across services
   - Check token format (Bearer <token>)
   - Verify token is not expired

4. **Product Not Found Errors**
   - Make sure Product Service batch endpoint is implemented
   - Check Product Service logs for errors
   - Verify product IDs exist

### Debug Tips:

1. **Check Service Logs:**
   - User Service: Authentication issues
   - Product Service: Product availability
   - Order Service: Order processing errors

2. **Test Services Individually:**
   - Test each service separately before testing integration
   - Use Postman to test endpoints directly

3. **Verify Database:**
   - Check if data is being saved correctly
   - Verify foreign key relationships

4. **Network Issues:**
   - Use curl to test connectivity between services
   - Check firewalls and port availability
