async function cargarNovedades() {
    try {
        const res = await fetch("http://localhost:3000/api/novedades");
        const novedades = await res.json();

        const cont = document.getElementById("novedadesContainer");
        cont.innerHTML = "";

        novedades.forEach(n => {
            cont.innerHTML += `
                <div class="swiper-slide newcontent">
                    <img src="${n.imagen}" class="newimg">
                    <h3 class="newtitle">${n.titulo}</h3>
                    <span class="newsubtitle">${n.descripcion}</span>
                </div>
            `;
        });

        setTimeout(() => {
            inicializarSwiper();
            activarAnimaciones();
        }, 300);

    } catch (err) {
        console.error("ERROR cargando novedades:", err);
    }
}

function inicializarSwiper() {

    if (window.swiperNovedades) {
        window.swiperNovedades.destroy(true, true);
    }

    window.swiperNovedades = new Swiper(".new-swiper", {
        loop: true,
        slidesPerView: 3,
        spaceBetween: 30,
        pagination: false,

    });

    window.swiperNovedades.update();
}


function activarAnimaciones() {

    const newCards = document.querySelectorAll(".newcontent");

    // Aparición secuencial
    newCards.forEach((card, index) => {
        setTimeout(() => card.classList.add("visible"), index * 200);
    });

    // Parallax con el mouse
    document.addEventListener("mousemove", (e) => {
        newCards.forEach((card) => {
            const speed = 0.02;
            const x = (window.innerWidth / 2 - e.pageX) * speed;
            const y = (window.innerHeight / 2 - e.pageY) * speed;
            card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        });
    });

    // Reset al salir
    document.addEventListener("mouseleave", () => {
        newCards.forEach(card => {
            card.style.transform = "rotateY(0deg) rotateX(0deg)";
        });
    });

    // Efecto flotante
    newCards.forEach((card) => {
        let t = 0;
        setInterval(() => {
            const y = Math.sin(t) * 4;
            card.style.transform += ` translateY(${y}px)`;
            t += 0.04;
        }, 60);
    });

    // Luz al pasar el mouse
    newCards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.style.boxShadow = "0 0 25px rgba(54,120,255,0.6)";
        });
        card.addEventListener("mouseleave", () => {
            card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";
        });
    });
}


document.addEventListener("DOMContentLoaded", cargarNovedades);


