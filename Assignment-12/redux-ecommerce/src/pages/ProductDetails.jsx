
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchProducts } from "../features/products/productSlice";
import { productSelectors } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    productSelectors.selectById(state, Number(id))
  );

  const status = useSelector((state) => state.products.status);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  if (status === "loading" || !product) {
    return <p className="page-message">Loading product details...</p>;
  }

  if (status === "failed") {
    return <p className="error">Unable to load product.</p>;
  }

  return (
    <section className="details-page">
      <img src={product.image} alt={product.title} />

      <div className="details-info">
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <h2>₹{(product.price * 85).toFixed(2)}</h2>
        <p>Category: {product.category}</p>
        <p>Rating: ⭐ {product.rating?.rate ?? "N/A"}</p>

        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>

        <Link to="/cart">Go to Cart</Link>
      </div>
    </section>
  );
}

export default ProductDetails;
