
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { addOrder } from "../features/orders/orderSlice";
import { clearCart } from "../features/cart/cartSlice";
import {
  selectCartItems,
  selectFinalPrice
} from "../features/cart/cartSelectors";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const total = useSelector(selectFinalPrice);
  const user = useSelector((state) => state.auth.user);

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!address.trim() || !phone.trim()) {
      alert("Please enter your address and phone number.");
      return;
    }

    if (items.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }

    const order = {
      id: Date.now(),
      user: user,
      items: [...items],
      total: total,
      address: address.trim(),
      phone: phone.trim(),
      date: new Date().toLocaleString()
    };

    dispatch(addOrder(order));
    dispatch(clearCart());

    alert("Your order has been placed successfully!");
    navigate("/orders");
  };

  if (items.length === 0) {
    return (
      <section className="page-message">
        <h2>Your cart is empty.</h2>
        <Link to="/">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <form className="checkout-form" onSubmit={handlePlaceOrder}>
        <h1>Checkout</h1>

        <p>Order Total: ₹{(total * 85).toFixed(2)}</p>

        <label>Delivery Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your complete address"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter your phone number"
          required
        />

        <button type="submit">Place Order</button>
      </form>
    </section>
  );
}

export default Checkout;
