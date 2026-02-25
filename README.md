# Task Manager - Full Stack Application

A modern full-stack task management application built with **Express.js** (backend) and **React + Vite** (frontend), following **clean architecture** principles.

## Project Overview

This project demonstrates a complete full-stack setup with:

- **Backend**: Express.js API with clean architecture pattern
- **Frontend**: React with separated presentational and smart components
- **Live reload**: Bun's built-in watch mode for the backend, Vite HMR for the frontend
- **API communication**: Vite dev server proxy for seamless frontend-backend integration

---

## Project Structure

```
fullstack-apps/
├── backend/
│   ├── src/
│   │   ├── domain/
│   │   │   └── entities/
│   │   │       └── Task.ts              ← Task interface
│   │   ├── application/
│   │   │   ├── repositories/
│   │   │   │   └── TaskRepository.ts    ← Repository interface (port)
│   │   │   └── use-cases/
│   │   │       ├── GetAllTasks.ts       ← Get all tasks use case
│   │   │       └── CreateTask.ts        ← Create task use case
│   │   ├── infrastructure/
│   │   │   └── repositories/
│   │   │       └── InMemoryTaskRepository.ts  ← In-memory implementation
│   │   ├── presentation/
│   │   │   ├── controllers/
│   │   │   │   └── TaskController.ts    ← Request handlers
│   │   │   └── routes/
│   │   │       └── taskRoutes.ts        ← Task API routes
│   │   └── config/
│   │       ├── app.ts                   ← Express app setup (middleware, routes)
│   │       └── server.ts                ← Server startup
│   ├── index.ts                         ← Entry point
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── types/
    │   │   └── Task.ts                  ← Shared Task interface
    │   ├── services/
    │   │   └── taskService.ts           ← API client (fetchTasks, createTask)
    │   ├── components/
    │   │   ├── presentational/          ← Stateless UI components
    │   │   │   ├── TaskForm.tsx         ← Input form for new tasks
    │   │   │   ├── TaskList.tsx         ← Task list with loading/error states
    │   │   │   └── TaskItem.tsx         ← Individual task card
    │   │   └── smart/                   ← Stateful components (containers)
    │   │       └── TaskContainer.tsx    ← Manages state & API calls
    │   ├── App.tsx
    │   ├── App.css
    │   └── main.tsx
    ├── vite.config.ts                   ← Vite proxy to backend
    ├── index.html
    ├── package.json
    └── tsconfig.json
```

---

## Technology Stack

### Backend

- **Runtime**: Bun v1.3.6
- **Framework**: Express.js v5.2.1
- **TypeScript**: ^5
- **Middleware**: CORS v2.8.6, body-parser (built-in Express)
- **Architecture**: Clean Architecture with dependency inversion

### Frontend

- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.3.1
- **TypeScript**: 5.9.3
- **Component Pattern**: Presentational/Smart component separation

---

## Setup Instructions

### Prerequisites

