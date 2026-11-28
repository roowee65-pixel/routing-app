import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";

export default function Navbar() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    console.log("theme:", theme, "html classes:", html.className);
  }, [theme]);

  const toggleTheme = () => {
    console.log("clicked");
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="text-xl font-bold text-indigo-600 dark:text-indigo-400"
        >
          Shop<span className="text-slate-800 dark:text-white">App</span>
        </Link>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="ml-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm transition-colors hover:bg-slate-200 dark:border-slate-700 dark:hover:bg-slate-800 dark:text-slate-200"
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>
    </header>
  );
}