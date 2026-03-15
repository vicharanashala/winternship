import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import type { Product } from "../types";
import { useCartStore } from "../store/useCartStore";
const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const openSidebar = useCartStore((state) => state.openSidebar);
  const items = useCartStore((state) => state.items);
  const {
    data: product,
    loading,
    error,
  } = useFetch<Product>(`https://fakestoreapi.com/products/${id}`);
  const cartItem = items.find((i) => i.id === product?.id);

  if (loading) return <p>loading...</p>;
  if (error) return <p>error while loading</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "0 24px" }}>
      <button
        style={{
          background: "none",
          border: "1px solid #e2e8f0",
          borderRadius: "6px",
          padding: "8px 14px",
          cursor: "pointer",
          marginBottom: "24px",
          fontSize: "13px",
          color: "#64748b",
        }}
        onClick={() => navigate(-1)}
      >
        Back
      </button>
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "32px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          display: "flex",
          gap: "32px",
        }}
      >
        <img
          src={product?.image}
          alt={product?.title}
          style={{
            width: "200px",
            height: "200px",
            objectFit: "contain",
            flexShrink: 0,
          }}
        />
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontSize: "11px",
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "8px",
            }}
          >
            {product?.category}
          </p>
          <h1
            style={{
              fontSize: "18px",
              fontWeight: 700,
              marginBottom: "12px",
              lineHeight: "1.4",
            }}
          >
            {product?.title}
          </h1>
          <p
            style={{
              fontSize: "24px",
              fontWeight: 800,
              color: "#4338ca",
              marginBottom: "16px",
            }}
          >
            ${product?.price}
          </p>
          <p
            style={{
              fontSize: "13px",
              color: "#64748b",
              lineHeight: "1.6",
              marginBottom: "24px",
            }}
          >
            {product?.description}
          </p>
          <button
            style={{
              padding: "12px 24px",
              background: "#4338ca",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "14px",
            }}
            onClick={() => {
              addItem(product!);
              openSidebar();
            }}
          >
            {cartItem ? `Add More` : `Add to Cart`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
