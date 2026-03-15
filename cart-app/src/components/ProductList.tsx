import { useCallback, useMemo, useState, useRef, useEffect } from "react";
import type { Product } from "../types";
import { useCartStore } from "../store/useCartStore";
import ProductCard from "./ProductCard";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";
import { useTheme } from "../context/ThemeContext";

const ProductList = () => {
  // throw new Error("Test error - ProductList crashed");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const {
    data: products,
    loading,
    error,
  } = useFetch<Product[]>("https://fakestoreapi.com/products");

  const debouncedQuery = useDebounce(query, 2000);

  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);

  const filtered = useMemo(() => {
    return (products ?? []).filter((p) =>
      p.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
    );
  }, [products, debouncedQuery]);

  const handleAdd = useCallback(
    (product: Product) => {
      addItem(product);
    },
    [addItem],
  );

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        console.log("ref:", searchRef.current);
        searchRef?.current?.focus();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <div
        style={{
          padding: "12px 24px",
          background: isDark ? "#1e293b" : "#fff",
          borderBottom: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <input
          type="text"
          ref={searchRef}
          value={query}
          placeholder="Search Products..."
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #e2e8f0",
            fontSize: "14px",
            width: "240px",
          }}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          padding: "24px",
        }}
      >
        {filtered.map((product) => {
          const cartItem = items.find((i) => i.id === product.id);
          return (
            <ProductCard
              product={product}
              cartItem={cartItem}
              onAdd={handleAdd}
              key={product.id}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
