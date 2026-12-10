// Lista de productos: edítala para cambiar nombres, precios o fotos.
// Los que tienen "destacado: true" aparecen también en la portada.
const FOTOS = "https://atmcwguttqivgiqvqxsq.supabase.co/storage/v1/object/public/catalogo/";
const WHATSAPP = "595976564360";

const productos = [
  { nombre: "Bandolera Chenson Pequeña – Negro", precio: "Gs. 120.000", foto: "1796221008286-Bolso_Chenson_negro_con_cadena_dorada.jpg", destacado: true, medidas: "19,5 x 5,5 x 14,5 cm", tamano: "pequeño" },
  { nombre: "Bandolera Chenson – Negro", precio: "Gs. 120.000", foto: "1796220428302-Gemini_Generated_Image_dckoejdckoejdcko.jpg", medidas: "18 x 8 x 16 cm", tamano: "pequeño" },
  { nombre: "Cartera Chenson Estampada - Negro", precio: "Gs. 170.000", foto: "1796217768454-Bolso_negro_Chenson_con_herrajes_dorados.jpg", medidas: "33 x 14 x 24 cm", tamano: "grande" },
  { nombre: "Mochila Chenson Urbana - Negro", precio: "Gs. 220.000", foto: "1796216803843-Gemini_Generated_Image_p57pwip57pwip57p.jpg", destacado: true, medidas: "27 x 11 x 34 cm", tamano: "mediano" },
  { nombre: "Bolso Chenson Negro con Bolsillo Frontal", precio: "Gs. 140.000", foto: "1796174293047-Bolso_tote_negro_con_logo_de_laurel.jpg", medidas: "38 x 14 x 32 cm", tamano: "grande" },
  { nombre: "Bolso Cartera Grande – Negro", precio: "Gs. 160.000", foto: "1796172442014-Gemini_Generated_Image_87o6up87o6up87o6__1_.jpg", medidas: "56 x 19 x 32 cm", tamano: "grande" },
  { nombre: "Mochila Chenson Impermeable Negra", precio: "Gs. 200.000", foto: "1796167246701-Gemini_Generated_Image_hv9yzhv9yzhv9yzh.jpg", destacado: true, medidas: "26 x 11 x 35 cm", tamano: "mediano" },
  { nombre: "Mochila Grande Chenson – Textura Trenzada", precio: "Gs. 220.000", foto: "1796166558830-Gemini_Generated_Image_7hq0fd7hq0fd7hq0.jpg", medidas: "29 x 15 x 40 cm", tamano: "grande" },
  { nombre: "Bandolera Chenson Estampado Geométrico", precio: "Gs. 120.000", foto: "1795972403313-Gemini_Generated_Image_z33x4fz33x4fz33x.jpg", medidas: "24,1 x 12 x 18 cm", tamano: "pequeño" },
  { nombre: "Cartera Bowling / De Hombro Chenson Estampado Geométrico", precio: "Gs. 150.000", foto: "1795972226583-Gemini_Generated_Image_3to1wv3to1wv3to1.jpg", medidas: "34,1 x 14 x 24 cm", tamano: "mediano grande" },
  { nombre: "Set de Cartera 3 en 1 Chenson Estampado Monograma Hexagonal Azul Marino", precio: "Gs. 200.000", foto: "1795971895133-Gemini_Generated_Image_6sz2bo6sz2bo6sz2.jpg", destacado: true, medidas: "47 x 14 x 33 cm", tamano: "grande" },
  { nombre: "Mochila Chenson Estampado Geométrico (Negro y gris)", precio: "Gs. 160.000", foto: "1795970464142-Gemini_Generated_Image_bvgj0vbvgj0vbvgj.jpg", medidas: "25 x 14 x 19 cm", tamano: "pequeño" },
  { nombre: "Mochila Chenson Estampado Geométrico Café", precio: "Gs. 160.000", foto: "1795970362900-Gemini_Generated_Image_3jouzm3jouzm3jou.jpg", destacado: true, medidas: "25 x 14 x 19 cm", tamano: "pequeño" },
  { nombre: "Cartera Tote Chenson Monograma Marrón", precio: "Gs. 160.000", foto: "1795970267503-Gemini_Generated_Image_y5ehaqy5ehaqy5eh.jpg", destacado: true, medidas: "41 x 15,5 x 28,5 cm", tamano: "grande" },
  { nombre: "Cartera Tote Chenson Monograma Blanco", precio: "Gs. 160.000", foto: "1795970119603-Gemini_Generated_Image_7747su7747su7747.jpg", medidas: "41 x 15,5 x 28,5 cm", tamano: "grande" },
  { nombre: "Bandolera Chenson Doble Bolsillo Frontal", precio: "Gs. 120.000", foto: "1795970012715-Gemini_Generated_Image_776ddn776ddn776d.jpg", medidas: "28 x 12 x 21 cm", tamano: "mediano" },
  { nombre: "Cartera Al Hombro / De Mano Chenson con Solapa y Nudo Dorado Crema", precio: "Gs. 145.000", foto: "1795961197532-Gemini_Generated_Image_2agrw22agrw22agr.jpg", medidas: "33 x 13,5 x 23 cm", tamano: "mediano grande" },
  { nombre: "Cartera Tote Chenson Monograma Negro", precio: "Gs. 160.000", foto: "1795960921307-Gemini_Generated_Image_lo42vwlo42vwlo42.jpg", medidas: "41 x 15,5 x 28,5 cm", tamano: "grande" },
  { nombre: "Cartera de Mano / Bandolera Chenson Monograma con Cadena", precio: "Gs. 170.000", foto: "1795960655362-Gemini_Generated_Image_kg24i2kg24i2kg24.jpg", medidas: "28 x 13 x 22,5 cm", tamano: "mediano" },
  { nombre: "Cartera de Mano / Al Hombro Chenson con Solapa y Nudo Dorado", precio: "Gs. 145.000", foto: "1795956150419-Gemini_Generated_Image_fyzygzfyzygzfyzy.jpg", medidas: "33 x 13,5 x 23 cm", tamano: "mediano grande" },
  { nombre: "Cartera Tote / De Hombro Chenson Monograma Topo / Visón", precio: "Gs. 180.000", foto: "1795955981853-Gemini_Generated_Image_ab9h02ab9h02ab9h.jpg", destacado: true, medidas: "36 x 14 x 26 cm", tamano: "grande" },
  { nombre: "Cartera Bowling / De Mano Chenson Estampado Geométrico Azul Marino", precio: "Gs. 150.000", foto: "1795897239365-Gemini_Generated_Image_n1hni6n1hni6n1hn.jpg", medidas: "34,1 x 14 x 24 cm", tamano: "mediano grande" },
  { nombre: "Cartera de Mano / Bandolera Chenson Azul Marino y Suela", precio: "Gs. 160.000", foto: "1795893102897-Gemini_Generated_Image_4ywjol4ywjol4ywj.jpg", medidas: "31 x 13 x 24 cm", tamano: "mediano" },
  { nombre: "Cartera de Hombro Chenson Matelassé - Negro", precio: "Gs. 160.000", foto: "1796218283514-Gemini_Generated_Image_3b38d3b38d3b38d3.jpg", medidas: "31 x 13,5 x 25 cm", tamano: "mediano" },
  { nombre: "Cartera de Mano / Bandolera Chenson (x100)", precio: "Gs. 160.000", foto: "1795891704243-Gemini_Generated_Image_uxx4lhuxx4lhuxx4.jpg", medidas: "30,5 x 14 x 22 cm", tamano: "mediano" },
  { nombre: "Cartera Hobo / De Hombro Chenson Textura Entrelazada Marrón", precio: "Gs. 170.000", foto: "1795890797510-Gemini_Generated_Image_eate47eate47eate.jpg", destacado: true, medidas: "33 x 14 x 30 cm", tamano: "grande" },
  { nombre: "Cartera Hobo / De Hombro Chenson Textura Entrelazada Negra", precio: "Gs. 170.000", foto: "1795890041748-WhatsApp_Image_2026_10_19_at_22.36.44.jpeg", medidas: "33 x 14 x 30 cm", tamano: "grande" },
  { nombre: "Mochila Chenson Textura Croco Negra", precio: "Gs. 160.000", foto: "1795889888254-Mochila_negra.jpg", medidas: "27 x 14 x 31 cm", tamano: "mediano grande" },
  { nombre: "Mochila Impermeable Casual Celeste / Gris Claro", precio: "Gs. 160.000", foto: "1795889468357-Gemini_Generated_Image_7px1ao7px1ao7px1.jpg", medidas: "28 x 12 x 34 cm", tamano: "grande" }
];

