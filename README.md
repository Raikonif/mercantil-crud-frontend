# Mercantil CRUD Frontend

This project now has the main frontend dependencies wired and configured:

- **React Router** with data router (`src/app/router.tsx`)
- **TanStack React Query** provider and shared `QueryClient` (`src/app/providers.tsx`, `src/query/client.ts`)
- **Axios** API client (`src/lib/api.ts`)
- **Zustand** global UI store (`src/store/use-ui-store.ts`)
- **Tailwind CSS v4** using `@tailwindcss/vite` and `@import "tailwindcss"`

## Environment configuration

Create a `.env` file (or export env vars in your shell):

```bash
VITE_API_URL=http://localhost:3000/api
```

If `VITE_API_URL` is not set, Axios defaults to `/api`.
