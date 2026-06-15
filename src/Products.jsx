import { useDispatch } from "react-redux";
import { addToCart } from "./productSlice";

function Products() {
  const dispatch = useDispatch();

  const products = [
    {
      id: 1,
      name: "T-Shirt",
      price: 499,
      // image:
      //   "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Jeans",
      price: 999,
      // image:
      //   "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=800&q=80",
    },
     {
      id: 3,
      name: "Jacket",
      price: 1499,
      // image:
      //   "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="grid">
      {products.map((item) => (
        <div className="card" key={item.id}>
          <img
            className="product-image"
            src={item.image}
            alt={item.name}
          />
          <h2>{item.name}</h2>
          <h3>₹{item.price}</h3>

          <button
            onClick={() =>
              dispatch(addToCart(item))
            }
          >
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;