import { render, screen, fireEvent } from "@testing-library/react";

import ProductCard from "./ProductCard";

const mockProduct = {
  id: 1,
  title: "Test Product",
  price: 10,
  image: "test.jpg",
  category: "test",
};

describe("ProdctCard", () => {
  it("renders product title and price", () => {
    render(
      <ProductCard
        product={mockProduct}
        cartItem={undefined}
        onAdd={vi.fn()}
      />,
    );
    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("$10")).toBeInTheDocument();
  });
  //   Add to Cart
  it("shows Add to Cart when item not in cart", () => {
    render(
      <ProductCard
        product={mockProduct}
        cartItem={undefined}
        onAdd={vi.fn()}
      />,
    );
    expect(screen.getByText("Add to Cart")).toBeInTheDocument();
  });
  //   In Cart
  it("shows qty when item is in cart", () => {
    const cartItem = { ...mockProduct, qty: 3 };
    render(
      <ProductCard product={mockProduct} cartItem={cartItem} onAdd={vi.fn()} />,
    );
    expect(screen.getByText("In Cart (3)")).toBeInTheDocument();
  });

  it("calls onAdd with product when button is clicked", () => {
    const onAdd = vi.fn();
    render(
      <ProductCard product={mockProduct} cartItem={undefined} onAdd={onAdd} />,
    );
    fireEvent.click(screen.getByText("Add to Cart"));
    expect(onAdd).toHaveBeenCalledWith(mockProduct);
  });
});
