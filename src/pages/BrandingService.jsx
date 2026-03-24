import "./ServicePage.css";
import ServiceContact from "../components/ServiceContact";
import BackButton from "../components/BackButton";

function BrandingService() {
  return (
    <section className="servicePage">
        <BackButton />
      <div className="container">
        <p className="servicePage__eyebrow">Servicio 02</p>
        <h1 className="servicePage__title">Branding</h1>

        <p className="servicePage__intro">
          Desarrollo identidades visuales para marcas y proyectos que necesitan
          una imagen más clara, coherente y reconocible.
        </p>

        <h2 className="servicePage__sectionTitle">Qué incluye</h2>

        <ul className="servicePage__list">
          <li>Diseño de identidad visual base para tu marca o proyecto.</li>
          <li>Definición de paleta de color y tipografías principales.</li>
          <li>Lineamiento visual para mantener coherencia en piezas futuras.</li>
          <li>Construcción de una imagen más sólida y alineada con tu estilo.</li>
        </ul>

        <ServiceContact
          serviceName="Branding"
        />
      </div>
    </section>
  );
}

export default BrandingService;