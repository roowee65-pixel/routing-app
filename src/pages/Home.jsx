import { Link } from "react-router";

function Home() {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-8 text-center text-slate-900 shadow-sm space-y-4 transition-colors duration-200 sm:p-12 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        Shop App
      </h1>
      <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
        Check out available products, filter by category, and open any item to see its details.
      </p>
      <div className="pt-2">
        <Link
          to="/products"
          className="inline-block rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-violet-700"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}

export default Home;