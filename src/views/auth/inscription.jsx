import { useAuthViewModel } from "../../viewmodels/authviewmodel";
import './auth.css';

function Inscription() {
  const {
    nom, setNom,
    prenom, setPrenom,
    email, setEmail,
    password, setPassword,
    dateNaissance, setDateNaissance,
    inscription,
    error
  } = useAuthViewModel();

  return (
    <div className="auth-container">
      <h2>Créer un compte</h2>

      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <input
        type="text"
        placeholder="Prénom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="date"
        value={dateNaissance}
        onChange={(e) => setDateNaissance(e.target.value)}
      />
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="auth-error">{error}</p>}

      <button onClick={inscription}>Créer le compte</button>

      <p>
        Déjà un compte ? <a href="/connexion">Se connecter</a>
      </p>
    </div>
  );
}

export default Inscription;