// La página "Todos" (todos.html) muestra la lista completa.
const mostrarTodos = document.body.hasAttribute("data-todos");

// El filtro llega en la dirección: todos.html?ver=carteras o ?ver=mochilas
const TITULOS = { carteras: "Carteras y Bandoleras", mochilas: "Mochilas" };
const pedido = new URLSearchParams(location.search).get("ver");
const ver = pedido === "carteras" || pedido === "mochilas" ? pedido : "";

if (mostrarTodos) {
  if (ver) document.getElementById("titulo").textContent = TITULOS[ver];
  document.querySelector(`.filtros [data-ver="${ver}"]`).classList.remove("claro");
}

for (const p of productos) {
  if (!mostrarTodos && !p.destacado) continue;

  // Si el nombre empieza con "Mochila" va a ese grupo; el resto, a carteras.
  const grupo = p.nombre.startsWith("Mochila") ? "mochilas" : "carteras";
  if (mostrarTodos && ver && grupo !== ver) continue;
  const contenedor = document.getElementById(mostrarTodos ? "todos" : grupo);
  const mensaje = encodeURIComponent(`Hola, quiero este producto: ${p.nombre} (${p.precio})`);
  contenedor.insertAdjacentHTML("beforeend", `
    <article class="producto">
      <img src="${FOTOS}${p.foto}" alt="${p.nombre}" loading="lazy">
      <h3>${p.nombre}</h3>
      <p>${p.precio}</p>
      <p class="medidas">${p.medidas}</p>
      <a class="boton whatsapp" href="https://wa.me/${WHATSAPP}?text=${mensaje}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.5 20.500l1.600-4.800a9 9 0 1 1 3.300 3.300z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
          <path d="M9 7.600c.5-.5 1.200-.4 1.400.2l.7 1.700-.7 1c.7 1.500 2 2.700 3.500 3.400l1-.8 1.700.8c.5.3.5 1.1 0 1.600-.8 1-2.2 1.2-3.6.6-2.400-1-4.3-3-5.100-5.100-.4-1.300 0-2.500 1.1-3.400z" fill="currentColor"/>
        </svg>
        Pedir por WhatsApp
      </a>
    </article>`);

  // Texto donde busca el buscador: nombre (incluye el modelo), precio y tamaño.
  const extra = p.tamano.includes("pequeño") ? "chico compacto" : "";
  contenedor.lastElementChild.dataset.busqueda =
    normalizar(`${p.nombre} ${p.precio} ${p.medidas} ${p.tamano} ${extra}`);
}

