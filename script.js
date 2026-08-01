const appointmentForm = document.querySelector(".appointment-form");

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(appointmentForm);
  const subject = "Solicitud de cita - Sonrisa Imperial";
  const body = [
    "Hola Sonrisa Imperial, quiero solicitar una cita.",
    "",
    `Nombre: ${data.get("nombre")}`,
    `Telefono: ${data.get("telefono")}`,
    `Servicio: ${data.get("servicio")}`,
    `Horario preferido: ${data.get("horario")}`,
    `Fecha preferida: ${data.get("fecha")}`,
  ].join("\n");

  const mailto = new URL("mailto:agenda@sonrisaimperial.cl");
  mailto.searchParams.set("subject", subject);
  mailto.searchParams.set("body", body);

  window.location.href = mailto.href;
});
