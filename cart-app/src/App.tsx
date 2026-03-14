import ProductList from "./components/ProductList";
import { useCartStore } from "./store/useCartStore";
import { Suspense, lazy } from "react";
const CartSidebar = lazy(() => import("./components/CartSidebar"));
const App = () => {
  const isSidebarOpen = useCartStore((state) => state.isSidebarOpen);
  const openSidebar = useCartStore((state) => state.openSidebar);

  return (
    <div style={{ marginRight: isSidebarOpen ? "320px" : "0" }}>
      <div
        style={{
          padding: "16px 24px",
          background: "#fff",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: "20px",
          }}
        >
          Cart App
        </h1>
        <button
          onClick={openSidebar}
          style={{
            padding: "8px 16px",
            background: "#4338ca",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          View Cart
        </button>
      </div>
      <ProductList />

      <Suspense
        fallback={
          <div
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              width: "320px",
              height: "100vh",
              background: "#fff",
              borderLeft: "1px solid #e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            Loading cart...
          </div>
        }
      >
        {isSidebarOpen && <CartSidebar />}
      </Suspense>
    </div>
  );
};

export default App;
