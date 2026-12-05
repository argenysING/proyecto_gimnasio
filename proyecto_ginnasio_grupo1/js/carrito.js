/* Titan Fitness - Carrito de compras (JavaScript puro + localStorage) */
const WHATSAPP = "18095551234"; // <- cambia por el número real (código de país + número, sin + ni espacios)
window.TITAN = { WHATSAPP };

const CLAVE = "titan-carrito";
const pagina = location.pathname.split("/").pop() || "index.html";
const rd = (n) => "RD$ " + n.toLocaleString("en-US");
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let carrito = [];
try { carrito = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { carrito = []; }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch { /* sin almacenamiento */ } };
const CODIGOS = { TITAN10: 0.1 }; // cupones válidos: código -> porcentaje
const CLAVE_CUPON = "titan-cupon";
let cupon = "";
try { cupon = localStorage.getItem(CLAVE_CUPON) || ""; } catch { cupon = ""; }
if (!CODIGOS[cupon]) cupon = "";
const subtotal = () => carrito.reduce((s, p) => s + p.precio * p.cant, 0);
const descuento = () => Math.round(subtotal() * (CODIGOS[cupon] || 0));
const total = () => subtotal() - descuento();
const cantidad = () => carrito.reduce((s, p) => s + p.cant, 0);

/* ---------- Interfaz del carrito (se inserta por JS en todas las páginas) ---------- */
const nav = document.querySelector("nav");
const boton = document.createElement("button");
boton.type = "button";
boton.className = "btn-carrito";
boton.setAttribute("aria-label", "Abrir carrito");
boton.innerHTML = '🛒 <span class="cont-carrito">0</span>';
nav.appendChild(boton);

document.body.insertAdjacentHTML("beforeend", `
<div class="carrito-fondo" hidden></div>
<aside class="carrito" role="dialog" aria-label="Carrito de compras" aria-hidden="true">
  <div class="carrito-cab"><h2>Tu carrito</h2><button type="button" class="carrito-cerrar" aria-label="Cerrar carrito">✕</button></div>
  <ul class="carrito-lista"></ul>
  <div class="carrito-pie">
    <div class="cupon">
      <label for="cupon-codigo">Cupón de descuento</label>
      <div><input id="cupon-codigo" placeholder="Ej: TITAN10" autocomplete="off"><button type="button" class="cupon-aplicar">Aplicar</button></div>
      <span class="cupon-msg" role="status"></span>
    </div>
    <div class="pedido-datos">
      <label for="pedido-nombre">Tu nombre</label>
      <input id="pedido-nombre" autocomplete="name">
      <label for="pedido-entrega">Entrega</label>
      <select id="pedido-entrega"><option value="retiro">Retiro en el gimnasio</option><option value="domicilio">Entrega a domicilio</option></select>
      <div class="pedido-dir" hidden><label for="pedido-dir">Dirección de entrega</label><input id="pedido-dir" autocomplete="street-address"></div>
      <span class="pedido-error" role="alert"></span>
    </div>
    <div class="carrito-resumen"></div>
    <a class="boton btn-whatsapp carrito-enviar" target="_blank" rel="noopener">💬 Finalizar por WhatsApp</a>
    <button type="button" class="carrito-vaciar">Vaciar carrito</button>
  </div>
</aside>
<div class="toast" role="status" aria-live="polite"></div>`);

const panel = document.querySelector(".carrito");
const fondo = document.querySelector(".carrito-fondo");
const lista = panel.querySelector(".carrito-lista");
const pie = panel.querySelector(".carrito-pie");
const enviar = panel.querySelector(".carrito-enviar");
const aviso = document.querySelector(".toast");
let temporizador;

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(temporizador);
  temporizador = setTimeout(() => aviso.classList.remove("visible"), 2200);
}

function pintar() {
  document.querySelectorAll(".cont-carrito").forEach((e) => (e.textContent = cantidad()));
  if (!carrito.length) {
    lista.innerHTML = '<li class="carrito-vacio">Tu carrito está vacío. Agrega productos desde Productos o Promociones.</li>';
    pie.hidden = true;
    return;
  }
  pie.hidden = false;
  lista.innerHTML = carrito.map((p) => `
    <li data-id="${esc(p.id)}">
      <div><strong>${esc(p.nombre)}</strong><span>${rd(p.precio)} c/u</span></div>
      <div class="carrito-cant">
        <button type="button" data-acc="menos" aria-label="Quitar uno de ${esc(p.nombre)}">−</button>
        <output>${p.cant}</output>
        <button type="button" data-acc="mas" aria-label="Agregar uno de ${esc(p.nombre)}">+</button>
      </div>
      <button type="button" class="carrito-quitar" data-acc="quitar" aria-label="Quitar ${esc(p.nombre)}">🗑</button>
    </li>`).join("");
  resumen();
  actualizarEnlace();
}

function abrir() {
  panel.classList.add("abierto");
  panel.setAttribute("aria-hidden", "false");
  fondo.hidden = false;
  document.body.classList.add("sin-scroll");
  panel.querySelector(".carrito-cerrar").focus();
}
function cerrar() {
  panel.classList.remove("abierto");
  panel.setAttribute("aria-hidden", "true");
  fondo.hidden = true;
  document.body.classList.remove("sin-scroll");
  boton.focus();
}

function agregar(item) {
  const existente = carrito.find((p) => p.id === item.id);
  if (existente) existente.cant++; else carrito.push({ ...item, cant: 1 });
  guardar(); pintar();
  boton.classList.remove("rebote"); void boton.offsetWidth; boton.classList.add("rebote");
  mostrarAviso(`${item.nombre} agregado al carrito`);
}

