import { useEffect, useState } from "react";
import type { Product } from "../types";
import { useCartStore } from "../store/useCartStore";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const addItem = useCartStore((state) => state.addItem);
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.totalItems);

  useEffect(() => {
    let cancelled = false;
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to fetch products");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // cleanup
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <div
        style={{
          padding: "12px 24px",
          background: "#fff",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        🛒 Cart: <strong>{totalItems()} items</strong>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          padding: "24px",
        }}
      >
        {products.map((product) => {
          const cartItem = items.find((i) => i.id === product.id);
          return (
            <div
              key={product.id}
              style={{
                background: "#fff",
                borderRadius: "8px",
                padding: "16px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{ width: "100%", height: "160px", objectFit: "contain" }}
              />
              <h3 style={{ fontSize: "13px", margin: "10px 0 6px" }}>
                {product.title}
              </h3>
              <p style={{ fontWeight: 700, color: "#4338ca" }}>
                ${product.price}
              </p>
              <button
                onClick={() => addItem(product)}
                style={{
                  width: "100%",
                  padding: "8px",
                  background: "#4338ca",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                {" "}
                {cartItem ? `In Cart (${cartItem.qty})` : `Add to Cart`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
