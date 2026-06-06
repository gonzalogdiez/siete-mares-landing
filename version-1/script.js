const header = document.querySelector("[data-header]");
const form = document.querySelector("[data-lead-form]");
const whatsappNumber = "5492634485244";

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-solid", window.scrollY > 48);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const lines = [
      "Hola Siete Mares, quiero consultar por café para mi negocio.",
      "",
      `Nombre: ${data.get("name") || ""}`,
      `Negocio: ${data.get("business") || ""}`,
      `Zona: ${data.get("zone") || ""}`,
      `Consumo estimado: ${data.get("volume") || ""}`,
      `Consulta: ${data.get("message") || ""}`,
    ];

    const text = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener");
  });
}
