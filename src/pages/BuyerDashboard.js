// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext"; // use AuthContext
// import { getUserOrders } from "../services/orderService";
// import OrderHistory from "./OrderHistory";
// const BuyerDashboard = () => {
//   const { user, logout } = useAuth(); // reactive user
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!user) {
//       // If user is logged out, redirect to login
//       navigate("/login");
//       return;
//     }
    

//     const fetchOrders = async () => {
//       try {
//         const data = await getUserOrders(); // fetch orders for logged-in user
//         setOrders(Array.isArray(data) ? data : []);
//       } catch (err) {
//         console.error("Error fetching orders:", err);
//         setOrders([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, [user, navigate]);

//   const handleLogout = () => {
//     logout();          // clears user from context & localStorage
//     navigate("/login"); 
//   };

//   if (!user) return <p>Loading user info...</p>;

//   return (
//     <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
//       <h1>Welcome, {user.firstName || user.name}</h1>
//       <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
//         Logout
//       </button>

//       <section style={{ marginBottom: "30px" }}>
//         <h2>My Information</h2>
//         <p><strong>Email:</strong> {user.email}</p>
//         <p><strong>Role:</strong> {user.role}</p>
//       </section>

//       <section>
//         <h2>Order History</h2>
//         {loading ? (
//           <p>Loading orders...</p>
//         ) : orders.length === 0 ? (
//           <p>No orders yet.</p>
//         ) : (
//           <table
//             border="1"
//             cellPadding="10"
//             cellSpacing="0"
//             style={{ width: "100%", borderCollapse: "collapse" }}
//           >
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Status</th>
//                 <th>Total</th>
//                 <th>Created At</th>
//                 <th>Items</th>
//               </tr>
//             </thead>
//             <tbody>
//               {orders.map((order) => (
//                 <tr key={order.id}>
//                   <td>{order.id}</td>
//                   <td>{order.orderStatus || "N/A"}</td>
//                   <td>₹{order.totalAmount || 0}</td>
//                   <td>{order.createdAt ? new Date(order.createdAt).toLocaleString() : "N/A"}</td>
//                   <td>
//                     {order.orderItems?.length > 0 ? (
//                       order.orderItems.map((item) => (
//                         <div key={item.id}>
//                           Product ID: {item.productId || "N/A"} | Qty: {item.quantity || 0} | Price: ₹{item.price || 0}
//                         </div>
//                       ))
//                     ) : (
//                       <div>No items</div>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </section>
//     </div>
//   );
// };

// export default BuyerDashboard;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUserOrders } from "../services/orderService";
import OrderHistory from "./OrderHistory"; // ✅ import

const BuyerDashboard = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const data = await getUserOrders();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return <p>Loading user info...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h1>Welcome, {user.firstName || user.name}</h1>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>Logout</button>

      <section style={{ marginBottom: "30px" }}>
        <h2>My Information</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </section>

      <section>
        <h2>Order History</h2>
        {loading ? <p>Loading orders...</p> : <OrderHistory orders={orders} />}
      </section>
    </div>
  );
};

export default BuyerDashboard;
