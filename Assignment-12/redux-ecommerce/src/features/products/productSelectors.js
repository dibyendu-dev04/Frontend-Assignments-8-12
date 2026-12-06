
import { createSelector } from "@reduxjs/toolkit";
import { productSelectors } from "./productSlice";

export const selectAllProducts = productSelectors.selectAll;
export const selectProductById = productSelectors.selectById;

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.search,
    (state) => state.products.category,
    (state) => state.products.sort
  ],
  (products, search, category, sort) => {
    let filtered = [...products];

    if (search) {
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      filtered = filtered.filter(
        (product) => product.category === category
      );
    }

    if (sort === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }
);
