import { Link } from "react-router";

function NotFound() {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-10 text-center text-slate-900 shadow-sm space-y-4 transition-colors duration-200 sm:p-12 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <p className="text-5xl font-extrabold tracking-tight text-violet-600 dark:text-violet-400">
        404
      </p>
      <h1 className="text-xl font-bold text-slate-900 dark:text-white">
        Page not found
      </h1>
      <p className="mx-auto max-w-md text-sm text-slate-600 dark:text-slate-300">
        The link you opened isn&apos;t here or was moved.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-block rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;