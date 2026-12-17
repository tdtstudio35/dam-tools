# Changelog — TDT Studio

## v1.13.0
- **Calculadora de Nota por RA** (`calculadora-notas`): sustituye la media ponderada por créditos ECTS por una calculadora organizada en Resultados de Aprendizaje (RA).
  - Cada RA tiene su propio porcentaje sobre la nota final y actividades con nombre, nota (0-10) y porcentaje dentro del RA.
  - Botones `+ Añadir RA` y `+ Añadir actividad`; la nota de cada RA y la nota media entre todos los RA se actualizan en vivo al cambiar notas o porcentajes.
  - Validaciones de nota (0-10) y porcentajes (0-100, > 0), avisos cuando los porcentajes no suman 100% y cálculo normalizado sobre lo introducido.
  - Simulador adaptado a porcentaje restante y nota objetivo; ejemplo con 3 RA y limpieza coherente.
  - Documentación de la herramienta, hub, README y changelog actualizados.
- **Diccionario del hub**: pestaña rediseñada con cabecera propia, resumen de módulos con contadores reales, tarjetas numeradas con etiqueta de asignatura, botón de copia con feedback y bloques de código con cabecera de archivo/lenguaje.
  - Corregido el HTML mal cerrado que anidaba tarjetas (a partir del snippet 31) y dejaba recursos y documentación ocultos en la vista de herramientas.
  - Todos los contadores del diccionario (pestaña, cabecera, resumen y documentación) se calculan dinámicamente desde los 60 snippets reales del DOM para evitar descuadres.

## v1.12.0
- **Rediseño visual unificado**: nuevo `assets/theme.css` (tema oscuro, scrollbars, foco, estilos de documentación) y `assets/common.js` (`copiarAlPortapapeles`, `copiarConFeedback`, `avisarBoton`, `descargarTexto`). Las 19 páginas usan ya estos recursos compartidos.
- **Hub**: barra de búsqueda + carrusel de categorías con flechas accesibles fuera del scroll, scroll arrastrable con ratón/táctil, atajos `/` y `Esc`, tarjetas con enlace completo, etiquetas de categoría consistentes, fix de emojis/textos corruptos y colisión ruta/CTA, sección `#documentacion` con 6 tarjetas y contador de operativas.
- **Documentación por herramienta**: sección `#documentacion` con guía de uso paso a paso, opciones, convenciones y limitaciones en las 12 herramientas, más `#recursos` en el hub.
- **Correcciones en herramientas**:
  - `conversor-bases`: parseo BigInt en tiempo real, prefijos/signos/guiones bajos, validación y estado inicial limpio.
  - `formateador-sql`: respeta cadenas, identificadores entre comillas y comentarios; valida paréntesis/comillas; elimina `;` duplicados; copia con feedback y `Ctrl+Enter`.
  - `validador-regex`: respeta el flag `global`, evita bucles con coincidencias vacías, limita a 1000 resultados, resaltado seguro y flags `i`/`m`.
  - `subnetting`: valida octetos 0-255 y CIDR 0-32, acepta prefijo `/`, cálculo en vivo y notas RFC 3021 para `/31` y `/32`.
  - `pomodoro`: cambio de modo reinicia el intervalo, estados de botón accesibles, clamp a cero y sesiones solo completadas.
  - `calculadora-notas`: filas construidas con DOM seguro, validación 0-10 y pesos > 0, Enter en simulador y limpieza coherente.
  - `generador-gitignore`: regeneración automática al marcar opciones, copiar con aviso si no hay selección, marcar todo/limpiar.
  - `generador-readme`: generación en vivo, copiar con feedback, cargar ejemplo/limpiar y etiquetas accesibles.
  - `generador-java`: filas renderizadas con DOM seguro, saneado de clases/campos/paquetes, nombres duplicados, pluralización JPA correcta y descarga/copia robustas.
  - `formateador-json`: generación correcta de subclases/interfaces para objetos y arrays de objetos en Java, Dart y TypeScript, sanitizado de claves, imports necesarios, tabs accesibles, copia con feedback y layout estándar.
  - `conversor-sql`: singularización mejorada, soporte de `CONSTRAINT ... PRIMARY KEY` y FKs, saneado de identificadores/paquetes, `@ManyToOne`/`@JoinColumn`, copia/descarga robustas y layout estándar.
  - `generador-crud`: parser ignora `static` y comentarios en línea, pluralización correcta, getter de clave generada según tipo, búsqueda SQL por tipo, caso de un solo campo, copia/descarga robustas y layout estándar.
- **Páginas legales y auxiliares**: adaptadas al tema compartido.

## v1.11.3
- Tarjeta "Apoya a los creadores" al final con descripción y botones Wuolah/Gumroad; enlaces retirados del footer.

## v1.11.2
- Enlaces Wuolah/Gumroad añadidos al footer para mayor visibilidad.

## v1.11.1
- Seccion "Apoya a los creadores" (Wuolah/Gumroad) siempre visible al final.

## v1.11
- Añadidas páginas legales (privacidad, términos, contacto) y placeholder de foro con Supabase.

## v1.10.3
- Barra de categorias centrada con safe center (Firefox fix).
- Recursos Wuolah/Gumroad renombrados a Apoya a los creadores y siempre visibles al final.

## v1.10.2
- En móvil, solo el header principal queda fijo; búsqueda y categorías se ocultan al hacer scroll.

## v1.10.1
- Reorganizado header: tabs entre título y sugerencias, buscador completo abajo.

## v1.10
- Buscador responsive: lupa en móvil que despliega el input.
- Diccionario ampliado a 60 snippets.
- Mejoras de responsive en todo el sitio.

## v1.9
- Diccionario ampliado masivamente: +24 snippets nuevos (30 en total) organizados por asignatura.

## v1.8.4
- Tarjetas con altura uniforme (simétricas), aunque quede hueco.

## v1.8.3
- CRUD adaptado a tarjeta estándar (sin "Nuevo"), más compacto y cuadrado.

## v1.8.2
- Corregido grid duplicado: tarjetas vuelven a verse cuadradas y compactas.

## v1.8.1
- Generador Java y CRUD ahora ocupan una sola columna como el resto.
- Scrollbar de categorías oculta por defecto y visible al interactuar; flechas centradas.
- Viewport con zoom mínimo 1 y min-width para evitar vista demasiado pequeña.

## v1.8
- Añadida vista lista compacta y botón de cambio tarjetas/lista (verde activo, rojo inactivo).
- Categorías únicas por herramienta y barra de categorías con scroll horizontal y flechas.
- Grid responsive: 3/2/1 columnas según pantalla y zoom; viewport con zoom mínimo 1.

## v1.7
- Añadidas 5 nuevas herramientas: conversor de bases, validador regex, generador README, subnetting y pomodoro.
- Listado de herramientas ampliado y organizado (12 operativas).

## v1.6.1
- Conmutador Herramientas/Diccionario centrado y buscador movido a la derecha.
- Verificación de enlaces y funcionamiento de las 3 nuevas herramientas.

## v1.6
- Nueva calculadora de nota media ponderada con simulador.
- Nuevo formateador y validador SQL.
- Nuevo generador de .gitignore por stack.
- Barra de asignaturas centrada y buscador movido al banner superior.
- Más bloques de publicidad (intermedio e inferior).
- Nueva página de changelog.

## v1.5
- Hub inicial con 4 herramientas operativas y diccionario de snippets.
- Generadores Java, CRUD, conversor SQL y suite JSON.
- Sistema de filtrado por asignatura y búsqueda.
