(function () {
 
  const sentences = [
    "Bienvenido a COMPU PLAY",
    "Tu mejor opción en tecnología",
    "Reparación y soporte"
  ];
  const typingSpeed = 75;        // mensaje por carácter al escribir
  const deletingSpeed = 30;      // mensaje por carácter al borrar
  const pauseDuration = 1500;    // pausa entre escribir y borrar
  const loop = true;             // repetir el ciclo infinitamente
  const cursorBlinkDuration = 0.6; // velocidad del parpadeo del cursor (si usas GSAP)
  const hideAfterMs = 9000;      // oculta la pantalla de bienvenida después de X ms


  const typingEl = document.getElementById("typing");
  const cursorEl = document.getElementById("cursor");

 
  if (window.gsap) {
    gsap.set(cursorEl, { opacity: 1 });
    gsap.to(cursorEl, {
      opacity: 0,
      duration: cursorBlinkDuration,
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
    });
  } else {
    cursorEl.classList.add("blink-fallback");
  }

  
  function wait(ms) {
    return new Promise((res) => setTimeout(res, ms));
  }

  async function typeText(text) {
    for (let i = 0; i < text.length; i++) {
      typingEl.textContent += text[i];
      await wait(typingSpeed);
    }
  }

  async function deleteText() {
    while (typingEl.textContent.length > 0) {
      typingEl.textContent = typingEl.textContent.slice(0, -1);
      await wait(deletingSpeed);
    }
  }

  async function startTypingLoop() {
    let idx = 0;
    while (true) {
      const sentence = sentences[idx];
      await typeText(sentence);
      await wait(pauseDuration);
      await deleteText();
      await wait(300);
      idx = (idx + 1) % sentences.length;
      if (!loop && idx === 0) break;
    }
  }

 
  startTypingLoop().catch(console.error);


  if (typeof hideAfterMs === "number") {
    setTimeout(() => {
      const bienvenida = document.getElementById("bienvenida");
      if (bienvenida) {
        bienvenida.style.opacity = "0";
        setTimeout(() => {
          bienvenida.style.display = "none";
        }, 800);
      }
    }, hideAfterMs);
  }
})();


