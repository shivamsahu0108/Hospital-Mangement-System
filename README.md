# 🏥 CareSync: Advanced Hospital Management System

[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3-green?style=for-the-badge&logo=springboot)](https://spring.io/projects/spring-boot)
[![Microservices](https://img.shields.io/badge/Architecture-Microservices-orange?style=for-the-badge)](https://microservices.io/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Mantine](https://img.shields.io/badge/Mantine-v8-teal?style=for-the-badge)](https://mantine.dev/)

CareSync is a state-of-the-art **Hospital Management System (HMS)** designed to streamline healthcare operations. Built on a modular, resilient **Java Spring Boot microservices** architecture for the backend and a high-performance **Vite + React + TypeScript** single page application (SPA) for the frontend, CareSync provides dedicated portals for Administrators, Doctors, and Patients.

---

## 🏗️ System Architecture

CareSync uses a decentralized microservices architecture managed by **Spring Cloud Eureka** for service discovery and routed through a central **Spring Cloud API Gateway**.

```mermaid
graph TD
    User([🌐 Web Client - React/Vite]) -->|HTTP Requests| Gateway[🛡️ GatewayMS - API Gateway: Port 8080]
    
    subgraph Registry & Config
        Eureka[🧭 Eureka Server - Port 8761]
    end
    
    subgraph Microservices Layer
        Gateway -.->|Route & Load Balance| UserMS[👤 UserMS - Auth & Users]
        Gateway -.->|Route & Load Balance| ProfileMS[📋 ProfileMS - Patient/Doctor Profiles]
        Gateway -.->|Route & Load Balance| AppointmentMS[📅 AppointmentMS - Schedules & Bookings]
        Gateway -.->|Route & Load Balance| PharmacyMS[💊 PharmacyMS - Inventory & Medicine]
        Gateway -.->|Route & Load Balance| MediaMS[🖼️ MediaMS - Image & File Uploads]
    end

    UserMS -.-> Eureka
    ProfileMS -.-> Eureka
    AppointmentMS -.-> Eureka
    PharmacyMS -.-> Eureka
    MediaMS -.-> Eureka
    Gateway -.-> Eureka
```

---

## 🌟 Key Features

CareSync delivers customized dashboards and portals tailored to three specific user roles:

### 👤 Patient Portal
*   **Intuitive Dashboard:** View upcoming appointments, profile summary, and health status indicators.
*   **Appointment Management:** Book slots with doctors based on specialization, date, and availability.
*   **Profile Customization:** Edit contact details, demographic info, and upload a custom profile image.
*   **Medical History:** Securely view history, prescriptions, and past consulting doctors.

### 🥼 Doctor Portal
*   **Interactive Analytics:** Recharts-driven visualization of patient consultation history and appointment metrics.
*   **Appointment Scheduler:** View, accept, cancel, or complete appointments.
*   **Patient File Access:** Look up profiles, history, and medical documents for scheduled patients.
*   **Prescription Generator:** Add notes, diagnose issues, and link medicines to appointment records.

### 🔑 Administrator Portal
*   **Hospital Analytics:** Real-time stats showing doctor count, patient count, pending appointments, and pharmacy revenue.
*   **Doctor & Patient Registry:** Full CRUD control to add, edit, or remove doctors and manage patient statuses.
*   **Pharmacy & Inventory Management:** Add, update, and manage medicines, price tracking, and batch details.
*   **Sales Tracking:** Record and visualize pharmaceutical sales transactions and revenue trends.

---

## 🛠️ Technology Stack

### **Frontend**
*   **Core:** React 19, TypeScript, Vite (Fast build & HMR)
*   **Styling:** TailwindCSS v4, Mantine Core (v8), PrimeReact UI (v10), PrimeIcons
*   **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
*   **Routing:** React Router DOM (v7) with auth/role route guards
*   **Charts & Visualization:** Recharts
*   **Network:** Axios (with automated token/auth interceptors)

### **Backend (Microservices)**
*   **Framework:** Spring Boot 3, Spring Cloud (Eureka, API Gateway)
*   **Database:** PostgreSQL / MySQL (per service)
*   **File Storage:** Local/Cloud media services
*   **Build Tool:** Maven

---

## 📁 Repository Structure

```directory
Hospital-Mangement-System/
├── Backend/                      # Spring Boot Microservices
│   ├── Eureka-Server/            # Service Discovery Registry
│   ├── GatewayMS/                # Central API Gateway
│   ├── UserMs/                   # User Credentials & Role Auth
│   ├── ProfileMs/                # Doctor & Patient Profiles DB
│   ├── AppointmentMs/            # Appointment booking & schedules
│   ├── PharmacyMs/               # Inventory, sales & drugs list
│   └── MediaMS/                  # File uploads & avatar management
├── Frontend/                     # React Single Page Application
│   ├── public/                   # Static assets
│   └── src/
│       ├── Components/           # Subdivided into Admin, Doctor, Patient, Header
│       ├── Layout/               # Page templates (Dashboards, Sidebars)
│       ├── Pages/                # Routing page entries
│       ├── Slices/               # Redux state slices (auth, user)
│       └── Utility/              # Axios Interceptors, helpers, types
└── README.md                     # Project overview (this file)
```

---

## 🚀 Getting Started

### 📋 Prerequisites
Ensure you have the following installed locally:
*   [Node.js](https://nodejs.org/) (v18+ recommended)
*   [Java JDK 17+](https://adoptium.net/)
*   [Maven](https://maven.apache.org/)
*   [PostgreSQL](https://www.postgresql.org/) or [MySQL](https://www.mysql.com/)

---

### ⚙️ Step 1: Starting the Backend Services

1.  **Database Setup:** Create databases corresponding to the configurations in each microservice's `application.properties`/`application.yml` file.
2.  **Start Eureka Server:**
    ```bash
    cd Backend/Eureka-Server
    mvn spring-boot:run
    ```
3.  **Start the Microservices:** Open separate terminals and launch each service:
    ```bash
    # Run Gateway (Port 8080 or config default)
    cd Backend/GatewayMS && mvn spring-boot:run
    
    # Run individual services
    cd Backend/UserMs && mvn spring-boot:run
    cd Backend/ProfileMs && mvn spring-boot:run
    cd Backend/AppointmentMs && mvn spring-boot:run
    cd Backend/PharmacyMs && mvn spring-boot:run
    cd Backend/MediaMS && mvn spring-boot:run
    ```

---

### 🖥️ Step 2: Running the Frontend Application

1.  Navigate to the `Frontend` directory:
    ```bash
    cd Frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

---

## 🔒 Security & Authentication

*   CareSync uses a **JWT-based authentication** system.
*   Upon login via `UserMs`, a JWT token is returned, stored in state, and automatically attached to the header of subsequent requests by the frontend Axios interceptors.
*   Role-based route guarding prevents unauthorized access (e.g., preventing patients from accessing `/admin/*` or `/doctor/*` routes).
