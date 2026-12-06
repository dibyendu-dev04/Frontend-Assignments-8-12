
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setSearch, setCategory, setSort } from "../features/products/productSlice";
import { selectFilteredProducts } from "../features/products/productSelectors";
import ProductCard from "../components/ProductCard";

function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const { status, error, search, category, sort } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <section className="home-page">
      <div className="hero-section">
        <h1>Discover Your Next Favourite Product</h1>
        <p>Great products. Great prices. Easy shopping.</p>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />

        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewellery</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </select>

        <select
          value={sort}
          onChange={(e) => dispatch(setSort(e.target.value))}
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {status === "loading" && <p>Loading products...</p>}
      {status === "failed" && <p className="error">{error}</p>}

      {status === "success" && (
        <div className="product-grid">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      )}
    </section>
  );
}

export default Home;
