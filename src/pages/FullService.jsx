import "./ServicePage.css";
import ServiceContact from "../components/ServiceContact";
import BackButton from "../components/BackButton";

function FullService() {
  return (
    <section className="servicePage">
        <BackButton />
      <div className="container">
        <p className="servicePage__eyebrow">Servicio 03</p>
        <h1 className="servicePage__title">Web + branding</h1>

        <p className="servicePage__intro">
          Una propuesta integral para trabajar la identidad de tu marca y
          llevarla a una web alineada visualmente, con una base más sólida y
          coherente.
        </p>

        <h2 className="servicePage__sectionTitle">Qué incluye</h2>

        <ul className="servicePage__list">
          <li>Trabajo conjunto de identidad visual y diseño web.</li>
          <li>Mayor coherencia entre la marca y la presencia online.</li>
          <li>Proceso más completo para proyectos que quieren resolver ambas partes.</li>
          <li>Una propuesta pensada para que todo se vea conectado desde el inicio.</li>
        </ul>

        <ServiceContact
          serviceName="Web + branding"
        />
      </div>
    </section>
  );
}

export default FullService;