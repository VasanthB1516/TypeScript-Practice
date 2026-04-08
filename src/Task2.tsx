import {  useCallback, useEffect, useState } from "react";
import "./Task2.css";

type Category = "electronics" | "clothing" | "food" | "books";

type Product = {
  id: number;
  name: string;
  price: number;
  category: Category;
  rating: number;
  inStock: boolean;
  description: string;
};

type ApiResponse = {
  products: Product[];
  total: number;
};

type FetchState = "idle" | "loading" | "success" | "error";


const mockFetch = (): Promise<ApiResponse> =>
  new Promise((resolve) =>
    setTimeout(
      () =>
        resolve({
          total: 6,
          products: [
            { id: 1, name: "Wireless Headphones", price: 2499, category: "electronics", rating: 4.5, inStock: true,  description: "Premium noise-cancelling audio"   },
            { id: 2, name: "Mechanical Keyboard",  price: 3999, category: "electronics", rating: 4.8, inStock: true,  description: "Tactile RGB backlit switches"    },
            { id: 3, name: "Cotton Linen Shirt",   price: 899,  category: "clothing",    rating: 4.2, inStock: false, description: "Breathable summer essential"     },
            { id: 4, name: "Clean Code (Book)",    price: 599,  category: "books",       rating: 4.9, inStock: true,  description: "A handbook of agile software"   },
            { id: 5, name: "Trail Mix Pack",       price: 349,  category: "food",        rating: 4.1, inStock: true,  description: "Nuts, seeds & dried berries"    },
            { id: 6, name: "Smart Watch",          price: 5999, category: "electronics", rating: 4.6, inStock: false, description: "Health & fitness tracking"      },
          ],
        }),
      1600
    )
  );

const categoryMeta: Record<Category, { icon: string; color: string }> = {
  electronics: { icon: "⚡", color: "#7c6fff" },
  clothing:    { icon: "👕", color: "#f472b6" },
  food:        { icon: "🌿", color: "#34d399" },
  books:       { icon: "📖", color: "#fbbf24" },
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          className={`star ${s <= Math.round(rating) ? "star--filled" : "star--empty"}`}
        >
          ★
        </span>
      ))}
      <span className="rating-num">{rating.toFixed(1)}</span>
    </div>
  );
}

type ProductCardProps = {
  product: Product;
  index: number;
};

function ProductCard({ product, index }: ProductCardProps) {
  const meta = categoryMeta[product.category];

  return (
    <div
      className="product-card"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div
        className="cat-badge"
        style={{ background: `${meta.color}18`, color: meta.color, border: `1px solid ${meta.color}40` }}
      >
        <span>{meta.icon}</span>
        <span>{product.category}</span>
      </div>

      <div className={`stock-dot ${product.inStock ? "stock-dot--in" : "stock-dot--out"}`} />

      <h3 className="product-name">{product.name}</h3>
      <p className="product-desc">{product.description}</p>

      <Stars rating={product.rating} />

      <div className="card-footer">
        <span className="price">₹{product.price.toLocaleString("en-IN")}</span>
        <button
          className={`add-btn ${!product.inStock ? "add-btn--disabled" : ""}`}
          disabled={!product.inStock}
        >
          {product.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="sk sk-badge" />
      <div className="sk sk-title" />
      <div className="sk sk-desc" />
      <div className="sk sk-stars" />
      <div className="sk sk-footer" />
    </div>
  );
}

function Task2() {
  const [fetchState, setFetchState] = useState<FetchState>("loading");
  const [data, setData]             = useState<ApiResponse | null>(null);
  const [error, setError]           = useState<string>("");
  const [filter, setFilter]         = useState<Category | "all">("all");

  const loadProducts = useCallback(()=>{
    
    // setFetchState("loading");
    // setError("");
    mockFetch()
      .then((res) => {
        setData(res);
        setFetchState("success");
      })
      .catch(() => {
        setError("Failed to load products. Please try again.");
        setFetchState("error");
      });
  },[])

  useEffect(() => {
    loadProducts()
  }, [loadProducts]);

  const filtered =
    filter === "all"
      ? data?.products ?? []
      : data?.products.filter((p) => p.category === filter) ?? [];

  const categories: (Category | "all")[] = ["all", "electronics", "clothing", "food", "books"];

  return (
    <div className="t2-page">
      <div className="t2-blob t2-blob--1" />
      <div className="t2-blob t2-blob--2" />

      <div className="t2-container">

        <div className="t2-header">
          <span className="t2-chip">Task 2 · TypeScript</span>
          <h1 className="t2-title">Product Store</h1>
          <p className="t2-subtitle">
            {fetchState === "success"
              ? `${data?.total} products fetched from mock API`
              : "Fetching from mock API…"}
          </p>
        </div>

        {fetchState === "success" && (
          <div className="filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${filter === cat ? "filter-btn--active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat === "all" ? "🛍 All" : `${categoryMeta[cat].icon} ${cat}`}
              </button>
            ))}
          </div>
        )}

        {fetchState === "loading" && (
          <div className="grid">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {fetchState === "error" && (
          <div className="error-box">
            <span className="error-icon">⚠</span>
            <p className="error-msg">{error}</p>
            <button className="retry-btn" onClick={loadProducts}>↺ Retry</button>
          </div>
        )}

        {fetchState === "success" && (
          <>
            {filtered.length === 0 ? (
              <div className="empty-state">No products in this category.</div>
            ) : (
              <div className="grid">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Task2;