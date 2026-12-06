
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <h3>{product.title}</h3>

        <p className="product-price">
          ₹{(product.price * 85).toFixed(2)}
        </p>

        <p className="product-rating">
          ⭐ {product.rating?.rate ?? "N/A"}
        </p>

        <div className="product-actions">
          <Link to={`/product/${product.id}`}>View Details</Link>
          <button onClick={handleAddToCart}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
