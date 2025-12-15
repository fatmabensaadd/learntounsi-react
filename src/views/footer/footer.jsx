import "./footer.css";

export default function Footer() {
  return (
    <footer className="simple-footer">
      <div className="footer-content">

        <div className="footer-left">
          <h3 className="footer-title">LearnTounsi</h3>
          <p className="footer-text">
            Plateforme éducative pour apprendre facilement et à votre rythme.
          </p>
        </div>

        <div className="footer-links">
          <a href="/about">À propos</a>
          <a href="/contact">Contact</a>
          <a href="/conditions">Conditions</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} LearnTounsi — Tous droits réservés.</p>
      </div>
    </footer>
  );
}
