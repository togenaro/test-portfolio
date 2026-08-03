import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Mail } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './components/Icons';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Contact from './components/Contact';

function App() {
  const [theme, setTheme] = useState('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll reading progress percentage
  useEffect(() => {
    let ticking = false;
    const handleProgress = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (totalHeight > 0) {
            const currentProgress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(currentProgress);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleProgress, { passive: true });
    return () => window.removeEventListener('scroll', handleProgress);
  }, []);

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Set default system theme or default to dark
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Track active section on scroll
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const handleScroll = () => {
      const scrollY = window.pageYOffset;
      
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal transitions observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.15,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target.id === 'inicio') {
          entry.target.classList.add('section-visible');
          return;
        }
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
        } else {
          entry.target.classList.remove('section-visible');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('.section');
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      sections.forEach((sec) => observer.unobserve(sec));
    };
  }, []);

  // Smooth scroll handler without modifying URL bar hash
  const scrollToSection = (e, sectionId) => {
    if (e) e.preventDefault();
    setMenuOpen(false);
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Inicio', id: 'inicio' },
    { name: 'Sobre Mí', id: 'sobre-mi' },
    { name: 'Habilidades', id: 'habilidades' },
    { name: 'Proyectos', id: 'proyectos' },
    { name: 'Formación', id: 'formacion' },
    { name: 'Contacto', id: 'contacto' },
  ];

  return (
    <>
      {/* Header/Navbar */}
      <nav className="navbar">
        <div className="container nav-container">
          <a
            href="/"
            className="logo"
            onClick={(e) => scrollToSection(e, 'inicio')}
          >
            <span>to</span>genaro
          </a>

          <div className="nav-right">
            {/* Desktop Menu */}
            <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label="Cambiar tema oscuro/claro"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="menu-toggle"
              aria-label="Abrir menú"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Reading Scroll Progress Line */}
        <div className="nav-scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </nav>

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} Genaro Toledo. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
