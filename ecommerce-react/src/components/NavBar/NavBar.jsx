import { useState } from "react";
import { Link } from "react-router-dom";
import CartWidget from "../CartWidget/CartWidget";
import "./NavBar.css";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        UrbanStyle
      </Link>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menú"
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
        <Link to="/" onClick={closeMenu}>Inicio</Link>
        <Link to="/category/remeras" onClick={closeMenu}>Remeras</Link>
        <Link to="/category/pantalones" onClick={closeMenu}>Pantalones</Link>
        <Link to="/category/camperas" onClick={closeMenu}>Camperas</Link>
      </nav>

      <div className="cart-container" onClick={closeMenu}>
        <CartWidget />
      </div>
    </header>
  );
}

export default NavBar;