// Quita tildes y puntos de miles: así "120000" encuentra "Gs. 120.000".
function normalizar(texto) {
  return " " + texto.toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/(\d)\.(?=\d{3})/g, "$1")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/[()\/–-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

if (mostrarTodos) {
  const buscador = document.getElementById("buscador");
  const filtrar = () => {
    // Cada palabra escrita debe aparecer; se ignora la "s" del plural.
    const palabras = normalizar(buscador.value).trim().split(" ")
      .map(p => (p.length > 3 && p.endsWith("s") ? p.slice(0, -1) : p));
    let visibles = 0;
    for (const tarjeta of document.querySelectorAll("#todos .producto")) {
      const coincide = palabras.every(p => tarjeta.dataset.busqueda.includes(" " + p) || p === "");
      tarjeta.hidden = !coincide;
      if (coincide) visibles++;
    }
    document.getElementById("resultado").textContent =
      visibles === 0 ? "No encontramos productos con esa búsqueda." : "";
    document.getElementById("consultar").hidden = visibles !== 0;
  };
  buscador.addEventListener("input", () => { filtrar(); window.scrollTo({ top: 0 }); });
  buscador.form.addEventListener("submit", e => e.preventDefault());
  // Si se buscó desde la portada, el texto llega como todos.html?q=...
  buscador.value = new URLSearchParams(location.search).get("q") || "";
  filtrar();
}
