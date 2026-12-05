/* Titan Fitness - Menú móvil, filtros, formulario, horario y contadores */

/* ---------- Menú hamburguesa ---------- */
const menu = document.querySelector("nav ul");
const toggle = document.createElement("button");
toggle.type = "button";
toggle.className = "menu-toggle";
toggle.setAttribute("aria-expanded", "false");
toggle.textContent = "☰ Menú";
menu.before(toggle);
toggle.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  toggle.setAttribute("aria-expanded", abierto);
  toggle.textContent = abierto ? "✕ Cerrar" : "☰ Menú";
});

/* ---------- Filtro y buscador de productos ---------- */
if (location.pathname.endsWith("productos.html")) {
  const grid = document.querySelector("section ul");
  const tarjetas = [...grid.children];
  const categorias = ["Todos", ...new Set(tarjetas.map((li) => li.querySelector(".etiqueta").textContent.trim()))];
  let activa = "Todos";
  const barra = document.createElement("div");
  barra.className = "filtros";
  barra.innerHTML = `<div class="filtros-botones" role="group" aria-label="Filtrar por categoría">${categorias.map((c) => `<button type="button" aria-pressed="${c === "Todos"}">${c}</button>`).join("")}</div>
    <input type="search" placeholder="Buscar producto..." aria-label="Buscar producto">`;
  const vacio = document.createElement("p");
  vacio.className = "sin-resultados";
  vacio.textContent = "No hay productos que coincidan con tu búsqueda.";
  vacio.hidden = true;
  grid.before(barra);
  grid.after(vacio);
  const buscador = barra.querySelector("input");
  const aplicar = () => {
    const q = buscador.value.trim().toLowerCase();
    let visibles = 0;
    tarjetas.forEach((li) => {
      const ok = (activa === "Todos" || li.querySelector(".etiqueta").textContent.trim() === activa) && li.textContent.toLowerCase().includes(q);
      li.hidden = !ok;
      if (ok) visibles++;
    });
    vacio.hidden = visibles > 0;
  };
  barra.querySelector(".filtros-botones").addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") return;
    activa = e.target.textContent;
    barra.querySelectorAll(".filtros-botones button").forEach((b) => b.setAttribute("aria-pressed", b === e.target));
    aplicar();
  });
  buscador.addEventListener("input", aplicar);
}

