import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="nav">
      <h2>🏋️ FitZone</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;