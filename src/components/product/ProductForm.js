import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ProductForm.css";

const ProductForm = ({ editProduct, onSuccess }) => {
  const [productName, setProductName] = useState("");
  const [cost, setCost] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const vendorData = JSON.parse(localStorage.getItem("vendor") || "{}");
  const vendorId = vendorData.id || parseInt(localStorage.getItem("userId"));

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await axios.get("http://localhost:3130/api/categories");
        const formatted = res.data.map(c => ({
          id: c.id.toString(),
          name: c.categoryName || c.name,
        }));
        setCategories(formatted);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    loadCategories();
  }, []);

  // Populate form for editing
  useEffect(() => {
    if (editProduct) {
      setProductName(editProduct.productName || "");
      setCost(editProduct.cost || "");
      setStockQuantity(editProduct.stockquantity || ""); // match backend
      setUnit(editProduct.unit || "");
      setDescription(editProduct.description || "");
      setCategoryId((editProduct.categoryId || editProduct.category?.id || "").toString());

      if (editProduct.image) {
        const imageUrl = editProduct.image.startsWith("http")
          ? editProduct.image
          : `http://localhost:3130/${editProduct.image.replace(/^\/+/, "")}`;
        setImagePreview(imageUrl);
      } else {
        setImagePreview(null);
      }

      setImageFile(null);
    }
  }, [editProduct]);

  const handleImageChange = e => {
    const file = e.target.files[0];
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    if (!vendorId) { alert("Vendor not logged in!"); setLoading(false); return; }
    if (!categoryId) { alert("Select a category."); setLoading(false); return; }

    const productData = {
      productName,
      cost: parseFloat(cost),
      stockquantity: parseInt(stockQuantity), // match backend
      unit,
      description,
      categoryId: parseInt(categoryId),
      vendorId,
    };

    const formData = new FormData();
    formData.append("product", new Blob([JSON.stringify(productData)], { type: "application/json" }));
    if (imageFile) formData.append("file", imageFile);

    try {
      if (editProduct) {
        await axios.put(`http://localhost:3130/api/product/${editProduct.id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      } else {
        await axios.post("http://localhost:3130/api/product", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      }

      // Reset form
      setProductName(""); setCost(""); setStockQuantity(""); setUnit(""); 
      setDescription(""); setCategoryId(""); setImageFile(null); setImagePreview(null);

      if (onSuccess) onSuccess();

    } catch (err) {
      console.error("Failed to save product:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to save product!");
    } finally {
      setLoading(false);
    }
  };

  const unitOptions = ["kg", "grams", "pieces", "liters", "ml", "pack"];

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>{editProduct ? "Edit Product" : "Add New Product"}</h2>

      <input type="text" placeholder="Product Name" value={productName} onChange={e => setProductName(e.target.value)} required />
      <input type="number" placeholder="Cost (Rs)" value={cost} onChange={e => setCost(e.target.value)} required step="0.01" />
      <input type="number" placeholder="Stock Quantity" value={stockQuantity} onChange={e => setStockQuantity(e.target.value)} required min="0" />

      <select value={unit} onChange={e => setUnit(e.target.value)} required>
        <option value="">--Select Unit--</option>
        {unitOptions.map(u => <option key={u} value={u}>{u}</option>)}
      </select>

      <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required>
        <option value="">--Select Category--</option>
        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>

      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />

      <input type="file" accept="image/*" onChange={handleImageChange} />
      {imagePreview && <img src={imagePreview} alt="Preview" className="image-preview" />}

      <button type="submit" disabled={loading}>
        {loading ? "Processing..." : editProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
