// src/App.test.js
import { render, screen } from "@testing-library/react";
import App from "./App";
import ProductCard from "./components/ProductCard";

describe("ProductCard Component", () => {
  const premiumProduct = {
    name: "Wireless Headphones",
    price: 1200,
    available: true,
    description: "Noise-cancelling over-ear headphones with 20h battery life",
  };

  const regularProduct = { ...premiumProduct, price: 500 };

  describe("Premium Product", () => {
    beforeEach(() => {
      render(<ProductCard productInfo={premiumProduct} />);
    });

    test("renders all product details correctly", () => {
      expect(screen.getByText(/Wireless Headphones/i)).toBeInTheDocument();
      expect(screen.getByText(/Price: ₹1200/i)).toBeInTheDocument();
      expect(screen.getByText(/In Stock/i)).toBeInTheDocument();
      expect(
        screen.getByText(/Noise-cancelling over-ear headphones with 20h battery life/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/Premium Product/i)).toBeInTheDocument();
    });

    test("renders availability correctly", () => {
      expect(screen.getByText(/In Stock/i)).toBeInTheDocument();
    });
  });

  test("renders correct category for regular product", () => {
    render(<ProductCard productInfo={regularProduct} />);
    expect(screen.getByText(/Regular Product/i)).toBeInTheDocument();
  });
});

describe("App Component", () => {
  beforeEach(() => {
    render(<App />);
  });

  test("renders App header correctly", () => {
    expect(screen.getByText(/Product Details/i)).toBeInTheDocument();
  });

  test("renders ProductCard inside App", () => {
    expect(screen.getByText(/Wireless Headphones/i)).toBeInTheDocument();
  });
});
