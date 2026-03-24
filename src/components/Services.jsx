import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">

          <h2 className="services__title">Servicios</h2>
          <p className="services__intro">
            Trabajo con propuestas pensadas para marcas, emprendimientos y
            proyectos que necesitan una presencia visual más clara y cuidada.
          </p>
        </div>

        <div className="services__grid">
          <Link to="/servicios/web" className="serviceCard">
            <div className="serviceCard__top serviceCard__top--pink">
              <span className="serviceCard__number">01</span>
              <h3 className="serviceCard__title">Páginas web</h3>
              <p className="serviceCard__text">
                Diseño y desarrollo de sitios personalizados para mostrar,
                comunicar y dar presencia online a tu proyecto.
              </p>

              <div className="serviceCard__tags">
                <span>Start</span>
                <span>Plus</span>
                <span>Glow</span>
              </div>
            </div>

            <div className="serviceCard__bottom">
              <span className="serviceCard__cta">Explorar</span>
              <span className="serviceCard__arrow" aria-hidden="true">
                →
              </span>
            </div>
          </Link>

          <Link to="/servicios/branding" className="serviceCard">
            <div className="serviceCard__top serviceCard__top--cream">
              <span className="serviceCard__number">02</span>
              <h3 className="serviceCard__title">Branding</h3>
              <p className="serviceCard__text">
                Identidad visual para marcas y proyectos que necesitan verse más
                sólidos, coherentes y reconocibles.
              </p>

              <div className="serviceCard__tags">
                <span>Logo</span>
                <span>Paleta</span>
                <span>Sistema visual</span>
              </div>
            </div>

            <div className="serviceCard__bottom">
              <span className="serviceCard__cta">Explorar</span>
              <span className="serviceCard__arrow" aria-hidden="true">
                →
              </span>
            </div>
          </Link>

          <Link to="/servicios/full" className="serviceCard">
            <div className="serviceCard__top serviceCard__top--lilac">
              <span className="serviceCard__number">03</span>
              <h3 className="serviceCard__title">Web + branding</h3>
              <p className="serviceCard__text">
                Una propuesta más completa para trabajar la identidad de tu
                marca y llevarla a una web alineada visualmente.
              </p>

              <div className="serviceCard__tags">
                <span>Diseño de Marca</span>
                <span>Web Profesional</span>
              </div>
            </div>

            <div className="serviceCard__bottom">
              <span className="serviceCard__cta">Explorar</span>
              <span className="serviceCard__arrow" aria-hidden="true">
                →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;