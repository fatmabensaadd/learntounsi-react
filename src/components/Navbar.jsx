import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLogIn } from "react-icons/fi";

const Navbar = ({ admin }) => {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    // Supprimer session / token si nécessaire
    localStorage.removeItem("admin"); 
    // Rediriger vers page connexion
    navigate("/connexion");  // <- ici c'est la route correcte
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <span className="navbar-title">Learn Tounsi - Interface Admin</span>
      </div>

      <div className="navbar-right">
        <button className="navbar-btn" onClick={() => navigate("/admin")}>
          Gestion de cours
        </button>

        <button className="navbar-btn" onClick={() => navigate("/users")}>
          Liste utilisateurs
        </button>

        <button
          className="navbar-btn login-btn"
          onClick={() => setShowProfile(!showProfile)}
        >
          <FiLogIn />
        </button>

        {showProfile && (
          <div
  className="profile-menu" 
   
>
  <p className="profile-name">{admin?.name || "Admin"}</p>
  <p className="profile-email">{admin?.email || "hendchahed@gmail.com"}</p>
  <button className="logout-btn" onClick={handleLogout}>
    Se déconnecter
  </button>
</div>

        )}
      </div>
    </header>
  );
};

export default Navbar;
