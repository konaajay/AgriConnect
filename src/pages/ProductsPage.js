// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { getCurrentUser } from "../services/authService";
// import ProductImage from "../components/product/ProductImage";
// import { getAllProducts, searchProducts } from "../services/productService";
// import "./ProductsPage.css";

// const ProductsPage = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [quantities, setQuantities] = useState({});

//   const navigate = useNavigate();
//   const { addToCart } = useCart();

//   // Load all products on first render
//   useEffect(() => {
//     const fetchProducts = async () => {
//       setLoading(true);
//       try {
//         const res = await getAllProducts();
//         setProducts(res.data);

//         // Initialize quantity to 1 for each product
//         const initialQty = {};
//         res.data.forEach((p) => (initialQty[p.id] = 1));
//         setQuantities(initialQty);
//       } catch (err) {
//         console.error(err);
//         alert("Failed to load products");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // 🔎 Search products
//   const handleSearch = async (e) => {
//     e.preventDefault();
//     const term = searchTerm.trim();
//     if (!term) {
//       alert("Enter a search term");
//       return;
//     }
//     setLoading(true);
//     try {
//       const res = await searchProducts(term);
//       setProducts(res.data);

//       const initialQty = {};
//       res.data.forEach((p) => (initialQty[p.id] = 1));
//       setQuantities(initialQty);

//       if (res.data.length === 0) alert("No products found");
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch search results");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Quantity selector
//   const handleQuantityChange = (productId, action) => {
//     setQuantities((prev) => {
//       const current = prev[productId] || 1;
//       if (action === "increase") return { ...prev, [productId]: current + 1 };
//       if (action === "decrease" && current > 1)
//         return { ...prev, [productId]: current - 1 };
//       return prev;
//     });
//   };

//   // Add to cart
//   const handleAddToCart = (product) => {
//     const user = getCurrentUser();
//     if (!user?.id) {
//       alert("Please login to add to cart.");
//       navigate("/login");
//       return;
//     }
//     addToCart(product, quantities[product.id] || 1);
//     alert(`${product.productName} added to cart!`);
//   };

//   // Buy Now
//   const handleBuyNow = (product) => {
//     const user = getCurrentUser();
//     if (!user?.id) {
//       alert("Please login to buy products.");
//       navigate("/login");
//       return;
//     }
//     addToCart(product, quantities[product.id] || 1);
//     navigate("/cart");
//   };

//   if (loading) return <p>Loading products...</p>;

//   return (
//     <div className="products-page">
//       <h1>Available Products</h1>

//       {/* Search Bar */}
//       <form className="search-form" onSubmit={handleSearch}>
//         <input
//           type="text"
//           placeholder="Search by product name or district"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//         <button type="submit">Search</button>
//       </form>

//       {/* Products Grid */}
//       <div className="products-grid">
//         {products.length === 0 ? (
//           <p>No products available</p>
//         ) : (
//           products.map((product) => (
//             <div key={product.id} className="product-card">
//               <ProductImage
//                 src={product.image}
//                 alt={product.productName}
//                 style={{ width: "200px", height: "150px", objectFit: "cover" }}
//               />

//               <div className="product-info">
//                 <h3>{product.productName}</h3>
//                 <p className="category">{product.categoryName}</p>
//                 <p className="description">
//                   {product.description || "No description"}
//                 </p>
//                 <p className="vendor-location">
//                   {product.state && `${product.state}, `}
//                   {product.district && `${product.district}, `}
//                   {product.subLocation && product.subLocation}
//                 </p>
//                 <div className="price-quantity">
//                   <span>
//                     ₹{product.cost}/{product.unit}
//                   </span>
//                   <span>Available: {product.stockquantity}</span>
//                 </div>

//                 {/* Quantity selector */}
//                 <div className="quantity-selector">
//                   <button
//                     onClick={() => handleQuantityChange(product.id, "decrease")}
//                   >
//                     −
//                   </button>
//                   <span>{quantities[product.id]}</span>
//                   <button
//                     onClick={() => handleQuantityChange(product.id, "increase")}
//                   >
//                     +
//                   </button>
//                 </div>

//                 {/* Add to Cart / Buy Now */}
//                 <div className="product-actions">
//                   <button onClick={() => handleAddToCart(product)}>
//                     Add to Cart
//                   </button>
//                   <button onClick={() => handleBuyNow(product)}>Buy Now</button>
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductsPage;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getCurrentUser } from "../services/authService";
import ProductImage from "../components/product/ProductImage";
import { getAllProducts, searchProducts } from "../services/productService";
import { getImageUrl } from "../utils/imageUrl"; // ✅ import helper
import "./ProductsPage.css";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [quantities, setQuantities] = useState({});

  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Load all products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await getAllProducts();
        setProducts(res.data);

        const initialQty = {};
        res.data.forEach((p) => (initialQty[p.id] = 1));
        setQuantities(initialQty);
      } catch (err) {
        console.error(err);
        alert("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Search products
  const handleSearch = async (e) => {
    e.preventDefault();
    const term = searchTerm.trim();
    if (!term) {
      alert("Enter a search term");
      return;
    }
    setLoading(true);
    try {
      const res = await searchProducts(term);
      setProducts(res.data);

      const initialQty = {};
      res.data.forEach((p) => (initialQty[p.id] = 1));
      setQuantities(initialQty);

      if (res.data.length === 0) alert("No products found");
    } catch (err) {
      console.error(err);
      alert("Failed to fetch search results");
    } finally {
      setLoading(false);
    }
  };

  // Quantity selector
  const handleQuantityChange = (productId, action) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      if (action === "increase") return { ...prev, [productId]: current + 1 };
      if (action === "decrease" && current > 1)
        return { ...prev, [productId]: current - 1 };
      return prev;
    });
  };

  // Add to cart
  const handleAddToCart = (product) => {
    const user = getCurrentUser();
    if (!user?.id) {
      alert("Please login to add to cart.");
      navigate("/login");
      return;
    }
    addToCart(product, quantities[product.id] || 1);
    alert(`${product.productName} added to cart!`);
  };

  // Buy Now
  const handleBuyNow = (product) => {
    const user = getCurrentUser();
    if (!user?.id) {
      alert("Please login to buy products.");
      navigate("/login");
      return;
    }
    addToCart(product, quantities[product.id] || 1);
    navigate("/cart");
  };

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="products-page">
      <h1>Available Products</h1>

      {/* Search Bar */}
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by product name or district"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Products Grid */}
      <div className="products-grid">
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <ProductImage
                src={getImageUrl(product.image)} // ✅ use helper
                alt={product.productName}
                style={{ width: "200px", height: "150px", objectFit: "cover" }}
              />

              <div className="product-info">
                <h3>{product.productName}</h3>
                <p className="category">{product.categoryName}</p>
                <p className="description">{product.description || "No description"}</p>
                <p className="vendor-location">
                  {product.state && `${product.state}, `}
                  {product.district && `${product.district}, `}
                  {product.subLocation && product.subLocation}
                </p>
                <div className="price-quantity">
                  <span>₹{product.cost}/{product.unit}</span>
                  <span>Available: {product.stockquantity}</span>
                </div>

                {/* Quantity selector */}
                <div className="quantity-selector">
                  <button onClick={() => handleQuantityChange(product.id, "decrease")}>−</button>
                  <span>{quantities[product.id]}</span>
                  <button onClick={() => handleQuantityChange(product.id, "increase")}>+</button>
                </div>

                {/* Add to Cart / Buy Now */}
                <div className="product-actions">
                  <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
                  <button onClick={() => handleBuyNow(product)}>Buy Now</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
