import { http, HttpResponse } from "msw"

const runs = [
      {
        id: "run_1042",
        name: "CI / build and test",
        repository: "runforge/web",
        branch: "main",
        status: "succeeded",
        createdAt: "2026-11-29T08:12:04.000Z",
        durationSeconds: 186,
        result: "Сборка и 42 теста прошли успешно",
        logs: [
          "Cloning runforge/web@main",
          "Installing dependencies",
          "Running test suite: 42 passed",
          "Build finished",
        ],
      },
      {
        id: "run_1041",
        name: "CI / lint",
        repository: "runforge/web",
        branch: "feature/runs-page",
        status: "failed",
        createdAt: "2026-11-29T07:41:18.000Z",
        durationSeconds: 74,
        result: "ESLint: 3 errors in src/pages/RunsPage.tsx",
        logs: [
          "Cloning runforge/web@feature/runs-page",
          "Running eslint",
          "error src/pages/RunsPage.tsx: unused import",
          "Lint failed",
        ],
      },
      {
        id: "run_1040",
        name: "Deploy / staging",
        repository: "runforge/api",
        branch: "main",
        status: "running",
        createdAt: "2026-11-29T09:05:44.000Z",
        logs: [
          "Cloning runforge/api@main",
          "Building Docker image",
          "Pushing image to registry",
        ],
      },
      {
        id: "run_1039",
        name: "CI / unit tests",
        repository: "runforge/api",
        branch: "fix/auth-token",
        status: "queued",
        createdAt: "2026-11-29T09:08:12.000Z",
        logs: ["Waiting for a free runner"],
      },
      {
        id: "run_1038",
        name: "CI / build and test",
        repository: "runforge/api",
        branch: "main",
        status: "succeeded",
        createdAt: "2026-11-28T18:22:51.000Z",
        durationSeconds: 243,
        result: "128 тестов прошли, покрытие 81%",
        logs: [
          "Cloning runforge/api@main",
          "Running migrations on test database",
          "128 passed, 0 failed",
        ],
      },
      {
        id: "run_1037",
        name: "Migrate / production",
        repository: "runforge/api",
        branch: "release/1.4.0",
        status: "failed",
        createdAt: "2026-11-28T16:03:09.000Z",
        durationSeconds: 51,
        result: "Миграция 20261128_add_runs упала: column status already exists",
        logs: [
          "Connecting to production database",
          "Applying 20261128_add_runs",
          "ERROR column \"status\" already exists",
          "Migration rolled back",
        ],
      },
      {
        id: "run_1036",
        name: "E2E / checkout",
        repository: "runforge/web",
        branch: "feature/runs-page",
        status: "running",
        createdAt: "2026-11-29T09:02:33.000Z",
        logs: [
          "Starting Playwright",
          "Running specs/runs.spec.ts",
          "Opening run details",
        ],
      },
      {
        id: "run_1035",
        name: "Release / 1.4.0",
        repository: "runforge/web",
        branch: "release/1.4.0",
        status: "queued",
        createdAt: "2026-11-29T09:09:01.000Z",
        logs: ["Queued behind run_1040"],
      },
      {
        id: "run_1034",
        name: "CI / typecheck",
        repository: "runforge/worker",
        branch: "main",
        status: "succeeded",
        createdAt: "2026-11-28T11:17:40.000Z",
        durationSeconds: 96,
        result: "tsc --noEmit завершился без ошибок",
        logs: [
          "Cloning runforge/worker@main",
          "Running tsc --noEmit",
          "Typecheck passed",
        ],
      },
      {
        id: "run_1033",
        name: "CI / docker build",
        repository: "runforge/worker",
        branch: "experiment/cache",
        status: "failed",
        createdAt: "2026-11-27T21:48:22.000Z",
        durationSeconds: 132,
        result: "Docker build: COPY failed, package-lock.json not found",
        logs: [
          "Building image runforge-worker:experiment-cache",
          "Step 4/8 : COPY package-lock.json ./",
          "ERROR: package-lock.json: no such file",
        ],
      },
]

export const hadlers = [
  http.get('/api/runs', () => {
    return HttpResponse.json(runs)
  }),
  http.get('/api/runs/:id', ({ params }) => {
    const one = runs.find((item) => item.id === params.id)
    if (!one) {
      return HttpResponse.json({ message: 'not found' }, { status: 404 })
    }
    return HttpResponse.json(one)
  }),
]