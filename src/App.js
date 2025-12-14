import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./services/firebase/firebaseConfig";

import Header from "./views/header/header";
import Footer from "./views/footer/footer";
import Connexion from "./views/auth/connexion";
import Inscription from "./views/auth/inscription";
import Home from "./views/accueil/accueil";
import Formations from "./views/formation/formation";
import CoursParMatiere from "./views/CourParMatiere";
import PageCours from "./views/PagesCours/PageCours.jsx";
import Suivant from "./views/PagesCours/Suivant";
import Terminer from "./views/PagesCours/Terminer";
import Quiz from "./views/PagesCours/quiz";
import About from "./views/about/about"; 
import Contact from "./views/contact/contact";
import Profil from "./views/profil/Profil";
import PaymentPage from "./views/PagesCours/PaymentPage";
import PaymentSuccess from "./views/PagesCours/paymensucc.jsx";
import WaitingPayment from "./views/PagesCours/waitingP.jsx";
import PaymentSuccM from "./views/PagesCours/paymentsuccm.jsx";
import PaymentSuccessPanier from "./views/panier/PaymentSuccessPanier";
import AdminInterface from "./views/AdminInterface.jsx";
import CoursList from "./views/CoursList.jsx";
import UserList from "./views/UserList.jsx";
import Panier from "./views/panier/Panier";


function App() {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <p style={{ padding: 20 }}>Chargement...</p>;
  }

  return (
    <Router>
      <Header />

      <Routes>

        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />

        {/* Pages publiques */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Auth */}
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />

        {/* Formations protégées */}
        <Route 
          path="/formations" 
          element={ user ? <Formations userId={user.uid} /> : <Navigate to="/connexion" replace /> }
        />

        {/* Liste des cours d'une matière */}
        <Route
          path="/cours/:matiere"
          element={
            user ? <CoursParMatiere userId={user.uid} /> : <Navigate to="/connexion" replace />
          }
        />

        {/* Page d'un cours */}
        <Route
          path="/cours/:matiere/:id"
          element={
            user ? (
              <PageCours userId={user.uid} />
            ) : (
              <Navigate to="/connexion" replace />
            )
          }
        />



        {/* Suivant (corrigé : matiere + cours) */}
        <Route path="/suivant/:cours" element={<Suivant />} />



        {/* Terminer */}
        <Route
          path="/cours/:matiere/:cours/terminer"
          element={
            user ? <Terminer userId={user.uid} /> : <Navigate to="/connexion" replace />
          }
        />

        {/* Quiz */}
        <Route
          path="/quiz/:matiere/:cours"
          element={
            user ? <Quiz userId={user.uid} /> : <Navigate to="/connexion" replace />
          }
        />

        <Route path="/profil" element={<Profil />} />

        {/* Paiement */}
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/waiting-payment" element={<WaitingPayment />} />
        <Route path="/paymentsuccm" element={<PaymentSuccM />} />
        <Route path="/panier" element={<Panier />} />
        <Route path="/payment-success-panier" element={<PaymentSuccessPanier />} />



        {/* admin */}

        <Route path="/admin" element={<AdminInterface />} />
        <Route path="/cours/:matiereTitre" element={<CoursList />} />
        <Route path="/users" element={<UserList />} />




      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
