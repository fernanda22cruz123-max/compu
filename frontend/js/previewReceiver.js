
// ===============================
//          PRODUCTOS 
// ===============================
async function cargarProductos() {
  try {
    const res = await fetch("http://localhost:3000/api/productos");
    if (!res.ok) throw new Error("No se pudieron obtener los productos");
    const productos = await res.json();

    const contenedor = document.querySelector(".productcontainer");
    if (!contenedor) return;

    contenedor.innerHTML = productos.map(p => `
      <div class="productcontent">
        <img src="${p.imagen || 'img/placeholder.png'}" 
             alt="${p.titulo}" 
             class="productimg" />

        <h3 class="producttitle">${p.titulo}</h3>
        <span class="productsubtitle">${p.descripcion || ""}</span>
        <span class="productprice">Desde $${p.precio}</span>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error en cargarProductos:", error);
  }
}



// ===============================
//            DESCUENTO
// ===============================
async function cargarDescuento() {
  try {
    const res = await fetch("http://localhost:3000/api/descuento");
    if (!res.ok) throw new Error("No se pudo obtener el descuento");
    const data = await res.json();

    const titleEl = document.querySelector(".discounttitle");
    const buttonEl = document.querySelector(".discountdata a");
    const imgEl = document.querySelector(".discountimg");

    if (titleEl) titleEl.textContent = data.titulo || "";
    if (buttonEl) buttonEl.textContent = data.boton_texto || "";
    if (imgEl && data.imagen) imgEl.src = data.imagen;

  } catch (error) {
    console.error("Error en cargarDescuento:", error);
  }
}



// ===============================
//          NOVEDADES 
// ===============================
async function cargarNovedades() {
  try {
    const res = await fetch("http://localhost:3000/api/novedades");
    if (!res.ok) throw new Error("No se pudieron obtener las novedades");
    const novedades = await res.json();

    const wrapper = document.querySelector(".swiper-wrapper");
    if (!wrapper) return;

    wrapper.innerHTML = novedades.map(n => `
      <div class="newcontent swiper-slide">
        <img src="${n.imagen || 'img/placeholder.png'}" 
             alt="${n.titulo}"
             class="newimg" />

        <h3 class="newtitle">${n.titulo}</h3>
        <span class="newsubtitle">${n.descripcion || ""}</span>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error en cargarNovedades:", error);
  }
}



// ===============================
//        EJECUTAR TODO
// ===============================
window.addEventListener("DOMContentLoaded", () => {
  cargarProductos();
  cargarDescuento();
  cargarNovedades();
});
