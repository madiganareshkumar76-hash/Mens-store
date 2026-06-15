import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchProducts, createProduct, editProduct, removeProduct } from "./productSlice";

const empty = { name: "", price: "", image: "" };

function AdminDashboard() {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const products  = useSelector((state) => state.products.products);

  const [form, setForm]           = useState(empty);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, price: Number(form.price) };
    if (editingId) {
      dispatch(editProduct({ id: editingId, ...data }));
      setEditingId(null);
    } else {
      dispatch(createProduct(data));
    }
    setForm(empty);
  };

  const handleEdit = (product) => {
    setForm({ name: product.name, price: product.price, image: product.image });
    setEditingId(product._id);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminAuth");
    sessionStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div className="admin-dash">
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <button className="admin-logout" onClick={handleLogout}>Logout</button>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Product" : "Add Product"}</h3>
        <input
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price (₹)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          required
        />
        {form.image && <img className="admin-preview" src={form.image} alt="preview" />}
        <div className="admin-form-btns">
          <button type="submit">{editingId ? "Update" : "Add"}</button>
          {editingId && (
            <button type="button" onClick={() => { setForm(empty); setEditingId(null); }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td><img className="admin-thumb" src={p.image} alt={p.name} /></td>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn-delete" onClick={() => dispatch(removeProduct(p._id))}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
