function About() {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-8 text-slate-900 shadow-sm space-y-4 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <div className="space-y-1">
        <span className="inline-block rounded-lg bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
          About
        </span>
        <h1 className="pt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          About Shop App
        </h1>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        A small React app made with Vite, React Router, and Tailwind CSS to practice
        routing, filtering categories, and viewing product data from Fake Store API.
      </p>
    </section>
  );
}

export default About;