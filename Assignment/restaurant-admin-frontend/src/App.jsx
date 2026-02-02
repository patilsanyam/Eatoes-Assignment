import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import MenuPage from "./pages/MenuPage";
import OrdersPage from "./pages/OrdersPage";

export default function App() {
  return (
    <BrowserRouter>
      {/* Top Navigation */}
      <Navbar />

      {/* Main Routes */}
      <Routes>
        <Route path="/" element={<Navigate to="/menu" />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/orders" element={<OrdersPage />} />

        {/* Fallback */}
        <Route path="*" element={<h2 style={{ padding: 20 }}>Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}
