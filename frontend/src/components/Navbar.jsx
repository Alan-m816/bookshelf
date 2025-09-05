import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";
import { FaBook } from "react-icons/fa"; 

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
          <Link to="/" className="brand">
        <FaBook className="brand-icon" /> Bookshelf
          </Link>

      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <div>
        {token ? (
          <>
            <Link to="/addbook">Add Book</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
