# Order Service

A microservice for managing orders in the e-commerce system.

## Features

- Create and manage orders
- Order status tracking
- Inter-service communication with Product Service
- JWT-based authentication
- RESTful API endpoints

## Database Configuration

The service uses PostgreSQL database. Make sure to create the database:

```sql
CREATE DATABASE order_service_db;
```

## API Endpoints

### Order Management
- `POST /api/orders` - Create a new order
- `GET /api/orders/{id}` - Get order by ID
- `GET /api/orders/order-number/{orderNumber}` - Get order by order number
- `GET /api/orders/user/{userId}` - Get all orders for a user
- `PUT /api/orders/{id}/status?status={status}` - Update order status

## Order Status Values

- PENDING
- CONFIRMED
- SHIPPED
- DELIVERED
- CANCELLED

## Sample Request

### Create Order
```json
POST /api/orders
Content-Type: application/json
Authorization: Bearer <jwt_token>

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

## Dependencies

- Spring Boot 4.0.5
- Spring Data JPA
- Spring Security
- Spring WebFlux (for inter-service communication)
- PostgreSQL
- JWT
- Lombok

## Running the Application

1. Make sure PostgreSQL is running and the database is created
2. Update database credentials in `application.properties` if needed
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The service will start on port 8083.

## Testing with Postman

1. First, register and login through User Service (port 8081) to get JWT token
2. Create products through Product Service (port 8082)
3. Use the JWT token in Authorization header to create orders
4. Test all endpoints as documented above
