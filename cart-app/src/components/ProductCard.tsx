import { Link } from "react-router-dom";
import type { CartItem, Product } from "../types";
import { useTheme } from "../context/ThemeContext";

interface Props {
  product: Product;
  cartItem: CartItem | undefined;
  onAdd: (product: Product) => void;
}

const ProductCard = ({ product, cartItem, onAdd }: Props) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div
      key={product.id}
      style={{
        background: isDark ? "#1e293b" : "#fff",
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
      <Link
        to={`/product/${product.id}`}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        <h3
          style={{
            fontSize: "13px",
            margin: "10px 0 6px",
            cursor: "pointer",
            color: isDark ? "#f1f5f9" : "#1e293b",
          }}
        >
          {product.title}
        </h3>
      </Link>
      <p style={{ fontWeight: 700, color: isDark ? "#f1f5f9" : "#4338ca" }}>
        ${product.price}
      </p>
      <button
        onClick={() => onAdd(product)}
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
};

export default ProductCard;
