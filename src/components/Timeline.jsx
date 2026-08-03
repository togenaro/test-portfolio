import React from 'react';
import AnimatedSectionTitle from './AnimatedSectionTitle';

export default function Timeline() {
  const educationData = [
    {
      title: "Ingeniería en Sistemas de Información",
      subtitle: "Universidad Tecnológica Nacional",
      date: "Cursando 4° Año",
      desc: "Un ingeniero se encarga de resolver problemas prácticos y complejos, cualquiera sea el ámbito, mediante el desarrollo de tecnologías y la optimización de recursos."
    },
    {
      title: "Técnico en Informática Personal y Profesional",
      subtitle: "Escuela Técnica N°5",
      date: "Finalizado",
      desc: "Estudios orientados a la programación estructurada, soporte de sistemas, redes, y desarrollo de aplicaciones básicas."
    },
    {
      title: "Fundamentos de Programación",
      subtitle: "Argentina Programa (Ministerio de Desarrollo Productivo & CESSI)",
      date: "Finalizado",
      desc: "Curso intensivo de introducción a la lógica de programación, lenguajes web, algoritmos y buenas prácticas de desarrollo."
    }
  ];

  return (
    <section id="formacion" className="section">
      <div className="container">
        <AnimatedSectionTitle 
          subtitle="Mi Trayectoria"
          line1="FORMACIÓN"
          line2="ACADÉMICA"
        />

        <div className="timeline-container">
          {educationData.map((item, idx) => (
            <div key={idx} className="timeline-card">
              <div className="timeline-dot-marker"></div>
              <span className="timeline-date">{item.date}</span>
              <h3 className="timeline-card-title">{item.title}</h3>
              <div className="timeline-institution">{item.subtitle}</div>
              <p style={{ marginTop: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
