<div align="center">

# Core Authentication Module

Built by [Rani Rangari](https://linkedin.com/in/rani-rangari) • [EdgeCaseExchange](https://edgecaseexchange.com/authentication)

Full-stack starter for email and password authentication using **Java 21**, **Spring Boot**, **React**, and **MySQL**.

</div>

---

## Technical Specifications Included:

- JWT Authentication 
- REST Endpoints (Signup, Login, Logout)
- **Frontend Auth Form:** React login/signup flow in `frontend/` connected to the REST endpoints.

---

## Getting Started

This is a full-stack application. You can choose between **Docker** (recommended for instant setup) or **Manual Setup**.

### 🐳 Option 1: Docker Quickstart (Recommended)

Spin up the entire full-stack ecosystem with a single command. 

1. Ensure your backend configuration profile is set to Docker in `backend/src/main/resources/application.properties`:

```properties
spring.profiles.active=docker
```

2. Launch the containerized stack:

```bash
docker-compose up --build -d
```

---

### 💻 Option 2: Manual Local Setup

Ensure you have **Node.js (v18+)**, **Java (JDK 21+)**, and an active **MySQL** server instance running locally.

### 1. Configure Environment Profiles
Open `backend/src/main/resources/application.properties`, activate the local profile, and append your database and JWT credentials:

```properties
spring.profiles.active=local

# MySQL Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/your_database_name
spring.datasource.username=your_db_user
spring.datasource.password=your_db_password

# JWT Security Configuration
jwt.secret=your_super_secret_64_character_random_string
jwt.expiration=86400000
```

### 2. Spin Up Backend Service
Open a terminal window and launch the Spring Boot engine:

```bash
cd backend
./mvnw spring-boot:run
```

### 3. Initialize Frontend Client
Open a separate terminal window, install your project dependencies, and boot up the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

---

## Extended Architecture

For OAuth2 (Google/GitHub), provider collision handling, atomic magic links, device session revocation, and security audit logging, see the [architecture reference repo](https://github.com/rani-rangari/user-authentication-module) or the full write-up on [EdgeCaseExchange](https://www.edgecaseexchange.com/user-authentication).
