// src/components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import CartIcon from "./CartIcon";
import logoAstronaut from "../assets/logo-astronaut.jpeg";


export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="nav-left" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
        <div className="nav-logo">
          <img src={logoAstronaut} alt="Tees by Human" />
        </div>
        <div className="brand-text">
          <span className="brand-name">TEES BY HUMAN</span>
          <span className="brand-tagline">Streetwear from planet Earth</span>
        </div>
      </div>

      <nav className="nav-links">
        <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
          Home
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>
          Shop
        </NavLink>
        <a className="nav-link" href="#top-picks">
          Best Sellers
        </a>
        <span className="nav-link">About</span>
      </nav>

      <div className="nav-right">
        <input
          className="nav-search-input"
          type="text"
          placeholder="Search tees..."
          // you can wire this to filtering later
        />
        <CartIcon />
      </div>
    </header>
  );
}
