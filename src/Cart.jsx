import { useSelector } from "react-redux";
import { addToCart } from "./productSlice";

function Cart() {
  const cartItems = useSelector(
    (state) => state.products.cart
  );
  
  return (
    <div>
      <h1>Your Cart</h1>

      {cartItems.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
        </div>
      ))}
    </div>
  );
}

addToCart: (state, action) => {
    const status = state.find(item=>item.name === action.payload.name);
    if(status){
      state.quantity += 1;
    }else{
      state.push({...action.payload, quantity: 1});
    }
  }



export default Cart;