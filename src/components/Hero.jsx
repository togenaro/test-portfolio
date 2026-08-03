import React, { useState, useEffect } from 'react';
import { FileText, ArrowRight, Database, Server, Layers, Code2, Network, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons';
import profileImg from '../assets/perfil_transparent.png';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  const solidPillars = [
    { label: "Bases de Datos & SQL", icon: <Database size={13} /> },
    { label: "Backend .NET & C#", icon: <Server size={13} /> },
    { label: "Diagramación & Documentación", icon: <Layers size={13} /> },
    { label: "Frontend & Web", icon: <Code2 size={13} /> },
    { label: "Redes", icon: <Network size={13} /> }
  ];

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < 800) {
            setScrollY(window.scrollY);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    if (e) e.preventDefault();
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const translateLeft = -scrollY * 0.55;
  const translateRight = scrollY * 0.55;

  return (
    <section id="inicio" className="section hero-section">
      <div className="container">
        <div className="hero-grid fade-in-up">
          <div className="hero-content">
            {/* Redes & Contacto (Option 2: Justo por encima del nombre) */}
            <div className="hero-social-tag-bar">
              <a href="https://linkedin.com/in/togenaro" target="_blank" rel="noopener noreferrer" className="hero-social-btn" aria-label="LinkedIn">
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/togenaro" target="_blank" rel="noopener noreferrer" className="hero-social-btn" aria-label="GitHub">
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a href="mailto:genarotoledon7@gmail.com" className="hero-social-btn" aria-label="Email">
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>

            <h1 className="hero-name-seyi">
              <span className="line-1" style={{ transform: `translateX(${translateLeft}px)` }}>
                TOLEDO
              </span>
              <span className="line-2" style={{ transform: `translateX(${translateRight}px)` }}>
                GENARO
              </span>
            </h1>

            <p className="hero-subtitle-credentials">
              <span>Técnico en Informática</span>
              <span className="subtitle-divider">/</span>
              <span>Estudiante Avanzado de Ingeniería en Sistemas de Información <span className="highlight">(UTN)</span></span>
            </p>

            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={(e) => scrollToSection(e, 'proyectos')}>
                Ver Proyectos <ArrowRight size={16} />
              </button>
              <a href="../resume.html" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Ver CV Completo <FileText size={16} />
              </a>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              <div className="hero-image-grid-bg"></div>
              <div className="corner-mark top-left"></div>
              <div className="corner-mark top-right"></div>
              <div className="corner-mark bottom-left"></div>
              <div className="corner-mark bottom-right"></div>
              <div className="hero-img-overlay"></div>
              <img src={profileImg} alt="Genaro Toledo" className="hero-img" />
            </div>

            {/* Píldoras de Formación bajo la foto de perfil */}
            <div className="hero-image-pills-wrapper">
              <span className="hero-pills-overline">// DISEÑO Y DESARROLLO DE SISTEMAS</span>
              <div className="hero-image-pills">
                {solidPillars.map((pillar, idx) => (
                  <span key={idx} className="hero-image-pill">
                    <span className="hero-image-pill-icon">{pillar.icon}</span>
                    <span>{pillar.label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="scroll-indicator" onClick={(e) => scrollToSection(e, 'sobre-mi')} aria-label="Deslizar hacia abajo">
        <span className="scroll-arrow"></span>
        <span className="scroll-arrow"></span>
      </button>
    </section>
  );
}

