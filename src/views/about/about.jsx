import React from 'react';
import './about.css';

const About = () => {
  return (
    <div className="about-container">
      

      {/* Contenu principal */}
      <main className="about-main">
        <h1 className="page-title fade-in">À propos de LearnTounsi</h1>
        <p className="page-subtitle fade-in delay-1">
          Découvrez notre plateforme éducative innovante dédiée à l'apprentissage du dialecte tunisien
        </p>

        {/* Section Notre Mission */}
        <section className="section fade-in">
          <h2 className="section-title">Notre Mission</h2>
          <div className="section-content">
            <p>
              LearnTounsi est une plateforme éducative multi-plateforme (web + mobile) payante, 
              accessible aux étudiants et au grand public. Notre objectif est de fournir un outil 
              pédagogique professionnel pour apprendre le dialecte tunisien de manière structurée 
              et efficace.
            </p>
            <p>
              Développée par des étudiants tunisiens, notre plateforme s'appuie sur des solutions 
              gratuites ou freemium avec une intégration du système de paiement local Paymee en 
              mode Sandbox pour faciliter le développement et les tests.
            </p>
          </div>
        </section>

        {/* Section Fonctionnalités */}
        <section className="section fade-in delay-1">
          <h2 className="section-title">Fonctionnalités Principales</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3 className="feature-title">Catalogue de Cours Complet</h3>
              <p className="feature-description">
                Parcourez notre catalogue avec des aperçus gratuits et accédez aux contenus 
                complets après paiement sécurisé via Paymee.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3 className="feature-title">Apprentissage Progressif</h3>
              <p className="feature-description">
                Suivez votre progression personnelle avec des cours structurés, des exercices 
                pratiques et des quiz d'évaluation.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Multi-plateforme</h3>
              <p className="feature-description">
                Accédez à vos cours depuis n'importe quel appareil - ordinateur, tablette ou 
                smartphone - avec une expérience optimisée.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3 className="feature-title">Certification</h3>
              <p className="feature-description">
                Obtenez un certificat à la fin de chaque module pour valider vos compétences 
                en dialecte tunisien.
              </p>
            </div>
          </div>
        </section>

        {/* Section Technologies */}
        <section className="section fade-in delay-2">
          <h2 className="section-title">Technologies Utilisées</h2>
          <div className="tech-grid">
            <TechItem icon="⚛️" name="React.js" description="Frontend Web" />
            <TechItem icon="📱" name="Flutter" description="Application Mobile" />
            <TechItem icon="🔥" name="Firebase" description="Backend & Base de données" />
            <TechItem icon="💳" name="Paymee Sandbox" description="Système de Paiement" />
          </div>
        </section>

        {/* Section Équipe */}
        <section className="section team-section fade-in delay-3">
          <h2 className="section-title">Notre Équipe</h2>
          <p className="section-content">
            LearnTounsi est développé par une équipe d'étudiants tunisiens passionnés par 
            l'éducation et les technologies modernes.
          </p>
          
          <div className="team-grid">
            <TeamMember avatar="👨‍💻" name="Ahmed Ben Salah" role="Développeur Full-Stack" />
            <TeamMember avatar="👩‍🏫" name="Fatma Karray" role="Spécialiste Pédagogique" />
            <TeamMember avatar="🎨" name="Mohamed Dridi" role="Designer UX/UI" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="about-footer">
        <div className="footer-content">
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">💼</a>
          </div>
          <p className="copyright">© 2023 LearnTounsi. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

// Composant pour les technologies
const TechItem = ({ icon, name, description }) => {
  return (
    <div className="tech-item">
      <div className="tech-icon">{icon}</div>
      <div className="tech-name">{name}</div>
      <div>{description}</div>
    </div>
  );
};

// Composant pour les membres de l'équipe
const TeamMember = ({ avatar, name, role }) => {
  return (
    <div className="team-member">
      <div className="member-avatar">{avatar}</div>
      <h3 className="member-name">{name}</h3>
      <p className="member-role">{role}</p>
    </div>
  );
};

export default About;