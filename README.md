# ERP Management System (Month 2 Project)

A **frontend-focused ERP application** built to demonstrate real-world enterprise patterns such as **authentication, authorization (RBAC), permissions, state management, server-state handling, tables, forms, and CRUD workflows**.

This project is designed for **interview readiness and startup-level expectations**, not e-commerce or cart-based use cases.

---

## Project Overview

This ERP system focuses on **role-based access**, **data management**, and **enterprise UI patterns**.

### Roles Implemented

-   **Admin**
    
-   **Sales**
    
-   **Purchase**
    
-   **Inventory**
    

Each role has controlled access using **RBAC + permissions**.

---

## Authentication & Authorization

### Authentication

-   Implemented using **Clerk**
    
-   Users are created and managed in the **Clerk Dashboard**
    
-   Frontend authentication uses **Clerk Publishable Key** via environment variables
    

### Authorization (RBAC)

-   Role-Based Access Control implemented at **route-level and feature-level**
    
-   Each user is mapped using:
    
    -   `clerkUserId`
        
    -   `email`
        
-   Mapping is stored in `db.json` (JSON Server)
    

### Permissions

-   Permissions are defined per role (example):
    
    -   `purchase:read`
        
    -   `purchase:create`
        
    -   `inventory:update`
        
-   Permission checks are enforced before rendering routes and UI actions
    

---

## Tech Stack

### Core

-   **React.js (v18)**
    
-   **TypeScript**
    
-   **Vite**
    

### Authentication

-   **Clerk**

### State Management

-   **Redux Toolkit** – client/global state
    
-   **React Query (TanStack Query)** – server state, caching, mutations
    

### Tables

-   **TanStack Table (React Table)**
    
-   Features:
    
    -   Pagination
        
    -   Search
        
    -   Sorting
        

### Forms & Validation

-   **React Hook Form**
    
-   **Zod** for schema validation
    

### UI & Styling

-   **Shadcn UI**
    
-   **Tailwind CSS**
    

### Routing

-   **React Router DOM**

### Backend (Mock)

-   **JSON Server**
    
-   REST-based CRUD using `fetch`
    

### Other

-   **@react-pdf/renderer** – PDF generation

---

## Features Implemented

-   Secure authentication using Clerk
    
-   Role-based route protection
    
-   Permission-based UI rendering
    
-   CRUD operations on multiple modules
    
-   Client-side pagination, search, and sorting
    
-   Reusable table and form patterns
    
-   Clean, modern, responsive UI
    
-   PDF export functionality
    

---

## Data Handling Strategy

-   **Auth data** → Clerk
    
-   **Business data** → JSON Server (`db.json`)
    
-   **User mapping** → Clerk User ID + Email stored in DB
    

This simulates how real ERP systems map external auth providers with internal user records.

---

## Environment Variables

Environment variables are required for Clerk authentication.

Example:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

> `Note: .env` files are excluded from GitHub using `.gitignore` for security.

---

## How to Run Locally

> **Note Important:** Since this project uses Clerk authentication, some **manual setup is required** before running the project.

### 1️⃣ Clerk Setup (Required)

-   Create a Clerk account
    
-   Create a new Clerk application
    
-   Copy the **Publishable Key (`pk_`)**
    

Create a `.env` file in the project root and paste the key inside .env:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxx
```

> `.env` is intentionally excluded from GitHub for security reasons.

### 2️⃣ Create Users in Clerk Dashboard

Manually create the following users in **Clerk Dashboard → Users **→ Create User****:

-   Admin
    
-   Sales
    
-   Purchase
    
-   Inventory
    

For eg, email: [admin@erp.com](mailto:admin@erp.com) and password: 8 strong characters.

For each user, copy:

-   `Clerk User ID`
    
-   `Email`
    

### 3️⃣ Map Users to Roles (JSON Server)

Open `db.json` and map each Clerk user to the corresponding role:

```json
{  "clerkUserId": "user_xxx",  "email": "admin@example.com",  "role": "admin"}
```

This simulates how real ERP systems map **external auth providers** to **internal role-based users**.

### 4️⃣ Run the Application

```bash
# Install dependenciesnpm install# Start JSON Servernpx json-server --watch db.json --port 3001# Start frontendnpm run dev
```

---

## Project Purpose

This project is **not an e-commerce app and does not focus on cart or payment flows**.

The main goals are:

-   Demonstrate **enterprise-level frontend architecture**
    
-   Implement **authentication, RBAC, and permission-based access control**
    
-   Simulate **real ERP workflows** such as user roles, data management, and controlled access
    
-   Practice **real-world React patterns** commonly used in startup and production environments
    
-   Build scalable UI patterns using **tables, forms, state management, and server-state handling**
    

---

## Security Notes

-   Clerk **Secret Keys are never exposed**
    
-   Only **publishable keys** are used on the frontend
    
-   Environment variables are not committed to GitHub
    

---

## Status

Month 2 ERP Project – Completed

---

## Author

**Vasanth M S**  
Frontend Developer (React .js)

---

If you are reviewing this project:

> This application is intentionally built with **frontend-heavy responsibilities** to reflect real startup workflows and interview expectations.