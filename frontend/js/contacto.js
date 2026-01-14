document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const mensajeExito = document.getElementById("mensaje-exito");
  const mensajeError = document.getElementById("mensaje-error");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    // Verifica que todos los campos estén llenos
    
    if (!nombre || !correo || !mensaje) {
      mostrarMensaje("error");
      return;
    }

    const numeroWhatsApp = "4968513937";
    const textoWhatsApp = `
    
   Estimado/a,

Mi nombre es ${nombre} y me comunico para solicitar información sobre los productos y servicios de CompuPlay, específicamente sobre: "${mensaje}".

Quedo atento/a a su respuesta en el correo ${correo}, así como también por WhatsApp.

Muchas gracias por su atención.`;


    // Abrir WhatsApp
    window.open(
      `https://wa.me/52${numeroWhatsApp}?text=${encodeURIComponent(textoWhatsApp)}`,
      "_blank"
    );

    // Simular envío (opcional)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, correo, mensaje }),
      });

      const result = await response.json();

      if (result.message) {
        mostrarMensaje("exito");
        form.reset();
      } else {
        mostrarMensaje("error");
      }
    } catch (error) {
      console.error(error);
      mostrarMensaje("error");
    }

    // Ocultar formulario (opcional)
    form.style.display = "none";
  });


  // Función para mostrar mensaje de éxito o error
  function mostrarMensaje(tipo) {
    const divMostrar = tipo === "exito" ? mensajeExito : mensajeError;
    const divOcultar = tipo === "exito" ? mensajeError : mensajeExito;


    // Oculta el otro mensaje por si acaso
    divOcultar.style.display = "none";

    // Muestra el mensaje correspondiente
    divMostrar.style.display = "block";
    divMostrar.style.opacity = "1";

    // Lo oculta suavemente después de 3 segundos
    setTimeout(() => {
      divMostrar.style.opacity = "0";
      setTimeout(() => {
        divMostrar.style.display = "none";
      }, 2000);
    }, 60000);
  }
});
