import "./Hero.css";
import heroImage from "../assets/images/imagen-perfil.jpg";

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__layout">
        <div className="hero__content">
          <h1 className="hero__title">
            Desarrolladora
            <br />
            web y
            <span> QA</span>
          </h1>

          <p className="hero__text">
            Trabajo desarrollando y probando aplicaciones web, combinando frontend,
            testing y diseño visual. Además, me dedico al diseño gráfico y branding
            para marcas, creando identidades claras y coherentes.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              Ver proyectos
            </a>

            <a href="#contact" className="btn btn-secondary">
              Pedir propuesta
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__composition">
            <div className="heroCard--photo">
              <img src={heroImage} alt="Adriana Allegra" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;