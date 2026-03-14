import { useCartStore } from "../store/useCartStore";

function CartSidebar() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQty = useCartStore((state) => state.updateQty);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPrice = useCartStore((state) => state.totalPrice);
  const closeSidebar = useCartStore((state) => state.closeSidebar);

  return (
    <div
      style={{
        width: "320px",
        background: "#fff",
        borderLeft: "1px solid #e2e8f0",
        height: "100vh",
        position: "fixed",
        top: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        padding: "24px",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2 style={{ marginBottom: "20px", fontSize: "18px" }}>🛒 Your Cart</h2>
        <button
          onClick={closeSidebar}
          style={{
            background: "none",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: "#64748b",
          }}
        >
          X
        </button>
      </div>

      {items.length === 0 ? (
        <p style={{ color: "#94a3b8" }}>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                gap: "12px",
                marginBottom: "16px",
                paddingBottom: "16px",
                borderBottom: "1px solid #f1f5f9",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{ width: "50px", height: "50px", objectFit: "contain" }}
              />
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontSize: "12px",
                    marginBottom: "6px",
                    lineHeight: "1.4",
                  }}
                >
                  {item.title}
                </p>
                <p
                  style={{
                    fontWeight: 700,
                    color: "#4338ca",
                    fontSize: "13px",
                  }}
                >
                  ${item.price}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "6px",
                  }}
                >
                  <button
                    onClick={() =>
                      updateQty(item.id, Math.max(1, item.qty - 1))
                    }
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "4px",
                      border: "1px solid #e2e8f0",
                      cursor: "pointer",
                      background: "#f8fafc",
                    }}
                  >
                    −
                  </button>
                  <span style={{ fontSize: "13px", fontWeight: 600 }}>
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "4px",
                      border: "1px solid #e2e8f0",
                      cursor: "pointer",
                      background: "#f8fafc",
                    }}
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      marginLeft: "auto",
                      fontSize: "11px",
                      color: "#ef4444",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div
            style={{
              marginTop: "auto",
              paddingTop: "16px",
              borderTop: "1px solid #e2e8f0",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "16px",
              }}
            >
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontWeight: 700, color: "#4338ca" }}>
                ${totalPrice().toFixed(2)}
              </span>
            </div>
            <button
              onClick={clearCart}
              style={{
                width: "100%",
                padding: "10px",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartSidebar;
