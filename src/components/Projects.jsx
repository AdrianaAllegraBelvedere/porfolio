import "./Projects.css";

import gifappImg from "../assets/images/gifsApp.PNG";
import galeriaImg from "../assets/images//galeria.PNG";
import pipesImg from "../assets/images/pipes.PNG";
import countryImg from "../assets/images/countryApp.PNG";

const projects = [
  {
    title: "GifApp",
    description:
      "Aplicación para buscar GIFs con historial de búsquedas y resultados en grilla.",
    stack: ["Angular", "API", "UI"],
    image: gifappImg,
    demo: "https://adrianaallegrabelvedere.github.io/gifapp/",
    repo: "https://github.com/AdrianaAllegraBelvedere/gifapp",
  },
  {
    title: "Galería",
    description:
      "Galería visual con buscador y disposición en grilla, pensada para mostrar imágenes de forma simple.",
    stack: ["Angular", "UI", "Responsive"],
    image: galeriaImg,
    demo: "https://adrianaallegrabelvedere.github.io/galeria/",
    repo: "https://github.com/AdrianaAllegraBelvedere/galeria",
  },
  {
    title: "PipesApp",
    description:
      "Proyecto de práctica con pipes de Angular y ejemplos de transformación de datos en interfaz.",
    stack: ["Angular", "Pipes", "Componentes"],
    image: pipesImg,
    demo: "https://adrianaallegrabelvedere.github.io/pipesApp/",
    repo: "https://github.com/AdrianaAllegraBelvedere/pipesApp",
  },
  {
    title: "CountryApp",
    description:
      "Aplicación para búsqueda de países, con consulta por capital y navegación de resultados.",
    stack: ["Angular", "API", "Búsqueda"],
    image: countryImg,
    demo: "https://adrianaallegrabelvedere.github.io/countryApp/countries/by-capital",
    repo: "https://github.com/AdrianaAllegraBelvedere/countryApp",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects__header">
          <p className="projects__eyebrow">Proyectos</p>
          <h2 className="projects__title">Algunos trabajos y prácticas</h2>
          <p className="projects__intro">
            Una selección de proyectos donde trabajé interfaz, estructura,
            componentes y consumo de datos, combinando desarrollo web y diseño visual.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <div className="projectCard__imageWrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="projectCard__image"
                />
              </div>

              <div className="projectCard__content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="projectCard__tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="projectCard__actions">
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Ver demo
                  </a>
                  <a href={project.repo} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;