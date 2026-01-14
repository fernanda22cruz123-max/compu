// typeEffect.js
const text = "CompuPlay";
const titulo = document.querySelector(".titulo-compuplay");
let index = 0;
let isDeleting = false;

function typeEffect() {
  const speed = isDeleting ? 100 : 150; // velocidad escritura/borrado
  titulo.textContent = text.substring(0, index);

  if (!isDeleting && index < text.length) {
    index++;
    setTimeout(typeEffect, speed);
  } else if (isDeleting && index > 0) {
    index--;
    setTimeout(typeEffect, speed);
  } else {
    isDeleting = !isDeleting; // cambia entre escribir y borrar
    setTimeout(typeEffect, 1000); // pausa antes de invertir
  }
}

typeEffect(); // inicia el efecto
