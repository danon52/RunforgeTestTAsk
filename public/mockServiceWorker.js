import { http, HttpResponse } from "msw";

export const hadlers = [
  http.get('/api/ai', () => {
    return HttpResponse.json([
      //  репозитории 
      // имя ai
    ])
  })
]


/*
type RunStatus = "queued" | "running" | "succeeded" | "failed";

type Run = {
id: string; name: string; repository: string; branch: string;
status: RunStatus; createdAt: string; durationSeconds?: number;
logs: string[]; result?: string;
};
*/