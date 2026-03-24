import "./ServicePage.css";
import ServiceContact from "../components/ServiceContact";
import BackButton from "../components/BackButton";

function WebService() {
  return (
    <section className="servicePage">
      <BackButton />
      <div className="container">
        <p className="servicePage__eyebrow">Servicio 01</p>
        <h1 className="servicePage__title">Páginas web</h1>

        <p className="servicePage__intro">
          Desarrollo páginas web adaptadas a cada proyecto, desde propuestas más
          simples hasta opciones más completas según lo que necesites.
        </p>

        <div className="servicePage__levels">
          <article className="servicePage__levelCard servicePage__levelCard--pink">
            <div className="servicePage__levelInner">
              <span className="servicePage__levelLabel">Opción 01</span>
              <h3>Start</h3>
              <p>
                Web simple, estética y funcional para mostrar tu proyecto, tu
                marca o tu trabajo de forma clara.
              </p>
            </div>
          </article>

          <article className="servicePage__levelCard servicePage__levelCard--cream">
            <div className="servicePage__levelInner">
              <span className="servicePage__levelLabel">Opción 02</span>
              <h3>Plus</h3>
              <p>
                Más secciones, mejor estructura y contacto directo para consultas o ventas.
              </p>
            </div>
          </article>

          <article className="servicePage__levelCard servicePage__levelCard--lilac">
            <div className="servicePage__levelInner">
              <span className="servicePage__levelLabel">Opción 03</span>
              <h3>Glow</h3>
              <p>
                Una web más completa, con funcionalidades adaptadas al tipo de
                proyecto y a lo que necesites mostrar.
              </p>
            </div>
          </article>
        </div>

        <p className="servicePage__note">
          Cada proyecto se adapta según lo que necesites.
        </p>

        <ServiceContact
          serviceName="Páginas web"
        />
      </div>
    </section>
  );
}

export default WebService;