/* ---------- Formularios (validación reutilizable) ---------- */
const horario = (dia) => (dia === 0 ? [8, 14] : dia === 6 ? [7, 18] : [6, 22]); // [abre, cierra]
const enviarWhatsApp = (texto) => window.open(`https://wa.me/${window.TITAN.WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
const ahoraRD = () => new Date(new Date().toLocaleString("en-US", { timeZone: "America/Santo_Domingo" }));
const nombreOk = (v) => (v.trim().length >= 3 ? "" : "Escribe tu nombre completo (mínimo 3 letras).");
const telefonoOk = (v) => (!v.trim() || v.replace(/\D/g, "").length >= 10 ? "" : "El teléfono debe tener 10 dígitos, por ejemplo 809 555 1234.");

function activarFormulario(form, reglas, alEnviar) {
  form.noValidate = true;
  const campos = [...form.querySelectorAll("input, textarea, select")];
  const validar = (c) => {
    const error = reglas[c.name]?.(c.value, form) ?? "";
    let msg = c.parentElement.querySelector(".error");
    if (!msg) { msg = document.createElement("span"); msg.className = "error"; msg.id = "error-" + c.id; c.parentElement.append(msg); }
    msg.textContent = error;
    c.setAttribute("aria-invalid", error ? "true" : "false");
    c.setAttribute("aria-describedby", msg.id);
    return !error;
  };
  campos.forEach((c) => {
    c.addEventListener("blur", () => validar(c));
    c.addEventListener("input", () => c.getAttribute("aria-invalid") === "true" && validar(c));
  });
  const salida = document.createElement("p");
  salida.className = "exito";
  salida.setAttribute("role", "status");
  form.append(salida);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const malos = campos.filter((c) => !validar(c));
    if (malos.length) { salida.textContent = ""; malos[0].focus(); return; }
    salida.textContent = alEnviar(Object.fromEntries(new FormData(form)), form) || "";
  });
}

/* Contacto */
const formContacto = document.querySelector("#form-contacto");
if (formContacto) {
  activarFormulario(formContacto, {
    nombre: nombreOk,
    telefono: telefonoOk,
    correo: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Escribe un correo válido, por ejemplo nombre@correo.com."),
    mensaje: (v) => (v.trim().length >= 10 ? "" : "Cuéntanos un poco más (mínimo 10 caracteres)."),
  }, (d, form) => {
    enviarWhatsApp(`Hola Titan Fitness, soy ${d.nombre}.\nMe interesa: ${d.interes}.\n${d.mensaje}\nCorreo: ${d.correo}${d.telefono ? "\nTeléfono: " + d.telefono : ""}`);
    form.reset();
    return "¡Listo! Abrimos WhatsApp con tu mensaje para que lo envíes.";
  });
}

/* Reserva de clase de prueba */
const formReserva = document.querySelector("#form-reserva");
if (formReserva) {
  const fecha = formReserva.elements.fecha, hora = formReserva.elements.hora;
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  fecha.min = iso(ahoraRD());
  const pintarHoras = () => {
    hora.innerHTML = '<option value="">Elige una hora</option>';
    if (!fecha.value) return;
    const d = new Date(fecha.value + "T00:00");
    const [abre, cierra] = horario(d.getDay());
    const hoy = fecha.value === iso(ahoraRD());
    for (let h = abre; h < cierra; h++) {
      if (hoy && h <= ahoraRD().getHours()) continue;
      const etiqueta = `${h % 12 || 12}:00 ${h < 12 ? "a. m." : "p. m."}`;
      hora.insertAdjacentHTML("beforeend", `<option value="${etiqueta}">${etiqueta}</option>`);
    }
    if (hora.options.length === 1) hora.options[0].textContent = "No quedan horarios este día";
  };
  fecha.addEventListener("change", pintarHoras);
  activarFormulario(formReserva, {
    nombre: nombreOk,
    telefono: (v) => (v.replace(/\D/g, "").length >= 10 ? "" : "Escribe un teléfono de 10 dígitos para confirmarte."),
    fecha: (v) => (!v ? "Elige un día." : v < fecha.min ? "Elige hoy o una fecha futura." : ""),
    hora: (v) => (v ? "" : "Elige una hora."),
  }, (d, form) => {
    enviarWhatsApp(`Hola Titan Fitness, soy ${d.nombre}. Quiero reservar: ${d.clase}.\nDía: ${d.fecha}\nHora: ${d.hora}\nTeléfono: ${d.telefono}`);
    form.reset();
    pintarHoras();
    return "¡Reserva lista! Abrimos WhatsApp para que la confirmes con nosotros.";
  });
}

/* Calculadora de IMC y calorías */
const formImc = document.querySelector("#form-imc");
if (formImc) {
  const rango = (min, max, texto) => (v) => (v !== "" && +v >= min && +v <= max ? "" : texto);
  const salidaImc = document.querySelector("#resultado-imc");
  activarFormulario(formImc, {
    edad: rango(14, 99, "Escribe una edad entre 14 y 99 años."),
    peso: rango(30, 300, "Escribe un peso entre 30 y 300 kg."),
    altura: rango(120, 230, "Escribe una altura entre 120 y 230 cm."),
  }, (d) => {
    const peso = +d.peso, altura = +d.altura, edad = +d.edad;
    const imc = peso / (altura / 100) ** 2;
    const categoria = imc < 18.5 ? "bajo peso" : imc < 25 ? "peso normal" : imc < 30 ? "sobrepeso" : "obesidad";
    const tmb = 10 * peso + 6.25 * altura - 5 * edad + (d.sexo === "h" ? 5 : -161);
    const kcal = Math.round((tmb * +d.actividad) / 10) * 10;
    salidaImc.hidden = false;
    salidaImc.innerHTML = `<strong>Tu IMC es ${imc.toFixed(1)}</strong> (${categoria}).<br>Gasto aproximado para mantener tu peso: <strong>${kcal.toLocaleString("en-US")} kcal al día</strong>.<br><small>Es una referencia general y no sustituye la valoración de un profesional. Pregunta por nuestra evaluación física.</small>`;
    return "";
  });
}

/* ---------- Abierto ahora / Cerrado (hora de República Dominicana) ---------- */
const titulo = document.querySelector(".horarios h2");
if (titulo) {
  const ahora = ahoraRD();
  const dia = ahora.getDay(), hora = ahora.getHours() + ahora.getMinutes() / 60;
  const [abre, cierra] = horario(dia);
  const abierto = hora >= abre && hora < cierra;
  const marca = document.createElement("span");
  marca.className = "estado " + (abierto ? "abierto" : "cerrado");
  marca.textContent = abierto ? "Abierto ahora" : "Cerrado ahora";
  titulo.after(marca);
}

/* ---------- Contadores animados en los datos rápidos ---------- */
const datos = [...document.querySelectorAll(".dato h3")].filter((h) => /^\+\d+$/.test(h.textContent.trim()));
if (datos.length && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const obs = new IntersectionObserver((entradas) => entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    obs.unobserve(en.target);
    const meta = parseInt(en.target.textContent.replace("+", ""), 10), t0 = performance.now();
    const paso = (t) => {
      const p = Math.min((t - t0) / 1200, 1);
      en.target.textContent = "+" + Math.round(meta * p);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }), { threshold: 0.6 });
  datos.forEach((h) => obs.observe(h));
}

/* ---------- Botón volver arriba ---------- */
const arriba = document.createElement("button");
arriba.type = "button";
arriba.className = "btn-arriba";
arriba.setAttribute("aria-label", "Volver arriba");
arriba.textContent = "↑";
document.body.append(arriba);
addEventListener("scroll", () => arriba.classList.toggle("visible", scrollY > 600), { passive: true });
arriba.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));

/* ---------- Tema claro / oscuro (botón de la barra de utilidades) ---------- */
const btnTema = document.querySelector("#btn-tema");
if (btnTema) {
  const pintarTema = () => {
    const oscuro = document.documentElement.dataset.tema === "oscuro";
    btnTema.textContent = oscuro ? "☀️ Modo Claro" : "🌙 Modo Oscuro";
    btnTema.setAttribute("aria-pressed", oscuro);
  };
  btnTema.addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    try { localStorage.setItem("titan-tema", nuevo); } catch { /* sin almacenamiento */ }
    pintarTema();
  });
  pintarTema();
}

/* ---------- Estado del gimnasio en la barra de utilidades ---------- */
const estadoGym = document.querySelector("#estado-gym");
if (estadoGym) {
  const hora12 = (h) => `${h % 12 || 12}:00 ${h < 12 ? "a. m." : "p. m."}`;
  const actualizarEstado = () => {
    const ahora = ahoraRD(), dia = ahora.getDay(), h = ahora.getHours() + ahora.getMinutes() / 60;
    const [abre, cierra] = horario(dia);
    let texto;
    if (h >= abre && h < cierra) texto = `🟢 Abierto ahora · cierra hoy a las ${hora12(cierra)}`;
    else if (h < abre) texto = `🔴 Cerrado · abre hoy a las ${hora12(abre)}`;
    else texto = `🔴 Cerrado · abre mañana a las ${hora12(horario((dia + 1) % 7)[0])}`;
    if (estadoGym.textContent !== texto) estadoGym.textContent = texto;
  };
  actualizarEstado();
  setInterval(actualizarEstado, 60000);
}

/* ---------- Botón flotante de WhatsApp ---------- */
const flotante = document.createElement("a");
flotante.className = "btn-wa-flotante";
flotante.href = `https://wa.me/${window.TITAN.WHATSAPP}?text=${encodeURIComponent("Hola Titan Fitness, quiero más información.")}`;
flotante.target = "_blank";
flotante.rel = "noopener";
flotante.setAttribute("aria-label", "Escribir por WhatsApp");
flotante.textContent = "💬";
document.body.append(flotante);
