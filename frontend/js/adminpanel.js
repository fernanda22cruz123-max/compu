/* =========================================================
                          PRODUCTOS
========================================================= */
document.getElementById("formProductos").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = document.getElementById("formProductos");
  const formData = new FormData(form);

  const titles = [];
  const descs = [];
  const precios = [];

  let tieneAlMenosUnProducto = false;

  for (let i = 1; i <= 6; i++) {
    const t = document.getElementById(`prod${i}Title`).value.trim();
    const d = document.getElementById(`prod${i}Desc`).value.trim();
    const p = document.getElementById(`prod${i}Price`).value.trim();

    if (t !== "" || d !== "" || p !== "") tieneAlMenosUnProducto = true;

    titles.push(t);
    descs.push(d);
    precios.push(p);

    const file = document.getElementById(`prod${i}Image`).files[0];
    if (file) formData.append("imagen", file);
  }

  if (!tieneAlMenosUnProducto) {
    alert("Debes llenar al menos un producto.");
    return;
  }

  formData.append("title", titles.join("|"));
  formData.append("desc", descs.join("|"));
  formData.append("precio", precios.join("|"));

  const res = await fetch("http://localhost:3000/api/productos", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  alert(data.message);
  cargarVistaPrevia("products");
});



/* =========================================================
                      DESCUENTO 
========================================================= */
document.getElementById("formDescuento").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = document.getElementById("formDescuento");
  const formData = new FormData(form);

  const res = await fetch("http://localhost:3000/api/descuento", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  alert(data.message);

  cargarVistaPrevia("descuento");
});



/* =========================================================
                         NOVEDADES 
========================================================= */
document.getElementById("formNovedades").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = document.getElementById("formNovedades");
  const formData = new FormData(form);

  const titles = [];
  const descs = [];

  let tieneNovedad = false;

  for (let i = 1; i <= 4; i++) {
    const t = document.getElementById(`new${i}Title`).value.trim();
    const d = document.getElementById(`new${i}Desc`).value.trim();

    if (t !== "" || d !== "") tieneNovedad = true;

    titles.push(t);
    descs.push(d);

    const file = document.getElementById(`new${i}Image`).files[0];
    if (file) formData.append("imagen", file);
  }

  if (!tieneNovedad) {
    alert("Debes llenar al menos una novedad.");
    return;
  }

  formData.append("titulo", titles.join("|"));
  formData.append("descripcion", descs.join("|"));

  const res = await fetch("http://localhost:3000/api/novedades", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  alert(data.message);

  cargarVistaPrevia("novedades");
});



/* =========================================================
                  CARGAR VISTA PREVIA
========================================================= */
async function cargarVistaPrevia(seccion) {

  /* -------- PRODUCTOS -------- */
  if (seccion === "products") {
    const res = await fetch("http://localhost:3000/api/productos");
    const productos = await res.json();

    let html = "";
    productos.forEach(p => {
      html += `
        <div class="product">
          <img src="${p.imagen || 'img/placeholder.png'}"
               style="width:100px;height:100px;border-radius:8px;">
          <strong>${p.titulo}</strong>
          <p>${p.descripcion}</p>
          <p><strong>Precio:</strong> ${p.precio}</p>
        </div>
      `;
    });

    document.getElementById("previewProducts").innerHTML = html;
    return;
  }


  /* -------- DESCUENTO -------- */
  if (seccion === "descuento") {
    const res = await fetch("http://localhost:3000/api/descuento");
    const data = await res.json();

    document.getElementById("previewDiscount").innerHTML = `
      <img src="${data.imagen || ''}"style="width:200px;border-radius:8px;"><br>
      <h4>${data.titulo || ""}</h4>
      <button class="btn btn-outline">${data.boton_texto || ""}</button>
    `;
    return;
  }


  /* -------- NOVEDADES -------- */
  if (seccion === "novedades") {
    const res = await fetch("http://localhost:3000/api/novedades");
    const novedades = await res.json();

    let html = "";
    novedades.forEach(n => {
      html += `
        <div class="product">
          <img src="${n.imagen || 'img/placeholder.png'}"
               style="width:100px;height:100px;border-radius:8px;">
          <strong>${n.titulo}</strong>
          <p>${n.descripcion}</p>
        </div>
      `;
    });

    document.getElementById("previewNews").innerHTML = html;
    return;
  }
}



/* =========================================================
   CARGAR TODO AL INICIAR
========================================================= */
window.onload = () => {
  cargarVistaPrevia("products");
  cargarVistaPrevia("descuento");
  cargarVistaPrevia("novedades");
};



/* =========================================================
   CERRAR SESIÓN
========================================================= */
document.getElementById("logout").onclick = () => {
  localStorage.clear();
  sessionStorage.clear();
  window.location.href = "admin.html";
};