lista.addEventListener("click", (e) => {
  const acc = e.target.closest("[data-acc]");
  if (!acc) return;
  const id = acc.closest("li").dataset.id;
  const prod = carrito.find((p) => p.id === id);
  if (!prod) return;
  if (acc.dataset.acc === "mas") prod.cant++;
  if (acc.dataset.acc === "menos") prod.cant--;
  if (acc.dataset.acc === "quitar" || prod.cant < 1) carrito = carrito.filter((p) => p.id !== id);
  guardar(); pintar();
});
panel.querySelector(".carrito-vaciar").addEventListener("click", () => { carrito = []; guardar(); pintar(); });
panel.querySelector(".carrito-cerrar").addEventListener("click", cerrar);
fondo.addEventListener("click", cerrar);
boton.addEventListener("click", abrir);
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("abierto")) cerrar(); });
window.addEventListener("storage", (e) => { // sincroniza entre pestañas
  if (e.key === CLAVE) { try { carrito = JSON.parse(e.newValue) || []; } catch { carrito = []; } pintar(); }
});

/* ---------- Cupón y datos del pedido ---------- */
const campoNombre = panel.querySelector("#pedido-nombre");
const campoEntrega = panel.querySelector("#pedido-entrega");
const campoDir = panel.querySelector("#pedido-dir");
const cuponInput = panel.querySelector("#cupon-codigo");
const cuponMsg = panel.querySelector(".cupon-msg");
const errorPedido = panel.querySelector(".pedido-error");

function resumen() {
  const desc = descuento();
  panel.querySelector(".carrito-resumen").innerHTML =
    `<p>Subtotal: ${rd(subtotal())}</p>` +
    (desc ? `<p class="descuento">Cupón ${esc(cupon)} (−${Math.round(CODIGOS[cupon] * 100)}%): −${rd(desc)}</p>` : "") +
    `<p class="carrito-total">Total: ${rd(total())}</p>`;
}

function actualizarEnlace() {
  const domicilio = campoEntrega.value === "domicilio";
  const lineas = [
    `Hola Titan Fitness, soy ${campoNombre.value.trim() || "(sin nombre)"}. Quiero hacer este pedido:`,
    carrito.map((p) => `• ${p.cant} x ${p.nombre} - ${rd(p.precio * p.cant)}`).join("\n"),
    `Subtotal: ${rd(subtotal())}`,
  ];
  if (descuento()) lineas.push(`Cupón ${cupon}: −${rd(descuento())}`);
  lineas.push(`Total: ${rd(total())}`, `Entrega: ${domicilio ? "a domicilio - " + (campoDir.value.trim() || "(sin dirección)") : "retiro en el gimnasio"}`);
  enviar.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join("\n"))}`;
}

function aplicarCupon() {
  const codigo = cuponInput.value.trim().toUpperCase();
  cupon = CODIGOS[codigo] ? codigo : "";
  cuponMsg.dataset.ok = cupon ? "true" : "false";
  cuponMsg.textContent = !codigo ? "" : cupon ? `Cupón aplicado: ${Math.round(CODIGOS[cupon] * 100)}% de descuento.` : "Ese cupón no existe o ya venció.";
  if (!codigo) delete cuponMsg.dataset.ok;
  try { localStorage.setItem(CLAVE_CUPON, cupon); } catch { /* sin almacenamiento */ }
  pintar();
}

panel.querySelector(".cupon-aplicar").addEventListener("click", aplicarCupon);
cuponInput.addEventListener("keydown", (e) => { if (e.key === "Enter") aplicarCupon(); });
campoEntrega.addEventListener("change", () => { panel.querySelector(".pedido-dir").hidden = campoEntrega.value !== "domicilio"; actualizarEnlace(); });
[campoNombre, campoDir].forEach((c) => c.addEventListener("input", () => { errorPedido.textContent = ""; actualizarEnlace(); }));
if (cupon) { cuponInput.value = cupon; cuponMsg.dataset.ok = "true"; cuponMsg.textContent = `Cupón aplicado: ${Math.round(CODIGOS[cupon] * 100)}% de descuento.`; }

enviar.addEventListener("click", (e) => {
  let error = "", campo = campoNombre;
  if (campoNombre.value.trim().length < 3) error = "Escribe tu nombre para el pedido.";
  else if (campoEntrega.value === "domicilio" && campoDir.value.trim().length < 8) { error = "Escribe la dirección de entrega."; campo = campoDir; }
  errorPedido.textContent = error;
  if (error) { e.preventDefault(); campo.focus(); }
});

/* ---------- Botones "Agregar al carrito" (leen nombre y precio del propio HTML) ---------- */
const enPromo = pagina.startsWith("promociones");
document.querySelectorAll("section li").forEach((li) => {
  const enlace = li.querySelector("a.boton");
  if (!enlace || enlace.textContent.trim() !== "Consultar") return;
  const nombre = li.querySelector("h3").textContent.trim();
  const celda = li.querySelector(".precio").cloneNode(true);
  celda.querySelectorAll(".precio-anterior").forEach((e) => e.remove());
  const precio = parseInt(celda.textContent.match(/[\d,]+/)[0].replace(/,/g, ""), 10);
  const id = (enPromo ? "promo-" : "") + nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-");
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = "Agregar al carrito";
  b.addEventListener("click", () => agregar({ id, nombre: enPromo ? nombre + " (promo)" : nombre, precio }));
  enlace.replaceWith(b);
});

pintar();
