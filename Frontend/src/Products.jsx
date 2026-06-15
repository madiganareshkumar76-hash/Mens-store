import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchProducts } from "./productSlice";

function Products() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p style={{ textAlign: "center", padding: "60px", fontSize: "18px" }}>Loading products...</p>;
  if (error)   return <p style={{ textAlign: "center", padding: "60px", color: "red" }}>Error: {error}</p>;

  return (
    <div className="grid">
      {products.map((item) => (
        <div className="card" key={item._id}>
          <img className="product-image" src={item.image} alt={item.name} />
          <h2>{item.name}</h2>
          <h3>₹{item.price}</h3>
          <button onClick={() => dispatch(addToCart(item))}>Add To Cart</button>
        </div>
      ))}
    </div>
  );
}

export default Products;
