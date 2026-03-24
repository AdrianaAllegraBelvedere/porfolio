import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      setFormData((prev) => ({
        ...prev,
        [name]: value.replace(/\D/g, ""),
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/adriana.allegrabelvedere@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: "Nueva consulta desde tu portfolio",
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
          }),
        }
      );

      const result = await response.json();

      if (result.success === "true" || result.success === true) {
        setStatus({
          type: "success",
          message: "Tu mensaje fue enviado con éxito.",
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: "Hubo un problema al enviar el mensaje.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Hubo un problema al enviar el mensaje.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="container contact__layout">
        <div className="contact__info">
          <p className="contact__eyebrow">Contacto</p>
          <h2 className="contact__title">Contactame</h2>
          <p className="contact__intro">
            Si querés más información sobre mis servicios, podés enviarme un
            mensaje desde el formulario o escribirme por WhatsApp.
          </p>

          <a
            href="https://wa.me/5491163063849"
            target="_blank"
            rel="noreferrer"
            className="contact__whatsapp"
          >
            Consultame por WhatsApp
          </a>
        </div>

        <div className="contactCard">
          <form className="contactForm" onSubmit={handleSubmit} noValidate>
            <div className="contactForm__group">
              <label htmlFor="name">Nombre</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Tu nombre"
                required
                minLength={2}
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="contactForm__group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Tu mail"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="contactForm__group">
              <label htmlFor="phone">Teléfono</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Tu número"
                required
                inputMode="numeric"
                pattern="[0-9]{8,15}"
                title="Ingresá solo números, entre 8 y 15 dígitos."
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="contactForm__group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Contame qué necesitás"
                required
                minLength={10}
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button
              type="submit"
              className="contactForm__submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Enviar mensaje"}
            </button>

            {status.message && (
              <p
                className={`contactForm__status ${
                  status.type === "success"
                    ? "contactForm__status--success"
                    : "contactForm__status--error"
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;