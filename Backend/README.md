# 🏥 Hospital Management System (HMS) - Backend

Welcome to the backend repository of the **Hospital Management System (HMS)**. This backend is designed as a modern, high-performance, and scalable microservices architecture built with **Java 21**, **Spring Boot 4.0.3**, and **Spring Cloud**.

---

## 🛠️ Technology Stack

- **Core Framework**: [Spring Boot 4.0.3](https://spring.io/projects/spring-boot)
- **Language**: Java 21
- **Service Discovery**: Spring Cloud Netflix Eureka Server
- **API Gateway**: Spring Cloud Gateway (with custom JWT `TokenFilter` & CORS filter)
- **Inter-Service Communication**: Spring Cloud OpenFeign (Declarative REST Client)
- **Security**: Spring Security & JSON Web Tokens (JWT) for stateless authentication
- **Database**: Database-per-service architecture using MySQL & Spring Data JPA (Hibernate)
- **Build Tool**: Apache Maven
- **Containerization**: Multi-stage Docker configurations (`DockerFile`) for each microservice

---

## 🏗️ System Architecture

The backend follows a decentralized microservices pattern, where each domain service owns its database. Request routing and authentication are centralized through the API Gateway, and services locate each other dynamically using the Eureka Service Registry.

```mermaid
flowchart TD
    Client["📱 Client App (React/Vite)"]
    Gateway["🛡️ GatewayMS (Port: 9000)\nAPI Gateway & TokenFilter"]
    Eureka["🔍 Eureka-Server (Port: 8761)\nService Registry"]

    subgraph Microservices ["Microservices Layer"]
        UserMS["🔑 UserMs (Port: 8080)\nAuth & Users"]
        ProfileMS["👤 ProfileMs (Port: 9100)\nDoctors & Patients"]
        AppointmentMS["📅 AppointmentMs (Port: 9200)\nSchedules & Prescriptions"]
        PharmacyMS["💊 PharmacyMs (Port: 9300)\nInventory & Sales"]
        MediaMS["📁 MediaMS (Port: 9400)\nPrescriptions & Media Uploads"]
    end

    subgraph Databases ["Database Layer (MySQL)"]
        UserDB[("userdb")]
        ProfileDB[("profiledb")]
        AppointmentDB[("appointmentdb")]
        PharmacyDB[("pharmacydb")]
        MediaDB[("mediadb")]
    end

    %% Client Interactions
    Client -->|API Requests| Gateway

    %% Discovery
    Gateway -.->|Route Lookup| Eureka
    UserMS -.->|Register| Eureka
    ProfileMS -.->|Register| Eureka
    AppointmentMS -.->|Register| Eureka
    PharmacyMS -.->|Register| Eureka
    MediaMS -.->|Register| Eureka

    %% Routing
    Gateway -->|/user/**| UserMS
    Gateway -->|/profile/**| ProfileMS
    Gateway -->|/appointment/**| AppointmentMS
    Gateway -->|/pharmacy/**| PharmacyMS
    Gateway -->|/media/**| MediaMS

    %% Inter-service Comm (Feign Client)
    UserMS ==>|OpenFeign| ProfileMS
    AppointmentMS ==>|OpenFeign| ProfileMS

    %% Database connections
    UserMS ---> UserDB
    ProfileMS ---> ProfileDB
    AppointmentMS ---> AppointmentDB
    PharmacyMS ---> PharmacyDB
    MediaMS ---> MediaDB
```

---

## 📂 Project Directory Structure

```text
HMS-Backend/
├── Eureka-Server/       # Spring Cloud Service Discovery Server
├── GatewayMS/           # API Gateway (CORS, Token Filtering, Routing)
├── UserMs/              # User Authentication, Auth Server & JWT Management
├── ProfileMs/           # Doctor & Patient Profiles management
├── AppointmentMs/       # Appointment Scheduling, Records, & Prescriptions
├── PharmacyMs/          # Medicine Catalog, Inventory, & Sales Management
├── MediaMS/             # Media Upload Services (Files, Reports)
└── Hospital-Mangement-System.code-workspace
```

---

## ⚙️ Service Catalog & Ports

| Service Name | Registry ID | Port | Database Schema | Routing Prefix | Feign Client Dependency |
|:---|:---|:---:|:---|:---|:---|
| **Eureka-Server** | `Eureka-Server` | `8761` | *N/A* | *N/A* | None |
| **GatewayMS** | `GatewayMs` | `9000` | *N/A* | Gateway Base | Coordinates route maps |
| **UserMs** | `USERMS` | `8080` | `userdb` | `/user/**` | Consumes `ProfileMs` |
| **ProfileMs** | `PROFILEMS` | `9100` | `profiledb` | `/profile/**` | None |
| **AppointmentMs** | `APPOINTMENTMS`| `9200` | `appointmentdb` | `/appointment/**` | Consumes `ProfileMs` |
| **PharmacyMs** | `PharmacyMs` | `9300` | `pharmacydb` | `/pharmacy/**` | None |
| **MediaMS** | `MediaMS` | `9400` | `mediadb` | `/media/**` | None |

---

## 🚀 Getting Started

### 📋 Prerequisites

Before running the system, ensure you have the following installed:
- **Java JDK 21** or higher
- **Maven 3.8+** (or use the included Maven wrapper `mvnw`)
- **MySQL Server** (running on port `3306`)
- **Docker** (optional, for containerized execution)

---

### 💻 Step-by-Step Local Setup

#### Step 1: Create Database Schemas
Log in to your MySQL terminal or GUI (e.g., MySQL Workbench, DBeaver) and create the required databases:
```sql
CREATE DATABASE IF NOT EXISTS userdb;
CREATE DATABASE IF NOT EXISTS profiledb;
CREATE DATABASE IF NOT EXISTS appointmentdb;
CREATE DATABASE IF NOT EXISTS pharmacydb;
CREATE DATABASE IF NOT EXISTS mediadb;
```

#### Step 2: Start Eureka Discovery Server
Open a terminal in the root folder, navigate to `Eureka-Server`, and launch it:
```bash
cd Eureka-Server
./mvnw spring-boot:run
```
Once started, the Eureka dashboard will be available at [http://localhost:8761](http://localhost:8761).

#### Step 3: Run the Microservices
Start the remaining core domain microservices. Order of execution:
1. **UserMs** (Port `8080`):
   ```bash
   cd ../UserMs
   ./mvnw spring-boot:run
   ```
2. **ProfileMs** (Port `9100`):
   ```bash
   cd ../ProfileMs
   ./mvnw spring-boot:run
   ```
3. **AppointmentMs** (Port `9200`):
   ```bash
   cd ../AppointmentMs
   ./mvnw spring-boot:run
   ```
4. **PharmacyMs** (Port `9300`):
   ```bash
   cd ../PharmacyMs
   ./mvnw spring-boot:run
   ```
5. **MediaMS** (Port `9400`):
   ```bash
   cd ../MediaMS
   ./mvnw spring-boot:run
   ```

#### Step 4: Run the API Gateway
Finally, launch the gateway which exposes the combined backend APIs to the client applications:
```bash
cd ../GatewayMS
./mvnw spring-boot:run
```

---

## 🐳 Running with Docker

Each microservice contains a multi-stage `DockerFile` to compile code inside a build environment and pack it into a lightweight runtime image:

1. **Build a Service Image (Example for UserMs)**:
   ```bash
   cd UserMs
   docker build -t hms-user-ms -f DockerFile .
   ```
2. **Run Service Containers**: Ensure your MySQL server container and Eureka server are reachable, then run:
   ```bash
   docker run -d -p 8080:8080 --name hms-user-service -e DB_URL=jdbc:mysql://<mysql-host>:3306/userdb hms-user-ms
   ```

---

## 🔐 Security & Gateway Filtering

The system leverages **JWT (JSON Web Tokens)** for stateless authorization.

1. **Authentication**: Users submit login details to `/user/login` via the Gateway. On success, `UserMs` responds with a signed JWT containing user authorities (Roles: `ADMIN`, `PATIENT`, `DOCTOR`).
2. **Gateway Verification**: The `GatewayMS` has a customized `TokenFilter` that intercept incoming requests. It validates the signature, ensures expiration safety, parses user roles, and forwards the credentials to downstream microservices.
3. **CORS Configuration**: By default, CORS origins are configured to allow `http://localhost:5173` (standard Vite + React frontend).

---

## 🛠️ Environment Variables Configuration

The following environment variables can be overridden at runtime:

| Variable Name | Description | Default Value |
|:---|:---|:---|
| `DB_URL` | MySQL Connection URL | `jdbc:mysql://localhost:3306/<service_db>` |
| `EUREKA_SERVER_URL` | Registry Server Endpoint | `http://localhost:8761/eureka` |
| `CORS_ALLOWED_ORIGINS` | Permitted Frontend Origins | `http://localhost:5173` |
| `USERMS_URL` | User Microservice Location | `http://localhost:8080` |
| `PROFILEMS_URL` | Profile Microservice Location | `http://localhost:9100` |
| `APPOINTMENTMS_URL` | Appointment Microservice Location | `http://localhost:9200` |
| `PHARMACYMS_URL` | Pharmacy Microservice Location | `http://localhost:9300` |
| `MEDIAMS_URL` | Media Microservice Location | `http://localhost:9400` |
