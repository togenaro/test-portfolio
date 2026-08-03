import React from 'react';
import { Award, BookOpen, Code2, Database } from 'lucide-react';
import AnimatedSectionTitle from './AnimatedSectionTitle';

export default function About() {
  return (
    <section id="sobre-mi" className="section bg-secondary" style={{ backgroundColor: 'var(--bg-secondary)', transition: 'background-color var(--transition-speed)' }}>
      <div className="container">
        <AnimatedSectionTitle 
          subtitle="Quién Soy"
          line1="SOBRE"
          line2="MÍ"
        />
        
        <div className="about-grid">
          <div className="about-details">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
              Apasionado por transformar requerimientos complejos en aplicaciones funcionales
            </h3>
            <p className="about-text">
{/*               Como estudiante de 4° año de <strong>Ingeniería en Sistemas de Información</strong> en la Universidad Tecnológica Nacional, 
              combino el rigor metodológico de la ingeniería con el desarrollo práctico de software.  */}

              Como estudiante de 4° año de <strong>Ingeniería en Sistemas de Información</strong> en la Universidad Tecnológica Nacional, y valiéndome de la <strong>Ingeniería del Software</strong>,  
              me encargo de <strong>crear sistemas</strong> para cualquier ámbito o propósito y, con él, su respectiva <strong>configuración de hardware</strong> (despliegue), las <strong>políticas y procedimientos</strong>, y la <strong>implementación integral del sistema</strong>. 
            </p>
            <p className="about-text">
              Si bien mi núcleo técnico se centra en el ecosistema <strong>.NET</strong> para el backend y <strong>React / Next.js</strong> para el frontend, cuento con la versatilidad y los fundamentos para <strong>adaptarme rápidamente a cualquier herramienta o tecnología</strong> que requiera el proyecto,
              aplicando una <strong>arquitectura de software</strong> específica, <strong>patrones y principios de diseño</strong>, y <strong>modelado de sistemas</strong> para crear soluciones estructuradas, 
              y mantenibles a lo largo del tiempo.
            </p>
            <p className="about-text">
              A su vez, cuento con sólidos conocimientos en la <strong>creación de bases de datos relacionales</strong> y <strong>consultas SQL</strong> para el diseño de modelos, cruce de información, auditoría de stock y generación de reportes operativos. Complemento esta capacidad con formación en <strong>infraestructura de redes</strong> y administración de servidores.
            </p>
          </div>
          
          <div className="about-process-container">
            <div className="about-process-header">
              <span className="about-process-overline">Enfoque Aplicado</span>
              <h4 className="about-process-title">Ingeniería de Software</h4>
            </div>
            
            <div className="about-process-flow">
              <div className="about-process-step">
                <div className="step-number">01</div>
                <div className="step-content">
                  <h5 className="step-title">Especificación</h5>
                  <p className="step-desc">Me encargo de relevar y definir formalmente los requerimientos, alcance y reglas de negocio del sistema.</p>
                </div>
              </div>
              
              <div className="about-process-step">
                <div className="step-number">02</div>
                <div className="step-content">
                  <h5 className="step-title">Desarrollo</h5>
                  <p className="step-desc">Diseño la arquitectura, modelos de datos (ER) y diagramas UML, y me encargo de la programación y codificación del software.</p>
                </div>
              </div>
              
              <div className="about-process-step">
                <div className="step-number">03</div>
                <div className="step-content">
                  <h5 className="step-title">Validación</h5>
                  <p className="step-desc">Valido la calidad y correcto funcionamiento del software mediante pruebas.</p>
                </div>
              </div>
              
              <div className="about-process-step">
                <div className="step-number">04</div>
                <div className="step-content">
                  <h5 className="step-title">Evolución</h5>
                  <p className="step-desc">Gestiono el mantenimiento y la adaptación del software para responder de forma ágil a los requerimientos cambiantes del cliente y del mercado.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
