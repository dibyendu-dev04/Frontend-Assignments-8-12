
import { describe, it, expect, vi, afterEach } from "vitest";
import { configureStore } from "@reduxjs/toolkit";

// Cart imports
import cartReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "../features/cart/cartSlice";

// Cart selector imports
import {
  selectCartItems,
  selectCartSubtotal,
  selectDiscount,
  selectTax,
  selectFinalPrice,
  selectCartCount
} from "../features/cart/cartSelectors";

// Product imports
import productReducer, {
  fetchProducts
} from "../features/products/productSlice";

afterEach(() => {
  vi.unstubAllGlobals();
});

const product = {
  id: 1,
  title: "Test Product",
  price: 100,
  category: "electronics"
};

// ------------------------------
// CART REDUCER TESTS
// ------------------------------

describe("Cart Reducer Tests", () => {

  it("should add product to cart", () => {
    const state = cartReducer(
      undefined,
      addToCart(product)
    );

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it("should increase product quantity", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      increaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(2);
  });

  it("should decrease product quantity", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      addToCart(product)
    );

    state = cartReducer(
      state,
      decreaseQuantity(1)
    );

    expect(state.items[0].quantity).toBe(1);
  });

  it("should remove product from cart", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });

  it("should clear the cart", () => {
    let state = cartReducer(
      undefined,
      addToCart(product)
    );

    state = cartReducer(
      state,
      clearCart()
    );

    expect(state.items).toHaveLength(0);
  });

});

// ------------------------------
// CART SELECTOR TESTS
// ------------------------------

describe("Cart Selector Tests", () => {

  const state = {
    cart: {
      items: [
        {
          id: 1,
          title: "Product 1",
          price: 100,
          quantity: 2
        }
      ]
    }
  };

  it("should select cart items", () => {
    expect(selectCartItems(state)).toHaveLength(1);
  });

  it("should calculate cart subtotal", () => {
    expect(selectCartSubtotal(state)).toBe(200);
  });

  it("should calculate discount", () => {
    expect(selectDiscount(state)).toBe(0);
  });

  it("should calculate tax", () => {
    expect(selectTax(state)).toBe(10);
  });

  it("should calculate final price", () => {
    expect(selectFinalPrice(state)).toBe(210);
  });

  it("should calculate cart count", () => {
    expect(selectCartCount(state)).toBe(2);
  });

  it("should calculate 10% discount for subtotal above 500", () => {
    const largeState = {
      cart: {
        items: [
          {
            id: 2,
            title: "Product 2",
            price: 600,
            quantity: 1
          }
        ]
      }
    };

    expect(selectDiscount(largeState)).toBe(60);
  });

});

// ------------------------------
// PRODUCT ASYNC TESTS
// ------------------------------

describe("Product Async Tests", () => {

  it("should fetch products successfully", async () => {

    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 100,
        category: "electronics"
      }
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockProducts
      })
    );

    const store = configureStore({
      reducer: {
        products: productReducer
      }
    });

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.status).toBe("success");
    expect(state.ids).toContain(1);
    expect(state.entities[1].title).toBe("Test Product");

  });

  it("should handle API failure", async () => {

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => []
      })
    );

    const store = configureStore({
      reducer: {
        products: productReducer
      }
    });

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.status).toBe("failed");
    expect(state.error).toBe("Failed to fetch products");

  });

});
