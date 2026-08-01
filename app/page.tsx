const services = [
  "Evaluacion inicial",
  "Limpieza dental",
  "Ortodoncia",
  "Estetica dental",
];

const hours = ["09:00", "11:30", "15:00", "17:30"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ee] text-[#18312f]">
      <section className="hero">
        <div className="hero__image" aria-hidden="true" />
        <div className="hero__overlay" />

        <header className="site-header" aria-label="Encabezado principal">
          <a className="brand" href="#inicio" aria-label="Sonrisa Imperial">
            <span className="brand__mark">SI</span>
            <span>Sonrisa Imperial</span>
          </a>
          <a className="header-cta" href="#agenda">
            Agendar
          </a>
        </header>

        <div className="hero__content" id="inicio">
          <div className="hero__copy">
            <p className="eyebrow">Clinica dental privada</p>
            <h1>Agenda tu cita dental con una experiencia clara y tranquila.</h1>
            <p className="hero__lead">
              En Sonrisa Imperial coordinamos tu primera evaluacion en minutos,
              con atencion profesional y horarios pensados para tu rutina.
            </p>
            <div className="hero__actions">
              <a className="primary-button" href="#agenda">
                Reservar una cita
              </a>
              <a className="secondary-button" href="tel:+56224567890">
                Llamar ahora
              </a>
            </div>
          </div>

          <form
            className="appointment-form"
            id="agenda"
            action="mailto:agenda@sonrisaimperial.cl"
            method="post"
            encType="text/plain"
          >
            <div>
              <p className="form-kicker">Solicitud de agenda</p>
              <h2>Cuéntanos cuándo quieres venir</h2>
            </div>

            <label>
              Nombre completo
              <input name="nombre" type="text" placeholder="Tu nombre" required />
            </label>

            <label>
              Telefono
              <input
                name="telefono"
                type="tel"
                placeholder="+56 9 1234 5678"
                required
              />
            </label>

            <div className="form-grid">
              <label>
                Servicio
                <select name="servicio" defaultValue="" required>
                  <option value="" disabled>
                    Seleccionar
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Horario
                <select name="horario" defaultValue="" required>
                  <option value="" disabled>
                    Preferido
                  </option>
                  {hours.map((hour) => (
                    <option key={hour} value={hour}>
                      {hour}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              Fecha preferida
              <input name="fecha" type="date" required />
            </label>

            <button className="submit-button" type="submit">
              Enviar solicitud
            </button>

            <p className="form-note">
              Te contactaremos para confirmar la disponibilidad exacta de la
              cita.
            </p>
          </form>
        </div>
      </section>

      <section className="trust-bar" aria-label="Informacion de confianza">
        <div>
          <strong>45 min</strong>
          <span>Evaluacion inicial</span>
        </div>
        <div>
          <strong>Las Condes</strong>
          <span>Atencion presencial</span>
        </div>
        <div>
          <strong>Lun a Sab</strong>
          <span>Horarios flexibles</span>
        </div>
      </section>
    </main>
  );
}
