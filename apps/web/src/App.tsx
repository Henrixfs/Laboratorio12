export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <section className="w-full max-w-lg rounded-3xl border border-slate-700 bg-slate-900 p-10 shadow-2xl">
        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          Laboratorio 12 - IS882
        </span>

        <h1 className="mt-6 text-4xl font-bold">
          AuthConnect
        </h1>

        <p className="mt-4 text-slate-400">
          Proyecto integrador Web + Mobile
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {['React', 'TypeScript', 'Tailwind CSS', 'Monorepo'].map((tech) => (
            <div key={tech} className="rounded-xl bg-slate-800 p-4 text-center">
              {tech}
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-emerald-400">
          Entorno web iniciado correctamente
        </p>
      </section>
    </main>
  )
}
