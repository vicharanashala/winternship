import type { CartItem, Product } from "../types";

interface Props {
  product: Product;
  cartItem: CartItem | undefined;
  onAdd: (product: Product) => void;
}

const ProductCard = ({ product, cartItem, onAdd }: Props) => {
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
      <p style={{ fontWeight: 700, color: "#4338ca" }}>${product.price}</p>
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
