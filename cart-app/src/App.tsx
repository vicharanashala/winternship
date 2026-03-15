import { ErrorBoundary } from "react-error-boundary";
import ProductList from "./components/ProductList";
import { useCartStore } from "./store/useCartStore";
import { Suspense, lazy } from "react";
import ErrorFallback from "./components/ErrorFallback";
import { Route, Routes } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import { useTheme } from "./context/ThemeContext";
const CartSidebar = lazy(() => import("./components/CartSidebar"));
const App = () => {
  const isSidebarOpen = useCartStore((state) => state.isSidebarOpen);
  const openSidebar = useCartStore((state) => state.openSidebar);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      style={{
        marginRight: isSidebarOpen ? "320px" : "0",
        minHeight: "100vh",
        background: isDark ? "#0f172a" : "#f1f5f9",
        transition: "background 0.2s",
      }}
    >
      <div
        style={{
          padding: "16px 24px",
          background: isDark ? "#1e293b" : "#fff",
          borderBottom: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "20px", color: isDark ? "#f1f5f9" : "#1e293b" }}>
          Cart App
        </h1>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button
            style={{
              padding: "8px 14px",
              background: isDark ? "#334155" : "#f1f5f9",
              color: isDark ? "#f1f5f9" : "#1e293b",
              border: `1px solid ${isDark ? "#475569" : "#e2e8f0"}`,
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "14px",
            }}
            onClick={toggleTheme}
          >
            {isDark ? "Light☀️" : "Dark🌙"}
          </button>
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
      </div>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="*" element={<p>404 - Page not found</p>} />
        </Routes>
      </ErrorBoundary>

      <Suspense
        fallback={
          <div
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              width: "320px",
              height: "100vh",
              background: isDark ? "#1e293b" : "#fff",
              borderLeft: `1px solid ${isDark ? "#334155" : "#e2e8f0"}`,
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
