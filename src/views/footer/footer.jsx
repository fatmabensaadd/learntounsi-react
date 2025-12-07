import React, { useEffect, useRef, useState } from 'react';
import './footer.css';

const Footer = () => {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Overlay de transition */}
      <div className="transition-overlay"></div>
      
      {/* Footer avec animation */}
      <footer 
        ref={footerRef} 
        className={`educational-footer ${isVisible ? 'footer-reveal visible' : 'footer-reveal'}`}
      >
        <div className="footer-container">
          
          <div className="footer-main">
            <div className="footer-brand">
              <div className="logo-section">
                <div className="logo-icon">🎓</div>
                <h3>EduLearn Pro</h3>
              </div>
              <p>Plateforme d'apprentissage en ligne pour votre réussite éducative.</p>
              <div className="social-links">
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="LinkedIn">💼</a>
                <a href="#" aria-label="YouTube">📺</a>
              </div>
            </div>

            <div className="footer-links">
              <div className="link-group">
                <h4>Apprendre</h4>
                <a href="/cours">Cours</a>
                <a href="/categories">Catégories</a>
                <a href="/certifications">Certifications</a>
              </div>

              <div className="link-group">
                <h4>Ressources</h4>
                <a href="/blog">Blog</a>
                <a href="/tutoriels">Tutoriels</a>
                <a href="/support">Support</a>
              </div>

              <div className="link-group">
                <h4>Légal</h4>
                <a href="/confidentialite">Confidentialité</a>
                <a href="/conditions">Conditions</a>
                <a href="/mentions">Mentions</a>
              </div>
            </div>
          </div>

          <div className="newsletter-section">
            <div className="newsletter-content">
              <h4>Newsletter</h4>
              <div className="newsletter-form">
                <input type="email" placeholder="Votre email" />
                <button>S'abonner</button>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 EduLearn Pro. Tous droits réservés.</p>
            <div className="footer-badges">
              <span>🎓 Certifié</span>
              <span>🔐 Sécurisé</span>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
};

export default Footer;