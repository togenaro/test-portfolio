import React, { useState } from 'react';
import { ExternalLink, Smartphone, ShoppingCart, BarChart3, Layers } from 'lucide-react';
import { GithubIcon as Github } from './Icons';
import AnimatedSectionTitle from './AnimatedSectionTitle';

export default function Projects() {
  const [filter, setFilter] = useState('Todos');

  const projectsData = [
    {
      title: "Arreglos Ya",
      type: "Mobile",
      category: "Mobile",
      date: "Proyecto Personal",
      desc: "Aplicación móvil multiusuario (cliente / proveedor) diseñada para la gestión integral de solicitudes de servicios técnicos, reparaciones y arreglos a domicilio.",
      tags: ["React Native", ".NET Core", "EF Core", "SQL Server", "RESTful API"],
      icon: <Smartphone size={32} />,
      github: "https://github.com/togenaro",
      demo: "#"
    },
    {
      title: "Plataforma E-commerce",
      type: "Web / Fullstack",
      category: "Web",
      date: "Desarrollo de Software, UTN",
      desc: "Plataforma web de comercio electrónico completa con gestión de carrito, procesamiento y seguimiento de órdenes, validación de stock en tiempo real y panel de administración.",
      tags: ["React", ".NET Core", "EF Core", "SQL Server", "CSS3"],
      icon: <ShoppingCart size={32} />,
      github: "https://github.com/togenaro",
      demo: "#"
    },
    {
      title: "Evaluación de Proyecto de Inversión",
      type: "Gestión / Análisis",
      category: "Gestión",
      date: "Economía, UTN",
      desc: "Análisis técnico y financiero de viabilidad económica para el lanzamiento de un emprendimiento gastronómico. Incluye estudio de oferta/demanda y proyección de flujo de fondos.",
      tags: ["Análisis de Mercado", "Flujo de Fondos", "Rentabilidad (VAN/TIR)"],
      icon: <BarChart3 size={32} />,
      github: null,
      demo: "#"
    }
  ];

  const categories = ['Todos', 'Web', 'Mobile', 'Gestión'];

  const filteredProjects = filter === 'Todos' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="proyectos" className="section bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)', transition: 'background-color var(--transition-speed)' }}>
      <div className="container">
        <AnimatedSectionTitle 
          subtitle="Mis Trabajos"
          line1="PROYECTOS"
          line2="SELECCIONADOS"
        />

        {/* Filter Buttons */}
        <div className="projects-filter">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className="project-card-image">
                <div className="project-card-fallback-icon" style={{ color: 'var(--accent-yellow)' }}>
                  {project.icon}
                </div>
              </div>
              <div className="project-card-content">
                <span className="timeline-date" style={{ alignSelf: 'flex-start', margin: 0, fontSize: '0.75rem' }}>
                  {project.date}
                </span>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>
                
                <div className="project-card-tags">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="project-card-tag">{tag}</span>
                  ))}
                </div>

                <div className="project-card-actions">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <Github size={16} /> Código
                    </a>
                  )}
                  <a href={project.demo} className="project-link">
                    <ExternalLink size={16} /> Detalles
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