- **Bun** (for backend): [Install Bun](https://bun.sh)
- **Node.js/npm** (for frontend): v18+

### Backend Setup

```bash
cd backend
bun install
```

### Frontend Setup

```bash
cd frontend
npm install
```

---

## Running the Project

### Start the Backend

```bash
cd backend
bun run dev        # Start with live reload (--watch)
# Server runs on http://localhost:3000
```

Or run without watch mode:

```bash
bun run start      # Single run without watch
```

### Start the Frontend

In a new terminal:

```bash
cd frontend
npm run dev        # Start Vite dev server
# Frontend runs on http://localhost:5173
```

The Vite dev server is configured to proxy `/api` requests to the backend at `http://localhost:3000`, so the frontend can call the backend seamlessly during development.

---

## API Endpoints

### GET /api/tasks

Fetch all tasks.

**Response:**

```json
[
  {
    "id": "uuid",
    "title": "Task title",
    "description": "Task description",
    "completed": false,
    "createdAt": "2026-02-25T14:06:00.186Z"
  }
]
```

### POST /api/tasks

Create a new task.

**Request Body:**

```json
{
  "title": "Task title",
  "description": "Task description"
}
```

**Response:**

```json
{
  "id": "uuid",
  "title": "Task title",
  "description": "Task description",
  "completed": false,
  "createdAt": "2026-02-25T14:06:00.186Z"
}
```

**Validation:**

- `title` and `description` are required
- Returns `400` if either field is missing

---

## Architecture

### Backend: Clean Architecture

The backend follows a layered clean architecture:

1. **Domain Layer** (`src/domain/`)
   - Contains business entities (`Task` interface)
   - No external dependencies

2. **Application Layer** (`src/application/`)
   - **Repositories** (ports): Abstract interfaces for data access
   - **Use Cases**: Business logic that delegates to repositories
   - Independent from infrastructure

3. **Infrastructure Layer** (`src/infrastructure/`)
   - **Repository Implementations** (adapters): In-memory storage
   - Implementation details (how data is fetched/stored)

4. **Presentation Layer** (`src/presentation/`)
   - **Controllers**: Handle HTTP requests/responses
   - **Routes**: Define API endpoints
   - **Middleware**: Body parsers, CORS

### Frontend: Component Architecture

Two types of components:

1. **Presentational Components** (`src/components/presentational/`)
   - Pure, stateless UI components
   - Receive all data via props
   - No API calls or side effects
   - Examples: `TaskForm`, `TaskList`, `TaskItem`

2. **Smart Components** (`src/components/smart/`)
   - Stateful, container components
   - Handle state management and API calls
   - Compose presentational components
   - Example: `TaskContainer`

This separation enables:

- Easy testing of UI components
- Reusability
- Clear data flow
- Simple to extend and refactor

---

## Features

✅ **Task Management**

- View all tasks
- Create new tasks with title and description
- Tasks stored in memory (persist during runtime)

✅ **Backend Features**

- Express.js with clean architecture
- CORS enabled for frontend communication
- Body parsers for JSON, text, and raw requests
- In-memory data storage (repository pattern allows easy DB swap)

✅ **Frontend Features**

- React with TypeScript
- Separated presentational and smart components
- API communication via service layer
- Loading and error states
- Vite dev server with HMR
- Styled with CSS

✅ **Developer Experience**

- Bun live reload on file changes
- TypeScript strict mode enabled
- Vite HMR for instant UI updates
- Proxy-based API calls (no CORS issues in dev)

---

## Extending the Project

### Add a Database

1. Replace `InMemoryTaskRepository` with a real DB implementation (e.g., Prisma):

```typescript
// infrastructure/repositories/PrismaTaskRepository.ts
export class PrismaTaskRepository implements TaskRepository {
  async findAll(): Promise<Task[]> {
    return prisma.task.findMany();
  }

  async create(data): Promise<Task> {
    return prisma.task.create({ data });
  }
}
```

2. Update `TaskController.ts` to use the new repository.

### Add More Features

- **Mark task as completed**: Add an `UPDATE` endpoint and integrate it with `TaskContainer`
- **Edit task**: Add an `PATCH` endpoint
- **Delete task**: Add a `DELETE` endpoint
- **Search/filter**: Add query parameters to `GET /api/tasks`

### Styling

The frontend uses simple CSS. You can:

- Replace with CSS-in-JS (styled-components, emotion)
- Use a CSS framework (Tailwind, Bootstrap)
- Implement dark mode

---

## Live Reload & HMR

- **Backend** (`bun --watch`): Automatically restarts the Express server when any `.ts` file changes
- **Frontend** (Vite HMR): Instantly updates the UI without full page reload when components change

---

## Troubleshooting

### Backend won't start on port 3000

Check if port 3000 is already in use:

```bash
lsof -i :3000    # macOS/Linux
# Kill the process if needed: kill -9 <PID>
```

Or change the port:

```bash
PORT=3001 bun run start
```

### Frontend can't reach backend

Verify the Vite proxy is configured in `frontend/vite.config.ts`:

```typescript
server: {
  proxy: {
    '/api': 'http://localhost:3000',
  },
}
```

### Tasks disappear after restart

Tasks are stored in memory. To persist them, implement a database backend (see "Extending the Project" above).

---

## License

MIT
