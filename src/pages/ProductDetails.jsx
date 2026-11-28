import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error("Product not found");
        }

        const data = await res.json();
        setProduct(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  return (
    <section className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-700 dark:hover:text-violet-300"
      >
        ← Back
      </button>

      {loading && (
        <p className="text-slate-600 dark:text-slate-300">
          Loading product details...
        </p>
      )}

      {error && (
        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
      )}

      {!loading && !error && product && (
        <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200/90 bg-white p-6 text-slate-900 shadow-sm transition-colors duration-200 md:grid-cols-2 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
          <div className="flex h-72 items-center justify-center rounded-2xl bg-slate-100 p-6 dark:bg-slate-800/80">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full object-contain"
            />
          </div>

          <div className="space-y-4">
            <span className="inline-block rounded-lg bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
              {product.category}
            </span>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {product.title}
            </h1>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <span className="text-3xl font-bold text-slate-900 dark:text-white">
                ${product.price}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductDetails;