# Titan Fitness

> **Forjando disciplina, construyendo fuerza.**

Titan Fitness es un sitio web para un gimnasio ubicado en la Av. Máximo Gómez, Distrito Nacional, República Dominicana. El proyecto presenta las instalaciones y áreas de entrenamiento, los planes y promociones, un catálogo de productos y opciones para contactar o reservar una clase de prueba.

**Proyecto académico:** Grupo 1  
**Carpeta del sitio:** `proyecto_ginnasio_grupo1`

---

## Contenido

- [Características](#características)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Páginas del sitio](#páginas-del-sitio)
- [Funcionalidades](#funcionalidades)
- [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
- [Configuración de WhatsApp](#configuración-de-whatsapp)
- [Almacenamiento y privacidad](#almacenamiento-y-privacidad)
- [Limitaciones](#limitaciones-y-consideraciones)
- [Posibles mejoras](#posibles-mejoras)

## Características

- Diseño visual moderno con una paleta de azul noche, acero y bronce.
- Diseño adaptable a computadoras, tabletas y teléfonos.
- Navegación entre las distintas páginas del gimnasio.
- Imágenes de instalaciones, áreas de entrenamiento, productos y promociones.
- Interacciones implementadas con JavaScript.
- Preferencia de tema claro u oscuro.
- Elementos de accesibilidad como etiquetas, estados ARIA y soporte para `prefers-reduced-motion`.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura y contenido de las páginas. |
| CSS3 | Diseño, estilos, animaciones y adaptación a diferentes pantallas. |
| JavaScript | Interactividad, validaciones, carrito, filtros y cálculos. |
| LocalStorage | Conservación del carrito, cupón y tema en el navegador. |
| Google Fonts | Carga de las tipografías Cinzel y Barlow. |
| Google Maps | Visualización del mapa de ubicación. |
| Git y GitHub | Control de versiones y alojamiento del repositorio. |

## Estructura del proyecto

```text
proyecto_gimnasio/
├── README.md
└── proyecto_ginnasio_grupo1/
    ├── index.html
    ├── categorias.html
    ├── promociones.html
    ├── productos.html
    ├── nosotros.html
    ├── contacto.html
    ├── 404.html
    ├── estilo.css
    ├── favicon.svg
    ├── js/
    │   ├── carrito.js
    │   ├── interfaz.js
    │   └── tema.js
    └── imagenes/
        └── Imágenes utilizadas en el sitio
```

## Páginas del sitio

| Página | Descripción |
|---|---|
| `index.html` | Página principal con presentación, información destacada, áreas, promociones y horarios. |
| `categorias.html` | Presenta las áreas de entrenamiento: musculación, cardio, funcional, máquinas guiadas, clases grupales y boxeo. |
| `promociones.html` | Muestra planes de membresía y promociones de productos. |
| `productos.html` | Catálogo de artículos deportivos y suplementos con sus precios. |
| `nosotros.html` | Información del gimnasio, misión, visión y equipo de trabajo. |
| `contacto.html` | Datos de contacto, formulario, horarios, mapa y opciones de reserva. |
| `404.html` | Página personalizada para direcciones que no se encuentran. |

## Funcionalidades

### Carrito de compras

Implementado en `js/carrito.js`.

- Agregar productos y promociones al carrito.
- Aumentar o disminuir cantidades y eliminar artículos.
- Vaciar el carrito.
- Calcular subtotal, descuento y total.
- Aplicar el cupón `TITAN10`, que descuenta un 10 %.
- Seleccionar retiro en el gimnasio o entrega a domicilio.
- Preparar el pedido para enviarlo por WhatsApp.
- Guardar el contenido del carrito y el cupón en `localStorage`.

### Interfaz y formularios

Implementados principalmente en `js/interfaz.js`.

- Menú hamburguesa para pantallas pequeñas.
- Búsqueda y filtros por categoría en el catálogo de productos.
- Validación de los campos de los formularios.
- Formulario de contacto que prepara un mensaje para WhatsApp.
- Reserva de clase de prueba con selección de fecha y horarios disponibles según el horario configurado.
- Calculadora de índice de masa corporal (IMC) y estimación de calorías de mantenimiento.
- Indicador de estado abierto o cerrado según la hora de República Dominicana.
- Acceso flotante a WhatsApp.
- Botón para volver al inicio de la página.
- Animaciones y contadores de elementos al mostrarse en pantalla.

### Tema visual

Implementado en `js/tema.js` y `js/interfaz.js`.

- Permite utilizar tema claro u oscuro.
- Conserva la preferencia en el navegador.
- Si no existe una preferencia guardada, utiliza la configuración del sistema.

## Cómo ejecutar el proyecto

El sitio es una aplicación web estática: no necesita instalar dependencias ni configurar una base de datos o servidor backend.

1. Descarga o clona el repositorio.
2. Extrae el contenido del ZIP si lo descargaste comprimido.
3. Abre la carpeta `proyecto_ginnasio_grupo1`.
4. Abre `index.html` en un navegador moderno.

También puedes abrir la carpeta del proyecto en Visual Studio Code y utilizar la extensión **Live Server** para ejecutarlo mediante un servidor local.

Se recomienda contar con conexión a internet para cargar Google Fonts y el mapa incrustado de Google Maps. Las funciones de WhatsApp necesitan acceso a internet.

## Configuración de WhatsApp

El número utilizado por las funciones de contacto y pedidos se configura en `js/carrito.js`, en la constante:

```javascript
const WHATSAPP = "18095551234";
```

Antes de utilizar el sitio en un entorno real, reemplaza ese valor por el número correcto, incluyendo el código de país, pero **sin el signo `+`, espacios ni guiones**.

El número configurado debe actualizarse en un solo lugar para que las funciones que utilizan `window.TITAN.WHATSAPP` puedan reutilizarlo.

## Almacenamiento y privacidad

El proyecto no utiliza una base de datos ni un servidor para guardar información.

- El carrito, el cupón y la preferencia de tema se guardan en el `localStorage` del navegador.
- Los datos guardados son locales al navegador y al dispositivo utilizados.
- Los formularios de contacto y reserva preparan mensajes para WhatsApp; el usuario debe confirmar el envío desde WhatsApp.
- Los pedidos no se registran automáticamente en un sistema administrativo.

## Limitaciones y consideraciones

- **No hay backend:** no existe una API ni una base de datos para administrar clientes, membresías, inventario o pedidos.
- **WhatsApp:** el envío depende del número configurado y de que el usuario complete la acción en WhatsApp.
- **Datos de ejemplo:** verifica los precios, promociones, dirección, horarios y datos de contacto antes de publicar el sitio.
- **Reservas:** la selección de fecha y hora se realiza en el navegador; no bloquea cupos ni confirma una reserva en un sistema central.
- **Calculadora:** el IMC y las calorías son estimaciones informativas, no sustituyen una evaluación profesional.
- **Almacenamiento local:** al borrar los datos del navegador, se puede perder el carrito y las preferencias guardadas.
- **Servicios externos:** Google Fonts, Google Maps y WhatsApp requieren conexión a internet.

## Posibles mejoras

- Crear un backend y una base de datos para gestionar usuarios, clientes y membresías.
- Implementar autenticación para administradores y clientes.
- Registrar pedidos y reservas en un sistema central.
- Integrar una pasarela de pago.
- Crear un panel administrativo para gestionar productos, precios y promociones.
- Optimizar las imágenes y ofrecer formatos modernos como WebP.
- Añadir pruebas de funcionamiento y mejorar la documentación técnica.

---

**Titan Fitness — Forjando disciplina, construyendo fuerza.**
