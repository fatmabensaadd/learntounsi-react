import React from "react";
import './contact.css';
import { useForm, ValidationError } from '@formspree/react';
import Lottie from "lottie-react";
import contactAnimation from "../../animation/contact.json";

const Contact = () => {
  const [state, handleSubmit] = useForm("xqaljdev");
  
  if (state.succeeded) {
    return (
      <section className="contact-us">
        <div className="success-container">
          <h2 className="thanks-msg">🎉 Merci pour votre message !</h2>
          <p className="success-subtitle">
            Nous vous répondrons dans les plus brefs délais. 
            En attendant, découvrez nos nouvelles formations.
          </p>
          <button 
            className="back-to-quiz-btn"
            onClick={() => window.location.href = '/home'}
          >
            📚 Retour à l'accueil
          </button>
        </div>
      </section>
    );
  }
  
  return (
    <section className="contact-us">
      <h1 className="title">
        <span className="icon-envelope">📧</span> Contactez-nous
      </h1>
      <p className="subtitle">
        Une question, un projet ou simplement envie d'échanger ? 
        Notre équipe est à votre écoute pour vous accompagner.
      </p>
      
      <div className="contact-container">
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="email">Adresse Email</label>
            <input 
              autoComplete="off" 
              required 
              type="email" 
              name="email" 
              id="email" 
              placeholder="votre.email@exemple.com"
            />
            <ValidationError 
              prefix="Email" 
              field="email" 
              errors={state.errors}
              className="validation-error"
            />
          </div>

          <div className="form-group">  
            <label htmlFor="message">Votre message</label>
            <textarea 
              required 
              name="message" 
              id="message" 
              placeholder="Décrivez-nous votre projet ou votre question..."
              rows={6}
            ></textarea>
            <ValidationError 
              prefix="Message" 
              field="message" 
              errors={state.errors}
              className="validation-error"
            />
          </div>

          <button 
            type="submit" 
            className={`submit ${state.submitting ? 'loading' : ''}`}
            disabled={state.submitting}
          >
            {state.submitting ? 'Envoi en cours...' : '📨 Envoyer le message'}
          </button>
        </form>

        <div className="animation">
          <Lottie 
            className="contact-animation"
            animationData={contactAnimation}
            loop={true}
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;