import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import "./header.css";

import { logoutUser } from "../../services/firebase/firebaseAuth";
import { auth } from "../../services/firebase/firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import { FaShoppingCart } from "react-icons/fa";
import { useCartViewModel } from "../../viewmodels/useCartViewModel";


function Header() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCartViewModel();


  const handleLogout = async () => {
    await logoutUser();
    navigate("/connexion");
  };

  const isActiveLink = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <header className="header">
      <Link to="/" className="logo">
        LearnTounsi
      </Link>

      {/* MENU AMÉLIORÉ */}
      <nav className="nav-links">
        <Link to="/" className={isActiveLink("/")}>
          Accueil
        </Link>
        <Link to="/formations" className={isActiveLink("/formations")}>
          Formations
        </Link>
        <Link to="/about" className={isActiveLink("/about")}>
          À propos
        </Link>
        <Link to="/contact" className={isActiveLink("/contact")}>
          Contact
        </Link>
      </nav>

      {/* AUTH + LOGIC AMÉLIORÉE */}
      <div className="auth-buttons">
        {user ? (
          <>
            <span className="user-email">{user.prenom || user.email}</span>
            <button onClick={handleLogout} className="btn-auth logout">
              Déconnexion
            </button>
            {/* 🛒 PANIER */}
            <FaShoppingCart
              className="cart-icon-header"
              title="Mon panier"
              onClick={() => navigate("/panier")}
            />
            {cartCount > 0 && (
              <span className="cart-badge-header">{cartCount}</span>
            )}
            
          </>
        ) : (
          <>
            <Link to="/connexion" className="btn-auth">
              Connexion
            </Link>
            <Link to="/inscription" className="btn-auth signup">
              Inscription
            </Link>
          </>
        )}
        {user && (
         <FaUserCircle
         size={35}
         color="#fff"
         style={{ cursor: "pointer", marginLeft: "15px" }}
         onClick={() => navigate("/profil")}
         />
         )}

      </div>
    </header>
  );
}

export default Header;