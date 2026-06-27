# Todo Backend Boilerplate

A modern, clean, and highly scalable Node.js backend boilerplate for a Todo Application.

## Tech Stack

- **Runtime**: Node.js 24 LTS
- **Language**: TypeScript
- **Framework**: Fastify (with built-in logging)
- **Database ORM**: Prisma ORM (targeting PostgreSQL)
- **Validation**: Zod (for environment variables)
- **Development Tooling**: `tsx` (TypeScript Execute), `npm`

---

## Project Structure

```text
todo-backend/
│
├── prisma/
│   └── schema.prisma         # Prisma schema and PostgreSQL configuration
│
├── src/
│   ├── config/
│   │   ├── env.ts            # Type-safe Zod-validated environment config
│   │   └── database.ts       # Singleton Prisma Client wrapper
│   │
│   ├── plugins/              # Fastify plugins directory
│   ├── routes/               # Route declarations
│   ├── controllers/          # Request handlers
│   ├── services/             # Core business logic
│   ├── repositories/         # Database access layer
│   ├── schemas/              # Zod verification schemas
│   ├── middleware/           # Fastify hooks / middleware
│   ├── utils/                # Helper utilities
│   ├── types/                # Domain-wide custom TypeScript types
│   │
│   ├── app.ts                # Fastify app declaration & health check route
│   └── server.ts             # Application entry point & graceful shutdown
│
├── .env.example              # Template for environment variables
├── .gitignore                # File to ignore during Git commits
├── package.json              # App scripts and dependencies
├── tsconfig.json             # Compiler options for strict TypeScript compiling
└── README.md                 # Project documentation
```

---

## Environment Variables

Copy the example environment file:
```bash
cp .env.example .env
```

And adjust the configuration in `.env` as required:

| Variable | Description | Default |
| :--- | :--- | :--- |
| `PORT` | The port the Fastify server will listen on. | `3000` |
| `NODE_ENV` | Mode of operation (`development`, `production`, `test`). | `development` |
| `DATABASE_URL` | PostgreSQL connection URL. | (Postgres URL) |

---

## Scripts

Use the following npm scripts during development:

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `tsx watch src/server.ts` | Runs the server in hot-reload development mode. |
| `npm run build` | `tsc` | Compiles the TypeScript code to JavaScript in `dist/`. |
| `npm run start` | `node dist/server.js` | Starts the production server using the compiled JavaScript. |
| `npm run prisma:generate` | `prisma generate` | Generates the Prisma client types. |
| `npm run prisma:migrate` | `prisma migrate dev` | Applies database migrations in development. |

---

## Health Check Endpoint

Ensure the application is alive and healthy:

* **Endpoint**: `GET /health`
* **Response Status**: `200 OK`
* **Response Body**:
  ```json
  {
    "status": "OK",
    "message": "Server is running"
  }
  ```
