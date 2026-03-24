import "./Profile.css";

function Profile() {
  return (
    <section className="profile" id="profile">
      <div className="container">

        {/* HEADER */}
        <div className="profile__header">
          <p className="profile__eyebrow">Perfil</p>
          <h2 className="profile__title">Experiencia y formación</h2>
          <p className="profile__intro">
            Experiencia en testing funcional y desarrollo web, combinando QA,
            frontend y diseño visual para construir productos claros y bien
            pensados.
          </p>
        </div>

        {/* GRID */}
        <div className="profile__grid">

          {/* EXPERIENCIA */}
          <article className="profileCard">
            <h3>Experiencia</h3>

            <div className="profileItem">
              <strong>Analista QA — SMS Sudamérica</strong>
              <span>Noviembre 2023 – Septiembre 2025</span>

              <ul>
                <li>Casos de prueba y testing funcional</li>
                <li>Pruebas de regresión y exploratorias</li>
                <li>Validación de APIs con Postman</li>
                <li>Consultas SQL para validación de datos</li>
                <li>Cross-browser y dispositivos</li>
              </ul>
            </div>
          </article>

          {/* CURSOS */}
          <article className="profileCard">
            <h3>Cursos y estudios</h3>

            <ul className="profileList">
              <li>Automatización con Selenium — Udemy</li>
              <li>Angular — Educación IT</li>
              <li>JavaScript — Educación IT</li>
              <li>QA Manual — Educación IT</li>
              <li>SQL — Educación IT</li>
              <li>Diseño gráfico — Escuela DaVinci</li>
            </ul>
          </article>

          {/* HERRAMIENTAS */}
          <article className="profileCard profileCard--tools">
            <h3>Herramientas</h3>

            <div className="profileTools">

              <div>
                <div className="profileTags">
                  <span>Postman</span>
                  <span>SQL</span>
                  <span>BrowserStack</span>
                  <span>Jira</span>
                  <span>TestFlight</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                  <span>TypeScript</span>
                  <span>Angular</span>
                  <span>React</span>
                  <span>Illustrator</span>
                  <span>Photoshop</span>
                  <span>InDesign</span>
                  <span>Figma</span>
                  <span>Procreate</span>
                </div>
              </div>


            </div>
          </article>

        </div>
      </div>
    </section>
  );
}

export default Profile;