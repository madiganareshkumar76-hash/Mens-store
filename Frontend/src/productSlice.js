import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./api";

const authHeader = () => ({
  headers: { Authorization: `Bearer ${sessionStorage.getItem("adminToken")}` },
});

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await api.get("/products");
  return res.data;
});

export const createProduct = createAsyncThunk("products/create", async (data) => {
  const res = await api.post("/products", data, authHeader());
  return res.data;
});

export const editProduct = createAsyncThunk("products/edit", async ({ id, ...data }) => {
  const res = await api.put(`/products/${id}`, data, authHeader());
  return res.data;
});

export const removeProduct = createAsyncThunk("products/remove", async (id) => {
  await api.delete(`/products/${id}`, authHeader());
  return id;
});

const initialState = {
  cart: [],
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.cart.find((p) => p._id?.toString() === action.payload._id?.toString());
      if (item) {
        item.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    incrementQty: (state, action) => {
      const item = state.cart.find((p) => p._id === action.payload || p._id?.toString() === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQty: (state, action) => {
      const idx = state.cart.findIndex((p) => p._id === action.payload || p._id?.toString() === action.payload);
      if (idx !== -1) {
        if (state.cart[idx].quantity > 1) {
          state.cart[idx].quantity -= 1;
        } else {
          state.cart.splice(idx, 1);
        }
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((p) => p._id !== action.payload && p._id?.toString() !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        const idx = state.products.findIndex((p) => p._id === action.payload._id);
        if (idx !== -1) state.products[idx] = action.payload;
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p._id !== action.payload);
      });
  },
});

export const { addToCart, incrementQty, decrementQty, removeFromCart } = productSlice.actions;
export default productSlice.reducer;
