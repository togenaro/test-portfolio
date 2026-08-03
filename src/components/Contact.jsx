import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons';
import AnimatedSectionTitle from './AnimatedSectionTitle';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState(null); // 'success', 'error', or null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    
    // Simulate sending
    setStatus('success');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    
    setTimeout(() => {
      setStatus(null);
    }, 5000);
  };

  return (
    <section id="contacto" className="section">
      <div className="container">
        <AnimatedSectionTitle 
          subtitle="Hablemos"
          line1="CONTACTAR"
          line2="AHORA"
        />

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info-cards">
            <a href="https://wa.me/5493813326697" target="_blank" rel="noopener noreferrer" className="contact-info-card interactive">
              <div className="contact-info-icon-wrapper">
                <Phone size={20} />
              </div>
              <div>
                <div className="contact-info-title">Teléfono / WhatsApp</div>
                <div className="contact-info-val">+54 9 381 3326697</div>
              </div>
            </a>

            <a href="mailto:genarotoledon7@gmail.com" className="contact-info-card interactive">
              <div className="contact-info-icon-wrapper">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-info-title">Email</div>
                <div className="contact-info-val">genarotoledon7@gmail.com</div>
              </div>
            </a>

            <div className="contact-info-card">
              <div className="contact-info-icon-wrapper">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-info-title">Ubicación</div>
                <div className="contact-info-val">Tucumán, Argentina</div>
              </div>
            </div>

            <a href="https://linkedin.com/in/togenaro" target="_blank" rel="noopener noreferrer" className="contact-info-card interactive">
              <div className="contact-info-icon-wrapper">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="contact-info-title">LinkedIn</div>
                <div className="contact-info-val">linkedin.com/in/togenaro</div>
              </div>
            </a>

            <a href="https://github.com/togenaro" target="_blank" rel="noopener noreferrer" className="contact-info-card interactive">
              <div className="contact-info-icon-wrapper">
                <Github size={20} />
              </div>
              <div>
                <div className="contact-info-title">GitHub</div>
                <div className="contact-info-val">github.com/togenaro</div>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Nombre *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Tu nombre"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="correo@ejemplo.com"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Asunto</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Motivo del contacto"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Mensaje *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Escribe tu mensaje aquí..."
                  required
                ></textarea>
              </div>

              {status === 'success' && (
                <div className="form-status success">
                  ¡Mensaje enviado con éxito! Me pondré en contacto contigo pronto.
                </div>
              )}

              {status === 'error' && (
                <div className="form-status error">
                  Por favor, rellena todos los campos obligatorios (*).
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                Enviar Mensaje <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
