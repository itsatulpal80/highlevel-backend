OG Backend is a production-ready, scalable backend built using Node.js, TypeScript, Express and Prisma. The project follows clean architecture and strict separation of concerns, similar to real-world MNC and startup backends. The goal of this backend is maintainability, scalability, testability and professional development practices.

Route → Controller → Service → Repository → Prisma → Database

The overall architecture follows a layered flow where routes forward requests to controllers, controllers delegate work to services, services handle business logic and interact with repositories, repositories communicate with the database using Prisma, and responses are returned in a standardized format. At no point should business logic or database access exist in routes or controllers.

The project is structured in a feature-based modular manner. Every feature lives inside the modules folder and contains its own controller, service, repository, routes, validation and types files. This ensures that features are isolated, easy to extend and easy to remove without affecting other parts of the system. Any new feature must be added as a new module and not mixed with existing modules.

Configuration is completely environment-driven. Environment variables are loaded through a centralized env configuration file and are never accessed directly using process.env inside application code. Database connection is initialized before the server starts listening, ensuring safe startup behavior. Prisma is used as the ORM and all database access must happen only inside repository files.

The server startup flow is strictly defined. The server entry file is responsible only for bootstrapping the application and starting the HTTP server. Express configuration, middlewares, routes and error handling are defined inside the app file. Global middlewares such as security headers, CORS, request parsing, logging and error handling are applied in a predictable order. Error handling is centralized and all errors are converted into consistent API responses.

Authentication is JWT-based and implemented using middleware. Tokens are validated before protected routes are accessed. The structure is designed so that role-based access control can be easily added without refactoring existing code. All incoming requests that modify data must be validated using schema validation before reaching the service layer.

Background jobs and queues are used for long-running or non-blocking tasks such as sending emails or notifications. This keeps the API fast and responsive. Real-time capabilities are supported using sockets and can be used for features like booking updates, wallet balance updates or notifications.

During development, controllers must only extract request data, call the relevant service and return a response. Controllers must never contain loops, conditions, calculations or database queries. Services are responsible for all business logic, validations beyond schema checks, calculations and coordination between repositories. Repositories must only contain database queries and must not include business logic or validation. Utilities such as error handling, response formatting, authentication helpers and password utilities must remain reusable and generic.

All errors must be thrown using a standardized error class and never by throwing raw Error objects. All successful responses must follow a consistent response structure. Every new API must be validated, documented and follow naming conventions. Pagination should be used for list endpoints and database queries should always fetch only required fields for performance reasons.

Git discipline is mandatory. Environment files must never be committed. Commits should be small, meaningful and clearly describe the change. Features, fixes and refactors should be separated into different commits. Code readability, file size and clarity are prioritized over quick hacks.

This backend is fully production ready, interview ready and scalable. It is designed to support future additions such as Redis caching, advanced role-based access control, payment systems, wallet management, Docker deployment and CI/CD pipelines without changing the core structure.

Maintained by Atul, Backend Engineer specializing in Node.js, TypeScript and Prisma.



### Why this architecture?
- Easy to scale
- Easy to test
- Easy to maintain
- Team-friendly
- Interview & production ready

---

## 🛠️ Tech Stack

- Node.js
- TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Zod Validation
- Swagger API Docs
- Winston Logger
- Nodemon
- Jest (Testing)

---

## 📂 Project Folder Structure


🧱 Proper Architecture (IMPORTANT)

Redis bhi same pattern follow karega:

Controller
   ↓
Service   ← business logic
   ↓
Repository  ← Redis / DB access




