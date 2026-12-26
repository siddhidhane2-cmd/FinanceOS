
# FinanceOS – Financial Management Dashboard

FinanceOS is a full-stack financial management application built with Java Spring Boot, React, and MySQL. It provides a centralized dashboard for viewing financial information, managing records, and accessing role-based functionality through JWT authentication.

## Features

- **Authentication:** User registration and login using JWT.
- **Role-Based Access Control:** Admin, Analyst, and Viewer roles.
- **Financial Dashboard:** Summary and insights endpoints for dashboard information.
- **Record Management:** Create and retrieve financial records.
- **REST APIs:** Backend APIs built using Spring Boot.
- **Database Integration:** MySQL database with Spring Data JPA.
- **Containerized Deployment:** Docker and Docker Compose.
- **Frontend Routing:** Nginx serves the React application and proxies API requests to the backend.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, JavaScript, Ant Design |
| Backend | Java 17, Spring Boot 3.1.5 |
| Security | Spring Security, JWT |
| Database | MySQL 8.0 |
| ORM | Spring Data JPA, Hibernate |
| API | REST |
| Web Server | Nginx |
| Containerization | Docker, Docker Compose |
| Build Tools | Maven, npm |

## Application Screenshots

### Login
![FinanceOS Login](./screenshots/login.png)

### Dashboard
![FinanceOS Dashboard](./screenshots/dashboard.png)

### Records
![FinanceOS Records](./screenshots/record.png)

## Architecture

```text
                 User / Browser
                       |
                       v
              React Frontend
                 Port 3000
                       |
                       v
                 Nginx Server
                       |
             /api/ requests
                       |
                       v
             Spring Boot Backend
                 Port 8080
                       |
                Spring Data JPA
                       |
                       v
                 MySQL 8.0
                 Database
```

## Project Structure

```text
FinanceOS/
│
├── finance-backend/
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
│
├── finance-frontend2/
│   ├── src/
│   ├── public/
│   ├── nginx/
│   ├── package.json
│   └── Dockerfile
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   └── records.png
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/dashboard/summary` | Retrieve dashboard summary |
| GET | `/api/dashboard/insights` | Retrieve dashboard insights |
| GET | `/api/records` | Retrieve financial records |
| POST | `/api/records` | Create a financial record |

Protected endpoints require the appropriate authentication and authorization.

## Run FinanceOS Using Docker

### Prerequisites

- Docker Desktop
- Docker Compose
- Git

### 1. Clone the repository

```bash
git clone https://github.com/siddhidhane2-cmd/FinanceOS.git
cd FinanceOS
```

### 2. Configure environment variables

Create your local environment file:

```bash
cp .env.example .env
```

Edit `.env` and enter your own secure credentials.

Ensure `MYSQL_ROOT_PASSWORD` and `DB_PASSWORD` match when using the root database account.

Never upload `.env` to GitHub.

### 3. Start the application

```bash
docker compose pull
docker compose up -d
```

### 4. Check running containers

```bash
docker compose ps
```

### 5. Open the application

Frontend: http://localhost:3000

Backend: http://localhost:8080

## Docker Hub Images

The application uses published Docker images:

- Backend: [siddhi2/financeos-backend](https://hub.docker.com/r/siddhi2/financeos-backend)
- Frontend: [siddhi2/financeos-frontend](https://hub.docker.com/r/siddhi2/financeos-frontend)

The backend `latest` image supports:

- `linux/amd64`
- `linux/arm64`

### Deployment Commands

Pull the latest images:

```bash
docker compose pull
```

Restart the application:

```bash
docker compose up -d
```

View application logs:

```bash
docker compose logs -f
```

Stop the application:

```bash
docker compose down
```

**Note:** `docker compose down -v` removes named volumes and can delete persisted database data. Avoid it unless you intentionally want to remove the database volume.

## Database Persistence

MySQL data is stored using a Docker named volume:

```yaml
volumes:
  mysql_data:
```

This allows database data to persist when containers are recreated, provided the volume is not deleted.

## Future Improvements

- Financial report export.
- Advanced transaction filtering and analytics.
- Automated testing.
- Cloud deployment.
- Additional dashboard visualizations.

## Author

**Siddhi Dhane**

GitHub: [siddhidhane2-cmd](https://github.com/siddhidhane2-cmd)

---

*FinanceOS – Full-Stack Financial Management Application*
