
import { createSelector } from "@reduxjs/toolkit";

export const selectCartItems = (state) => state.cart.items;

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
);

export const selectDiscount = createSelector(
  [selectCartSubtotal],
  (subtotal) => (subtotal >= 500 ? subtotal * 0.10 : 0)
);

export const selectTax = createSelector(
  [selectCartSubtotal, selectDiscount],
  (subtotal, discount) => (subtotal - discount) * 0.05
);

export const selectFinalPrice = createSelector(
  [selectCartSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) => subtotal - discount + tax
);

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);
