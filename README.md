# Titan Fitness

> *Forjando disciplina, construyendo fuerza*

Sitio web estático de **Titan Fitness**, un gimnasio ubicado en la Av. Máximo Gómez, Distrito Nacional, República Dominicana. Presenta el gimnasio, sus áreas de entrenamiento, planes de membresía, productos, equipo de trabajo y un formulario de contacto.

Proyecto del **Grupo 1** (`proyecto_ginnasio_grupo1`).

---

## Alcance de esta versión

Esta versión está construida **únicamente con HTML5 y CSS3**. **No incluye JavaScript** (ni archivos `.js` ni etiquetas `<script>`). Esto implica:

| Funciona (HTML/CSS puro) | No funciona (requiere JavaScript o backend) |
|---|---|
| Navegación entre páginas | Envío real del formulario de contacto |
| Diseño adaptable a móvil, tablet y escritorio | Validación personalizada de campos (solo la nativa del navegador) |
| Efectos *hover* y transiciones en tarjetas y menú | Carrito de compras o compra en línea |
| Mapa de ubicación incrustado (`iframe`) | Menú hamburguesa en móvil |
| Validación básica nativa (`required`, `type="email"`) | Filtros de productos, buscador o contador de promociones |

---

## Estructura del proyecto

```
proyecto_ginnasio_grupo1/
├── index.html          # Inicio
├── categorias.html     # Áreas de entrenamiento
├── promociones.html    # Planes de membresía y promociones en productos
├── productos.html      # Catálogo de productos
├── nosotros.html       # Misión, visión y equipo
├── contacto.html       # Formulario, datos de contacto y mapa
├── estilo.css          # Hoja de estilos única para todo el sitio
└── imagenes/           # Fotos, logo e imágenes de productos y promociones
```

## Páginas

- **Inicio:** logo, presentación, datos rápidos, vista previa de áreas, promoción destacada, productos más vendidos y horarios.
- **Categorías:** seis áreas del gimnasio: musculación y peso libre, cardio, entrenamiento funcional, máquinas guiadas, clases grupales y boxeo.
- **Promociones:** seis planes (mensual, trimestral, anual, estudiante, pareja y clase de prueba gratis) y seis promociones sobre productos, incluidos combos.
- **Productos:** mancuernas ajustables, bandas elásticas, proteína de suero, guantes, creatina y poloche deportivo, con precios en RD$.
- **Nosotros:** quiénes somos, misión, visión y equipo (cinco miembros).
- **Contacto:** formulario, información de contacto, horarios y mapa de Google Maps.

## Diseño

- Estilo **"moderno clásico"**: paleta de azul noche, acero y bronce.
- Tipografías **Cinzel** (títulos) y **Barlow** (texto), cargadas desde Google Fonts.
- Un solo `estilo.css` para todas las páginas, con variables CSS (`:root`) para los colores.
- Diseño responsive con CSS Grid, Flexbox y *media queries* (breakpoints en 900 px y 600 px).
- Accesibilidad básica: texto alternativo en imágenes, `aria-current="page"` en el menú, estados `:focus-visible` y respeto de `prefers-reduced-motion`.

## Cómo ejecutarlo

No requiere instalación ni servidor.

1. Clona o descarga el repositorio.
2. Abre `proyecto_ginnasio_grupo1/index.html` en cualquier navegador moderno.

Se necesita conexión a internet para cargar las fuentes de Google Fonts y el mapa. Sin conexión, el sitio sigue funcionando con tipografías de respaldo y sin mapa.

## Tecnologías

- HTML5
- CSS3 (Grid, Flexbox, variables, `:has()`)
- Google Fonts y Google Maps (incrustado)
- Git y GitHub

## Limitaciones conocidas

- El formulario de contacto usa `action="#"` y `method="get"`: **no envía el mensaje a ninguna parte**. Para que funcione se necesita JavaScript o un backend.
- Los botones "Consultar" y "Quiero este plan" solo llevan a `contacto.html`.
- Los precios y datos de contacto (por ejemplo, el teléfono) son de ejemplo.
- Las fotos del equipo pesan entre 1 y 2 MB cada una; conviene optimizarlas.

## Mejoras futuras

- Agregar JavaScript para validar y enviar el formulario.
- Menú hamburguesa en móvil.
- Carrito de compras o consulta de productos por WhatsApp.
- Optimización de imágenes (compresión y formato WebP).
- Publicación en GitHub Pages o similar.