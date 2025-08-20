import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BuyerPage = () => {
  const [formData, setFormData] = useState({
    state: '',
    district: '',
    village: '',
    category: '',
  });

  const [shops, setShops] = useState([]);
  const navigate = useNavigate();

  const dummyShops = [
    {
      name: "Green Agro Shop",
      village: "Village A",
      district: "District A",
      state: "State A",
      category: "Crop Seeds",
    },
    {
      name: "Pesticide Center",
      village: "Village B",
      district: "District B",
      state: "State B",
      category: "Pesticides",
    },
  ];

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // filter dummy shops (you can skip filter for now)
    setShops(dummyShops.filter(shop => shop.category === formData.category));
  };

  const handleBuyNow = () => {
    const isLoggedIn = localStorage.getItem("userToken");
    if (!isLoggedIn) {
      navigate('/login');
    } else {
      navigate('/purchase');
    }
  };

  return (
    <div className="buyer-page">
      <h2>Find Nearby Agri Shops</h2>
      <form onSubmit={handleSubmit}>
        <input name="state" placeholder="State" onChange={handleChange} required />
        <input name="district" placeholder="District" onChange={handleChange} required />
        <input name="village" placeholder="Village" onChange={handleChange} required />

        <select name="category" onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="Crop Seeds">Crop Seeds</option>
          <option value="Pesticides">Pesticides</option>
          <option value="vegetables">vegetables</option>
          <option value="Fruit">Fruits</option>
          <option value="Cereals">Cerals</option>
          <option value="Pesticides">Pesticides</option>
        </select>

        <button type="submit">Show Shops</button>
      </form>

      {shops.length > 0 && (
        <div>
          <h3>Available Shops</h3>
          {shops.map((shop, idx) => (
            <div key={idx} className="shop-card">
              <p><strong>{shop.name}</strong></p>
              <p>{shop.village}, {shop.district}, {shop.state}</p>
              <p>Category: {shop.category}</p>
              <button onClick={handleBuyNow}>Buy Now</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuyerPage;
