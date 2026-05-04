# Quick Test Script

## 1. Start All Services

```bash
# Terminal 1: User Service
cd "C:\Users\pc\Desktop\Hamza's part\user-service\user-service"
mvn spring-boot:run

# Terminal 2: Product Service  
cd "C:\Users\pc\Desktop\Hamza's part\product-service\product-service\ecommerce-backend"
mvn spring-boot:run

# Terminal 3: Order Service
cd "C:\Users\pc\Desktop\Hamza's part\order-service\order-service"
mvn spring-boot:run
```

## 2. Quick Health Checks

```bash
# Check User Service
curl http://localhost:8081/api/auth/register

# Check Product Service
curl http://localhost:8082/api/products

# Check Order Service (should return 401 unauthorized - this is expected)
curl http://localhost:8083/api/orders
```

## 3. One-Command Test Sequence

Copy and paste this sequence into Postman or a REST client:

### Register User
```bash
curl -X POST http://localhost:8081/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login User
```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Copy the token from the response!**

### Create Product
```bash
curl -X POST http://localhost:8082/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"name":"Test Product","description":"Test Description","price":29.99,"stock":100,"category":"Test"}'
```

### Create Order
```bash
curl -X POST http://localhost:8083/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"userId":1,"orderItems":[{"productId":1,"quantity":2}]}'
```

## 4. Expected Results

If everything works, you should see:
1. User registered successfully
2. JWT token returned
3. Product created with ID
4. Order created with order number and calculated total

## 5. Common Issues & Solutions

### Issue: "Connection refused"
**Solution:** Make sure the service is running on the correct port

### Issue: "Database connection failed" 
**Solution:** Create the databases and check PostgreSQL is running

### Issue: "Product not found"
**Solution:** Make sure Product Service batch endpoint is implemented

### Issue: "401 Unauthorized"
**Solution:** Check JWT token format and make sure it's not expired
