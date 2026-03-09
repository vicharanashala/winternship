import React from "react";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/CartSidebar";

const App = () => {
  return (
    <div>
      <h1
        style={{
          padding: "24px",
          background: "#fff",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        Cart App
      </h1>
      <ProductList />
      <CartSidebar />
    </div>
  );
};

export default App;
