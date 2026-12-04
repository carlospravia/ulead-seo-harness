# Evidencia numerada · Alimento Senior Pollo y Arroz

Cita estas fuentes con su número: `[E1]`, `[E2]`…
El **nombre corto** es para las personas: es el mismo que usa la presentación de la clase, para que sepas de qué fuente se habla sin memorizar números. La cita sigue siendo el número.
E1–E8 salen de la misma página; E9, de un rastreo con Screaming Frog. Consulta: 3 de diciembre de 2026.

| # | Nombre corto | Qué es | Dónde está |
|---|---|---|---|
| E1 | **Ficha · Resumen** | Resumen visible bajo el título: «Alimento seco para perros de 7 años o más, de razas pequeñas y medianas. Recomendado por veterinarios.» Precio ₡21.900, «En stock», SKU PAT-004. | [texto-visible.md](texto-visible.md) |
| E2 | **Ficha · Descripción** | Sección «Descripción» (glucosamina, condroitina, aceite de pescado, bolsa de 3 kg). | [texto-visible.md](texto-visible.md) |
| E3 | **Ficha · Especificaciones** | Sección «Especificaciones» (7 años o más; hasta 25 kg; ingredientes; análisis: proteína 24 %, grasa 10 %, fibra 4 %, humedad 10 %; 3.450 kcal/kg; croqueta de 9 mm). | [texto-visible.md](texto-visible.md) |
| E4 | **Ficha · Ración diaria** | Sección «Cuánto darle al día» (tabla peso → gramos y nota de dos comidas). | [texto-visible.md](texto-visible.md) |
| E5 | **Ficha · Preguntas frecuentes** | Sección «Preguntas frecuentes»: «¿Sirve para cualquier perro mayor?» → «Sí, es apto para todos los perros mayores.» | [texto-visible.md](texto-visible.md) |
| E6 | **Código HTML · Head** | Código HTML, `<head>`: title, meta description y canonical. | [pagina.html](pagina.html) |
| E7 | **Código HTML · Datos estructurados** | Código HTML, datos estructurados JSON-LD (`Product` y `BreadcrumbList`). | [pagina.html](pagina.html) |
| E8 | **Código HTML · Encabezados y alt** | Código HTML, `<body>`: encabezados (`h1`, `h2`, `h3`) y textos `alt` de las imágenes. | [pagina.html](pagina.html) |
| E9 | **Screaming Frog · Fila de la URL** | Exportación de Screaming Frog («Internal» → HTML): fila de esta URL, con su cabecera, sin modificar. Rastreo del 3 de diciembre de 2026. Opcional. | [screaming-frog-internal-html.csv](screaming-frog-internal-html.csv) |

## Lo que NO hay en esta evidencia

- Ninguna fuente externa: ni ficha técnica del fabricante, ni estudio, ni opinión de un veterinario con nombre.
- Ninguna reseña de clientes visible en la página.
- Ningún dato de cantidad de glucosamina o condroitina.

Si tu pieza necesita algo de esta lista, no lo inventes: márcalo (ver [reglas comunes](../../reglas/reglas-comunes.md)).

## Nota sobre `pagina.html`

Es una copia del HTML de la página publicada, descargada el 3 de diciembre de 2026. Si la abres en el navegador se verá sin estilos: es normal, lo que importa es el código.
Para guardar tú el HTML de cualquier página: abre la página → clic derecho → «Ver código fuente de la página» → selecciona todo → copia y pega en un archivo `.txt` o `.html`.

## Nota sobre `screaming-frog-internal-html.csv`

Son dos líneas copiadas tal cual de la exportación del rastreo: la cabecera y la fila de esta URL. Ábrelo con una hoja de cálculo (Excel, Google Sheets o Numbers).
Es evidencia opcional: la skill de auditoría (flujo A) funciona sin ella.
