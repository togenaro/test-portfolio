import React from 'react';
import { Terminal, Cpu, Layout, Network, Layers } from 'lucide-react';
import { ReactIcon, NextjsIcon, UmlDomainIcon, NetworkingTcpIcon } from './Icons';
import AnimatedSectionTitle from './AnimatedSectionTitle';

import dotnetImg from '../assets/logos/.net logo.png';
import csharpImg from '../assets/logos/Csharp_Logo.png';
import sqlImg from '../assets/logos/sql server.png';
import gitImg from '../assets/logos/git_original_logo_icon_146509.png';
import githubImg from '../assets/logos/github.png';

export default function Skills() {
  const coreStack = [
    {
      name: ".NET / C#",
      logos: [
        { src: dotnetImg, alt: ".NET", className: "rounded-logo-img" },
        { src: csharpImg, alt: "C#", className: "csharp-logo-img" }
      ]
    },
    {
      name: "React / Next.js",
      icons: [
        <ReactIcon size={48} key="react" />,
        <NextjsIcon size={48} key="nextjs" />
      ]
    },
    {
      name: "SQL Server",
      logos: [
        { src: sqlImg, alt: "SQL Server" }
      ]
    },
    {
      name: "Git / GitHub",
      logos: [
        { src: gitImg, alt: "Git" },
        { src: githubImg, alt: "GitHub", className: "rounded-logo-img dark-contrast" }
      ]
    }
  ];

  const categories = [
    {
      title: "Frameworks & Herramientas",
      icon: <Layout size={24} />,
      skills: [
        "ASP.NET Core & EF Core",
        "RESTful APIs",
        "React & React Native",
        "HTML5 & CSS3",
        "SQL Server & MySQL",
        "Git / GitHub"
      ]
    },
    {
      title: "Lenguajes de Programación",
      icon: <Terminal size={24} />,
      skills: [
        "C# (.NET)",
        "Java",
        "JavaScript (ES6+)",
        "C++",
        "SQL / T-SQL"
      ]
    },
    {
      title: "Análisis & Diseño de Software",
      icon: <Cpu size={24} />,
      skills: [
        "Modelado UML completo",
        "Diseño arquitectónico",
        "Patrones de diseño",
        "Scrum & Dev Incremental",
        "Modelo relacional & ER"
      ]
    },
    {
      title: "Redes de Datos & Servicios",
      icon: <Network size={24} />,
      skills: [
        "Pila TCP/IP & Subnetting IPv4",
        "Servicios DHCP & Protocolos",
        "Windows Server & Active Directory (GPO)",
        "Switches & Access Points (WPA2/WPA3)",
        "Wireshark & PRTG (Monitoreo de Tráfico)"
      ]
    }
  ];

  return (
    <section id="habilidades" className="section">
      <div className="container">
        <AnimatedSectionTitle 
          subtitle="Lo que sé hacer"
          line1="HABILIDADES"
          line2="TÉCNICAS"
        />

        {/* Hilera del Stack Principal - Logos Oficiales del Usuario */}
        <div className="core-stack-wrapper">
          <span className="core-stack-overline">// STACK PRINCIPAL</span>
          <div className="core-stack-grid">
            {coreStack.map((tech, idx) => (
              <div key={idx} className="core-stack-item-flat">
                <div className="core-stack-icons-row">
                  {tech.logos && tech.logos.map((logo, lIdx) => (
                    <img key={lIdx} src={logo.src} alt={logo.alt} className={`core-tech-img ${logo.className || ''}`} />
                  ))}
                  {tech.icons && tech.icons.map((icon) => icon)}
                </div>
                <span className="core-stack-name-flat">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detalle en 4 Recuadros */}
        <div className="all-skills-wrapper">
          <span className="core-stack-overline" style={{ marginBottom: '14px', display: 'block' }}>// TODAS LAS HABILIDADES</span>
          <div className="skills-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className="skills-card">
              <div className="skills-card-header">
                <span className="skills-card-icon">{cat.icon}</span>
                <h3 className="skills-card-title">{cat.title}</h3>
              </div>
              <div className="skills-list">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-item">
                    <span className="skill-bullet"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}




