export function AboutPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-semibold">Configuration notes</h1>
      <p className="text-slate-600 dark:text-slate-300">
        Set <code>VITE_API_URL</code> in your environment to point Axios to your backend.
      </p>
      <p className="text-slate-600 dark:text-slate-300">
        Tailwind is enabled through <code>@tailwindcss/vite</code> and <code>@import
        "tailwindcss"</code> in <code>src/index.css</code>.
      </p>
    </section>
  )
}
