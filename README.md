# dam-tools — TDT Studio

Enlace principal: https://tdtstudio35.github.io/dam-tools/

Hub estático de utilidades para estudiantes de DAM y DAW. No requiere build ni servidor: son páginas HTML con Tailwind CDN y JavaScript en el navegador.

## Estructura

- `index.html`: hub principal con buscador, filtros por categoría, vista de tarjetas/lista, diccionario de 60 snippets con contadores dinámicos, documentación y recursos.
- `assets/theme.css`: tema oscuro compartido, estilos de documentación, scrollbars y estados de foco.
- `assets/common.js`: utilidades globales (`copiarAlPortapapeles`, `copiarConFeedback`, `avisarBoton`, `descargarTexto`).
- Carpetas de herramientas (cada una con su `index.html` y su sección `#documentacion`):
  - `generador-java`: entidades Java / JPA / Lombok.
  - `generador-crud`: DAO JDBC, consultas SQL, DAO Hibernate y `ConexionBD.java`.
  - `conversor-sql`: `CREATE TABLE` → entidad Java / JPA.
  - `formateador-json`: validar, formatear y generar Java, Dart o TypeScript desde JSON.
  - `conversor-bases`: conversión entre binario, octal, decimal y hexadecimal.
  - `formateador-sql`: formateo y validación de SQL.
  - `validador-regex`: probar expresiones regulares con flags y resaltado.
  - `subnetting`: cálculo de subredes IPv4/CIDR.
  - `calculadora-notas`: calculadora de nota por RA (actividades y RA ponderados por porcentaje) con simulador.
  - `pomodoro`: temporizador de productividad.
  - `generador-gitignore`: generador de `.gitignore` por stack.
  - `generador-readme`: generador de `README.md`.
- Páginas auxiliares: `changelog/`, `contacto/`, `foro/`, `privacidad/`, `sugerencias/`, `terminos/`.

## Probar en local

```bash
python -m http.server 8000
# Abrir http://localhost:8000/
```

Todo el procesamiento de datos ocurre en el navegador; no se envía información a ningún servidor.

## Documentación

- Cada herramienta incluye su propia sección **Documentación** al final de la página (uso, opciones, convenciones y limitaciones).
- El historial de versiones está en [`CHANGELOG.md`](CHANGELOG.md) y en [`changelog/index.html`](changelog/index.html).
