import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <Link to="/">Menu</Link>
      <Link to="/orders">Orders</Link>
    </nav>
  );
}
