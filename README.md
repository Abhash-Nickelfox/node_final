# my_app11 NestJS Project

This project is a production-ready NestJS application with several integrated services.

## Services Included:
- **RBAC (Role-Based Access Control):** User roles (ADMIN, MANAGER, VIEWER), Many-to-Many relationship between Users and Roles, `RolesGuard`, `@Roles()` decorator, and `@Public()` decorator for skipping authentication.
- **Mail:** Integration with `@nestjs-modules/mailer` using Handlebars templates for sending welcome, password reset, and notification emails.
- **File Upload:** Utilizes `multer` for file uploads, with file size and type validation. Stores file metadata in `FileUpload` entity.
- **Notifications:** Event-driven notification system using `EventEmitter2`. Supports in-app notifications (stored in DB) and email notifications via the MailService. Includes endpoints for sending, paginated retrieval, and marking as read.
- **Logging:** Structured logging with Winston, daily-rotate-file transport, separate error and combined logs, JSON format in production, and colorized console in development. Includes a global `LoggingInterceptor` for HTTP request/response logging.
- **CORS:** Configured for cross-origin resource sharing.

## Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url> my_app11
    cd my_app11
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create `.env` file:**
    Copy `.env.example` to `.env` and configure your environment variables.

    ```bash
    cp .env.example .env
    ```

    **Important `.env` variables:**
    - `PORT`: Application port (default: 3000)
    - `DATABASE_URL`: Path to your SQLite database file (default: `./data/my_app11.db`)
    - `JWT_SECRET`: A strong, random secret for JWT signing.
    - `JWT_EXPIRATION`: JWT token expiration time (e.g., `15m`).
    - `JWT_REFRESH_SECRET`: A strong, random secret for refresh token signing.
    - `JWT_REFRESH_EXPIRATION`: Refresh token expiration time (e.g., `7d`).
    - `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PASSWORD`, `MAIL_FROM`: SMTP server details for email sending.
    - `UPLOAD_DEST`: Directory for file uploads (default: `./uploads`).
    - `LOG_LEVEL`, `LOG_DIR`, `LOG_MAX_FILES`, `LOG_MAX_SIZE`: Winston logging configuration.

4.  **Run migrations:**
    This will create the database schema and seed initial roles.
    ```bash
    npm run migration:run
    ```

## Running the Application

### Development
```bash
npm run start:dev
```
The application will be available at `http://localhost:3000`.

### Production
```bash
npm run build
npm run start:prod
```

## API Endpoints (Examples)

-   **Health Check:** `GET /health`
-   **Auth:**
    -   `POST /auth/register`
    -   `POST /auth/login`
    -   `POST /auth/refresh`
    -   `POST /auth/logout`
    -   `GET /auth/profile` (requires JWT)
-   **Users:**
    -   `GET /users` (requires JWT, `@Roles(RoleEnum.ADMIN)`)
    -   `GET /users/:id` (requires JWT, `@Roles(RoleEnum.ADMIN, RoleEnum.MANAGER)`)
    -   `PATCH /users/:id` (requires JWT, `@Roles(RoleEnum.ADMIN)`)
-   **Uploads:**
    -   `POST /uploads` (requires JWT, multipart/form-data)
-   **Notifications:**
    -   `POST /notifications/send` (requires JWT)
    -   `GET /notifications` (requires JWT, paginated)
    -   `PATCH /notifications/:id/read` (requires JWT)

## Migrations

-   **Generate a new migration:**
    ```bash
    npm run migration:generate src/migrations/NewMigrationName
    ```
-   **Run pending migrations:**
    ```bash
    npm run migration:run
    ```

## Project Structure

```
.
├── src/
│   ├── main.ts                     # Application entry point
│   ├── app.module.ts               # Root module
│   ├── app.controller.ts           # Root controller
│   ├── app.service.ts              # Root service
│   ├── config/
│   │   └── configuration.ts        # Environment configuration
│   ├── common/
│   │   ├── decorators/             # Custom decorators (@Roles, @Public)
│   │   ├── enums/                  # RoleEnum
│   │   ├── filters/                # Global HTTP exception filter
│   │   ├── interceptors/           # Global interceptors (ResponseTransform, Logging)
│   │   └── logger/                 # Winston logger setup
│   ├── migrations/                 # TypeORM migrations
│   ├── modules/
│   │   ├── auth/                   # Authentication module (JWT, Local, RBAC guards)
│   │   ├── health/                 # Health check endpoints
│   │   ├── mail/                   # Mail service with Handlebars
│   │   ├── notifications/          # Event-driven notification system
│   │   ├── uploads/                # File upload module
│   │   └── users/                  # User management and RBAC entities
│   └── templates/
│       └── mail/                   # Handlebars email templates
├── data-source.ts                  # TypeORM data source configuration
├── .env.example                    # Example environment variables
├── package.json
├── tsconfig.json
└── ...
```
