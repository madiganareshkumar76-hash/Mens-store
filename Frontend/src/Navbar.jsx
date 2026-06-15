import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector(
    (state) => state.products.cart
  );

  return (
    <nav className="navbar">
      <h2>🛍 Fashion Store</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        <Link to="/cart">
          Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;