
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../features/cart/cartSlice";

import {
  selectCartItems,
  selectCartSubtotal,
  selectDiscount,
  selectTax,
  selectFinalPrice
} from "../features/cart/cartSelectors";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const discount = useSelector(selectDiscount);
  const tax = useSelector(selectTax);
  const finalPrice = useSelector(selectFinalPrice);

  const rupees = (amount) => `₹${(amount * 85).toFixed(2)}`;

  if (items.length === 0) {
    return (
      <section className="empty-cart">
        <h2>Your Cart is Empty</h2>
        <Link to="/">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div>
                <h3>{item.title}</h3>
                <p>{rupees(item.price)}</p>

                <div className="quantity-controls">
                  <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => dispatch(increaseQuantity(item.id))}>
                    +
                  </button>
                </div>

                <button
                  className="remove-button"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Price Summary</h2>
          <p>Subtotal: {rupees(subtotal)}</p>
          <p>Discount: -{rupees(discount)}</p>
          <p>Tax: {rupees(tax)}</p>
          <h3>Total: {rupees(finalPrice)}</h3>
          <Link to="/checkout" className="checkout-link">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
