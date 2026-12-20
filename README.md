# Tierra fértil — sitio web

Sitio web responsive construido con HTML, CSS y JavaScript vanilla a partir de la maquetación del PDF de referencia.

## Cómo abrirlo en Visual Studio Code
1. Descarga y descomprime `tierra_fertil_web.zip`.
2. Abre Visual Studio Code.
3. Ve a **Archivo → Abrir carpeta** y selecciona `tierra_fertil_web`.
4. Instala la extensión **Live Server** (Ritwick Dey) desde Extensiones.
5. Abre `index.html`, haz clic derecho y selecciona **Open with Live Server**.
6. Se abrirá la página en tu navegador. Cada vez que guardes cambios, Live Server actualizará la vista.

## Estructura
- `index.html`: estructura y contenido.
- `styles.css`: colores, tipografías, distribución y adaptación móvil.
- `script.js`: carrito, cantidades, filtros, búsqueda, formulario y flujo de compra.
- `assets/`: imágenes recortadas de la maqueta PDF para conservar las referencias visuales.

## Funcionalidades
- Navegación por secciones y menú adaptable a móvil.
- Categorías que filtran los productos disponibles.
- Búsqueda por nombre.
- Carrito con agregar, quitar, eliminar y cantidades.
- Flujo de compra de cuatro etapas: carrito, datos/envío, pago y confirmación.
- Cálculo de subtotal, envío y total.
- Formulario de contacto con validación básica.

## Importante sobre pagos y formularios
Esta es una demostración funcional del lado del navegador. El botón de pago **no cobra dinero**, no se conecta con un banco ni guarda pedidos en un servidor. Para vender de verdad debes conectar un backend y una pasarela como Wompi, Mercado Pago o PayU, además de configurar correo y almacenamiento seguro. No solicites ni guardes números reales de tarjetas en este prototipo.
