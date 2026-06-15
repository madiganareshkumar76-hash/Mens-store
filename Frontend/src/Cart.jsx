import { useDispatch, useSelector } from "react-redux";
import { incrementQty, decrementQty, removeFromCart } from "./productSlice";

function Cart() {
  const dispatch  = useDispatch();
  const cartItems = useSelector((state) => state.products.cart);
  const total     = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0)
    return (
      <div style={{ textAlign: "center", padding: "60px" }}>
        <h2>Your cart is empty</h2>
      </div>
    );

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "0 20px" }}>
      <h1 style={{ marginBottom: "24px" }}>Your Cart</h1>

      {cartItems.map((item) => (
        <div key={item._id} className="cart-item">
          <img src={item.image} alt={item.name} className="cart-thumb" />
          <div className="cart-info">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
          <div className="cart-qty">
            <button onClick={() => dispatch(decrementQty(item._id))}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(incrementQty(item._id))}>+</button>
          </div>
          <p className="cart-subtotal">₹{item.price * item.quantity}</p>
          <button className="cart-remove" onClick={() => dispatch(removeFromCart(item._id))}>✕</button>
        </div>
      ))}

      <div className="cart-total">
        <h3>Total: ₹{total}</h3>
      </div>
    </div>
  );
}

export default Cart;
