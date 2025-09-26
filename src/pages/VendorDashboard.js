import React, { useEffect, useState } from "react";
import api from "../api/api"; // Axios instance
import ProductForm from "../components/product/ProductForm";
import { useNavigate } from "react-router-dom";
import "./VendorDashboard.css";

const VendorDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  // Role check
  useEffect(() => {
    if (!currentUser.id || currentUser.role !== "VENDOR") {
      alert("Access denied! Only vendors can access this page.");
      navigate("/login");
    }
  }, [currentUser, navigate]);

  const vendorId = currentUser.id;

  const getImageUrl = (image) => {
    if (!image) return "/placeholder.png";
    if (image.startsWith("http")) return image;
    return `http://localhost:3130/${image.replace(/^\/+/, "")}`;
  };

  // Fetch vendor products
  const fetchProducts = async () => {
    if (!vendorId) return;
    try {
      setLoading(true);
      const res = await api.get(`/product/vendor/${vendorId}`);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [vendorId]);

  const handleEdit = (product) => setEditingProduct(product);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/product/${id}`);
      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Failed to delete product:", err);
      alert("Delete failed!");
    }
  };

  const handleFormSuccess = () => {
    setEditingProduct(null);
    fetchProducts();
  };

  return (
    <div className="vendor-dashboard">
      <h2>My Products</h2>
      <ProductForm editProduct={editingProduct} onSuccess={handleFormSuccess} />
      {loading ? <p>Loading products...</p> :
        products.length === 0 ? <p>No products found. Add some!</p> :
          <div className="product-grid">
            {products.map((p) => (
              <div key={p.id} className="product-card">
                <img
                  src={getImageUrl(p.image)}
                  alt={p.productName}
                  style={{ width: "200px", height: "150px", objectFit: "cover" }}
                />
                <h3>{p.productName}</h3>
                <p>{p.description}</p>
                <p>{p.cost} Rs ({p.stockQuantity} {p.unit})</p>
                <div className="product-buttons">
                  <button onClick={() => handleEdit(p)}>Edit</button>
                  <button onClick={() => handleDelete(p.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
      }
    </div>
  );
};

export default VendorDashboard;
