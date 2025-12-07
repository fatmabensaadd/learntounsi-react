import { useAuthViewModel } from "../../viewmodels/authviewmodel";
import { useNavigate } from "react-router-dom";
import './auth.css';

function Connexion() {
const {
email,
setEmail,
password,
setPassword,
error,
connexion
} = useAuthViewModel();

const navigate = useNavigate();

const handleLogin = async () => {
  await connexion();

  // Si l'utilisateur connecté est l'admin spécifique
  if (email === "hendchahed@gmail.com") {
    navigate("/admin");
  } else {
    navigate("/");
  }
};

return ( <div className="auth-container"> <h2>Connexion</h2>

```
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <input
    type="password"
    placeholder="Mot de passe"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  {error && <p className="auth-error">{error}</p>}

  <button onClick={handleLogin}>Se connecter</button>

  <p>
    Pas encore de compte ? <a href="/inscription">S'inscrire</a>
  </p>
</div>


);
}

export default Connexion;
