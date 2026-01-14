document.addEventListener("DOMContentLoaded", () => {
    const aboutElements = document.querySelectorAll(".aboutdata, .aboutdescription, .aboutimg");
    const container = document.querySelector(".aboutcontainer");
    const aboutImg = document.querySelector(".aboutimg");

    // Pre-optimización para animaciones
    container.style.willChange = "transform";
    aboutElements.forEach(el => el.style.willChange = "transform, opacity");
    

    // 1️Aparición escalonada con zoom, rotación y sombra
    aboutElements.forEach((el, index) => {
        el.style.opacity = 0;
        el.style.transform = "translateY(50px) scale(0.8) rotateX(15deg)";
        el.style.filter = "blur(4px)";

        setTimeout(() => {
            el.style.transition = "all 0.9s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
            el.style.opacity = 1;
            el.style.transform = "translateY(0) scale(1) rotateX(0)";
            el.style.filter = "blur(0px)";
            el.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
        }, index * 250);
    });
 
    // 2️Movimiento 3D interactivo con parallax y brillo
    container.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 30;
        const y = (e.clientY / window.innerHeight - 0.5) * 30;

        container.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) scale(1.05)`;
        container.style.transition = "transform 0.1s ease-out";

        // Brillo dinámico
        container.style.boxShadow = `${-x}px ${y}px 40px rgba(0, 255, 200, 0.3)`;

        // Variables CSS para pseudo-elementos
        const offsetX = (e.clientX / window.innerWidth - 0.5) * 20;
        const offsetY = (e.clientY / window.innerHeight - 0.5) * 20;
        container.style.setProperty('--circle-before-x', `${offsetX}px`);
        container.style.setProperty('--circle-before-y', `${offsetY}px`);
        container.style.setProperty('--circle-after-x', `${-offsetX}px`);
        container.style.setProperty('--circle-after-y', `${-offsetY}px`);
    });

    // Rebote suave al salir
    container.addEventListener("mouseleave", () => {
        container.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
        container.style.transition = "transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
        container.style.boxShadow = "0 0 20px rgba(0,0,0,0.1)";

        container.style.setProperty('--circle-before-x', `0px`);
        container.style.setProperty('--circle-before-y', `0px`);
        container.style.setProperty('--circle-after-x', `0px`);
        container.style.setProperty('--circle-after-y', `0px`);
    });

    // 3️Imagen flotante con oscilación y rotación ligera
    if (aboutImg) {
        let angle = 0;
        function floatImage() {
            angle += 0.02;
            const y = Math.sin(angle) * 8;
            const r = Math.sin(angle / 2) * 3;
            aboutImg.style.transform = `translateY(${y}px) rotate(${r}deg)`;
            requestAnimationFrame(floatImage);
        }
        floatImage();
    }
});