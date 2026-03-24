import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
          <a href="#top" className="navbar__logo">
            Adriana Allegra
          </a>

          <nav className="navbar__links">
            <a href="#services">Servicios</a>
            <a href="#profile">Perfil</a>
            <a href="#projects">Proyectos</a>
            <a href="#contact">Contacto</a>
          </nav>

          <a
            className="navbar__cta"
            href="https://wa.me/5491163063849"
            target="_blank"
            rel="noreferrer"
          >
            Trabajá conmigo
          </a>

          <button
            className={`navbar__burger ${open ? "is-active" : ""}`}
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={open}
            type="button"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div
        className={`navbarMobileOverlay ${open ? "is-open" : ""}`}
        onClick={closeMenu}
      ></div>

      <aside className={`navbarMobile ${open ? "is-open" : ""}`}>
        <div className="navbarMobile__top">
          <div className="navbarMobile__info">
            <strong>Adriana Allegra</strong>
            <span>Web · QA · Branding</span>
          </div>

          <button
            className="navbarMobile__close"
            onClick={closeMenu}
            aria-label="Cerrar menú"
            type="button"
          >
            ×
          </button>
        </div>

        <nav className="navbarMobile__nav">
          <a href="#services" onClick={closeMenu}>
            Servicios
          </a>
          <a href="#profile" onClick={closeMenu}>
            Perfil
          </a>
          <a href="#projects" onClick={closeMenu}>
            Proyectos
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contacto
          </a>
        </nav>

        <div className="navbarMobile__footer">
          <a
            className="navbarMobile__cta"
            href="https://wa.me/5491163063849"
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
          >
            Trabajá conmigo
          </a>
        </div>
      </aside>
    </>
  );
}

export default Navbar;