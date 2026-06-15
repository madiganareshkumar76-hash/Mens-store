// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   cart: [],
// };

// const productSlice = createSlice({
//   name: "products",
//   initialState,
//   reducers: {
//     addToCart: (state, action) => {
//       state.cart.push(action.payload);
//     },
//   },
// });

// export const { addToCart } = productSlice.actions;
// export default productSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.cart.find(
        (p) => p.id === action.payload.id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.cart.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    incrementQty: (state, action) => {
      const item = state.cart.find(
        (p) => p.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decrementQty: (state, action) => {
      const item = state.cart.find(
        (p) => p.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
});

export const {
  addToCart,
  incrementQty,
  decrementQty,
} = productSlice.actions;

export default productSlice.reducer;