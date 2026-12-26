# FinanceOS – Personal Finance Management System

FinanceOS is a full-stack personal finance management application designed to help users manage and monitor financial information through an interactive dashboard. It provides secure authentication, role-based access control, financial data management, and visual reports.

## Features

- **Interactive Dashboard:** Visualize financial information through charts and summary components.
- **Role-Based Access Control (RBAC):** Supports three user roles:
  - Viewer
  - Analyst
  - Admin
- **JWT Authentication:** Token-based authentication for securing application access.
- **RESTful APIs:** Backend APIs built using Spring Boot.
- **Database Management:** MySQL integration for storing application data.
- **Data Visualization:** Interactive charts and graphs using Recharts.
- **Responsive UI:** Modern interface built with React and Ant Design.

## Tech Stack

| Category          | Technologies         |
| ----------------- | -------------------- |
| Frontend          | React.js, Ant Design |
| Backend           | Java, Spring Boot    |
| Database          | MySQL                |
| Authentication    | JWT                  |
| API Communication | Axios, REST APIs     |
| Charts            | Recharts             |
| UI Animations     | Framer Motion        |
| Build Tools       | Maven, npm           |

## Project Structure

```text
FinanceOS/
│
├── finance-backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── finance-frontend2/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
```

## Getting Started

Follow these steps to run FinanceOS locally.

### 1. Prerequisites

Install the following:

- Java JDK 21
- MySQL 8.0+
- Node.js and npm
- Maven (or use the included Maven wrapper, if available)
- Git

### 2. Clone the Repository

```bash
git clone https://github.com//siddhidhane2-cmd
cd FinanceOS
```

### 3. Configure the Database

Open MySQL and create the database:

```sql
CREATE DATABASE finance_dashboard;
```

Configure your database connection in the backend application configuration.

Set your database credentials and JWT secret securely. Do not commit passwords or secret keys to GitHub.

### 4. Run the Backend

Open a terminal:

```bash
cd finance-backend
```

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

If Maven is installed globally, you can alternatively use:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal:

```bash
cd finance-frontend2
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## Application Architecture

FinanceOS follows a layered backend architecture:

```text
React Frontend
      |
      | Axios / HTTP Requests
      |
Spring Boot REST Controllers
      |
Service Layer
      |
Repository Layer
      |
MySQL Database
```

The frontend communicates with the backend through REST APIs. The backend handles business logic, database operations, and authentication.

## Security

- JWT-based authentication.
- Role-based authorization.
- Password encryption using BCrypt (where configured).
- Protected backend resources.

## Future Enhancements

- Advanced financial analytics.
- Budget planning and expense tracking.
- Exportable financial reports.
- Improved dashboard customization.
- Additional security and testing improvements.

## Author

**Siddhi Dhane**

Computer Engineering Student

GitHub: [@siddhidhane2-cmd](https://github.com/siddhidhane2-cmd)

---

*FinanceOS – Making personal finance management smarter and more accessible.*
