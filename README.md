
# 🛒 E-Commerce Microservices Platform

**Level 0 Complete** – Foundation layer with basic product management

---

## 🎯 Project Overview
Building a comprehensive microservices e-commerce platform with AI-powered recommendations.  
This project demonstrates modern full-stack development with Spring Boot (backend) and Next.js (frontend).

---

## 🏗️ Architecture

### Backend (Spring Boot)
- Framework: Spring Boot + Java 21
- Database: PostgreSQL (Spring Data JPA)
- Architecture: MVC with Repository layer
- API: RESTful endpoints using DTO pattern

### Frontend (Next.js)
- Framework: Next.js 14 + TypeScript
- Styling: Tailwind CSS
- Rendering: Server-side rendering (SSR)
- API Integration: Fetch-based client

---

## 📁 Project Structure

```

ecommerce/
│
├── backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   └── dto/
│
├── ecommerce-frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── types/
│
└── README.md

````

---

## 🚀 Quick Start

### Prerequisites
- Java 21+
- Node.js 18+
- PostgreSQL 14+
- Maven 3.8+

---

### Backend Setup

```bash
cd backend
# Configure database in src/main/resources/application.properties
mvn spring-boot:run
````

API runs on: [http://localhost:8080](http://localhost:8080)

---

### Frontend Setup

```bash
cd ecommerce-frontend
npm install
npm run dev
```

Frontend runs on: [http://localhost:3000](http://localhost:3000)

---

## 📊 Current Features (Level 0)

### ✅ Backend

* Product CRUD operations
* RESTful API endpoints
* Database integration
* DTO pattern
* Validation (Jakarta Bean Validation)

### ✅ Frontend

* Product listing page
* Responsive UI (Tailwind CSS)
* Server-side rendering
* API integration
* TypeScript support

---

## 🔧 API Endpoints

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| GET    | /api/products      | Get all products  |
| GET    | /api/products/{id} | Get product by ID |
| POST   | /api/products      | Create product    |
| PUT    | /api/products/{id} | Update product    |
| DELETE | /api/products/{id} | Delete product    |

---

## 🛣️ Roadmap

### ✅ Level 0 – Foundation

* Spring Boot setup
* Next.js frontend
* Product CRUD
* Database integration

### 🚧 Level 1 – Core System

* User authentication (JWT)
* Order management
* Enhanced product features

### 📋 Future

* Redis + WebSocket (real-time inventory)
* Kafka (event streaming)
* AI recommendations (FastAPI)
* Docker containerization

---

## 👥 Team Collaboration

### Workflow

* Create feature branches from `main`
* Use clear commit messages
* Open Pull Requests for review
* Merge only after approval

### Branch Naming

* `feature/user-authentication`
* `bugfix/product-validation`
* `hotfix/security-patch`

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Add tests (if needed)
5. Submit a Pull Request

---

## 📝 Development Notes

### Database Setup

```sql
CREATE DATABASE ecommerce_db;
```

### Environment Variables (Backend)

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ecommerce_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

---
