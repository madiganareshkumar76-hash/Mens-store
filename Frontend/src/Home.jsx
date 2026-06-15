import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchProducts } from "./productSlice";

function Home() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <>
      <div className="hero">
        <h1>Fashion Store</h1>
        <p>Latest Trending Fashion Products</p>
      </div>

      <h2 style={{ textAlign: "center", margin: "30px 0 0", color: "#4f46e5" }}>
        Featured Products
      </h2>

      {loading && (
        <p style={{ textAlign: "center", padding: "60px", fontSize: "18px" }}>
          Loading products...
        </p>
      )}

      {error && (
        <p style={{ textAlign: "center", padding: "60px", color: "red" }}>
          Error: {error}
        </p>
      )}

      {!loading && !error && (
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
      )}
    </>
  );
}

export default Home;
