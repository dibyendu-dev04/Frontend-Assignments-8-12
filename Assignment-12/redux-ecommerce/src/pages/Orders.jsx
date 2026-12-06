
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Orders() {
  const orders = useSelector((state) => state.orders.orders);

  return (
    <section className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet</h2>
          <Link to="/">Start Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {[...orders].reverse().map((order) => (
            <article className="order-card" key={order.id}>
              <h2>Order #{order.id}</h2>
              <p>Date: {order.date}</p>
              <p>Customer: {order.user?.name || "Customer"}</p>
              <p>Delivery Address: {order.address}</p>
              <p>Phone: {order.phone}</p>

              <h3>Products</h3>

              {order.items.map((item) => (
                <div className="order-product" key={item.id}>
                  <span>{item.title}</span>
                  <span>Quantity: {item.quantity}</span>
                </div>
              ))}

              <h3>
                Total: ₹{(order.total * 85).toFixed(2)}
              </h3>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
