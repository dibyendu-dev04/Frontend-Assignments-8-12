import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import productReducer from "../features/products/productSlice";
import orderReducer from "../features/orders/orderSlice";

import loggerMiddleware from "./middleware";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    products: productReducer,
    orders: orderReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      "cart",
      JSON.stringify(store.getState().cart)
    );

    localStorage.setItem(
      "auth",
      JSON.stringify(store.getState().auth)
    );
  } catch (error) {
    console.error("Unable to save application state", error);
  }
});