import "./ServiceContact.css";

const WHATSAPP_NUMBER = "5491163063849";

function ServiceContact({ serviceName }) {
  const message = encodeURIComponent(
    `Hola Adri, quiero consultarte más sobre ${serviceName}.`
  );

  return (
    <div className="serviceContact">
      <h3 className="serviceContact__title">¿Te interesa este servicio?</h3>

      <a
        className="serviceContact__btn serviceContact__btn--primary"
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
        target="_blank"
        rel="noreferrer"
      >
        Consultame por WhatsApp
      </a>
    </div>
  );
}

export default ServiceContact;