# 🖥️ CareSync Frontend: Modern Healthcare Portal

[![Vite](https://img.shields.io/badge/Vite-7-blue?style=for-the-badge&logo=vite)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Redux](https://img.shields.io/badge/Redux-Toolkit-764abc?style=for-the-badge&logo=redux)](https://redux-toolkit.js.org/)

This is the frontend single page application for **CareSync (Hospital Management System)**. It is built as a fast, type-safe, and highly interactive client interface with customized dashboards for **Administrators**, **Doctors**, and **Patients**.

---

## 🎨 UI/UX & Design Philosophy

CareSync Frontend leverages a hybrid modern design system:
1.  **TailwindCSS v4:** Used for custom utility styling, rapid grid layouts, flexboxes, and micro-interactions.
2.  **Mantine UI (v8):** Supplies premium dashboard components, modal overlays, notifications, and form input controls.
3.  **PrimeReact (v10):** Integrated for high-performance data tables, filtering, input masks, and calendar components.
4.  **Recharts:** Provides sleek, SVG-rendered data graphs for hospital metrics, patient logs, and financial charts.

---

## 🧭 Page Architecture & Routes

Protected and public routing is configured in [AppRoutes.tsx](file:///f:/b.tech/Project/Hospital-Mangement-System/Frontend/src/Routes/AppRoutes.tsx):

*   **`/login`** / **`/register`**: Open portals with authentication route guards.
*   **`/admin/*`**: Access restricted to users with `ADMIN` role.
    *   `dashboard`: High-level metrics showing active users, appointments, and billing charts.
    *   `medicine`: Pharmaceutical catalog editing and details.
    *   `doctors` / `patients`: User administration tables.
    *   `inventory`: Store inventory and stock monitoring.
    *   `sales`: Financial sales charts and transaction logs.
*   **`/doctor/*`**: Access restricted to users with `DOCTOR` role.
    *   `dashboard`: Patient demographics charts and current queue list.
    *   `profile` / `profile/edit`: Info card and schedule manager.
    *   `patients`: History and records of assigned patients.
    *   `appointments` / `appointments/:id`: Appointment confirmation, cancelation, and prescription manager.
*   **`/patient/*`**: Access restricted to users with `PATIENT` role.
    *   `dashboard`: Interactive overview showing treatment plans, doctor details, and next visits.
    *   `profile` / `profile/edit`: Comprehensive demographic form and profile picture manager.
    *   `appointments`: Slot booking page.

---

## ⚡ Directory Structure

```directory
src/
├── assets/             # Static icons, default avatars, background images
├── Components/         # Modular layout pieces
│   ├── Admin/          # Admin-specific modules (Dashboard cards, Doctor forms, Sales widgets)
│   ├── Doctor/         # Doctor appointment cards, prescription generators, charts
│   ├── Patient/        # Booking forms, welcoming cards, profile editing panels
│   └── Header/         # Unified navigation header
├── Data/               # Constants, mock data, configuration objects
├── Hooks/              # Shared custom React hooks (e.g. useProfilePicture)
├── Interceptor/        # Axios configurations with JWT token injection
├── Interface/          # TypeScript contracts and models (.ts files)
├── Layout/             # Frame containers (Sidebar + Header + Content pane layouts)
├── Pages/              # Page view assemblies representing routes
├── Routes/             # Routing configurations (AppRoutes, ProtectedRoutes, PublicRoutes)
├── Service/            # Backend API connectors (Axios calls grouped by domains)
├── Slices/             # Redux slices for global state management (auth, profile)
├── Store.tsx           # Global Redux store setup
├── Utility/            # Helper functions, formatters, and utility scripts
├── App.tsx             # Root page route loader
├── index.css           # Global custom Tailwind classes & design systems
└── main.tsx            # React DOM mounting entry point
```

---

## 🚀 Installation & Local Development

### 📋 Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) and `npm` installed.

### 🔧 Steps

1.  **Clone or navigate** to the frontend directory:
    ```bash
    cd Frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    This will start the local Vite development server, usually on `http://localhost:5173`.

4.  **Production Build:**
    ```bash
    npm run build
    ```
    Creates an optimized build ready for production in the `dist` folder.

5.  **Run Linter:**
    ```bash
    npm run lint
    ```
    Executes ESLint to inspect quality rules and format standardizations.

---

## 🔒 State Management & API Client

*   **Redux Toolkit:** Used to store the authenticated session state, user context, and preferences globally.
*   **Axios Interceptor:** Setup inside [axiosInterceptor.tsx](file:///f:/b.tech/Project/Hospital-Mangement-System/Frontend/src/Interceptor/axiosInterceptor.tsx) automatically adds the `Bearer <Token>` to every outgoing request. If an endpoint throws a `401 Unauthorized` status, it clears the local auth session and redirects the browser to `/login`.
