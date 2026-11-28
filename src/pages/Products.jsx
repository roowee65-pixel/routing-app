import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";

const CATEGORIES = [
  "all",
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") || "all";

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const url =
          selectedCategory === "all"
            ? "https://fakestoreapi.com/products"
            : `https://fakestoreapi.com/products/category/${encodeURIComponent(
                selectedCategory
              )}`;

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error("Failed to load products");
        }

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [selectedCategory]);

  function handleCategoryChange(cat) {
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  }

  return (
    <section className="space-y-7">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Browse items by category
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-sm capitalize transition ${
                  isSelected
                    ? "bg-violet-600 font-medium text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-700 dark:hover:text-violet-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <p className="text-slate-600 dark:text-slate-300">
          Loading products...
        </p>
      )}
      {error && (
        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <div className="space-y-3">
                <div className="flex h-44 items-center justify-center rounded-xl bg-slate-100 p-4 dark:bg-slate-800/80">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {product.category}
                </span>

                <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                  {product.title}
                </h2>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-base font-bold text-slate-900 dark:text-white">
                  ${product.price}
                </span>

                <Link
                  to={`/products/${product.id}`}
                  className="rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 transition hover:bg-violet-600 hover:text-white dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-600 dark:hover:text-white"
                >
                  Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Products;