import { useEffect, useState } from "react";
import { api } from "../api/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]); // ✅ must be array
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.get("/orders", {
        params: { status, page, limit: 5 }
      });
      setOrders(res.data); // ✅ backend returns array directly
    } catch (err) {
      console.error("Failed to fetch orders", err);
      setOrders([]); // safety fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [status, page]);

  const updateStatus = async (id, newStatus) => {
    // ✅ optimistic UI update
    setOrders(prev =>
      prev.map(o =>
        o._id === id ? { ...o, status: newStatus } : o
      )
    );

    await api.patch(`/orders/${id}/status`, { status: newStatus });
  };

  if (loading) return <p style={{ padding: 20 }}>Loading orders...</p>;

  return (
    <div className="page">
      <h2>Orders Dashboard</h2>

      <select onChange={e => setStatus(e.target.value)}>
        <option value="">All</option>
        <option>Pending</option>
        <option>Preparing</option>
        <option>Ready</option>
        <option>Delivered</option>
        <option>Cancelled</option>
      </select>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(order => (
        <div key={order._id} className="card">
          <p><b>{order.orderNumber}</b></p>

          <span className={`badge ${order.status}`}>
            {order.status}
          </span>

          <select
            value={order.status}
            onChange={e =>
              updateStatus(order._id, e.target.value)
            }
          >
            <option>Pending</option>
            <option>Preparing</option>
            <option>Ready</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>

          {/* Expanded View */}
          <details>
            <summary>View Order Items</summary>
            {order.items?.map((i, idx) => (
              <p key={idx}>
                {i.menuItem?.name || "Item"} × {i.quantity}
              </p>
            ))}
          </details>
        </div>
      ))}

      <div style={{ marginTop: 10 }}>
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
          Prev
        </button>
        <button onClick={() => setPage(p => p + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
