import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'
import { useUiStore } from '../store/use-ui-store'

interface HealthResponse {
  status?: string
}

async function getHealth() {
  const response = await api.get<HealthResponse>('/health')
  return response.data
}

export function HomePage() {
  const counter = useUiStore((state) => state.counter)
  const increment = useUiStore((state) => state.increment)

  const healthQuery = useQuery({
    queryKey: ['api-health'],
    queryFn: getHealth,
    retry: false,
  })

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Frontend dependencies configured</h1>
      <p className="text-slate-600 dark:text-slate-300">
        React Router, React Query, Axios, Zustand and Tailwind are now wired.
      </p>

      <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
        <h2 className="mb-3 text-xl font-medium">Zustand store</h2>
        <p className="mb-3">Counter: {counter}</p>
        <button
          type="button"
          onClick={increment}
          className="rounded bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-500"
        >
          Increment
        </button>
      </div>

      <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
        <h2 className="mb-3 text-xl font-medium">Axios + React Query</h2>
        {healthQuery.isPending && <p>Loading /health...</p>}
        {healthQuery.isSuccess && (
          <p className="text-emerald-600 dark:text-emerald-400">
            API status: {healthQuery.data.status ?? 'ok'}
          </p>
        )}
        {healthQuery.isError && (
          <p className="text-amber-600 dark:text-amber-400">
            Could not reach <code>/health</code>. Set <code>VITE_API_URL</code> if needed.
          </p>
        )}
      </div>
    </section>
  )
}
