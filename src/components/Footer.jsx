import { Link } from "react-router";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-slate-200 bg-white text-slate-600 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row">
        <p className="text-center sm:text-left">
          @ {year}{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            shop app
          </span>
         radwa waleed hafez
        </p>

        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Home
          </Link>
          <Link
            to="/products"
            className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Products
          </Link>
          <Link
            to="/about"
            className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;